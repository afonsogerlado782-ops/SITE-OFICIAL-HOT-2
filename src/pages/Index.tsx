
import { useState } from "react";
import { motion } from "framer-motion";
import { Carousel } from "@/components/Carousel";
import { Reviews } from "@/components/Reviews";
import { FAQ } from "@/components/FAQ";
import { Button } from "@/components/ui/button";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { Heart, Play, Shield, Users, Star, Clock, Check, Gem, MessageCircle } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { useAuth } from "@/hooks/useAuth";
import { features, stats, plans } from "@/data/homePageData";
import { HeroSection } from "@/components/HeroSection";
import { SocialProofBanner } from "@/components/SocialProofBanner";
import { MarqueeBanner } from "@/components/MarqueeBanner";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";
import { LoadingButton } from "@/components/LoadingButton";


const Index = () => {
  const { isLoggedIn, currentUser } = useAuth();
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgress />
      <Header />
      
      {/* WhatsApp Support Button - Improved with pulse effect */}
      <motion.a
        href="https://wa.me/5538992546668"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-green-500 text-white px-6 py-3.5 rounded-full shadow-xl hover:bg-green-600 transition-all duration-300 border border-white/20 backdrop-blur-sm hover:shadow-green-500/20"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ 
          scale: 1.05, 
          boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
          y: -2 
        }}
        whileTap={{ scale: 0.95 }}
      >
        <svg
          className="w-6 h-6 fill-current animate-pulse"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span className="font-medium tracking-wide">Fale Conosco</span>
        <div className="absolute inset-0 bg-green-400 opacity-20 rounded-full animate-ping" />
      </motion.a>

      {/* Note: StickyCTA removed from here */}

      <HeroSection />

      {/* Carousel Section - Images and Videos */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-white"
            >
              <h2 className="text-4xl font-bold mb-4">Veja o Que Te Espera</h2>
              <p className="text-xl opacity-80 max-w-2xl mx-auto">
                Uma pequena amostra do conteúdo exclusivo que você terá acesso
              </p>
            </motion.div>
          </div>
          <Carousel />
        </div>
      </section>

      <SocialProofBanner />
      <MarqueeBanner />

      {/* Stats Section - Enhanced */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center text-white p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50 hover:bg-card/70 transition-smooth"
              >
                <motion.div 
                  className="text-3xl font-bold mb-2 bg-gradient-primary bg-clip-text text-transparent"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {stat.value}
                </motion.div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Capture Form - NEW */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-bold mb-4">Garanta Seu Desconto Exclusivo</h2>
              <p className="text-xl text-gray-600">
                Cadastre-se para receber ofertas especiais e fique por dentro de todas as novidades.
              </p>
            </motion.div>
          </div>
          <LeadCaptureForm />
        </div>
      </section>

      {/* Features Section - Enhanced */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)"
                }}
                onHoverStart={() => setHovered(index)}
                onHoverEnd={() => setHovered(null)}
                className="p-6 rounded-2xl bg-gray-50 hover:bg-white transition-all duration-300 hover:shadow-xl"
              >
                <motion.div 
                  className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4"
                  animate={{
                    scale: hovered === index ? 1.1 : 1
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <feature.icon className="w-6 h-6" />
                </motion.div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hot Offer Section com melhorias */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-pink-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzBoLTJWMTBoMnYyMHptLTIgMEgxNHYyaDIwdi0yem0wLTJWMTBoMnYxOGgtMnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-10" />
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center relative z-10"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <Gem className="w-8 h-8" />
              </motion.div>
              <h2 className="text-3xl font-bold">Oferta Imperdível</h2>
            </div>
            <motion.p 
              className="text-xl mb-2"
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              🔥 Última chance! Preços especiais por tempo limitado
            </motion.p>
            <div className="flex items-center justify-center gap-2">
              <Clock className="w-5 h-5" />
              <p className="text-lg">Promoção termina em breve!</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-bold mb-4">Escolha Seu Plano</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Comece agora mesmo com nossa garantia exclusiva de 7 dias. 
                Se não gostar, devolvemos seu dinheiro na hora!
              </p>
            </motion.div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`relative rounded-2xl bg-white p-8 shadow-xl ${
                  plan.popular ? "border-2 border-primary" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-white px-6 py-2 rounded-full text-sm font-medium animate-pulse">
                      Mais Popular 🔥
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.title}</h3>
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <span className="text-3xl font-bold">R$</span>
                    <span className="text-5xl font-bold text-primary">{plan.price}</span>
                  </div>
                  <div className="flex flex-col gap-1 items-center">
                    <span className="text-gray-500 line-through">De R${plan.original}</span>
                    <motion.div
                      initial={{ scale: 1 }}
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-green-600 font-semibold"
                    >
                      Economia de R${plan.save}
                    </motion.div>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-2 text-gray-700"
                    >
                      <span>{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                <LoadingButton
                  variant={plan.popular ? "premium" : "default"}
                  size="xl"
                  className="w-full"
                  href={plan.link}
                  loadingText="Redirecionando..."
                >
                  {plan.popular ? (
                    <span className="flex flex-col items-center gap-1">
                      <span className="font-bold">Garantir Acesso Vitalício</span>
                      <span className="text-sm font-normal opacity-90">
                        Apenas hoje por R${plan.price}
                      </span>
                    </span>
                  ) : (
                    <span className="flex flex-col items-center gap-1">
                      <span className="font-bold">Começar Agora</span>
                      <span className="text-sm font-normal opacity-90">
                        Acesso Imediato
                      </span>
                    </span>
                  )}
                </LoadingButton>

                {plan.popular && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-4 space-y-2 text-center"
                  >
                    <div className="flex items-center justify-center gap-2 text-green-600">
                      <span className="inline-block animate-bounce">⚡</span>
                      <p className="font-medium">
                        Últimas vagas disponíveis!
                      </p>
                    </div>
                    <p className="text-sm text-gray-500">
                      🔒 Pagamento 100% seguro e criptografado
                    </p>
                    <p className="text-sm text-primary font-medium">
                      ✨ Bônus exclusivos incluídos
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Section Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto mt-16 p-8 rounded-2xl bg-gradient-to-r from-primary/90 to-primary text-white text-center"
        >
          <h3 className="text-2xl font-bold mb-4">
            🎁 Bônus Especial por Tempo Limitado
          </h3>
          <p className="text-lg mb-2">
            Garanta agora e receba acesso completo aos pacotes especiais!
          </p>
        </motion.div>
      </section>

      {/* Reviews Section - NEW */}
      <section className="py-16 bg-gradient-to-b from-gray-100 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-bold mb-4">O Que Dizem Nossos Assinantes</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Veja as experiências de pessoas reais que já têm acesso ao nosso conteúdo premium
              </p>
            </motion.div>
          </div>
          <Reviews />
        </div>
      </section>

      {/* FAQ Section - NEW */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-bold mb-4">Perguntas Frequentes</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Ainda tem dúvidas? Encontre respostas para as perguntas mais comuns
              </p>
            </motion.div>
          </div>
          <FAQ />
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/90 to-primary text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              <h2 className="text-4xl md:text-5xl font-bold">Pronto Para Acessar?</h2>
              <p className="text-xl opacity-90">
                Não perca mais tempo! Junte-se aos milhares de assinantes satisfeitos e comece a assistir agora mesmo.
              </p>
              <LoadingButton 
                variant="premium"
                size="xl"
                className="bg-white text-primary hover:bg-white/90 font-bold shadow-2xl"
                href="/register"
                loadingText="Redirecionando..."
              >
                Garantir Acesso VIP Agora
              </LoadingButton>
              <p className="text-white/80">
                Acesso imediato após a confirmação do pagamento
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
      <BackToTop />
    </div>
  );
};

export default Index;
