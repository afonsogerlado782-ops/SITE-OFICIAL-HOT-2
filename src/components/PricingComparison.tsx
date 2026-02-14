
import { Check, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";

export const PricingComparison = () => {
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);
  
  const features = [
    {
      name: "Acesso a filmes e séries",
      basic: true,
      premium: true,
      family: true,
    },
    {
      name: "Qualidade de vídeo",
      basic: "HD (720p)",
      premium: "4K Ultra HD",
      family: "4K Ultra HD",
    },
    {
      name: "Dispositivos simultâneos",
      basic: "1",
      premium: "4",
      family: "6",
    },
    {
      name: "Conteúdo exclusivo",
      basic: false,
      premium: true,
      family: true,
    },
    {
      name: "Downloads para offline",
      basic: false,
      premium: true,
      family: "Ilimitados",
    },
    {
      name: "Perfis personalizados",
      basic: "1",
      premium: "2",
      family: "6",
    },
    {
      name: "Perfis infantis",
      basic: false,
      premium: false,
      family: true,
    },
    {
      name: "Sem anúncios",
      basic: false,
      premium: true,
      family: true,
    },
    {
      name: "Suporte prioritário",
      basic: false,
      premium: true,
      family: true,
    }
  ];

  const renderValue = (value: any, isPremium = false) => {
    if (typeof value === 'boolean') {
      return value ? (
        <div className="flex justify-center">
          <div className={`rounded-full ${isPremium ? 'bg-primary/10 p-1' : 'bg-green-100/50 p-1'}`}>
            <Check className={`w-5 h-5 ${isPremium ? 'text-primary' : 'text-green-500'}`} />
          </div>
        </div>
      ) : (
        <div className="flex justify-center">
          <div className="rounded-full bg-red-100/50 p-1">
            <X className="w-5 h-5 text-red-400" />
          </div>
        </div>
      );
    }
    
    return <span className={`font-medium ${isPremium ? 'text-primary' : ''}`}>{value}</span>;
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      transition={{ duration: 0.5 }}
      className="overflow-x-auto pb-6"
    >
      <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-100">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="py-6 px-8 bg-gradient-to-r from-gray-900 to-gray-800 text-white text-left rounded-tl-lg">
                <div className="text-lg font-bold">Recursos</div>
                <div className="text-xs font-normal mt-1 text-gray-300">Compare os planos</div>
              </th>
              
              <motion.th 
                className={`py-6 px-8 bg-gradient-to-r from-gray-900 to-gray-800 text-white text-center ${hoveredPlan === 'basic' ? 'bg-opacity-90 scale-105' : ''}`}
                onMouseEnter={() => setHoveredPlan('basic')}
                onMouseLeave={() => setHoveredPlan(null)}
                whileHover={{ scale: 1.02 }}
              >
                <div className="text-lg font-bold">Básico</div>
                <div className="text-sm font-normal mt-2 text-gray-300">
                  <span className="text-xs line-through mr-1 opacity-70">R$29,90</span>
                  <span className="text-white">R$19,90</span><span className="text-xs">/mês</span>
                </div>
              </motion.th>
              
              <motion.th 
                className={`py-6 px-8 bg-gradient-to-r from-primary to-primary/80 text-white text-center relative`}
                onMouseEnter={() => setHoveredPlan('premium')}
                onMouseLeave={() => setHoveredPlan(null)}
                whileHover={{ scale: 1.05 }}
              >
                <div className="absolute -top-3 left-0 right-0 mx-auto w-max bg-white text-primary text-xs font-bold px-3 py-1 rounded-full shadow-md">MAIS POPULAR</div>
                <div className="text-lg font-bold">Premium</div>
                <div className="text-sm font-normal mt-2 text-white/90">
                  <span className="text-xs line-through mr-1 opacity-70">R$39,90</span>
                  <span className="text-white">R$29,90</span><span className="text-xs">/mês</span>
                </div>
              </motion.th>
              
              <motion.th 
                className={`py-6 px-8 bg-gradient-to-r from-gray-900 to-gray-800 text-white text-center rounded-tr-lg ${hoveredPlan === 'family' ? 'bg-opacity-90 scale-105' : ''}`}
                onMouseEnter={() => setHoveredPlan('family')}
                onMouseLeave={() => setHoveredPlan(null)}
                whileHover={{ scale: 1.02 }}
              >
                <div className="text-lg font-bold">Família</div>
                <div className="text-sm font-normal mt-2 text-gray-300">
                  <span className="text-xs line-through mr-1 opacity-70">R$59,90</span>
                  <span className="text-white">R$39,90</span><span className="text-xs">/mês</span>
                </div>
              </motion.th>
            </tr>
          </thead>
          <tbody>
            {features.map((feature, index) => (
              <motion.tr 
                key={index} 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <td className="py-4 px-8 border-b border-gray-100">
                  <div className="font-medium">{feature.name}</div>
                </td>
                
                <td className={`py-4 px-8 text-center border-b border-gray-100 ${hoveredPlan === 'basic' ? 'bg-blue-50/50' : ''}`}>
                  {renderValue(feature.basic)}
                </td>
                
                <td className={`py-4 px-8 text-center border-b border-gray-100 bg-primary/5 ${hoveredPlan === 'premium' ? 'bg-primary/10' : ''}`}>
                  {renderValue(feature.premium, true)}
                </td>
                
                <td className={`py-4 px-8 text-center border-b border-gray-100 ${hoveredPlan === 'family' ? 'bg-blue-50/50' : ''}`}>
                  {renderValue(feature.family)}
                </td>
              </motion.tr>
            ))}
            
            <tr>
              <td className="py-6 px-8"></td>
              <td className="py-6 px-8 text-center">
                <Link to="/cadastro">
                  <Button 
                    variant="outline" 
                    className="w-full relative overflow-hidden group hover:border-gray-300"
                    onMouseEnter={() => setHoveredPlan('basic')}
                    onMouseLeave={() => setHoveredPlan(null)}
                  >
                    <span className="relative z-10">Escolher Básico</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </Button>
                </Link>
              </td>
              <td className="py-6 px-8 text-center">
                <Link to="/cadastro">
                  <Button 
                    className="w-full relative overflow-hidden group shadow-md shadow-primary/20"
                    onMouseEnter={() => setHoveredPlan('premium')}
                    onMouseLeave={() => setHoveredPlan(null)}
                  >
                    <span className="relative z-10">Escolher Premium</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </Button>
                </Link>
              </td>
              <td className="py-6 px-8 text-center">
                <Link to="/cadastro">
                  <Button 
                    variant="outline" 
                    className="w-full relative overflow-hidden group hover:border-gray-300"
                    onMouseEnter={() => setHoveredPlan('family')}
                    onMouseLeave={() => setHoveredPlan(null)}
                  >
                    <span className="relative z-10">Escolher Família</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </Button>
                </Link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div className="mt-6 text-center space-y-2">
        <p className="text-base text-gray-700 font-medium">
          Todos os planos incluem 7 dias de teste grátis. Cancele quando quiser.
        </p>
        <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
          <Check className="w-4 h-4 text-green-500" /> 
          Satisfação garantida ou seu dinheiro de volta
        </p>
      </div>
    </motion.div>
  );
};
