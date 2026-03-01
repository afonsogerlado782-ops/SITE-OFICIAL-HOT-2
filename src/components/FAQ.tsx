
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { HelpCircle, Check, PlusCircle, MinusCircle, ThumbsUp, Search, Globe, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

// Portuguese FAQ items
const ptFaqItems = [
  {
    question: "🔥 Como funciona o período de teste grátis?",
    answer: "Você escolhe um plano para iniciar seu período de teste. A assinatura é realizada para garantir seu acesso, mas fique tranquilo: durante os 7 dias de garantia, você pode solicitar o cancelamento e reembolso total se não estiver 100% satisfeito. O link de acesso exclusivo chega no seu E-mail e WhatsApp, desbloqueando todo o conteúdo via Telegram. Simples e seguro."
  },
  {
    question: "🔒 Minha privacidade e segurança estão garantidas?",
    answer: "Totalmente blindado. Utilizamos criptografia de ponta e protocolos avançados de proteção de dados. Seus dados são protegidos com os mais altos padrões de segurança digital. Nada é compartilhado. Nada é exposto. Você tem controle total — inclusive pode solicitar exclusão a qualquer momento. Sua experiência é premium. Sua segurança também."
  },
  {
    question: "🎬 O conteúdo realmente vale a pena?",
    answer: "Nossa biblioteca não é comum. Ela é viciante. Milhares de filmes e séries exclusivas, lançamentos recentes, clássicos consagrados e produções que você não encontra em qualquer lugar. Atualizamos semanalmente. Sempre tem algo novo esperando por você. Tudo com áudio e legendas em português. Qualidade máxima. Zero enrolação."
  },
  {
    question: "⚡ É fácil de usar?",
    answer: "Extremamente simples. A plataforma foi desenhada para você entrar e assistir — sem complicação. Interface intuitiva, rápida e elegante. Crie perfis personalizados, receba recomendações inteligentes e assista em segundos. Zero frustração. Só entretenimento."
  },
  {
    question: "📱 Posso assistir em todos os meus dispositivos?",
    answer: "Sim — e sem limitações chatas. Acesse em até 4 dispositivos simultaneamente (dependendo do plano). TVs, smartphones, tablets, computadores, Xbox, PlayStation, Android, iOS, Smart TVs e navegador. Comece no celular. Continue na TV. Termine no notebook. Sem interrupções."
  },
  {
    question: "💸 E se eu não gostar do serviço?",
    answer: "Simples: você não perde nada. Se em até 30 dias não estiver satisfeito, devolvemos 100% do seu dinheiro. Sem burocracia. Sem multa. Sem estresse. Você só continua se realmente amar a experiência."
  }
];

// English FAQ items
const enFaqItems = [
  {
    question: "How does the free trial period work?",
    answer: "All new subscribers receive 7 days of free access to all premium content. There are no charges during this period and you can cancel at any time without commitment."
  },
  {
    question: "Is my privacy and security guaranteed?",
    answer: "Absolutely! We use end-to-end encryption and follow the strictest data protection standards. Your personal data is never shared with third parties and you can request its deletion at any time."
  },
  {
    question: "Is the content worth it?",
    answer: "Our library contains thousands of exclusive movies and series, including recent releases and classics. We update the catalog weekly with new high-quality content, all with subtitles and audio in multiple languages."
  },
  {
    question: "Is it easy to use?",
    answer: "Our platform was designed to be intuitive and user-friendly. You can watch on any device, create personalized profiles for the whole family, and receive recommendations based on your interests."
  },
  {
    question: "Can I watch on all my devices?",
    answer: "Yes! You can access on up to 4 devices simultaneously (depending on the chosen plan), including TVs, smartphones, tablets, and computers. Our platform is compatible with Android, iOS, Smart TVs, Xbox, PlayStation, and web browsers."
  },
  {
    question: "What if I don't like the service?",
    answer: "We offer a satisfaction guarantee. If you're not satisfied within the first 30 days, we'll refund your money in full. Additionally, you can cancel your subscription at any time without fees or penalties."
  }
];

// Spanish FAQ items
const esFaqItems = [
  {
    question: "¿Cómo funciona el período de prueba gratuito?",
    answer: "Todos los nuevos suscriptores reciben 7 días de acceso gratuito a todo el contenido premium. No hay cargos durante este período y puedes cancelar en cualquier momento sin compromiso."
  },
  {
    question: "¿Están garantizadas mi privacidad y seguridad?",
    answer: "¡Absolutamente! Utilizamos cifrado de extremo a extremo y seguimos los estándares más estrictos de protección de datos. Tus datos personales nunca se comparten con terceros y puedes solicitar su eliminación en cualquier momento."
  },
  {
    question: "¿Vale la pena el contenido?",
    answer: "Nuestra biblioteca contiene miles de películas y series exclusivas, incluyendo estrenos recientes y clásicos. Actualizamos el catálogo semanalmente con nuevo contenido de alta calidad, todo con subtítulos y audio en español."
  },
  {
    question: "¿Es fácil de usar?",
    answer: "Nuestra plataforma fue diseñada para ser intuitiva y amigable. Puedes ver en cualquier dispositivo, crear perfiles personalizados para toda la familia y recibir recomendaciones basadas en tus intereses."
  },
  {
    question: "¿Puedo ver en todos mis dispositivos?",
    answer: "¡Sí! Puedes acceder en hasta 4 dispositivos simultáneamente (dependiendo del plan elegido), incluyendo televisores, smartphones, tablets y computadoras. Nuestra plataforma es compatible con Android, iOS, Smart TVs, Xbox, PlayStation y navegadores web."
  },
  {
    question: "¿Y si no me gusta el servicio?",
    answer: "Ofrecemos garantía de satisfacción. Si no estás satisfecho en los primeros 30 días, te devolveremos tu dinero íntegramente. Además, puedes cancelar tu suscripción en cualquier momento sin cargos ni penalizaciones."
  }
];

export const FAQ = () => {
  const [openState, setOpenState] = useState<string | null>("item-0");
  const [showAll, setShowAll] = useState(false);
  const [likedAnswers, setLikedAnswers] = useState<Record<number, boolean>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [language, setLanguage] = useState("pt-BR");
  const [faqItems, setFaqItems] = useState(ptFaqItems);
  const [feedbackSubmitted, setFeedbackSubmitted] = useState<Record<number, boolean>>({});
  const [helpfulCount, setHelpfulCount] = useState<Record<number, number>>({});

  // Update FAQ items when language changes
  useEffect(() => {
    switch (language) {
      case "en":
        setFaqItems(enFaqItems);
        break;
      case "es":
        setFaqItems(esFaqItems);
        break;
      default:
        setFaqItems(ptFaqItems);
        break;
    }
    // Reset open state when language changes
    setOpenState("item-0");
  }, [language]);

  // Filter FAQ items based on search query
  const filteredItems = searchQuery.trim() === ""
    ? faqItems
    : faqItems.filter(item =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const displayedItems = showAll ? filteredItems : filteredItems.slice(0, 4);

  const handleLike = (index: number) => {
    if (!feedbackSubmitted[index]) {
      setLikedAnswers(prev => ({
        ...prev,
        [index]: !prev[index]
      }));

      setHelpfulCount(prev => ({
        ...prev,
        [index]: (prev[index] || 0) + 1
      }));

      setFeedbackSubmitted(prev => ({
        ...prev,
        [index]: true
      }));
    }
  };

  const getLanguageLabel = () => {
    switch (language) {
      case "en": return "English";
      case "es": return "Español";
      default: return "Português";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="bg-neutral-900 rounded-xl p-8 shadow-xl border border-neutral-800 text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        className="flex items-center gap-3 mb-8"
      >
        <div className="bg-primary/10 p-3 rounded-full">
          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 0.9, 1]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          >
            <HelpCircle className="text-primary w-6 h-6" />
          </motion.div>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">
            {language === "en" ? "Frequently Asked Questions" :
              language === "es" ? "Preguntas Frecuentes" :
                "Perguntas Frequentes"}
          </h2>
          <p className="text-gray-400 text-sm">
            {language === "en" ? "Answers to the most common questions about our service" :
              language === "es" ? "Respuestas a las preguntas más comunes sobre nuestro servicio" :
                "Respostas para as dúvidas mais comuns sobre nosso serviço"}
          </p>
        </div>
      </motion.div>

      {/* Language and Search Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8 space-y-4"
      >
        {/* Language Selector */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex items-center gap-2 bg-neutral-800 p-2 rounded-lg border border-neutral-700">
            <Globe className="h-4 w-4 text-gray-300" />
            <ToggleGroup type="single" value={language} onValueChange={(value) => value && setLanguage(value)}>
              <ToggleGroupItem value="pt-BR" aria-label="Português">
                🇧🇷 PT
              </ToggleGroupItem>
              <ToggleGroupItem value="en" aria-label="English">
                🇺🇸 EN
              </ToggleGroupItem>
              <ToggleGroupItem value="es" aria-label="Español">
                🇪🇸 ES
              </ToggleGroupItem>
            </ToggleGroup>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="search"
              placeholder={language === "en" ? "Search questions..." :
                language === "es" ? "Buscar preguntas..." :
                  "Buscar perguntas..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-10 py-2 w-full bg-neutral-950 border-neutral-700 text-white placeholder:text-neutral-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X className="h-4 w-4 text-gray-400 hover:text-gray-300" />
              </button>
            )}
          </div>
        </div>

        {/* Search Results Summary */}
        {searchQuery && (
          <div className="text-sm text-gray-400">
            {filteredItems.length === 0 ? (
              <p className="text-center py-2">
                {language === "en" ? "No results found for" :
                  language === "es" ? "No se encontraron resultados para" :
                    "Nenhum resultado encontrado para"} "{searchQuery}"
              </p>
            ) : (
              <p className="text-center py-2">
                {language === "en" ? "Found" :
                  language === "es" ? "Se encontraron" :
                    "Encontrados"} {filteredItems.length} {language === "en" ? "results for" :
                      language === "es" ? "resultados para" :
                        "resultados para"} "{searchQuery}"
              </p>
            )}
          </div>
        )}
      </motion.div>

      {/* FAQ Accordion */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="space-y-4"
      >
        {filteredItems.length > 0 ? (
          <Accordion
            type="single"
            collapsible
            className="w-full"
            value={openState}
            onValueChange={setOpenState}
          >
            {displayedItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-hover"
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="border border-neutral-800 rounded-lg mb-4 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <AccordionTrigger
                    className="px-6 py-4 bg-neutral-900 text-left text-white hover:text-primary transition-colors hover:no-underline group"
                  >
                    <div className="flex items-center gap-2">
                      {openState === `item-${index}` ? (
                        <MinusCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      ) : (
                        <PlusCircle className="h-5 w-5 text-gray-400 flex-shrink-0 group-hover:text-primary transition-colors" />
                      )}
                      <span className="font-medium">{item.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 py-4 text-gray-300 bg-neutral-950">
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="border-l-4 border-primary/20 pl-4"
                    >
                      <div className="prose prose-sm prose-invert max-w-none">
                        {item.answer}
                      </div>

                      <div className="flex justify-between items-center mt-4">
                        <span className="text-xs text-gray-400">
                          {helpfulCount[index] ? (
                            <>
                              <span className="font-medium text-primary">{helpfulCount[index]}</span> {language === "en" ? "people found this helpful" :
                                language === "es" ? "personas encontraron esto útil" :
                                  "pessoas acharam isso útil"}
                            </>
                          ) : ""}
                        </span>
                        <button
                          onClick={() => handleLike(index)}
                          disabled={feedbackSubmitted[index]}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${feedbackSubmitted[index]
                            ? 'bg-primary/10 text-primary'
                            : 'bg-neutral-800 text-gray-300 hover:bg-neutral-700'
                            }`}
                        >
                          {feedbackSubmitted[index] ? (
                            <>
                              <ThumbsUp className="w-3.5 h-3.5" />
                              <span>
                                {language === "en" ? "Helpful" :
                                  language === "es" ? "Útil" :
                                    "Útil"}
                              </span>
                            </>
                          ) : (
                            <>
                              <ThumbsUp className="w-3.5 h-3.5" />
                              <span>
                                {language === "en" ? "Was this helpful?" :
                                  language === "es" ? "¿Fue esto útil?" :
                                    "Isso foi útil?"}
                              </span>
                            </>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8"
          >
            <p className="text-gray-400">
              {language === "en" ? "No questions match your search." :
                language === "es" ? "Ninguna pregunta coincide con tu búsqueda." :
                  "Nenhuma pergunta corresponde à sua busca."}
            </p>
          </motion.div>
        )}

        {!showAll && filteredItems.length > 4 && (
          <div className="text-center pt-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowAll(true)}
              className="text-primary hover:text-primary/80 font-medium flex items-center gap-2 mx-auto px-6 py-2 rounded-full bg-primary/5 hover:bg-primary/10 transition-colors"
            >
              <PlusCircle className="w-5 h-5" />
              {language === "en" ? `See more questions (${filteredItems.length - 4})` :
                language === "es" ? `Ver más preguntas (${filteredItems.length - 4})` :
                  `Ver mais perguntas (${filteredItems.length - 4})`}
            </motion.button>
          </div>
        )}
      </motion.div>

      {/* Auto-translate toggle */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        className="mt-10 pt-6 border-t border-neutral-800"
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <Check className="w-5 h-5 text-green-500" />
            <span>
              {language === "en" ? "Satisfaction guaranteed or your money back" :
                language === "es" ? "Satisfacción garantizada o devolvemos tu dinero" :
                  "Satisfação garantida ou seu dinheiro de volta"}
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

