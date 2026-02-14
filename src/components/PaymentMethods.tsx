
import { motion } from "framer-motion";
import { CreditCard, Shield } from "lucide-react";

export const PaymentMethods = () => {
  const paymentIcons = [
    { name: "Visa", icon: "/payment-icons/visa.svg" },
    { name: "Mastercard", icon: "/payment-icons/mastercard.svg" },
    { name: "PayPal", icon: "/payment-icons/paypal.svg" },
    { name: "Pix", icon: "/payment-icons/pix.svg" },
    { name: "PagSeguro", icon: "/payment-icons/pagseguro.svg" },
  ];

  return (
    <div className="rounded-lg border border-gray-100 p-3 bg-gray-50">
      <div className="flex items-center justify-center gap-1 mb-2">
        <CreditCard className="w-4 h-4 text-gray-500" />
        <span className="text-sm text-gray-600 font-medium">Formas de Pagamento</span>
        <Shield className="w-4 h-4 text-primary" />
      </div>
      <div className="flex flex-wrap justify-center items-center gap-3">
        {paymentIcons.map((payment, index) => (
          <motion.div
            key={payment.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex flex-col items-center gap-1"
          >
            <div className="w-10 h-10 flex items-center justify-center bg-white rounded-md shadow-sm">
              <img 
                src={payment.icon} 
                alt={payment.name} 
                className="w-6 h-6 object-contain"
                onError={(e) => {
                  // Fallback if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.src = "https://placehold.co/24x24?text=" + payment.name.charAt(0);
                }} 
              />
            </div>
            <span className="text-xs text-gray-500">{payment.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
