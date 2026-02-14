
import { motion } from "framer-motion";

interface CarouselDotsProps {
  total: number;
  current: number;
  onChange: (index: number) => void;
}

export const CarouselDots = ({ total, current, onChange }: CarouselDotsProps) => {
  return (
    <div className="flex justify-center mt-6 gap-3 overflow-x-auto py-2 px-4 max-w-full scrollbar-hide">
      {Array.from({ length: total }).map((_, index) => (
        <motion.button
          key={index}
          onClick={() => onChange(index)}
          className={`relative w-3 h-3 rounded-full transition-all flex-shrink-0 ${
            index === current 
              ? "bg-primary scale-125 shadow-lg shadow-primary/50" 
              : "bg-gray-300 hover:bg-gray-400"
          }`}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          initial={index === current ? { scale: 0.9 } : { scale: 1 }}
          animate={index === current ? { scale: 1.25 } : { scale: 1 }}
          transition={{ duration: 0.3 }}
          aria-label={`Ir para slide ${index + 1}`}
          aria-current={index === current ? "true" : "false"}
        >
          {index === current && (
            <motion.span
              className="absolute inset-0 rounded-full bg-primary/40"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
        </motion.button>
      ))}
    </div>
  );
};
