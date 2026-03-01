import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Play, Shield, Clock, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

export const HeroSection = ({ onCtaClick }: { onCtaClick: () => void }) => {
  return (
    <section className="relative min-h-[85vh] md:h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="object-cover w-full h-full"
          src="https://cdn.shopify.com/videos/c/o/v/47293994a53a4e42b1a9f2bf6f78b03b.mp4"
          poster="https://i.postimg.cc/7G5MbG4W/Captura-de-tela-2025-01-05-234247.png"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
            Conteúdo <span className="text-primary">Premium</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 font-light max-w-lg mx-auto">
            Acesso vitalício aos melhores conteúdos exclusivos
          </p>

          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white px-10 py-6 text-lg mt-4"
            onClick={onCtaClick}
          >
            <Play className="w-5 h-5 mr-2 fill-current" />
            🔥 Quero Entrar Agora
          </Button>

          <div className="flex flex-wrap justify-center gap-4 pt-4 text-sm text-white/60">
            {[
              { icon: Shield, text: "Pagamento Seguro" },
              { icon: Clock, text: "Acesso Imediato" },
              { icon: MessageCircle, text: "Suporte 24/7" }
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-1.5">
                <Icon className="w-4 h-4" /> {text}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
