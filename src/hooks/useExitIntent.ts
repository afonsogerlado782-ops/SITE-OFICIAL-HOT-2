
import { useState, useEffect, useCallback, useRef } from "react";

// Interface para configurações avançadas de exit intent
interface ExitIntentOptions {
  threshold: number; // quantos pixels do topo para disparar
  eventThrottle: number; // throttle em ms
  showOncePerSession: boolean; // mostrar apenas uma vez por sessão
  timeOnPageThreshold: number; // tempo mínimo na página antes de disparar
  inactivityThreshold: number; // tempo de inatividade para disparar
  mouseLeaveTrigger: boolean; // habilitar/desabilitar detecção de saída do mouse
  backButtonTrigger: boolean; // habilitar/desabilitar detecção de botão voltar
  tabSwitchTrigger: boolean; // habilitar/desabilitar detecção de mudança de aba
  visitsThreshold: number; // número de visitas antes de mostrar popup
  scrollDepthPercentage: number; // porcentagem de rolagem para considerar envolvimento
  intentDelayAfterLoad: number; // atraso após carregamento para permitir intent
}

export const useExitIntent = (
  options: Partial<ExitIntentOptions> = {}
) => {
  // Mesclar opções padrão com as fornecidas
  const defaultOptions: ExitIntentOptions = {
    threshold: 30, // quão perto do topo o mouse deve estar
    eventThrottle: 200, 
    showOncePerSession: true,
    timeOnPageThreshold: 10000, // 10 segundos antes de poder disparar
    inactivityThreshold: 60000, // 60 segundos de inatividade para disparar
    mouseLeaveTrigger: true,
    backButtonTrigger: true,
    tabSwitchTrigger: true,
    visitsThreshold: 1, // mostrar no primeiro acesso
    scrollDepthPercentage: 30, // 30% da página rolada indica envolvimento
    intentDelayAfterLoad: 2000 // 2 segundos após carregamento
  };
  
  const mergedOptions = { ...defaultOptions, ...options };
  const [showExitIntent, setShowExitIntent] = useState(false);
  const pageEntryTimeRef = useRef(Date.now());
  const lastActivityTimeRef = useRef(Date.now());
  const inactivityTimerRef = useRef<number | null>(null);
  const pageLoadTimerRef = useRef<number | null>(null);
  const [hasScrolledEnough, setHasScrolledEnough] = useState(false);
  
  // Rastrear se já mostrou nesta sessão
  const hasShownThisSession = useRef(
    typeof window !== "undefined" && 
    mergedOptions.showOncePerSession && 
    sessionStorage.getItem("exitIntentShown") === "true"
  );

  // Redefinir estado de exit intent e armazenamento de sessão
  const resetExitIntent = useCallback(() => {
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("exitIntentShown");
      hasShownThisSession.current = false;
    }
    setShowExitIntent(false);
  }, []);

  // Disparar popup de exit intent manualmente (para teste)
  const triggerExitIntent = useCallback(() => {
    if (!hasShownThisSession.current || !mergedOptions.showOncePerSession) {
      console.log("Manually triggering exit intent popup");
      setShowExitIntent(true);
      
      if (mergedOptions.showOncePerSession && typeof window !== "undefined") {
        sessionStorage.setItem("exitIntentShown", "true");
        hasShownThisSession.current = true;
      }
    } else {
      console.log("Exit intent popup already shown this session");
    }
  }, [mergedOptions.showOncePerSession]);

  // Efeito para monitorar a profundidade de rolagem 
  useEffect(() => {
    const handleScroll = () => {
      if (hasScrolledEnough) return; // Já determinou que rolou o suficiente
      
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      
      if (scrollPercent >= mergedOptions.scrollDepthPercentage) {
        setHasScrolledEnough(true);
        console.log(`User scrolled to ${scrollPercent.toFixed(1)}% - marked as engaged`);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasScrolledEnough, mergedOptions.scrollDepthPercentage]);

  // Efeito principal para configurar todos os event listeners
  useEffect(() => {
    let lastY = 0;
    let prevTime = 0;
    
    // Pular tudo se já mostrado nesta sessão
    if (hasShownThisSession.current) {
      console.log("Exit intent already shown this session, skipping setup");
      return;
    }
    
    // Redefinir tempo de entrada
    pageEntryTimeRef.current = Date.now();
    lastActivityTimeRef.current = Date.now();
    
    // Verificar visitas armazenadas
    const getVisitCount = () => {
      const count = localStorage.getItem('pageVisitCount');
      return count ? parseInt(count, 10) : 0;
    };
    
    // Incrementar contagem de visitas
    const incrementVisitCount = () => {
      const currentCount = getVisitCount();
      localStorage.setItem('pageVisitCount', (currentCount + 1).toString());
      return currentCount + 1;
    };
    
    // Registrar esta visita
    const visitCount = incrementVisitCount();
    console.log(`This is visit #${visitCount} to the site`);
    
    // Definir um atraso após carregamento antes de permitir intenções de saída
    pageLoadTimerRef.current = window.setTimeout(() => {
      console.log("Page load delay complete, exit intent detection now active");
    }, mergedOptions.intentDelayAfterLoad);

    // Rastrear atividade para evitar timeout de inatividade
    const resetInactivityTimer = () => {
      lastActivityTimeRef.current = Date.now();
      
      if (inactivityTimerRef.current) {
        window.clearTimeout(inactivityTimerRef.current);
      }
      
      inactivityTimerRef.current = window.setTimeout(() => {
        const timeNow = Date.now();
        const timeOnPage = timeNow - pageEntryTimeRef.current;
        const inactiveTime = timeNow - lastActivityTimeRef.current;
        
        if (inactiveTime >= mergedOptions.inactivityThreshold && 
            timeOnPage >= mergedOptions.timeOnPageThreshold) {
          console.log(`Inactivity detected! Inactive for: ${inactiveTime / 1000}s, on page for: ${timeOnPage / 1000}s`);
          triggerPopup("inactivity");
        }
      }, mergedOptions.inactivityThreshold);
    };

    // Função unificada de gatilho
    const triggerPopup = (reason: string) => {
      if (hasShownThisSession.current) {
        console.log(`Exit intent already shown (${reason}), not showing again`);
        return;
      }
      
      // Verificar requisitos adicionais
      const timeOnPage = Date.now() - pageEntryTimeRef.current;
      const minTimeElapsed = timeOnPage >= mergedOptions.timeOnPageThreshold;
      const meetsVisitThreshold = visitCount >= mergedOptions.visitsThreshold;
      const loadDelayComplete = Date.now() >= (pageEntryTimeRef.current + mergedOptions.intentDelayAfterLoad);
      
      // Verificar se atende a todos os requisitos
      if (!minTimeElapsed) {
        console.log(`Exit intent (${reason}) ignored: not enough time on page (${(timeOnPage/1000).toFixed(1)}s < ${mergedOptions.timeOnPageThreshold/1000}s)`);
        return;
      }
      
      if (!meetsVisitThreshold) {
        console.log(`Exit intent (${reason}) ignored: not enough visits (${visitCount} < ${mergedOptions.visitsThreshold})`);
        return;
      }
      
      if (!loadDelayComplete) {
        console.log(`Exit intent (${reason}) ignored: too soon after page load`);
        return;
      }
      
      console.log(`Exit intent triggered by: ${reason}`);
      setShowExitIntent(true);
      
      if (mergedOptions.showOncePerSession && typeof window !== "undefined") {
        sessionStorage.setItem("exitIntentShown", "true");
        hasShownThisSession.current = true;
      }
    };

    // Movimento do mouse próximo ao topo da janela
    const handleMouseMove = (e: MouseEvent) => {
      if (!mergedOptions.mouseLeaveTrigger) return;
      
      const { clientY } = e;
      const currTime = Date.now();
      const timeOnPage = currTime - pageEntryTimeRef.current;
      
      // Atualizar timestamp de atividade
      lastActivityTimeRef.current = currTime;
      
      // Só disparar se tempo mínimo gasto na página
      if (timeOnPage < mergedOptions.timeOnPageThreshold) {
        return;
      }
      
      // Se mouse se movendo em direção ao topo da página
      if (
        clientY < mergedOptions.threshold && 
        clientY < lastY && 
        currTime - prevTime > mergedOptions.eventThrottle
      ) {
        triggerPopup("mouse-leave");
      }
      
      lastY = clientY;
      prevTime = currTime;
    };

    // Quando usuário tenta fechar aba ou navegar para longe
    const handleBeforeUnload = () => {
      triggerPopup("page-unload");
      return undefined;
    };
    
    // Quando usuário clica no botão voltar
    const handlePopState = () => {
      if (mergedOptions.backButtonTrigger) {
        const timeOnPage = Date.now() - pageEntryTimeRef.current;
        if (timeOnPage >= mergedOptions.timeOnPageThreshold) {
          triggerPopup("back-button");
        }
      }
    };
    
    // Quando usuário muda para outra aba
    const handleVisibilityChange = () => {
      if (mergedOptions.tabSwitchTrigger && document.visibilityState === "hidden") {
        const timeOnPage = Date.now() - pageEntryTimeRef.current;
        if (timeOnPage >= mergedOptions.timeOnPageThreshold) {
          triggerPopup("tab-switch");
        }
      }
    };

    // Só adicionar listeners se no ambiente do navegador
    if (typeof window !== "undefined") {
      // Adicionar todos os event listeners
      if (mergedOptions.mouseLeaveTrigger) {
        document.addEventListener("mousemove", handleMouseMove);
      }
      
      window.addEventListener("beforeunload", handleBeforeUnload);
      
      if (mergedOptions.backButtonTrigger) {
        window.addEventListener("popstate", handlePopState);
      }
      
      if (mergedOptions.tabSwitchTrigger) {
        document.addEventListener("visibilitychange", handleVisibilityChange);
      }
      
      // Detectar quando usuário foca na barra de URL (geralmente para navegar para longe)
      document.addEventListener("blur", () => {
        const timeOnPage = Date.now() - pageEntryTimeRef.current;
        if (timeOnPage >= mergedOptions.timeOnPageThreshold) {
          triggerPopup("focus-url-bar");
        }
      });
      
      // Rastrear toda atividade do usuário para detecção de inatividade
      ["mousemove", "mousedown", "click", "scroll", "keypress", "touchstart", "touchmove"].forEach(event => {
        document.addEventListener(event, resetInactivityTimer);
      });
      
      // Iniciar timer de inatividade
      resetInactivityTimer();
    }
    
    // Função de limpeza
    return () => {
      if (typeof window !== "undefined") {
        // Remover todos os event listeners
        if (mergedOptions.mouseLeaveTrigger) {
          document.removeEventListener("mousemove", handleMouseMove);
        }
        
        window.removeEventListener("beforeunload", handleBeforeUnload);
        
        if (mergedOptions.backButtonTrigger) {
          window.removeEventListener("popstate", handlePopState);
        }
        
        if (mergedOptions.tabSwitchTrigger) {
          document.removeEventListener("visibilitychange", handleVisibilityChange);
        }
        
        document.removeEventListener("blur", () => {});
        
        // Remover rastreamento de atividade
        ["mousemove", "mousedown", "click", "scroll", "keypress", "touchstart", "touchmove"].forEach(event => {
          document.removeEventListener(event, resetInactivityTimer);
        });
        
        // Limpar quaisquer timers pendentes
        if (inactivityTimerRef.current) {
          window.clearTimeout(inactivityTimerRef.current);
          inactivityTimerRef.current = null;
        }
        
        if (pageLoadTimerRef.current) {
          window.clearTimeout(pageLoadTimerRef.current);
          pageLoadTimerRef.current = null;
        }
      }
    };
  }, [
    mergedOptions.threshold, 
    mergedOptions.eventThrottle, 
    mergedOptions.showOncePerSession, 
    mergedOptions.timeOnPageThreshold, 
    mergedOptions.inactivityThreshold,
    mergedOptions.mouseLeaveTrigger,
    mergedOptions.backButtonTrigger,
    mergedOptions.tabSwitchTrigger,
    mergedOptions.visitsThreshold,
    mergedOptions.intentDelayAfterLoad,
    triggerExitIntent
  ]);
  
  return {
    showExitIntent,
    setShowExitIntent,
    resetExitIntent,
    triggerExitIntent,
    hasScrolledEnough
  };
};
