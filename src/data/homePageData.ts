import { LucideIcon } from "lucide-react";
import { Heart, Play, Shield, Lock } from "lucide-react";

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
      icon: Heart,
      title: "Suporte 24/7",
      description: "Estamos sempre aqui para ajudar",
    },
    {
      icon: Lock,
      title: "Compra Segura",
      description: "Dados criptografados",
    }
  ];

export const stats = [
  { value: "50k+", label: "Usuários Ativos" },
  { value: "10k+", label: "Vídeos Premium" },
  { value: "4.9", label: "Avaliação Média" },
  { value: "24/7", label: "Suporte" },
];

export const plans = [
  {
    title: "1 MÊS — Experimente o Proibido",
    type: "1_month",
    price: "19,90",
    original: "59,90",
    features: [
      "✨ Acesso total por 30 dias",
      "🔥 Conteúdo novo TODOS os dias",
      "📱 Atendimento exclusivo 24h",
      "🎥 Vídeos em HD pra você ver cada detalhe"
    ],
    hotCopy: "Quer só provar… ou já sabe que vai viciar? Em 30 dias você vai entender por que tanta gente não consegue sair. É só entrar… e deixar acontecer.",
    buttonText: "🔥 Quero Entrar Agora",
    link: "https://pay.sunize.com.br/vJMAtPXz",
    popular: false,
    save: "40,00"
  },
  {
    title: "3 MESES — Intensidade Sem Limites",
    type: "3_months",
    price: "24,90",
    original: "79,90",
    features: [
      "🌟 Tudo do plano mensal",
      "⚡ Acesso antecipado VIP",
      "💫 Downloads ilimitados",
      "🎁 Bônus secretos liberados"
    ],
    hotCopy: "Se 1 mês é tentação… 3 meses é entrega total. Aqui você não só assiste — você vive a experiência. Conteúdos antecipados, bônus escondidos e acesso VIP que poucos têm.",
    buttonText: "💥 Liberar Meu Acesso VIP",
    link: "https://pay.sunize.com.br/VfEMnLmz",
    popular: false, // User didn't specify popular, but usually middle is popular OR lifetime. Let's stick to Lifetime as Forbidden Level (Premium).
    save: "55,00"
  },
  {
    title: "VITALÍCIO — O Nível Proibido",
    type: "lifetime",
    price: "49,90",
    original: "97,90",
    features: [
      "💎 Acesso vitalício garantido",
      "🎭 Grupo VIP exclusivo",
      "🔓 Packs atualizados constantemente",
      "🎁 Conteúdo Premium sempre renovado",
      "⭐ Acesso ao grupo fechado"
    ],
    hotCopy: "Esse não é pra curiosos. É pra quem quer tudo. Sem limites. Sem prazo. Quem entra aqui nunca mais precisa procurar em outro lugar.",
    buttonText: "👑 Garantir Acesso Vitalício",
    link: "https://pay.sunize.com.br/fVgonMQo",
    popular: true,
    save: "948,00"
  }
];

export const socialProofData = [
  {
    name: "Marina",
    action: "acabou de acessar",
    time: "há 2 minutos",
    avatar: "https://i.postimg.cc/02x3q4ys/256769d5a18d9b458ea8e9c5c1151610.jpg"
  },
  {
    name: "Carlos",
    action: "comprou o acesso",
    time: "há 5 minutos",
    avatar: "https://i.postimg.cc/CKqG6FDd/2cad4589fa88d5f51393515120d05984.jpg"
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
