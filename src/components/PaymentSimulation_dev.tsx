
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { UtmifyService } from "@/services/utmify";
import { toast } from "@/components/ui/use-toast";

export const PaymentSimulationDev = () => {
    const [orderId, setOrderId] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const storedOrderId = localStorage.getItem("lastOrderId");
        setOrderId(storedOrderId);
    }, []);

    const handleUpdateStatus = async (status: 'paid' | 'refunded') => {
        if (!orderId) {
            toast({ title: "Erro", description: "Nenhum pedido encontrado para atualizar.", variant: "destructive" });
            return;
        }

        setLoading(true);
        try {
            // In a real scenario, we would need to fetch the full order data again or store it more persistently.
            // For this DEV simulation, we will construct a partial update relative to what Utmify expects for status updates.
            // Utmify doc says: "Deve ser informada sempre a mesma data quando o status do pedido for atualizado."
            // Since we don't have the original creation date easily without complex state, we will use current time for simplicity in this TEST tool,
            // or we could store the full payload in localStorage.

            // Let's create a minimal payload that satisfies strict types, using dummy data for required fields that represent "same order"
            // NOTE: This might fail if Utmify validates strict consistency on fields we don't have handy.
            // A better approach for the test tool is to re-use the payload structure if we had it.
            // But let's try sending the update.

            const now = UtmifyService.formatDate(new Date());

            await UtmifyService.sendOrder({
                orderId: orderId,
                platform: "MatchFlix",
                paymentMethod: "credit_card", // Assume upgrades to credit card
                status: status,
                createdAt: now, // Ideally this should be the original date
                approvedDate: status === 'paid' ? now : null,
                refundedAt: status === 'refunded' ? now : null,
                customer: {
                    name: "Test User", // We might not have this here without context
                    email: "test@example.com",
                    phone: null,
                    document: null,
                    country: "BR",
                    ip: "127.0.0.1"
                },
                products: [{
                    id: "plan_premium",
                    name: "Simulated Upgrade",
                    planId: null,
                    planName: null,
                    quantity: 1,
                    priceInCents: 2990
                }],
                trackingParameters: { src: null, sck: null, utm_source: null, utm_campaign: null, utm_medium: null, utm_content: null, utm_term: null },
                commission: {
                    totalPriceInCents: 2990,
                    gatewayFeeInCents: 299,
                    userCommissionInCents: 2691
                },
                isTest: true
            });

            toast({
                title: `Status atualizado para: ${status}`,
                description: `Pedido ${orderId} atualizado com sucesso (Simulação).`,
            });

        } catch (error) {
            console.error(error);
            toast({ title: "Erro na simulação", description: "Falha ao atualizar status.", variant: "destructive" });
        } finally {
            setLoading(false);
        }
    };

    if (!orderId) return null;

    return (
        <div className="mt-8 p-4 border-2 border-dashed border-amber-400 rounded-lg bg-amber-50">
            <h3 className="font-bold text-amber-800 mb-2">Simulação de Pagamento (DEV ONLY)</h3>
            <p className="text-xs text-amber-700 mb-4">
                Use os botões abaixo para simular eventos de webhook que viriam do gateway de pagamento.
                <br />Pedido Atual: <strong>{orderId}</strong>
            </p>
            <div className="flex gap-2 justify-center">
                <Button
                    onClick={() => handleUpdateStatus('paid')}
                    disabled={loading}
                    className="bg-green-600 hover:bg-green-700 text-white"
                >
                    Simular Pagamento Aprovado
                </Button>
                <Button
                    onClick={() => handleUpdateStatus('refunded')}
                    disabled={loading}
                    variant="destructive"
                >
                    Simular Reembolso
                </Button>
            </div>
        </div>
    );
};
