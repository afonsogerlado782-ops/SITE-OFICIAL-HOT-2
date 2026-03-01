
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";

interface BackButtonProps {
    className?: string;
}

export const BackButton = ({ className = "" }: BackButtonProps) => {
    const navigate = useNavigate();

    return (
        <Button
            variant="ghost"
            size="icon"
            className={`absolute top-4 left-4 z-50 hover:bg-white/10 text-white ${className}`}
            onClick={() => navigate(-1)}
        >
            <ArrowLeft className="w-6 h-6" />
        </Button>
    );
};
