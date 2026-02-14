
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CarouselImage } from "./CarouselImage";
import { CarouselControls } from "./CarouselControls";
import { CarouselDots } from "./CarouselDots";
import { useKeyboardNavigation } from "@/hooks/useKeyboardNavigation";
import { useImagePreloader } from "@/hooks/useImagePreloader";
import { toast } from "@/components/ui/use-toast";

const images = [
  {
    url: "https://i.postimg.cc/hvFS1YhD/aline.webp",
    name: "Aline Farias",
    followers: "1.2M"
  },
  {
    url: "https://i.postimg.cc/8zWwcTMd/download-6.jpg",
    name: "Mel Maia",
    followers: "958K"
  },
  {
    url: "https://i.postimg.cc/TPhCqnDx/Vih.jpg",
    name: "Virgínia Fonseca",
    followers: "1.5M"
  },
  {
    url: "https://i.postimg.cc/q7vXjGQD/download-4.jpg",
    name: "Duda Araujo",
    followers: "2.1M"
  },
  {
    url: "https://i.postimg.cc/0Nw3ccbd/download.jpg",
    name: "Nathalia Valente",
    followers: "1.8M"
  },
  {
    url: "https://i.postimg.cc/ZRDD3VR6/download-1.jpg",
    name: "Taina Costa",
    followers: "890K"
  },
  {
    url: "https://i.postimg.cc/q703X3ZR/lara-silva-10.jpg",
    name: "Lara Silva",
    followers: "1.7M"
  },
  {
    url: "https://i.postimg.cc/j2Ly4kjR/download-3.jpg",
    name: "Luiza Sonza",
    followers: "2.3M"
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
  const carouselRef = useRef<HTMLDivElement>(null);
  
  const { isLoading, preloadImages } = useImagePreloader(images, currentIndex);

  const next = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  // Set up keyboard navigation with visual feedback
  useKeyboardNavigation({
    onLeft: () => {
      prev();
      showKeyboardFeedback('left');
    },
    onRight: () => {
      next();
      showKeyboardFeedback('right');
    },
    onSpace: () => toggleAutoPlay()
  });

  // Show visual feedback for keyboard navigation
  const showKeyboardFeedback = (direction: 'left' | 'right') => {
    setSwipeDirection(direction);
    setTimeout(() => setSwipeDirection(null), 500);
  };

  // Handle touch events for swipe gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsTouched(true);
    setTouchStartX(e.touches[0].clientX);
    setIsSwiping(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isSwiping) return;
    
    const touchCurrentX = e.touches[0].clientX;
    const diff = touchStartX - touchCurrentX;
    
    // Determine swipe direction for visual feedback
    if (Math.abs(diff) > 20) {
      setSwipeDirection(diff > 0 ? 'right' : 'left');
    } else {
      setSwipeDirection(null);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isSwiping) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    
    // If the swipe is significant enough, change slides
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        next();
      } else {
        prev();
      }
    }
    
    setIsSwiping(false);
    setSwipeDirection(null);
    
    // Reset touch state after a delay to resume autoplay
    setTimeout(() => setIsTouched(false), 5000);
  };

  // Initial image preloading and autoplay setup
  useEffect(() => {
    preloadImages();
    
    // Auto-advance carousel when not paused
    if (isAutoPlaying && !isHovered && !isTouched) {
      const timer = setInterval(next, 5000);
      return () => clearInterval(timer);
    }
  }, [isAutoPlaying, isHovered, isTouched, currentIndex, preloadImages]);

  // Show welcome toast on first render
  useEffect(() => {
    const hasSeenWelcome = sessionStorage.getItem('hasSeenWelcome');
    
    if (!hasSeenWelcome) {
      setTimeout(() => {
        toast({
          title: "Bem-vindo(a) ao Match Flix!",
          description: "Confira nosso conteúdo exclusivo.",
          duration: 5000,
        });
        sessionStorage.setItem('hasSeenWelcome', 'true');
      }, 2000);
    }
  }, []);

  // Handle autoplay toggle
  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
    toast({
      title: isAutoPlaying ? "Reprodução automática desativada" : "Reprodução automática ativada",
      duration: 2000,
    });
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto group">
      <div 
        ref={carouselRef}
        className="overflow-hidden rounded-2xl aspect-video relative shadow-2xl border border-white/10"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        role="region"
        aria-roledescription="carousel"
        aria-label="Galeria de influenciadoras"
      >
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-sm z-10">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
        
        {/* Swipe direction indicator */}
        <AnimatePresence>
          {swipeDirection && (
            <motion.div
              key="swipe-indicator"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={`absolute inset-y-0 z-20 flex items-center justify-center w-16 ${
                swipeDirection === 'left' ? 'left-0' : 'right-0'
              } bg-gradient-to-r ${
                swipeDirection === 'left' 
                  ? 'from-black/50 to-transparent' 
                  : 'from-transparent to-black/50'
              }`}
            >
              <motion.div
                animate={{ x: swipeDirection === 'left' ? [0, 10, 0] : [0, -10, 0] }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="text-white text-3xl"
              >
                {swipeDirection === 'left' ? '←' : '→'}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <AnimatePresence initial={false} mode="wait">
          <CarouselImage 
            key={currentIndex}
            image={images[currentIndex]} 
          />
        </AnimatePresence>
        
        <CarouselControls onPrev={prev} onNext={next} />

        {/* Touch swipe hint - shows briefly on mobile */}
        <AnimatePresence>
          {!isTouched && (
            <motion.div
              className="absolute inset-0 z-20 pointer-events-none lg:hidden flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                className="bg-black/40 backdrop-blur-sm text-white px-4 py-2 rounded-full"
                animate={{ x: [0, -10, 10, 0] }}
                transition={{ 
                  duration: 1.5, 
                  repeat: 2, 
                  repeatType: "reverse",
                  delay: 1
                }}
                onAnimationComplete={() => setIsTouched(true)}
              >
                Deslize para navegar
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <CarouselDots 
        total={images.length} 
        current={currentIndex} 
        onChange={setCurrentIndex} 
      />
      
      {/* Image counter badge */}
      <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium border border-white/10 z-10">
        {currentIndex + 1} / {images.length}
      </div>
      
      {/* Autoplay toggle button */}
      <button 
        onClick={toggleAutoPlay}
        className={`absolute bottom-4 right-4 ${isAutoPlaying ? 'text-primary' : 'text-white/70'} bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full text-sm z-10 hover:bg-black/70 transition-colors`}
        aria-label={isAutoPlaying ? "Pausar reprodução automática" : "Iniciar reprodução automática"}
      >
        {isAutoPlaying ? "Auto ⏸" : "Auto ▶"}
      </button>
    </div>
  );
};
