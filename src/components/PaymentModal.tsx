import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Copy, Check } from "lucide-react";

interface PaymentModalProps {
    isOpen: boolean;
    onClose: () => void;
    plan: {
        title: string;
        price: string; // e.g., "19,90"
        type: string; // "1_month", "3_months", "lifetime"
    } | null;
}

export function PaymentModal({ isOpen, onClose, plan }: PaymentModalProps) {
    const [step, setStep] = useState<"form" | "pix" | "success">("form");
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
    });
    const [pixData, setPixData] = useState<{ qr_code: string; qr_code_base64: string; transaction_hash: string } | null>(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (!isOpen) {
            setStep("form");
            setStep("form");
            setFormData({ name: "", email: "", phone: "" });
            setPixData(null);
            setPixData(null);
        }
    }, [isOpen]);

    // Poll for status
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (step === 'pix' && pixData?.transaction_hash) {
            interval = setInterval(async () => {
                try {
                    const res = await fetch(`/php_version/status.php?transaction_hash=${pixData.transaction_hash}`);
                    const data = await res.json();
                    if (data.status === 'paid') {
                        setStep('success');
                        clearInterval(interval);
                    }
                } catch (e) {
                    console.error("Error polling status", e);
                }
            }, 3000);
        }
        return () => clearInterval(interval);
    }, [step, pixData]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!plan) return;
        setLoading(true);

        // Map frontend plan type to backend plan key
        const planKeyMap: Record<string, string> = {
            "1_month": "1mes",
            "3_months": "3meses",
            "lifetime": "vitalicio"
        };

        const planKey = planKeyMap[plan.type] || "1mes";

        // Capture UTMs from LocalStorage (prioritized) + URL
        const searchParams = new URLSearchParams(window.location.search);
        const storedUtms = JSON.parse(localStorage.getItem('utm_parameters') || '{}');

        const utmParams = {
            utm_source: searchParams.get("utm_source") || storedUtms.utm_source,
            utm_medium: searchParams.get("utm_medium") || storedUtms.utm_medium,
            utm_campaign: searchParams.get("utm_campaign") || storedUtms.utm_campaign,
            utm_content: searchParams.get("utm_content") || storedUtms.utm_content,
            utm_term: searchParams.get("utm_term") || storedUtms.utm_term,
            src: searchParams.get("src") || storedUtms.src,
            sck: searchParams.get("sck") || storedUtms.sck,
        };

        try {
            const response = await fetch("/php_version/apipix.php", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    plan: planKey,
                    customer: {
                        name: formData.name,
                        email: formData.email,
                        phone_number: formData.phone.replace(/\D/g, ""),
                    },
                    utm: utmParams, // Send UTMs to backend
                }),
            });

            const data = await response.json();

            if (data.success || data.pix_copia_cola) {
                const txHash = data.transaction_hash || data.txid;

                setPixData({
                    qr_code: data.pix_copia_cola,
                    qr_code_base64: data.qr_code,
                    transaction_hash: txHash
                });
                setStep("pix");

                // --- UTMI TRACKING INTEGRATED IN APIPIX.PHP ---
                // The tracking is now handled by the backend (apipix.php -> utmify_helper.php)
                // No need to call /api/send-order here for PHP integration.
                // -------------------------------

            } else {
                alert("Erro ao criar pagamento: " + (data.error || "Erro desconhecido"));
            }
        } catch (error) {
            console.error("Payment error:", error);
            // Tenta mostrar uma mensagem mais útil se for erro de parse ou conexão
            alert("Erro ao conectar com o servidor. Verifique se todos os campos estão preenchidos corretamente.");
        } finally {
            setLoading(false);
        }
    };

    const copyPix = () => {
        if (pixData?.qr_code) {
            navigator.clipboard.writeText(pixData.qr_code);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    if (!plan) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Garantir {plan.title}</DialogTitle>
                    <DialogDescription>
                        {step === "form" && "Preencha seus dados para gerar o PIX."}
                        {step === "pix" && "Escaneie o QR Code ou copie a chave PIX."}
                        {step === "success" && "Pagamento confirmado! Acesso liberado."}
                    </DialogDescription>
                </DialogHeader>

                {step === "form" && (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <Label htmlFor="name">Nome Completo</Label>
                            <Input id="name" name="name" required value={formData.name} onChange={handleInputChange} placeholder="Seu Nome" />
                        </div>
                        <div>
                            <Label htmlFor="email">E-mail</Label>
                            <Input id="email" name="email" type="email" required value={formData.email} onChange={handleInputChange} placeholder="seu@email.com" />
                        </div>
                        <div>
                            <Label htmlFor="phone">Celular</Label>
                            <Input id="phone" name="phone" required value={formData.phone} onChange={handleInputChange} placeholder="(11) 99999-9999" />
                        </div>

                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Gerar PIX"}
                        </Button>
                    </form>
                )}

                {step === "pix" && pixData && (
                    <div className="flex flex-col items-center space-y-4">
                        <div className="relative w-64 h-64 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                            {/* Backend might return full Base64 string or just the data */}
                            {pixData.qr_code_base64 && (
                                <img
                                    src={pixData.qr_code_base64.startsWith('data:image') ? pixData.qr_code_base64 : `data:image/png;base64,${pixData.qr_code_base64}`}
                                    alt="QR Code PIX"
                                    className="w-full h-full object-contain"
                                />
                            )}
                        </div>

                        <div className="w-full">
                            <Label className="mb-2 block text-center">Ou copie e cole o código abaixo:</Label>
                            <div className="flex space-x-2">
                                <Input readOnly value={pixData.qr_code} className="font-mono text-xs" />
                                <Button size="icon" variant="outline" onClick={copyPix}>
                                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                </Button>
                            </div>
                        </div>

                        <p className="text-sm text-center text-muted-foreground">
                            Aguardando pagamento... Assim que confirmado, o acesso ao grupo VIP será enviado no seu e-mail.
                        </p>
                    </div>
                )}

                {step === "success" && (
                    <div className="flex flex-col items-center justify-center py-6 text-center">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                            <Check className="w-8 h-8 text-green-600" />
                        </div>
                        <h3 className="text-xl font-semibold text-green-700 mb-2">Pagamento Concluído!</h3>
                        <p className="text-muted-foreground mb-6">Link enviado no seu e-mail.</p>
                        <Button className="w-full" onClick={onClose}>Acessar Área de Membros</Button>
                    </div>
                )}
            </DialogContent>
        </Dialog>
    );
}
