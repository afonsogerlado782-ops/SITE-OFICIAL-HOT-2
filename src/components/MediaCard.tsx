
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Star, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import { Link } from "react-router-dom";

interface MediaCardProps {
  id: string;
  title: string;
  imageUrl: string;
  rating: number;
  year: string;
  category: string;
  type: "movie" | "series";
}

export const MediaCard = ({ 
  id, 
  title, 
  imageUrl, 
  rating, 
  year, 
  category,
  type 
}: MediaCardProps) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
    toast({
      title: isLiked ? "Removido dos favoritos" : "Adicionado aos favoritos",
      description: isLiked ? `${title} removido da sua lista` : `${title} adicionado à sua lista!`,
      duration: 3000,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="relative rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[2/3] overflow-hidden group">
        <img 
          src={imageUrl} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        
        {/* Floating Rating */}
        <div className="absolute top-2 right-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1">
          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
          <span className="text-xs font-bold text-white">{rating.toFixed(1)}</span>
        </div>
        
        {/* Floating Like Button */}
        <button 
          onClick={handleLike}
          className="absolute top-2 left-2 z-10 p-2 rounded-full bg-black/50 backdrop-blur-sm transition-all duration-300 hover:bg-black/70"
        >
          <Heart 
            className={`w-4 h-4 ${isLiked ? 'text-red-500 fill-red-500' : 'text-white'} transition-colors`}
          />
        </button>
        
        {/* Content Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-3 z-10">
          <h3 className="text-white font-bold truncate">{title}</h3>
          <div className="flex items-center text-xs text-white/80 mt-1 gap-2">
            <span>{year}</span>
            <span>•</span>
            <span>{category}</span>
          </div>
        </div>
        
        {/* Hover Overlay with Play Button */}
        {isHovered && (
          <Link to={`/${type === "movie" ? "filmes" : "series"}/${id}`} className="no-underline">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-5"
            >
              <Button 
                variant="outline" 
                className="bg-white/20 backdrop-blur-lg border-white/50 hover:bg-white/30"
              >
                <Play className="w-5 h-5 mr-1 text-white" fill="white" />
                <span className="text-white">Assistir</span>
              </Button>
            </motion.div>
          </Link>
        )}
      </div>
    </motion.div>
  );
};
