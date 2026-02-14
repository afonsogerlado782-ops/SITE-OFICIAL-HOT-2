
import { motion } from "framer-motion";
import { CarouselInfo } from "./CarouselInfo";
import { useState } from "react";

interface CarouselImageProps {
  image: {
    url: string;
    name: string;
    followers: string;
  };
}

export const CarouselImage = ({ image }: CarouselImageProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.05, x: 50 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.95, x: -50 }}
      transition={{ 
        duration: 0.5, 
        ease: [0.16, 1, 0.3, 1], // Smoother ease function (cubic bezier)
        opacity: { duration: 0.35 }
      }}
      className="absolute inset-0"
    >
      <div className="relative w-full h-full overflow-hidden">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 z-10">
            <motion.div 
              animate={{ 
                rotate: 360,
                borderColor: ['#ec4899 transparent #ec4899 #ec4899', '#ec4899 #ec4899 transparent #ec4899', '#ec4899 #ec4899 #ec4899 transparent', 'transparent #ec4899 #ec4899 #ec4899']
              }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full"
            />
          </div>
        )}
        
        <motion.img
          src={image.url}
          alt={image.name}
          className={`w-full h-full object-cover ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          initial={{ scale: 1.05 }}
          animate={{ 
            scale: imageLoaded ? [1.05, 1] : 1.05,
            transition: { duration: 0.7, ease: "easeOut" }
          }}
          onLoad={() => setImageLoaded(true)}
          draggable={false} // Prevent image dragging on desktop
        />
        
        <motion.div 
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"
          initial={{ opacity: 0 }}
          animate={{ opacity: imageLoaded ? 1 : 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        />
      </div>
      
      <CarouselInfo name={image.name} followers={image.followers} />
    </motion.div>
  );
};
