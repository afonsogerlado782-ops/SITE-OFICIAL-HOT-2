
import { UtmParams } from "../utils/utmUtils";

// Types based on Utmify Documentation
export interface Customer {
    name: string;
    email: string;
    phone: string | null;
    document: string | null; // CPF/CNPJ
    country?: string; // ISO 3166-1 alpha-2
    ip?: string;
}

export interface Product {
    id: string;
    name: string;
    planId: string | null;
    planName: string | null;
    quantity: number;
    priceInCents: number;
}

export interface Commission {
    totalPriceInCents: number;
    gatewayFeeInCents: number;
    userCommissionInCents: number;
    currency?: 'BRL' | 'USD' | 'EUR' | 'GBP' | 'ARS' | 'CAD' | 'COP' | 'MXN' | 'PYG' | 'CLP' | 'PEN' | 'PLN';
}

export interface OrderPayload {
    orderId: string;
    platform: string;
    paymentMethod: 'credit_card' | 'boleto' | 'pix' | 'paypal' | 'free_price';
    status: 'waiting_payment' | 'paid' | 'refused' | 'refunded' | 'chargedback';
    createdAt: string; // YYYY-MM-DD HH:MM:SS (UTC)
    approvedDate: string | null; // YYYY-MM-DD HH:MM:SS (UTC)
    refundedAt: string | null; // YYYY-MM-DD HH:MM:SS (UTC)
    customer: Customer;
    products: Product[];
    trackingParameters: UtmParams;
    commission: Commission;
    isTest?: boolean;
}

// Configuration
// TODO: Ideally move this to an env variable, but for now hardcode as requested or let user configured
const UTMIFY_API_URL = "https://api.utmify.com.br/api-credentials/orders";
// NOTE: User needs to provide their API token. Using a placeholder for now or checking if they provided one.
// The user provided examples with tokens, but I shouldn't hardcode them unless explicitly told to use a specific one.
// I will add a console warning or TODO if it's missing.
const API_TOKEN = "JHTbglkQnUhz7Tk2oQ4ZyuVYxBsOpC1XNdYD"; // Using the example token from user request as placeholder/default. 
// User, please change this to your actual production token!

export const UtmifyService = {
    sendOrder: async (order: OrderPayload) => {
        try {
            console.log("Sending order to Utmify:", order);

            const response = await fetch(UTMIFY_API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-api-token": API_TOKEN
                },
                body: JSON.stringify(order)
            });

            const data = await response.json();

            if (!response.ok) {
                console.error("Utmify API Error:", data);
                return { success: false, error: data };
            }

            console.log("Utmify API Success:", data);
            return { success: true, data };
        } catch (error) {
            console.error("Utmify Network Error:", error);
            return { success: false, error };
        }
    },

    // Helper to format date to YYYY-MM-DD HH:MM:SS (UTC)
    formatDate: (date: Date): string => {
        return date.toISOString().replace("T", " ").substring(0, 19);
    }
};
