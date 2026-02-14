
import React, { useEffect, useState } from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Gem, X, Clock, Gift, Check, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "@/hooks/use-toast";
import { CountdownTimer } from "./CountdownTimer";

// Array de ofertas alternativas para mostrar se o usuário recusar a primeira
const ALTERNATIVE_OFFERS = [
  {
    title: "ÚLTIMA CHANCE!",
    discount: "30% OFF",
    description: "Ok, esta é sua última chance de aproveitar nosso desconto exclusivo!"
  },
  {
    title: "ESPERE! NÃO VÁ EMBORA",
    discount: "FRETE GRÁTIS",
    description: "Que tal frete grátis? É nossa oferta final para você hoje!"
  }
];

interface ExitPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExitPopup = ({ isOpen, onClose }: ExitPopupProps) => {
  const [countdown, setCountdown] = useState(15); // 15-second countdown
  const [hasInteracted, setHasInteracted] = useState(false);
  const [offerIndex, setOfferIndex] = useState(-1); // -1 significa oferta principal, 0+ são alternativas
  const [showSuccessState, setShowSuccessState] = useState(false);
  const [visitsBeforeShow, setVisitsBeforeShow] = useState(() => {
    return localStorage.getItem('exitIntentVisitsCount') 
      ? Number(localStorage.getItem('exitIntentVisitsCount')) 
      : 0;
  });
  
  // Log quando o estado do popup muda para depuração
  useEffect(() => {
    console.log("Exit popup state changed:", isOpen);
    
    // Se o popup abrir, registrar e resetar o estado de interação
    if (isOpen) {
      console.log("Exit popup opened - user attempting to leave site");
      setHasInteracted(false);
      setCountdown(15);
      setOfferIndex(-1);
      setShowSuccessState(false);
      
      // Incrementar contador de visitas
      const newCount = visitsBeforeShow + 1;
      setVisitsBeforeShow(newCount);
      localStorage.setItem('exitIntentVisitsCount', String(newCount));
      
      // Rastrear evento de abertura (simulado)
      console.log("Analytics: Exit intent popup shown", {
        visitsCount: newCount,
        timestamp: new Date().toISOString(),
        referrer: document.referrer,
        path: window.location.pathname
      });
    }
  }, [isOpen, visitsBeforeShow]);
  
  // Lidar com a expiração do tempo
  const handleTimeExpired = () => {
    if (!hasInteracted) {
      // Mostrar um toast quando a contagem regressiva terminar
      toast({
        title: "Oferta expirando!",
        description: "Não perca essa oportunidade exclusiva!",
        variant: "destructive"
      });
      
      // Rastrear evento expirado (simulado)
      console.log("Analytics: Exit intent offer expired without interaction");
    }
  };
  
  // Manipulador de clique com rastreamento de interação
  const handleOfferClick = () => {
    setHasInteracted(true);
    setShowSuccessState(true);
    
    // Registrar conversão em analytics (simulado)
    console.log("Exit intent conversion recorded", {
      offerIndex: offerIndex,
      offerType: offerIndex === -1 ? "primary" : "alternative",
      timestamp: new Date().toISOString()
    });
    
    // Mostrar toast de sucesso
    toast({
      title: "Redirecionando para pagamento",
      description: "Preparando seu desconto especial..."
    });
    
    // Atraso de redirecionamento para permitir que o usuário veja o estado de sucesso
    setTimeout(() => {
      // Redirecionar para página de pagamento
      window.location.href = "https://pay.sunize.com.br/fVgonMQo";
    }, 1500);
  };
  
  // Lidar com o fechamento ou recusa
  const handleClose = () => {
    setHasInteracted(true);
    
    // Se já mostrou todas as ofertas alternativas ou não há alternativas, fechar
    if (offerIndex >= ALTERNATIVE_OFFERS.length - 1) {
      // Rastrear fechamento final (simulado)
      console.log("Analytics: Exit intent final close", { 
        totalOffersShown: offerIndex + 2 // +2 porque começamos em -1 e por causa do índice de base 0
      });
      
      onClose();
      
      // Mostrar um toast de acompanhamento
      setTimeout(() => {
        toast({
          title: "Ainda pensando?",
          description: "A oferta ainda está disponível por tempo limitado!"
        });
      }, 2000);
      
      return;
    }
    
    // Caso contrário, mostre a próxima oferta alternativa
    setOfferIndex(prev => prev + 1);
    setCountdown(10); // Tempo reduzido para ofertas alternativas
    setHasInteracted(false);
    
    // Rastrear troca de oferta (simulado)
    console.log("Analytics: Exit intent offer changed", { 
      fromIndex: offerIndex, 
      toIndex: offerIndex + 1 
    });
  };

