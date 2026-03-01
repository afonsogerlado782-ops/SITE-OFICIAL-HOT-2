
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Gem, X, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "@/hooks/use-toast";

import { PaymentModal } from "@/components/PaymentModal";

export const StickyCTA = () => {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const { isLoggedIn } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Default plan for StickyCTA (usually the popular one)
  const defaultPlan = {
    title: "Vitalício",
    type: "lifetime",
    price: "49,90"
  };


  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      // Mostrar o CTA depois que o usuário rolar 600px (reduzido de 800px)
      if (scrollPosition > 600 && !isLoggedIn && !dismissed) {
        setVisible(true);
      } else if (scrollPosition <= 600) {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLoggedIn, dismissed]);

  const handleDismiss = () => {
    setDismissed(true);
    setVisible(false);
    // Salvar preferência por 24 horas
    localStorage.setItem('ctaDismissed', (Date.now() + 86400000).toString());

    // Adicionar toast ao dispensar
    toast({
      title: "CTA ocultado",
      description: "Você não verá este aviso nas próximas 24 horas"
    });
  };

  // Verificar se o usuário já dispensou o CTA nas últimas 24 horas
  useEffect(() => {
    const dismissedUntil = localStorage.getItem('ctaDismissed');
    if (dismissedUntil && Number(dismissedUntil) > Date.now()) {
      setDismissed(true);
    } else if (dismissedUntil) {
      localStorage.removeItem('ctaDismissed');
    }
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 120 }}
      className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-primary/90 via-primary to-primary/80 py-4 shadow-lg z-50 border-t border-white/20"
    >
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 relative">
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleDismiss}
          className="absolute top-0 right-0 text-white/70 hover:text-white transition-colors p-1"
          aria-label="Fechar"
        >
          <X size={18} />
        </motion.button>

        <div className="flex items-center gap-3">
          <motion.div
            className="hidden sm:flex shine"
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          >
            <div className="bg-white/20 p-2 rounded-full">
              <Gem className="w-6 h-6 text-white" />
            </div>
          </motion.div>
          <div className="text-center sm:text-left">
            <h3 className="text-white font-bold text-shadow-sm">Acesso Premium</h3>
            <p className="text-white/90 text-sm">7 dias grátis • Cancele quando quiser</p>
          </div>
        </div>

        <Button
          className="bg-white text-primary hover:bg-white/90 px-6 py-2 sm:py-2.5 hover-glow shadow-lg group transition-all duration-300"
          size="sm"
          onClick={() => setIsModalOpen(true)}
        >
          Ver Planos
          <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>

      <PaymentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        plan={defaultPlan}
      />
    </motion.div>
  );
};
