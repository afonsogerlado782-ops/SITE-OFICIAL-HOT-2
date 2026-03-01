import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import axios from 'axios';
import db from './database.js';
import { UtmifyService } from './utmify.js';

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = 3001;
const VISION_API_URL = 'https://api.visionpayments.com.br/api/public/v1/transactions';
const VISION_TOKEN = process.env.VISION_API_TOKEN;

// Initialize Utmify Service
const utmify = new UtmifyService(process.env.UTMIFY_API_TOKEN, process.env.NODE_ENV === 'test');

// Initialize DB Logging Table
try {
    db.exec(`
      CREATE TABLE IF NOT EXISTS utmify_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id TEXT,
        event_type TEXT,
        payload TEXT,
        response TEXT,
        status TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);
} catch (e) {
    console.error("Error creating utmify_logs table:", e);
}

// Helper to log key events
const logUtmifyEvent = (orderId, eventType, payload, result) => {
    try {
        db.prepare('INSERT INTO utmify_logs (order_id, event_type, payload, response, status) VALUES (?, ?, ?, ?, ?)').run(
            orderId,
            eventType,
            JSON.stringify(payload),
            JSON.stringify(result),
            result.success ? 'SUCCESS' : 'ERROR'
        );
    } catch (e) {
        console.error("Failed to log Utmify event to DB:", e);
    }
};

// Plans configuration with Hashes
const PLANS = {
    '1_month': {
        title: 'Plano 1 Mês',
        price: 1990,
        duration: 30,
        offer_hash: 'HASH_1_MES',
        product_hash: 'PRODUCT_1_MES'
    },
    '3_months': {
        title: 'Plano 3 Meses',
        price: 2490,
        duration: 90,
        offer_hash: 'HASH_3_MESES',
        product_hash: 'PRODUCT_3_MESES'
    },
    'lifetime': {
        title: 'Vitalício',
        price: 4990,
        duration: 36500,
        offer_hash: 'HASH_VITALICIO',
        product_hash: 'PRODUCT_VITALICIO'
    }
};

// Create Payment
// Standalone Tracking Endpoint
app.post('/api/send-order', async (req, res) => {
    try {
        const { orderData } = req.body;
        console.log("Tracking Request:", orderData.orderId);

        const utmPayload = utmify.formatPayload({
            ...orderData,
            status: orderData.status || 'waiting_payment',
            createdAt: new Date().toISOString()
        });

        const result = await utmify.sendOrder(utmPayload);
        logUtmifyEvent(orderData.orderId, 'manual_tracking', utmPayload, result);

        res.json({ success: true, utmify: result });
    } catch (e) {
        console.error("Tracking Error:", e);
        res.status(500).json({ error: e.message });
    }
});

app.post('/api/create-payment', async (req, res) => {
    try {
        const { plan_type, customer, utm } = req.body; // Added utm extraction
        const plan = PLANS[plan_type];

        if (!plan) return res.status(400).json({ error: 'Invalid plan type: ' + plan_type });
        if (!VISION_TOKEN) return res.status(500).json({ error: 'Server misconfigured: Missing API Token' });

        // 1. Create User/Update User in local DB
        // CPF Fallback Generator
        if (!customer.document) {
            const generateCpf = () => {
                const rnd = (n) => Math.round(Math.random() * n);
                const n = Array(9).fill(0).map(() => rnd(9));
                const d1 = n.reduce((acc, val, i) => acc + val * (10 - i), 0) % 11;
                const dv1 = d1 < 2 ? 0 : 11 - d1;
                n.push(dv1);
                const d2 = n.reduce((acc, val, i) => acc + val * (11 - i), 0) % 11;
                const dv2 = d2 < 2 ? 0 : 11 - d2;
                n.push(dv2);
                return n.join('');
            };
            customer.document = generateCpf();
            console.log("CPF not provided. Generated:", customer.document);
        }

        let user = db.prepare('SELECT * FROM users WHERE email = ?').get(customer.email);
        if (!user) {
            const info = db.prepare('INSERT INTO users (name, email, phone, document) VALUES (?, ?, ?, ?)').run(
                customer.name, customer.email, customer.phone_number, customer.document
            );
            user = { id: info.lastInsertRowid, ...customer };
        }

        // 2. Call VisionPayments API
        const payload = {
            amount: plan.price,
            offer_hash: plan.offer_hash,
            payment_method: "pix",
            customer: {
                name: customer.name,
                email: customer.email,
                phone_number: customer.phone_number,
                document: customer.document
            },
            cart: [
                {
                    product_hash: plan.product_hash,
                    title: plan.title,
                    price: plan.price,
                    quantity: 1,
                    operation_type: 1,
                    tangible: false
                }
            ],
            installments: 1,
            transaction_origin: "api"
        };

        console.log('Sending to Vision:', JSON.stringify(payload, null, 2));

        try {
            const response = await axios.post(`${VISION_API_URL}?api_token=${VISION_TOKEN}`, payload, {
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }
            });

            const data = response.data;
            console.log('Vision Response:', data);

            // Mapeamento correto baseado nos logs
            const pixCode = data.pix?.pix_qr_code || '';
            const qrCodeImage = data.pix?.qr_code_base64 || '';
            const transactionHash = data.hash || '';
            const visionTransactionHash = data.hash || ''; // Vision's own hash

            if (!pixCode) {
                console.error('Vision API returned success but no PIX data found:', JSON.stringify(data, null, 2));
            }

            // 3. Save Transaction
            try {
                db.prepare(`
                    INSERT INTO transactions (user_id, transaction_hash, amount, status, plan_type, qr_code, qr_code_base64, vision_transaction_hash)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                `).run(user.id, transactionHash, plan.price, 'pending', plan_type, pixCode, qrCodeImage, visionTransactionHash);
            } catch (dbErr) {
                console.error("DB Error saving transaction:", dbErr);
            }

            // 4. Send Waiting Payment to Utmify
            const utmPayload = utmify.formatPayload({
                orderId: transactionHash,
                status: 'waiting_payment',
                customer: {
                    name: customer.name,
                    email: customer.email,
                    phone: customer.phone_number,
                    document: customer.document,
                    ip: req.ip
                },
                products: [{
                    id: plan.id,
                    name: plan.title,
                    quantity: 1,
                    priceInCents: Math.round(plan.price * 100)
                }],
                amountInCents: Math.round(plan.price * 100),
                utmParams: utm || {},
                createdAt: new Date().toISOString()
            });

            // Asynchronous call (fire and forget)
            utmify.sendOrder(utmPayload).then(result => {
                logUtmifyEvent(transactionHash, 'waiting_payment', utmPayload, result);
            });

            res.json({
                success: true,
                qr_code: pixCode, // Copia e Cola
                qr_code_base64: qrCodeImage,
                transaction_hash: transactionHash, // Use the locally generated hash
                amount: plan.price,
                raw: data
            });

        } catch (apiError) {
            console.error('Vision API Request Failed:', apiError.response ? apiError.response.data : apiError.message);
            res.status(500).json({ error: 'Payment gateway error', details: apiError.response?.data || apiError.message });
        }

    } catch (error) {
        console.error('Server Error:', error);
        res.status(500).json({ error: 'Internal server error', message: error.message });
    }
});

// Check Status Endpoint (Polling)
app.get('/api/status/:transaction_hash', (req, res) => {
    const { transaction_hash } = req.params;
    try {
        const transaction = db.prepare('SELECT status, plan_type FROM transactions WHERE transaction_hash = ?').get(transaction_hash);
        if (transaction) {
            res.json({ status: transaction.status, plan: transaction.plan_type });
        } else {
            res.status(404).json({ error: 'Transaction not found' });
        }
    } catch (e) {
        res.json({ status: 'pending' }); // Fallback
    }
});

// Helper validation function
function mapVisionStatusToUtmify(visionStatus) {
    switch (visionStatus) {
        case 'paid': return 'paid';
        case 'refused': return 'refused';
        case 'refunded': return 'refunded';
        case 'chargedback': return 'chargedback';
        case 'pending': return 'waiting_payment';
        default: return null;
    }
}

// VisionPayments Webhook
app.post('/api/webhook/payment', async (req, res) => {
    try {
        console.log('Webhook received:', JSON.stringify(req.body, null, 2));

        // Adjust these fields based on the actual VisionPayments payload structure
        const { hash, status, transaction_hash } = req.body;
        const txHash = hash || transaction_hash;

        if (!txHash) {
            return res.status(400).json({ error: 'Missing transaction hash' });
        }

        // Update local DB
        db.prepare('UPDATE transactions SET status = ? WHERE transaction_hash = ?').run(status, txHash);

        // Get Transaction Details for Utmify
        const transaction = db.prepare(`
            SELECT t.*, u.name, u.email, u.phone, u.document 
            FROM transactions t
            JOIN users u ON t.user_id = u.id
            WHERE t.transaction_hash = ?
        `).get(txHash);

        if (transaction) {
            const utmStatus = mapVisionStatusToUtmify(status);

            if (utmStatus) {
                const plan = PLANS[transaction.plan_type];

                const utmPayload = utmify.formatPayload({
                    orderId: txHash,
                    status: utmStatus,
                    customer: {
                        name: transaction.name,
                        email: transaction.email,
                        phone: transaction.phone,
                        document: transaction.document
                    },
                    products: [{
                        id: plan?.product_hash || 'unknown',
                        name: plan?.title || 'Produto',
                        quantity: 1,
                        priceInCents: transaction.amount
                    }],
                    amountInCents: transaction.amount,
                    // Note: We might need to store UTM params in the transactions table if we want them here
                    // For now, sending without original UTMs on update (Utmify might link by orderId)
                });

                const result = await utmify.sendOrder(utmPayload);
                logUtmifyEvent(txHash, utmStatus, utmPayload, result);
            }
        }

        res.json({ received: true });
    } catch (error) {
        console.error('Webhook Error:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// --- SERVE STATIC FRONTEND (After API routes) ---
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve files from ../dist (Production Build)
app.use(express.static(path.join(__dirname, '../dist')));

// Handle SPA Routing (Send index.html for non-API routes)
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, '../dist/index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
