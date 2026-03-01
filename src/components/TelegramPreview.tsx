import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

export const TelegramPreview = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        // Check view count
        const viewCount = parseInt(localStorage.getItem("telegramPreviewViews") || "0");
        if (viewCount >= 2) {
            setIsVisible(false);
        }
    }, []);

    const handleOpenChange = (open: boolean) => {
        setIsOpen(open);
        if (!open) {
            // When modal closes, increment view count
            const currentCount = parseInt(localStorage.getItem("telegramPreviewViews") || "0");
            const newCount = currentCount + 1;
            localStorage.setItem("telegramPreviewViews", newCount.toString());

            if (newCount >= 2) {
                setIsVisible(false);
            }
        }
    };

    if (!isVisible) return null;

    return (
        <AnimatePresence>
            <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-auto md:left-auto md:right-4 md:translate-x-0 md:bottom-6">
                <Dialog open={isOpen} onOpenChange={handleOpenChange}>
                    <DialogTrigger asChild>
                        <motion.button
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 100, opacity: 0 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                            className="bg-gradient-to-r from-blue-600 to-cyan-500 p-[1.5px] rounded-full shadow-[0_0_15px_rgba(59,130,246,0.4)] group hover:scale-105 transition-transform"
                        >
                            <div className="bg-black/90 backdrop-blur-md rounded-full px-4 py-2 md:px-6 md:py-3 flex items-center justify-center gap-2 md:gap-3">
                                <div className="relative shrink-0">
                                    <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-75" />
                                    <div className="relative bg-blue-500 rounded-full p-1">
                                        <Play className="w-3 h-3 md:w-4 md:h-4 text-white fill-current" />
                                    </div>
                                </div>

                                <span className="font-bold text-xs md:text-base text-white whitespace-nowrap">
                                    Vem ver o que te espera 😈
                                </span>
                            </div>
                        </motion.button>
                    </DialogTrigger>

                    <DialogContent className="max-w-[90vw] md:max-w-4xl p-0 overflow-hidden bg-black border-white/10">
                        <div className="aspect-video w-full bg-black relative">
                            <video
                                src="/assets/telegram-preview.webm"
                                className="w-full h-full object-contain"
                                controls
                                autoPlay
                                playsInline
                            />
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
        </AnimatePresence>
    );
};