  // Determinar qual oferta mostrar
  const currentOffer = offerIndex === -1 
    ? { title: "OFERTA ESPECIAL DE DESPEDIDA", discount: "50% OFF", description: "Estamos oferecendo um super desconto para você não perder acesso ao conteúdo exclusivo mais cobiçado do momento!" }
    : ALTERNATIVE_OFFERS[offerIndex];

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-md border-primary/20 backdrop-blur-sm bg-black/95">
        {showSuccessState ? (
          // Estado de sucesso após clicar em aceitar
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-8 gap-4"
          >
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="bg-green-500/20 p-4 rounded-full"
            >
              <Check className="w-12 h-12 text-green-500" />
            </motion.div>
            <h2 className="text-2xl font-bold text-white text-center">Desconto Garantido!</h2>
            <p className="text-white/80 text-center">
              Estamos redirecionando você para finalizar seu pedido com desconto.
            </p>
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5 }}
              className="h-1 bg-gradient-to-r from-primary to-green-500 rounded-full mt-2"
            />
          </motion.div>
        ) : (
          // Estado normal do popup
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl sm:text-3xl text-center font-bold text-white">
                <motion.span 
                  className="bg-gradient-to-r from-primary via-pink-400 to-primary bg-clip-text text-transparent"
                  animate={{ 
                    scale: [1, 1.05, 1],
                  }}
                  transition={{ duration: 0.5, repeat: 3 }}
                >
                  {currentOffer.title}
                </motion.span>
              </DialogTitle>
              <DialogDescription className="text-center text-lg text-white/90">
                Não perca essa oportunidade exclusiva
              </DialogDescription>
            </DialogHeader>
            
            <div className="flex flex-col items-center gap-4 py-4">
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-center space-y-2"
              >
                <h3 className="text-xl font-bold text-white">
                  {currentOffer.discount}
                </h3>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-3xl font-bold text-primary">{currentOffer.discount}</span>
                  <div className="relative">
                    <span className="bg-primary/20 text-white px-3 py-1 rounded-full text-sm">
                      Apenas Hoje!
                    </span>
                  </div>
                </div>
              </motion.div>
              
              <p className="text-white/80 text-center">
                {currentOffer.description}
              </p>

              {countdown > 0 && !hasInteracted && (
                <CountdownTimer 
                  initialSeconds={countdown}
                  onComplete={handleTimeExpired}
                />
              )}

              <div className="bg-gradient-to-r from-pink-500/10 via-pink-500/20 to-pink-500/10 p-4 rounded-lg w-full text-center">
                <ul className="text-white space-y-2">
                  <li className="flex items-center gap-2 justify-center">
                    <Gift className="w-4 h-4 text-primary" /> Acesso vitalício garantido
                  </li>
                  <li className="flex items-center gap-2 justify-center">
                    <span>🔒</span> Pagamento 100% seguro
                  </li>
                  <li className="flex items-center gap-2 justify-center">
                    <span>🎁</span> Bônus exclusivos incluídos
                  </li>
                </ul>
              </div>
            </div>

            <DialogFooter className="flex flex-col gap-4 sm:gap-0">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full"
              >
                <Button 
                  className="w-full bg-primary hover:bg-primary/90 text-white py-6 text-lg relative overflow-hidden group shadow-xl shadow-primary/20"
                  onClick={handleOfferClick}
                >
                  <motion.span 
                    className="relative z-10 flex items-center gap-2"
                    animate={{
                      scale: [1, 1.02, 1],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Gem className="w-5 h-5" />
                    <span>Garantir Meu Desconto Agora</span>
                    <ArrowRight className="w-4 h-4 animate-pulse" />
                  </motion.span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                </Button>
              </motion.div>
              
              <button
                onClick={handleClose}
                className="text-white/70 hover:text-white text-sm mt-2 transition-colors"
              >
                {offerIndex >= ALTERNATIVE_OFFERS.length - 1 
                  ? "Não, quero perder essa oportunidade" 
                  : "Não estou interessado nesta oferta"}
              </button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};
