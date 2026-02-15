import { useEffect, useCallback } from "react";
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
  const next = useCallback(() => {
    onChangeIndex((currentIndex + 1) % models.length);
  }, [currentIndex, models.length, onChangeIndex]);

  const prev = useCallback(() => {
    onChangeIndex((currentIndex - 1 + models.length) % models.length);
  }, [currentIndex, models.length, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, next, prev]);

  if (!isOpen) return null;

  const model = models[currentIndex];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md p-4"
          onClick={onClose}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-50 text-foreground/70 hover:text-foreground transition-colors p-2"
            aria-label="Fechar"
          >
            <X className="w-7 h-7" />
          </button>

          {/* Navigation arrows */}
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 z-50 bg-card/60 hover:bg-card/90 backdrop-blur-sm rounded-full p-2 transition-all border border-border/50"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-6 h-6 text-foreground" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 z-50 bg-card/60 hover:bg-card/90 backdrop-blur-sm rounded-full p-2 transition-all border border-border/50"
            aria-label="Próximo"
          >
            <ChevronRight className="w-6 h-6 text-foreground" />
          </button>

          {/* Main image */}
          <motion.div
            key={currentIndex}
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="relative max-w-3xl w-full max-h-[70vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={model.preview}
              alt={model.name}
              className="w-full h-full max-h-[70vh] object-contain rounded-2xl shadow-2xl"
              draggable={false}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl p-4">
              <p className="text-foreground font-bold text-lg">{model.name}</p>
              <p className="text-muted-foreground text-sm">{model.followers} seguidores</p>
            </div>
          </motion.div>

          {/* Thumbnails */}
          <div
            className="flex gap-2 mt-4 overflow-x-auto scrollbar-hide py-2 px-4 max-w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {models.map((m, i) => (
              <button
                key={i}
                onClick={() => onChangeIndex(i)}
                className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden border-2 transition-all ${
                  i === currentIndex
                    ? "border-primary scale-110 shadow-lg shadow-primary/30"
                    : "border-transparent opacity-50 hover:opacity-80"
                }`}
              >
                <img
                  src={m.url}
                  alt={m.name}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
