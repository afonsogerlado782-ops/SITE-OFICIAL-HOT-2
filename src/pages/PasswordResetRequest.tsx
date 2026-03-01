
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/use-toast";
import { Link } from "react-router-dom";
import { generateResetToken } from "@/services/authService";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Mail, ArrowLeft, Check } from "lucide-react";
import { BackButton } from "@/components/BackButton";

const PasswordResetRequest = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requestComplete, setRequestComplete] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Por favor, digite seu email");
      return;
    }

    setIsSubmitting(true);

    // Simulating API delay
    setTimeout(() => {
      const result = generateResetToken(email);

      if (result.success) {
        setRequestComplete(true);
        toast({
          title: "Solicitação enviada",
          description: "Verifique seu email para redefinir sua senha",
        });

        // In a real app, you would send an email with the reset link
        // For this demo, we'll just log the token
        console.log("Reset token for demonstration:", result.token);
      } else {
        setError(result.message);
        toast({
          title: "Erro",
          description: result.message,
          variant: "destructive",
        });
      }

      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-black relative">
      <BackButton className="text-gray-100 hover:bg-gray-800" />
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-center">
          <Link to="/" className="inline-block mb-8">
            <span className="text-2xl font-bold text-white">MatchFlix</span>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md mx-auto bg-neutral-900 p-8 rounded-2xl shadow-xl border border-neutral-800"
        >
          {requestComplete ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Solicitação Enviada!</h3>
              <p className="text-gray-300 mb-6">
                Se o email {email} estiver registrado, você receberá instruções para redefinir sua senha.
              </p>
              <Link to="/login">
                <Button className="w-full py-5">
                  Voltar para o Login
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">
                  Esqueceu sua senha?
                </h2>
                <p className="text-gray-300">
                  Digite seu email para receber um link de redefinição de senha.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Email
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      placeholder="seu.email@exemplo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 rounded-lg border ${error ? 'border-red-500 bg-neutral-950' : 'border-neutral-700 bg-neutral-950'} text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary`}
                      disabled={isSubmitting}
                    />
                  </div>
                  {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    className="w-full py-5 flex items-center justify-center gap-2"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Processando...
                      </>
                    ) : (
                      <>
                        Enviar Link de Redefinição
                      </>
                    )}
                  </Button>
                </div>
              </form>

              <div className="mt-6 text-center">
                <Link to="/login" className="flex items-center justify-center gap-1 text-primary hover:underline text-sm">
                  <ArrowLeft className="h-4 w-4" />
                  Voltar para o Login
                </Link>
              </div>
            </>
          )}
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default PasswordResetRequest;
