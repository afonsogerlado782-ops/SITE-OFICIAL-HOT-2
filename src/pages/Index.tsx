import { motion } from "framer-motion";
import { Reviews } from "@/components/Reviews";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { useAuth } from "@/hooks/useAuth";
import { features, plans } from "@/data/homePageData";
import { HeroSection } from "@/components/HeroSection";
import { LoadingButton } from "@/components/LoadingButton";
import { Carousel } from "@/components/Carousel";

const Index = () => {
  const { isLoggedIn } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <HeroSection />

      {/* Carousel - Prévias das Modelos */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-center mb-6">Conteúdo Exclusivo</h2>
          <Carousel />
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-5 rounded-xl bg-card border border-border/50 text-center"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-semibold text-sm md:text-base mb-1">{feature.title}</h3>
                <p className="text-muted-foreground text-xs md:text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Escolha Seu Plano</h2>
            <p className="text-muted-foreground max-w-md mx-auto text-sm md:text-base">
              Garantia de 7 dias. Não gostou? Devolvemos seu dinheiro.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`relative rounded-xl bg-card p-6 border ${
                  plan.popular ? "border-primary shadow-elegant" : "border-border/50"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-medium">
                      Mais Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6 pt-2">
                  <h3 className="text-lg font-bold mb-2">{plan.title}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-sm text-muted-foreground">R$</span>
                    <span className="text-3xl font-bold text-primary">{plan.price}</span>
                  </div>
                  <span className="text-xs text-muted-foreground line-through">R${plan.original}</span>
                </div>

                <ul className="space-y-2.5 mb-6 text-sm">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="text-muted-foreground">{feature}</li>
                  ))}
                </ul>

                <LoadingButton
                  variant={plan.popular ? "premium" : "default"}
                  className="w-full"
                  href={plan.link}
                  loadingText="Redirecionando..."
                >
                  {plan.popular ? "Garantir Acesso" : "Começar Agora"}
                </LoadingButton>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">O Que Dizem Nossos Assinantes</h2>
          <Reviews />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Perguntas Frequentes</h2>
          <FAQ />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center max-w-lg">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Pronto Para Acessar?</h2>
          <p className="opacity-90 mb-6 text-sm md:text-base">
            Junte-se aos milhares de assinantes satisfeitos.
          </p>
          <LoadingButton 
            variant="premium"
            className="bg-white text-primary hover:bg-white/90"
            href="/cadastro"
            loadingText="Redirecionando..."
          >
            Garantir Acesso VIP
          </LoadingButton>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
