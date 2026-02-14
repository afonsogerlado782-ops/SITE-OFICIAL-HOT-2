
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Check, Users, CreditCard, Calendar, ShieldCheck, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { PricingComparison } from "@/components/PricingComparison";
import { motion } from "framer-motion";
import { FAQ } from "@/components/FAQ";

const Plans = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-black to-gray-900">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-block bg-primary/20 text-primary px-4 py-1 rounded-full text-sm font-medium mb-4">
            Economize até 30% na assinatura anual
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Escolha o Plano Perfeito para Você</h1>
          <p className="text-lg text-white/70">
            Acesso ilimitado aos melhores filmes e séries. Cancele quando quiser.
          </p>
          <div className="flex items-center justify-center gap-2 mt-4 text-white/60">
            <Clock className="w-4 h-4" />
            <span className="text-sm">7 dias de teste grátis em todos os planos</span>
          </div>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Basic Plan */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative rounded-xl overflow-hidden border border-white/10 bg-black/40 backdrop-blur-sm"
          >
            <div className="p-6">
              <h3 className="text-xl font-medium text-white mb-2">Básico</h3>
              <div className="flex items-end gap-1 mb-4">
                <span className="text-3xl font-bold text-white">R$19,90</span>
                <span className="text-white/60 mb-1">/mês</span>
              </div>
              <ul className="space-y-3 mt-6">
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-white/80">HD (720p)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-white/80">Assista em 1 dispositivo</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-white/80">Filmes e séries</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-white/80">Cancele quando quiser</span>
                </li>
              </ul>
            </div>
            <div className="p-6 pt-0">
              <Link to="/cadastro">
                <Button variant="outline" className="w-full">
                  Comece agora
                </Button>
              </Link>
            </div>
          </motion.div>
          
          {/* Premium Plan - Highlighted */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative rounded-xl overflow-hidden border-2 border-primary bg-black/60 backdrop-blur-sm transform md:scale-105 md:-translate-y-2 shadow-lg shadow-primary/20"
          >
            <div className="bg-primary text-white text-center py-1 text-sm font-medium">
              MAIS POPULAR
            </div>
            <div className="p-6">
              <h3 className="text-xl font-medium text-white mb-2">Premium</h3>
              <div className="flex items-end gap-1 mb-4">
                <span className="text-3xl font-bold text-white">R$29,90</span>
                <span className="text-white/60 mb-1">/mês</span>
              </div>
              <ul className="space-y-3 mt-6">
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-white/80">4K Ultra HD</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-white/80">Assista em 4 dispositivos</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-white/80">Filmes e séries exclusivos</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-white/80">Downloads para assistir offline</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-white/80">Sem anúncios</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-white/80">Cancele quando quiser</span>
                </li>
              </ul>
            </div>
            <div className="p-6 pt-0">
              <Link to="/cadastro">
                <Button className="w-full">
                  Escolher Premium
                </Button>
              </Link>
            </div>
          </motion.div>
          
          {/* Family Plan */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="relative rounded-xl overflow-hidden border border-white/10 bg-black/40 backdrop-blur-sm"
          >
            <div className="p-6">
              <h3 className="text-xl font-medium text-white mb-2">Família</h3>
              <div className="flex items-end gap-1 mb-4">
                <span className="text-3xl font-bold text-white">R$39,90</span>
                <span className="text-white/60 mb-1">/mês</span>
              </div>
              <ul className="space-y-3 mt-6">
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-white/80">4K Ultra HD</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-white/80">Assista em 6 dispositivos</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-white/80">Todos os filmes e séries</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-white/80">Downloads ilimitados</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-white/80">Perfis para crianças</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <span className="text-white/80">Cancele quando quiser</span>
                </li>
              </ul>
            </div>
            <div className="p-6 pt-0">
              <Link to="/cadastro">
                <Button variant="outline" className="w-full">
                  Escolher Família
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
        
        <div className="mt-16 max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">Compare todos os recursos</h2>
          <PricingComparison />
        </div>
        
        <div className="mt-20 max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-3 gap-6 text-center mb-12"
          >
            <div className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-lg p-6">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-white font-medium mb-2">Teste Grátis</h3>
              <p className="text-white/70 text-sm">7 dias de acesso completo sem custo. Cancele quando quiser.</p>
            </div>
            
            <div className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-lg p-6">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-white font-medium mb-2">Pagamento Seguro</h3>
              <p className="text-white/70 text-sm">Diversas formas de pagamento com proteção total dos dados.</p>
            </div>
            
            <div className="bg-black/30 backdrop-blur-sm border border-white/10 rounded-lg p-6">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ShieldCheck className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-white font-medium mb-2">Garantia</h3>
              <p className="text-white/70 text-sm">30 dias de garantia de satisfação ou devolvemos seu dinheiro.</p>
            </div>
          </motion.div>
        </div>
        
        <div className="mt-16 max-w-3xl mx-auto">
          <FAQ />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-16 bg-gradient-to-r from-primary/30 to-primary/10 p-8 rounded-2xl text-center max-w-4xl mx-auto"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Pronto para começar?</h2>
          <p className="text-white/70 mb-8">Junte-se a milhares de clientes satisfeitos. Cancele quando quiser.</p>
          <Link to="/cadastro">
            <Button size="lg" className="px-8 py-6">
              <Users className="w-5 h-5 mr-2" /> Criar Minha Conta
            </Button>
          </Link>
        </motion.div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Plans;
