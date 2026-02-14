
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CarouselImage } from "./CarouselImage";
import { CarouselControls } from "./CarouselControls";
import { CarouselDots } from "./CarouselDots";
import { useKeyboardNavigation } from "@/hooks/useKeyboardNavigation";
import { useImagePreloader } from "@/hooks/useImagePreloader";
import { toast } from "@/components/ui/use-toast";
import { X } from "lucide-react";

const images = [
  {
    url: "https://i.postimg.cc/hvFS1YhD/aline.webp",
    name: "Aline Farias",
    followers: "1.2M",
    preview: "https://i.postimg.cc/qMZstynp/669-(1).png"
  },
  {
    url: "https://i.postimg.cc/8zWwcTMd/download-6.jpg",
    name: "Mel Maia",
    followers: "958K",
    preview: "https://i.postimg.cc/qMZstynp/669-(1).png"
  },
  {
    url: "https://i.postimg.cc/TPhCqnDx/Vih.jpg",
    name: "Virgínia Fonseca",
    followers: "1.5M",
    preview: "https://i.postimg.cc/qMZstynp/669-(1).png"
  },
  {
    url: "https://i.postimg.cc/q7vXjGQD/download-4.jpg",
    name: "Duda Araujo",
    followers: "2.1M",
    preview: "https://i.postimg.cc/qMZstynp/669-(1).png"
  },
  {
    url: "https://i.postimg.cc/0Nw3ccbd/download.jpg",
    name: "Nathalia Valente",
    followers: "1.8M",
    preview: "https://i.postimg.cc/qMZstynp/669-(1).png"
  },
  {
    url: "https://i.postimg.cc/ZRDD3VR6/download-1.jpg",
    name: "Taina Costa",
    followers: "890K",
    preview: "https://i.postimg.cc/qMZstynp/669-(1).png"
  },
  {
    url: "https://i.postimg.cc/q703X3ZR/lara-silva-10.jpg",
    name: "Lara Silva",
    followers: "1.7M",
    preview: "https://i.postimg.cc/qMZstynp/669-(1).png"
  },
  {
    url: "https://i.postimg.cc/j2Ly4kjR/download-3.jpg",
    name: "Luiza Sonza",
    followers: "2.3M",
    preview: "https://i.postimg.cc/qMZstynp/669-(1).png"
  }
];

export const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouched, setIsTouched] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [touchStartX, setTouchStartX] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState<null | 'left' | 'right'>(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  
  const { isLoading, preloadImages } = useImagePreloader(images, currentIndex);

  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  useKeyboardNavigation({
    onLeft: () => { prev(); setSwipeDirection('left'); setTimeout(() => setSwipeDirection(null), 500); },
    onRight: () => { next(); setSwipeDirection('right'); setTimeout(() => setSwipeDirection(null), 500); },
    onSpace: () => toggleAutoPlay()
  });

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsTouched(true);
    setTouchStartX(e.touches[0].clientX);
    setIsSwiping(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isSwiping) return;
    const diff = touchStartX - e.touches[0].clientX;
    setSwipeDirection(Math.abs(diff) > 20 ? (diff > 0 ? 'right' : 'left') : null);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isSwiping) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
    setIsSwiping(false);
    setSwipeDirection(null);
    setTimeout(() => setIsTouched(false), 5000);
  };

  const handleImageClick = () => {
    setPreviewOpen(true);
    setIsAutoPlaying(false);
  };

  useEffect(() => {
    preloadImages();
    if (isAutoPlaying && !isHovered && !isTouched) {
      const timer = setInterval(next, 5000);
      return () => clearInterval(timer);
    }
  }, [isAutoPlaying, isHovered, isTouched, currentIndex, preloadImages]);

  useEffect(() => {
    const hasSeenWelcome = sessionStorage.getItem('hasSeenWelcome');
    if (!hasSeenWelcome) {
      setTimeout(() => {
        toast({ title: "Bem-vindo(a) ao Match Flix!", description: "Confira nosso conteúdo exclusivo.", duration: 5000 });
        sessionStorage.setItem('hasSeenWelcome', 'true');
      }, 2000);
    }
  }, []);

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
    toast({ title: isAutoPlaying ? "Reprodução automática desativada" : "Reprodução automática ativada", duration: 2000 });
  };

  return (
    <>
      <div className="relative w-full max-w-4xl mx-auto group">
        <div 
          ref={carouselRef}
          className="overflow-hidden rounded-2xl aspect-video relative shadow-2xl border border-border cursor-pointer"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onClick={handleImageClick}
          role="region"
          aria-roledescription="carousel"
          aria-label="Galeria de modelos"
        >
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-sm z-10">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          )}
          
          <AnimatePresence initial={false} mode="wait">
            <CarouselImage key={currentIndex} image={images[currentIndex]} />
          </AnimatePresence>
          
          <CarouselControls onPrev={(e?: any) => { e?.stopPropagation(); prev(); }} onNext={(e?: any) => { e?.stopPropagation(); next(); }} />
        </div>
        
        <CarouselDots total={images.length} current={currentIndex} onChange={setCurrentIndex} />
        
        <div className="absolute top-4 right-4 bg-background/60 backdrop-blur-sm text-foreground px-3 py-1 rounded-full text-sm font-medium border border-border z-10">
          {currentIndex + 1} / {images.length}
        </div>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={() => { setPreviewOpen(false); setIsAutoPlaying(true); }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative max-w-2xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => { setPreviewOpen(false); setIsAutoPlaying(true); }}
                className="absolute -top-10 right-0 text-foreground/70 hover:text-foreground transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              <p className="text-center text-foreground font-semibold mb-3">{images[currentIndex].name}</p>
              <img
                src={images[currentIndex].preview}
                alt={`Prévia de ${images[currentIndex].name}`}
                className="w-full rounded-xl border border-border"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
