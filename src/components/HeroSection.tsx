import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Gem, Shield, Clock, MessageCircle } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="object-cover w-full h-full scale-105 transform"
          src="https://cdn.shopify.com/videos/c/o/v/47293994a53a4e42b1a9f2bf6f78b03b.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70 backdrop-blur-sm" />
        <div className="absolute inset-0 opacity-30 mix-blend-overlay">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent animate-[pulse_4s_ease-in-out_infinite]" />
        </div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.8,
            delay: 0.5,
            ease: [0, 0.71, 0.2, 1.01]
          }}
          className="space-y-8"
        >
          <motion.div
            animate={{
              scale: [1, 1.02, 1],
              textShadow: ["0 0 10px rgba(255,255,255,0.5)", "0 0 20px rgba(255,255,255,0.3)", "0 0 10px rgba(255,255,255,0.5)"]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="space-y-4"
          >
            <h1 className="text-6xl md:text-8xl font-bold bg-gradient-hero bg-clip-text text-transparent drop-shadow-xl tracking-tighter">
              MATCH FLIX
            </h1>
            <h2 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-pink-200 to-white bg-clip-text text-transparent drop-shadow-xl">
              Conteúdo Premium
            </h2>
            <p className="text-2xl md:text-3xl text-white/90 font-light">
              Acesso vitalício aos <span className="font-semibold text-primary animate-pulse">melhores conteúdos</span>
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 text-lg text-white/80">
            {[
              "Mais de 10.000 fotos",
              "Conteúdo Exclusivo", 
              "Atualização Diária"
            ].map((text, index) => (
              <motion.div
                key={text}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + (index * 0.2) }}
                className="flex items-center gap-2 backdrop-blur-sm bg-white/5 px-4 py-2 rounded-full border border-white/10"
              >
                <Check className="w-5 h-5 text-primary" /> {text}
              </motion.div>
            ))}
          </div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block"
          >
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white px-12 py-8 text-xl relative overflow-hidden group shadow-elegant"
            >
              <motion.span 
                className="relative z-10 flex flex-col items-center gap-1"
                animate={{
                  scale: [1, 1.02, 1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="flex items-center gap-2">
                  <Gem className="w-6 h-6" />
                  <span>Garantir Meu Acesso VIP</span>
                </span>
                <span className="text-sm font-normal opacity-90">
                  50% OFF • Apenas Hoje
                </span>
              </motion.span>
              <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-white/20 to-primary/0 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary/0 via-white/30 to-primary/0 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="flex flex-wrap justify-center gap-6 mt-8"
          >
            {[
              { icon: Shield, text: "Pagamento Seguro" },
              { icon: Clock, text: "Acesso Imediato" },
              { icon: MessageCircle, text: "Suporte 24/7" }
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-white/70 backdrop-blur-sm bg-white/5 px-4 py-2 rounded-full border border-white/10">
                <Icon className="w-4 h-4" /> {text}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};