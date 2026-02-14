
import { motion } from "framer-motion";
import { Facebook, Instagram, Twitter } from "lucide-react";

interface SocialLinksProps {
  className?: string;
  iconSize?: number;
  variant?: "default" | "minimal" | "circle";
  color?: "primary" | "white" | "dark";
}

export const SocialLinks = ({ 
  className = "", 
  iconSize = 20, 
  variant = "default",
  color = "primary"
}: SocialLinksProps) => {
  const socialLinks = [
    { icon: <Facebook size={iconSize} />, name: "Facebook", url: "https://facebook.com/matchflix" },
    { icon: <Instagram size={iconSize} />, name: "Instagram", url: "https://instagram.com/matchflix" },
    { icon: <Twitter size={iconSize} />, name: "Twitter", url: "https://twitter.com/matchflix" },
  ];
  
  const getContainerClasses = () => {
    const baseClasses = "flex items-center gap-4 " + className;
    
    if (variant === "minimal") return baseClasses;
    if (variant === "circle") return baseClasses;
    
    return baseClasses;
  };
  
  const getLinkClasses = () => {
    const baseClasses = "transition-all duration-300 ";
    
    if (variant === "minimal") {
      return baseClasses + (
        color === "primary" ? "text-primary hover:text-primary/80" : 
        color === "white" ? "text-white hover:text-white/80" : 
        "text-gray-800 hover:text-gray-600"
      );
    }
    
    if (variant === "circle") {
      return baseClasses + (
        color === "primary" ? "bg-primary/10 text-primary hover:bg-primary/20 " : 
        color === "white" ? "bg-white/10 text-white hover:bg-white/20 " : 
        "bg-gray-200 text-gray-800 hover:bg-gray-300 "
      ) + "w-10 h-10 rounded-full flex items-center justify-center";
    }
    
    return baseClasses + (
      color === "primary" ? "text-primary hover:text-primary/80" : 
      color === "white" ? "text-white hover:text-white/80" : 
      "text-gray-800 hover:text-gray-600"
    );
  };

  return (
    <div className={getContainerClasses()}>
      {socialLinks.map((social, index) => (
        <motion.a
          key={social.name}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.name}
          className={getLinkClasses()}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {social.icon}
        </motion.a>
      ))}
    </div>
  );
};
