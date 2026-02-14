
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { motion } from "framer-motion";

interface CarouselControlsProps {
  onPrev: () => void;
  onNext: () => void;
}

export const CarouselControls = ({ onPrev, onNext }: CarouselControlsProps) => {
  return (
    <>
      <motion.div
        whileHover={{ scale: 1.1, x: -3 }}
        whileTap={{ scale: 0.9 }}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        <Button
          variant="ghost"
          size="icon"
          className="bg-black/30 hover:bg-primary/90 text-white rounded-full transition-all hover:scale-110 backdrop-blur-sm border border-white/10"
          onClick={onPrev}
          aria-label="Slide anterior"
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>
      </motion.div>
      
      <motion.div
        whileHover={{ scale: 1.1, x: 3 }}
        whileTap={{ scale: 0.9 }}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        <Button
          variant="ghost"
          size="icon"
          className="bg-black/30 hover:bg-primary/90 text-white rounded-full transition-all hover:scale-110 backdrop-blur-sm border border-white/10"
          onClick={onNext}
          aria-label="Próximo slide"
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
      </motion.div>
      
      {/* Touch-friendly area controls for swipe assistance */}
      <div className="lg:hidden">
        <button 
          className="absolute left-0 top-0 h-full w-1/4 z-[5] opacity-0" 
          onClick={onPrev}
          aria-label="Slide anterior"
        />
        <button 
          className="absolute right-0 top-0 h-full w-1/4 z-[5] opacity-0" 
          onClick={onNext}
          aria-label="Próximo slide"
        />
      </div>
    </>
  );
};
