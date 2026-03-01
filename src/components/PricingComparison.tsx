
import { Check, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useState } from "react";

import { PaymentModal } from "@/components/PaymentModal";

export const PricingComparison = () => {
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<{ title: string; price: string; type: string } | null>(null);

  const handlePlanClick = (planType: string) => {
    let plan = null;
    if (planType === 'basic') plan = { title: "1 Mês", type: "1_month", price: "19,90" };
    if (planType === 'premium') plan = { title: "Vitalício", type: "lifetime", price: "49,90" };
    if (planType === 'family') plan = { title: "3 Meses", type: "3_months", price: "24,90" }; // Mapping "Family" to 3 months for now or defining new plans

    // Adjust mapping as per USER'S 3 plans: 1 Mês, 3 Meses, Vitalício.
    // Let's map: Basic -> 1 Mês, Family -> 3 Meses, Premium -> Vitalício (Popular)

    if (plan) {
      setSelectedPlan(plan);
      setIsModalOpen(true);
    }
  };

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
      <div className="hidden md:block rounded-2xl overflow-hidden shadow-xl border border-gray-100">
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
                <Button
                  variant="outline"
                  className="w-full relative overflow-hidden group hover:border-gray-300"
                  onMouseEnter={() => setHoveredPlan('basic')}
                  onMouseLeave={() => setHoveredPlan(null)}
                  onClick={() => handlePlanClick('basic')}
                >
                  <span className="relative z-10">Escolher Básico</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Button>
              </td>
              <td className="py-6 px-8 text-center">
                <Button
                  className="w-full relative overflow-hidden group shadow-md shadow-primary/20"
                  onMouseEnter={() => setHoveredPlan('premium')}
                  onMouseLeave={() => setHoveredPlan(null)}
                  onClick={() => handlePlanClick('premium')}
                >
                  <span className="relative z-10">Escolher Premium</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Button>
              </td>
              <td className="py-6 px-8 text-center">
                <Button
                  variant="outline"
                  className="w-full relative overflow-hidden group hover:border-gray-300"
                  onMouseEnter={() => setHoveredPlan('family')}
                  onMouseLeave={() => setHoveredPlan(null)}
                  onClick={() => handlePlanClick('family')}
                >
                  <span className="relative z-10">Escolher Família</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Mobile View - Cards */}
      <div className="md:hidden space-y-6">
        {/* Basic Plan */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="p-6 bg-gray-900 text-white text-center">
            <h3 className="text-xl font-bold">Básico</h3>
            <div className="mt-2">
              <span className="text-sm line-through opacity-70 mr-2">R$29,90</span>
              <span className="text-2xl font-bold">R$19,90</span>
              <span className="text-sm">/mês</span>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {features.map((feature, idx) => (
              <div key={idx} className="flex justify-between items-center border-b border-gray-50 pb-2 last:border-0">
                <span className="text-sm text-gray-600">{feature.name}</span>
                <span>{renderValue(feature.basic)}</span>
              </div>
            ))}
            <Button variant="outline" className="w-full" onClick={() => handlePlanClick('basic')}>Escolher Básico</Button>
          </div>
        </div>

        {/* Premium Plan */}
        <div className="bg-white rounded-xl shadow-xl border-2 border-primary overflow-hidden relative transform scale-105">
          <div className="absolute top-0 inset-x-0 bg-primary text-white text-xs font-bold text-center py-1">MAIS POPULAR</div>
          <div className="p-6 pt-8 bg-gradient-to-b from-gray-900 to-gray-800 text-white text-center">
            <h3 className="text-xl font-bold text-primary">Premium</h3>
            <div className="mt-2">
              <span className="text-sm line-through opacity-70 mr-2">R$39,90</span>
              <span className="text-3xl font-bold text-white">R$29,90</span>
              <span className="text-sm">/mês</span>
            </div>
          </div>
          <div className="p-6 space-y-4 bg-primary/5">
            {features.map((feature, idx) => (
              <div key={idx} className="flex justify-between items-center border-b border-primary/10 pb-2 last:border-0">
                <span className="text-sm text-gray-700 font-medium">{feature.name}</span>
                <span>{renderValue(feature.premium, true)}</span>
              </div>
            ))}
            <Button className="w-full bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20" onClick={() => handlePlanClick('premium')}>Escolher Premium</Button>
          </div>
        </div>

        {/* Family Plan */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="p-6 bg-gray-900 text-white text-center">
            <h3 className="text-xl font-bold">Família</h3>
            <div className="mt-2">
              <span className="text-sm line-through opacity-70 mr-2">R$59,90</span>
              <span className="text-2xl font-bold">R$39,90</span>
              <span className="text-sm">/mês</span>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {features.map((feature, idx) => (
              <div key={idx} className="flex justify-between items-center border-b border-gray-50 pb-2 last:border-0">
                <span className="text-sm text-gray-600">{feature.name}</span>
                <span>{renderValue(feature.family)}</span>
              </div>
            ))}
            <Button variant="outline" className="w-full" onClick={() => handlePlanClick('family')}>Escolher Família</Button>
          </div>
        </div>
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
      <PaymentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        plan={selectedPlan}
      />
    </motion.div>
  );
};
