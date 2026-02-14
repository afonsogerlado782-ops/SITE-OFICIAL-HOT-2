
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import { Check, ArrowRight, Gift, Clock } from "lucide-react";
import { Link } from "react-router-dom";

export const LeadCaptureForm = () => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim() || !name.trim()) {
      toast({
        title: "Erro",
        description: "Por favor, preencha todos os campos.",
        variant: "destructive",
      });
      return;
    }
    
    if (!email.includes("@") || !email.includes(".")) {
      toast({
        title: "Erro",
        description: "Por favor, insira um email válido.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log("Form submitted:", { name, email });
      setIsSubmitting(false);
      setIsSubscribed(true);
      
      toast({
        title: "Sucesso!",
        description: "Recebemos seu cadastro. Seu cupom de 10% OFF foi enviado para seu email!",
      });
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setEmail("");
        setName("");
        setIsSubscribed(false);
      }, 3000);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 max-w-md mx-auto"
    >
      <div className="absolute -top-4 -right-4">
        <div className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider animate-pulse">
          Oferta Limitada
        </div>
      </div>
      
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-2 flex items-center justify-center">
          <Gift className="w-5 h-5 mr-2 text-primary" />
          EXCLUSIVO: 10% DE DESCONTO
        </h3>
        <p className="text-gray-600">
          Cadastre-se agora e receba um cupom de 10% para sua primeira assinatura.
          <span className="text-red-500 font-medium block mt-1">Oferta válida por tempo limitado!</span>
        </p>
      </div>
      
      <div className="flex items-center gap-1 justify-center text-amber-500 mb-4">
        <Clock className="w-4 h-4" />
        <span className="text-sm font-medium">Aproveite, restam poucas horas!</span>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type="text"
            placeholder="Seu Nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            disabled={isSubmitting || isSubscribed}
          />
        </div>
        <div>
          <input
            type="email"
            placeholder="Seu Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            disabled={isSubmitting || isSubscribed}
          />
        </div>
        <Button
          type="submit"
          className={`w-full py-5 text-lg ${
            isSubscribed 
              ? "bg-green-500 hover:bg-green-600" 
              : "bg-primary hover:bg-primary/90"
          }`}
          disabled={isSubmitting || isSubscribed}
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Processando...
            </span>
          ) : isSubscribed ? (
            <span className="flex items-center gap-2">
              <Check className="w-5 h-5" />
              Cadastrado com Sucesso!
            </span>
          ) : (
            <span className="flex items-center gap-2">
              Quero Ganhar 10% OFF
              <ArrowRight className="w-5 h-5" />
            </span>
          )}
        </Button>
      </form>
      
      <div className="mt-4 text-center text-sm text-gray-500">
        Fique tranquilo, não enviamos spam e você pode cancelar a qualquer momento.
      </div>
      
      <div className="mt-4 bg-gray-50 p-3 rounded-lg border border-gray-100">
        <div className="flex items-start gap-2">
          <div className="text-primary mt-1">
            <Check className="w-4 h-4" />
          </div>
          <p className="text-sm text-gray-600">
            <strong>Bônus exclusivo:</strong> Ao se cadastrar agora, você também ganha acesso a conteúdos premium por 7 dias!
          </p>
        </div>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-100 text-center">
        <p className="text-sm">
          <span className="text-gray-500">Quer acesso completo?</span>{" "}
          <Link to="/cadastro" className="text-primary font-medium hover:underline">
            Criar conta completa
          </Link>
        </p>
      </div>
    </motion.div>
  );
};
