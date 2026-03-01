import { useEffect, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { ModelData } from "./carouselData";

interface CarouselModalProps {
  isOpen: boolean;
  models: ModelData[];
  currentIndex: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const CarouselModal = ({
  isOpen,
  models,
  currentIndex,
  onClose,
  onChangeIndex,
}: CarouselModalProps) => {
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [showControls, setShowControls] = useState(true);

  // Reset media index when model changes
  useEffect(() => {
    setCurrentMediaIndex(0);
    setShowControls(true); // Reset controls visibility
  }, [currentIndex]);

  const nextModel = useCallback(() => {
    onChangeIndex((currentIndex + 1) % models.length);
  }, [currentIndex, models.length, onChangeIndex]);

  const prevModel = useCallback(() => {
    onChangeIndex((currentIndex - 1 + models.length) % models.length);
  }, [currentIndex, models.length, onChangeIndex]);

  const nextMedia = useCallback(() => {
    if (models[currentIndex].media.length <= 1) return;
    setCurrentMediaIndex((prev) => (prev + 1) % models[currentIndex].media.length);
  }, [currentIndex, models]);

  const prevMedia = useCallback(() => {
    if (models[currentIndex].media.length <= 1) return;
    setCurrentMediaIndex((prev) => (prev - 1 + models[currentIndex].media.length) % models[currentIndex].media.length);
  }, [currentIndex, models]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") nextModel();
      if (e.key === "ArrowLeft") prevModel();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, nextModel, prevModel]);

  // Helper to toggle controls visibility
  const toggleControls = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowControls((prev) => !prev);
  };

  if (!isOpen) return null;

  const model = models[currentIndex];
  // Check if multiple media exists to show internal arrows
  const hasMultipleMedia = model.media.length > 1;
  const currentMedia = model.media[currentMediaIndex];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-md"
          onClick={onClose}
        >
          {/* Close button - Hides when controls are hidden */}
          <div className={`absolute top-4 right-4 z-[60] transition-opacity duration-300 ${showControls ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
            <button
              onClick={onClose}
              className="text-white/70 hover:text-white transition-colors p-2 bg-black/20 rounded-full backdrop-blur-sm"
              aria-label="Fechar"
            >
              <X className="w-8 h-8" />
            </button>
          </div>

          {/* Model Navigation arrows (Outer) - Toggles visibility */}
          <div className={`transition-opacity duration-300 ${showControls ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
            <button
              onClick={(e) => { e.stopPropagation(); prevModel(); }}
              className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-[60] bg-black/20 hover:bg-black/60 backdrop-blur-sm rounded-full p-3 transition-all text-white/70 hover:text-white"
              aria-label="Modelo Anterior"
            >
              <ChevronLeft className="w-8 h-8 md:w-10 md:h-10" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); nextModel(); }}
              className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-[60] bg-black/20 hover:bg-black/60 backdrop-blur-sm rounded-full p-3 transition-all text-white/70 hover:text-white"
              aria-label="Próximo Modelo"
            >
              <ChevronRight className="w-8 h-8 md:w-10 md:h-10" />
            </button>
          </div>

          {/* Main media content */}
          <div
            className="relative w-full h-full flex items-center justify-center group"
            onClick={toggleControls}
          >
            {/* Media Navigation arrows (Inner) - ALWAYS VISIBLE as per "only the arrow of the preview to appear" */}
            {hasMultipleMedia && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); prevMedia(); }}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-[60] bg-black/40 hover:bg-black/70 text-white rounded-full p-2 transition-all"
                  aria-label="Mídia Anterior"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); nextMedia(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-[60] bg-black/40 hover:bg-black/70 text-white rounded-full p-2 transition-all"
                  aria-label="Próxima Mídia"
                >
                  <ChevronRight className="w-8 h-8" />
                </button>

                {/* Media Dots - Hide when controls hidden */}
                <div className={`absolute top-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-50 transition-opacity duration-300 ${showControls ? "opacity-100" : "opacity-0"}`}>
                  {model.media.map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-1.5 rounded-full shadow-sm transition-all ${idx === currentMediaIndex ? "w-6 bg-white" : "w-1.5 bg-white/50"
                        }`}
                    />
                  ))}
                </div>
              </>
            )}

            <AnimatePresence mode="wait">
              {currentMedia.type === 'video' ? (
                <motion.video
                  key={`${currentIndex}-${currentMediaIndex}`}
                  src={currentMedia.url}
                  poster={currentMedia.poster}
                  controls={showControls} // Toggle native controls
                  autoPlay
                  loop
                  playsInline
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full object-contain max-h-[100vh]"
                />
              ) : (
                <motion.img
                  key={`${currentIndex}-${currentMediaIndex}`}
                  src={currentMedia.url}
                  alt={`${model.name} - mídia ${currentMediaIndex + 1}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-full h-full object-contain max-h-[100vh]"
                  draggable={false}
                />
              )}
            </AnimatePresence>

            {/* Bottom info - Hide when controls hidden */}
            <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 pt-20 pointer-events-none transition-opacity duration-300 ${showControls ? "opacity-100" : "opacity-0"}`}>
              <div className="flex flex-col items-center text-center pb-20 md:pb-0">
                <h3 className="text-white font-bold text-2xl mb-1">{model.name}</h3>
                <p className="text-white/70 text-sm">{model.followers} seguidores</p>
                {hasMultipleMedia && (
                  <span className="text-white/40 text-xs font-mono bg-white/10 px-2 py-0.5 rounded-full mt-2">
                    {currentMediaIndex + 1} / {model.media.length}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Thumbnails (Model Switcher) - Hide when controls hidden */}
          <div
            className={`flex gap-3 overflow-x-auto scrollbar-hide py-4 px-4 max-w-full w-full justify-start md:justify-center z-50 absolute bottom-4 transition-all duration-300 ${showControls ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none"}`}
            onClick={(e) => e.stopPropagation()}
          >
            {models.map((m, i) => {
              const thumbUrl = m.media[0].type === 'video'
                ? (m.media[0].poster || "")
                : m.media[0].url;

              return (
                <button
                  key={i}
                  onClick={() => onChangeIndex(i)}
                  className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden border-2 transition-all relative ${i === currentIndex
                    ? "border-primary scale-110 shadow-lg shadow-primary/30 z-10"
                    : "border-transparent opacity-50 hover:opacity-80 grayscale"
                    }`}
                >
                  <img
                    src={thumbUrl}
                    alt={m.name}
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
