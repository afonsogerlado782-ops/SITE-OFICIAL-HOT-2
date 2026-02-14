import { LucideIcon } from "lucide-react";
import { Heart, Play, Shield, Users } from "lucide-react";

export const features: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    icon: Shield,
    title: "Privacidade Garantida",
    description: "Sua segurança é nossa prioridade",
  },
  {
    icon: Play,
    title: "Conteúdo Exclusivo",
    description: "Novos vídeos todos os dias",
  },
  {
    icon: Users,
    title: "Acesso Vitalício",
    description: "Pague uma única vez",
  },
  {
    icon: Heart,
    title: "Suporte 24/7",
    description: "Estamos sempre aqui para ajudar",
  },
];

export const stats = [
  { value: "50k+", label: "Usuários Ativos" },
  { value: "10k+", label: "Vídeos Premium" },
  { value: "4.9", label: "Avaliação Média" },
  { value: "24/7", label: "Suporte" },
];

export const plans = [
  {
    title: "1 Mês",
    price: "19,90",
    original: "59,90",
    features: [
      "✨ Acesso completo por 30 dias",
      "🔥 Conteúdo novo todo dia",
      "📱 Suporte exclusivo 24/7",
      "🎥 Vídeos em HD cristalino"
    ],
    link: "https://pay.sunize.com.br/vJMAtPXz",
    popular: false,
    save: "40,00"
  },
  {
    title: "3 Meses",
    price: "24,90",
    original: "79,90",
    features: [
      "🌟 Tudo do plano mensal",
      "⚡ Acesso antecipado VIP",
      "💫 Downloads ilimitados",
      "🎁 Bônus exclusivos"
    ],
    link: "https://pay.sunize.com.br/VfEMnLmz",
    popular: false,
    save: "55,00"
  },
  {
    title: "Vitalício",
    price: "34,90",
    original: "997,90",
    features: [
      "💎 Acesso vitalício garantido",
      "🎭 Grupo VIP dos Vazados (+500)",
      "🔓 Pack das Famosas (+10.000)",
      "🎁 Pack Premium Atualizado",
      "⭐ Conteúdo das Top OnlyFans",
      "🌟 Acesso ao Grupo Premium",
      "🎯 Brinde: Pack Close Friends"
    ],
    link: "https://pay.sunize.com.br/fVgonMQo",
    popular: true,
    save: "963,00"
  }
];

export const socialProofData = [
  { 
    name: "Marina",
    action: "acabou de acessar",
    time: "há 2 minutos",
    avatar: "https://i.pravatar.cc/40?img=1"
  },
  { 
    name: "Carlos",
    action: "comprou o acesso",
    time: "há 5 minutos",
    avatar: "https://i.pravatar.cc/40?img=2"
  }
];

export const marqueeItems = [
  "🔥 Conteúdo Atualizado Diariamente",
  "⚡ Acesso Imediato",
  "💎 Qualidade Premium",
  "🎁 Bônus Exclusivos",
  "🔒 100% Seguro",
  "⭐ Melhor Avaliação",
  "💫 Conteúdo Exclusivo",
  "🎯 Satisfação Garantida"
];