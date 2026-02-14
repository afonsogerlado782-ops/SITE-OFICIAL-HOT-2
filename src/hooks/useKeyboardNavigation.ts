
import { useEffect } from "react";

interface KeyboardNavigationProps {
  onLeft?: () => void;
  onRight?: () => void;
  onUp?: () => void;
  onDown?: () => void;
  onEnter?: () => void;
  onEscape?: () => void;
  onSpace?: () => void;
  onPageUp?: () => void;
  onPageDown?: () => void;
  onHome?: () => void;
  onEnd?: () => void;
  enabled?: boolean;
}

export const useKeyboardNavigation = ({
  onLeft,
  onRight,
  onUp,
  onDown,
  onEnter,
  onEscape,
  onSpace,
  onPageUp,
  onPageDown,
  onHome,
  onEnd,
  enabled = true
}: KeyboardNavigationProps) => {
  useEffect(() => {
    if (!enabled) return;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input or using modifier keys
      if (
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement ||
        e.metaKey || 
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }
      
      switch(e.key) {
        case "ArrowLeft":
          onLeft?.();
          e.preventDefault();
          break;
        case "ArrowRight":
          onRight?.();
          e.preventDefault();
          break;
        case "ArrowUp":
          onUp?.();
          e.preventDefault();
          break;
        case "ArrowDown":
          onDown?.();
          e.preventDefault();
          break;
        case "Enter":
          onEnter?.();
          e.preventDefault();
          break;
        case "Escape":
          onEscape?.();
          e.preventDefault();
          break;
        case " ": // Space key
          onSpace?.();
          e.preventDefault();
          break;
        case "PageUp":
          onPageUp?.();
          e.preventDefault();
          break;
        case "PageDown":
          onPageDown?.();
          e.preventDefault();
          break;
        case "Home":
          onHome?.();
          e.preventDefault();
          break;
        case "End":
          onEnd?.();
          e.preventDefault();
          break;
        default:
          break;
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onLeft, onRight, onUp, onDown, onEnter, onEscape, onSpace, onPageUp, onPageDown, onHome, onEnd, enabled]);
};
