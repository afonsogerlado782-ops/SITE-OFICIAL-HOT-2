
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import { Shield, Mail, Lock, CreditCard } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { PaymentMethods } from "@/components/PaymentMethods";
import { loginUser, isUserLoggedIn } from "@/services/authService";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginComplete, setLoginComplete] = useState(false);
  const navigate = useNavigate();
  
  useEffect(() => {
    // Check if user is already logged in
    if (isUserLoggedIn()) {
      navigate("/");
    }
  }, [navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Form validation
    if (!email.trim() || !password) {
      toast({
        title: "Erro",
        description: "Por favor, preencha todos os campos.",
        variant: "destructive",
      });
      return;
    }
    
    if (!email.includes("@") || !email.includes(".")) {
      toast({
        title: "Erro",
        description: "Por favor, insira um email válido.",
        variant: "destructive",
      });
      return;
    }
    
    setIsSubmitting(true);
    
    // Using our auth service
    setTimeout(() => {
      const result = loginUser(email, password);
      setIsSubmitting(false);
      
      if (result.success) {
        setLoginComplete(true);
        toast({
          title: "Login realizado com sucesso!",
          description: `Bem-vindo(a) de volta, ${result.user?.name?.split(' ')[0]}!`,
        });
      } else {
        toast({
          title: "Falha no login",
          description: result.message,
          variant: "destructive",
        });
      }
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12">
      <div className="container mx-auto px-4">
        <div className="flex justify-center">
          <Link to="/" className="inline-block mb-8">
            <span className="text-2xl font-bold">MatchFlix</span>
          </Link>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100"
        >
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Acessar sua Conta
            </h2>
            <p className="text-gray-600">
              Entre para acessar conteúdo exclusivo e continuar sua experiência.
            </p>
          </div>
          
          {loginComplete ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                >
                  <Shield className="w-8 h-8 text-green-500" />
                </motion.div>
              </div>
              <h3 className="text-xl font-bold mb-2">Login Concluído!</h3>
              <p className="text-gray-600 mb-6">
                Login realizado com sucesso. Você será redirecionado para o conteúdo exclusivo.
              </p>
              <Link to="/">
                <Button className="w-full py-5">
                  Acessar conteúdo exclusivo
                </Button>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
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
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                    disabled={isSubmitting}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Senha
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="password"
                    placeholder="Sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                    disabled={isSubmitting}
                  />
                </div>
              </div>
              
              <div className="pt-2">
                <Button
                  type="submit"
                  className="w-full py-5 text-lg flex items-center justify-center gap-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processando...
                    </>
                  ) : (
                    <>
                      Entrar
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}
          
          <div className="mt-6 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
              <Shield className="w-4 h-4 text-primary" />
              <span>Seus dados estão protegidos e seguros</span>
            </div>
          </div>
          
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-600">
              Não tem uma conta? <Link to="/cadastro" className="text-primary font-medium hover:underline">Cadastre-se</Link>
            </p>
          </div>
          
          <div className="mt-8">
            <PaymentMethods />
          </div>
        </motion.div>
        
        <div className="mt-8 max-w-md mx-auto">
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
            <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-primary" />
              Acesso Seguro
            </h3>
            <p className="text-xs text-gray-600">
              Seus dados são criptografados e nunca compartilhados. Nosso site utiliza conexão segura SSL para proteger todas as suas informações durante o processo de login.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
