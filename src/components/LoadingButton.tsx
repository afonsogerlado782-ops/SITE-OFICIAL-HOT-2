import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface LoadingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  loadingText?: string;
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link' | 'premium';
  size?: 'default' | 'sm' | 'lg' | 'icon' | 'xl';
  href?: string;
  className?: string;
}

export const LoadingButton = ({ 
  children, 
  loadingText = 'Carregando...', 
  variant = 'default',
  size = 'default',
  href,
  className,
  ...props 
}: LoadingButtonProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    if (href) {
      setIsLoading(true);
      
      // Simula um pequeno delay para feedback visual
      setTimeout(() => {
        window.open(href, '_blank', 'noopener,noreferrer');
        setIsLoading(false);
      }, 500);
      return;
    }

    if (props.onClick) {
      setIsLoading(true);
      try {
        await props.onClick(e);
      } finally {
        setIsLoading(false);
      }
    }
  };

  if (href) {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Button
          variant={variant}
          size={size}
          className={className}
          disabled={isLoading}
          onClick={handleClick}
          {...props}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
              {loadingText}
            </>
          ) : (
            children
          )}
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Button
        variant={variant}
        size={size}
        className={className}
        disabled={isLoading}
        onClick={handleClick}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin mr-2" />
            {loadingText}
          </>
        ) : (
          children
        )}
      </Button>
    </motion.div>
  );
};