import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ChevronLeft, ChevronRight, Heart, MessageCircle, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import { models } from "./carouselData";
import { CarouselModal } from "./CarouselModal";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

export const ExclusiveCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(null);

  const openModal = (index: number) => {
    setModalIndex(index);
    setModalOpen(true);
    swiperRef.current?.autoplay?.stop();
  };

  const closeModal = () => {
    setModalOpen(false);
    swiperRef.current?.autoplay?.start();
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    touchStartRef.current = { x: e.clientX, y: e.clientY, time: Date.now() };
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!touchStartRef.current) return;
    const dx = Math.abs(e.clientX - touchStartRef.current.x);
    const dy = Math.abs(e.clientY - touchStartRef.current.y);
    const dt = Date.now() - touchStartRef.current.time;
    // Only open modal on tap (small movement, short duration)
    if (dx < 10 && dy < 10 && dt < 300) {
      openModal(swiperRef.current?.realIndex ?? activeIndex);
    }
    touchStartRef.current = null;
  };

  return (
    <section className="py-12 md:py-16" style={{ backgroundColor: "#0f0f0f" }}>
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xl md:text-2xl font-bold text-center mb-8 text-foreground"
        >
          Conteúdo Exclusivo
        </motion.h2>

        <div className="relative max-w-4xl mx-auto group">
          {/* Counter */}
          <div className="absolute top-4 right-4 z-20 bg-card/70 backdrop-blur-sm text-foreground px-3 py-1 rounded-full text-sm font-medium border border-border/50">
            {activeIndex + 1} / {models.length}
          </div>

          {/* Navigation arrows */}
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="absolute left-2 md:-left-5 top-1/2 -translate-y-1/2 z-20 bg-card/60 hover:bg-card/90 backdrop-blur-sm rounded-full p-2 transition-all opacity-0 group-hover:opacity-100 border border-border/50"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="absolute right-2 md:-right-5 top-1/2 -translate-y-1/2 z-20 bg-card/60 hover:bg-card/90 backdrop-blur-sm rounded-full p-2 transition-all opacity-0 group-hover:opacity-100 border border-border/50"
            aria-label="Próximo"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>

          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
          >
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop
            speed={600}
            spaceBetween={0}
            slidesPerView={1}
            className="rounded-2xl overflow-hidden aspect-video shadow-2xl border border-border/30 cursor-pointer"
          >
            {models.map((model, index) => (
              <SwiperSlide key={index}>
                <div className="relative w-full h-full aspect-video">
                  <img
                    src={model.url}
                    alt={model.name}
                    className="w-full h-full object-cover"
                    loading={index === 0 ? "eager" : "lazy"}
                    draggable={false}
                  />

                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                  {/* Model info */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                    <h3 className="text-foreground font-bold text-lg md:text-xl text-shadow-md">
                      {model.name}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-2">
                      {model.followers} seguidores
                    </p>
                    {/* Progress line */}
                    <div className="w-24 h-0.5 bg-primary/60 rounded-full mb-3">
                      <motion.div
                        className="h-full bg-primary rounded-full"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 4, ease: "linear", repeat: Infinity }}
                        key={activeIndex}
                      />
                    </div>

                    {/* Interaction icons */}
                    <div className="flex gap-4">
                      <button
                        onClick={(e) => e.stopPropagation()}
                        className="text-foreground/70 hover:text-primary transition-colors"
                        aria-label="Curtir"
                      >
                        <Heart className="w-5 h-5" />
                      </button>
                      <button
                        onClick={(e) => e.stopPropagation()}
                        className="text-foreground/70 hover:text-primary transition-colors"
                        aria-label="Comentar"
                      >
                        <MessageCircle className="w-5 h-5" />
                      </button>
                      <button
                        onClick={(e) => e.stopPropagation()}
                        className="text-foreground/70 hover:text-primary transition-colors"
                        aria-label="Compartilhar"
                      >
                        <Share2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center mt-5 gap-2">
            {models.map((_, i) => (
              <button
                key={i}
                onClick={() => swiperRef.current?.slideToLoop(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === activeIndex
                    ? "bg-primary scale-125 shadow-lg shadow-primary/40"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Ir para slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <CarouselModal
        isOpen={modalOpen}
        models={models}
        currentIndex={modalIndex}
        onClose={closeModal}
        onChangeIndex={setModalIndex}
      />
    </section>
  );
};
