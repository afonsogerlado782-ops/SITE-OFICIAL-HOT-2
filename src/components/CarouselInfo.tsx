
import { Heart, MessageCircle, Share } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { toast } from "@/components/ui/use-toast";

interface CarouselInfoProps {
  name: string;
  followers: string;
}

export const CarouselInfo = ({ name, followers }: CarouselInfoProps) => {
  const [liked, setLiked] = useState(false);
  
  const handleLike = () => {
    setLiked(!liked);
    toast({
      title: liked ? "Curtida removida" : "Perfil curtido!",
      description: liked ? "Você removeu sua curtida." : `Você curtiu o perfil de ${name}!`,
      duration: 2000,
    });
  };
  
  const handleShare = () => {
    toast({
      title: "Compartilhar",
      description: `Compartilhe o perfil de ${name} com seus amigos!`,
      duration: 2000,
    });
  };
  
  const handleMessage = () => {
    toast({
      title: "Mensagem",
      description: `Inicie uma conversa com ${name}!`,
      duration: 2000,
    });
  };
  
  return (
    <div className="absolute bottom-0 inset-x-0 p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="space-y-4"
      >
        <motion.h3 
          className="text-white text-3xl font-bold text-shadow-lg" 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          {name}
        </motion.h3>
        
        <motion.div 
          className="flex items-center gap-2 text-white/90"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <Heart 
            className={`w-5 h-5 ${liked ? 'fill-primary text-primary' : 'text-white'} 
            ${liked ? 'animate-pulse' : ''} cursor-pointer`}
            onClick={handleLike}
          />
          <span className="font-medium tracking-wide">{followers} seguidores</span>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "40%" }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="h-1 bg-gradient-to-r from-primary to-primary/20 rounded-full"
        />
        
        {/* Interactive action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.6 }}
          className="flex gap-4 mt-4"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleLike}
            className={`flex items-center justify-center p-2 rounded-full ${
              liked ? 'bg-primary/20' : 'bg-white/10'
            } backdrop-blur-sm`}
            aria-label={liked ? "Descurtir" : "Curtir"}
          >
            <Heart className={`w-5 h-5 ${liked ? 'fill-primary text-primary' : 'text-white'}`} />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleMessage}
            className="flex items-center justify-center p-2 rounded-full bg-white/10 backdrop-blur-sm"
            aria-label="Mensagem"
          >
            <MessageCircle className="w-5 h-5 text-white" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleShare}
            className="flex items-center justify-center p-2 rounded-full bg-white/10 backdrop-blur-sm"
            aria-label="Compartilhar"
          >
            <Share className="w-5 h-5 text-white" />
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};
