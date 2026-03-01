import axios from 'axios';

const UTMIFY_API_URL = 'https://api.utmify.com.br/api-credentials/orders';

export class UtmifyService {
    constructor(apiToken, isTest = false) {
        this.apiToken = apiToken;
        this.isTest = isTest;
        console.log(`[UtmifyService] Initialized. Test Mode: ${isTest}`);
    }

    /**
     * Sends an order event to Utmify with retry logic
     * @param {Object} orderData - The order data payload
     * @param {number} retries - Number of retries explicitly
     * @returns {Promise<Object>} The API response
     */
    async sendOrder(orderData, retries = 3) {
        if (!this.apiToken) {
            console.warn('Utmify: API Token not provided. Skipping tracking.');
            return { success: false, error: 'NO_TOKEN' };
        }

        // --- VALIDATION WARDS ---
        if (!orderData.orderId) {
            console.error('[Utmify] Missing orderId. Cannot track.');
            return { success: false, error: 'MISSING_ORDER_ID' };
        }

        // Ensure amount is integer
        if (orderData.amountInCents && !Number.isInteger(orderData.amountInCents)) {
            orderData.amountInCents = Math.round(orderData.amountInCents);
        }

        // Test Mode Short-circuit
        if (this.isTest) {
            console.log('[Utmify Test Mode] Would send payload:', JSON.stringify(orderData, null, 2));
            return { success: true, test: true };
        }

        for (let attempt = 1; attempt <= retries; attempt++) {
            try {
                // Log attempt
                if (attempt > 1) console.log(`[Utmify] Retry attempt ${attempt}/${retries} for Order ${orderData.orderId}`);

                const response = await axios.post(UTMIFY_API_URL, orderData, {
                    headers: {
                        'Content-Type': 'application/json',
                        'x-api-token': this.apiToken
                    },
                    timeout: 10000 // 10s timeout
                });

                console.log(`[Utmify] Event ${orderData.status} sent successfully for Order ${orderData.orderId}`);
                console.log(`[Utmify] Response:`, response.data);

                return { success: true, data: response.data, attempt };

            } catch (error) {
                console.error(`[Utmify] Attempt ${attempt} failed:`, error.message);

                // If it's a 4xx error (client error), retrying probably won't help (except 429)
                if (error.response && error.response.status >= 400 && error.response.status < 500 && error.response.status !== 429) {
                    console.error('[Utmify] Client Error (No Retry):', error.response.data);
                    return { success: false, error: error.response.data };
                }

                // If last attempt, return failure
                if (attempt === retries) {
                    console.error('[Utmify] All attempts failed.');
                    return { success: false, error: error.message, details: error.response?.data };
                }

                // Wait before retry (exponential backoff: 1s, 2s, 4s...)
                const delay = 1000 * Math.pow(2, attempt - 1);
                await new Promise(resolve => setTimeout(resolve, delay));
            }
        }
    }

    /**
     * Formats the payload according to Utmify requirements
     */
    formatPayload({
        orderId,
        status, // 'waiting_payment', 'paid', 'refused', 'refunded', 'chargedback'
        customer, // { name, email, phone, document, ip }
        products, // Array of { id, name, quantity, priceInCents }
        amountInCents,
        utmParams = {},
        createdAt = new Date().toISOString()
    }) {
        const isPaid = status === 'paid';
        const isRefunded = status === 'refunded';

        // Ensure values
        const safeAmount = Math.round(Number(amountInCents) || 0);

        return {
            orderId: String(orderId), // Ensure string
            platform: "Própria", // Or Custom
            paymentMethod: "pix",
            status,
            createdAt,
            approvedDate: isPaid ? new Date().toISOString() : null,
            refundedAt: isRefunded ? new Date().toISOString() : null,
            customer: {
                name: String(customer.name || 'Cliente'),
                email: String(customer.email || 'email@naoinformado.com'),
                phone: String(customer.phone || ''),
                document: String(customer.document || ''),
                country: "BR",
                ip: customer.ip || null
            },
            products: products.map(p => ({
                id: String(p.id),
                name: p.name,
                planId: null,
                planName: null,
                quantity: parseInt(p.quantity || 1),
                priceInCents: Math.round(Number(p.priceInCents) || 0)
            })),
            trackingParameters: {
                src: utmParams.src || null,
                sck: utmParams.sck || null,
                utm_source: utmParams.utm_source || null,
                utm_campaign: utmParams.utm_campaign || null,
                utm_medium: utmParams.utm_medium || null,
                utm_content: utmParams.utm_content || null,
                utm_term: utmParams.utm_term || null
            },
            commission: {
                totalPriceInCents: safeAmount,
                gatewayFeeInCents: 0,
                userCommissionInCents: safeAmount,
                currency: "BRL"
            },
            isTest: this.isTest
        };
    }
}
