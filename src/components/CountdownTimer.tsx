
import React, { useEffect, useState, useCallback, memo } from "react";
import { Clock } from "lucide-react";
import { motion } from "framer-motion";

interface CountdownTimerProps {
  initialSeconds: number;
  onComplete?: () => void;
  isPaused?: boolean;
}

export const CountdownTimer = memo(({ 
  initialSeconds, 
  onComplete, 
  isPaused = false 
}: CountdownTimerProps) => {
  const [seconds, setSeconds] = useState(initialSeconds);
  
  // Usando useCallback para evitar recriação da função em cada renderização
  const handleComplete = useCallback(() => {
    onComplete?.();
  }, [onComplete]);
  
  useEffect(() => {
    if (isPaused) return;
    
    if (seconds <= 0) {
      handleComplete();
      return;
    }
    
    const timer = setTimeout(() => {
      setSeconds(prev => prev - 1);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [seconds, handleComplete, isPaused]);
  
  // Efeito visual diferente dependendo da urgência
  const getColor = () => {
    if (seconds <= 5) return "text-red-500 bg-red-500/10";
    if (seconds <= 10) return "text-amber-500 bg-amber-500/10";
    return "text-green-500 bg-green-500/10";
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`flex items-center gap-2 ${getColor()} rounded-full px-3 py-1`}
      role="timer"
      aria-label={`Tempo restante: ${seconds} segundos`}
    >
      <Clock className={`w-4 h-4 ${seconds <= 5 ? 'animate-pulse' : ''}`} />
      <span className="text-sm font-medium">
        {seconds > 0 ? `Expira em ${seconds} segundos!` : "Oferta expirada!"}
      </span>
    </motion.div>
  );
});

// Adicionando displayName para depuração
CountdownTimer.displayName = 'CountdownTimer';
