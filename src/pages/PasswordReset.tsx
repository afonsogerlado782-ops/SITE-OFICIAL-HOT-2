
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/use-toast";
import { Link, useNavigate, useParams } from "react-router-dom";
import { resetPassword } from "@/services/authService";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Lock, Eye, EyeOff, ArrowLeft, Check, X } from "lucide-react";
import { BackButton } from "@/components/BackButton";

const PasswordReset = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resetComplete, setResetComplete] = useState(false);
  const [tokenValid, setTokenValid] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [passwordMessage, setPasswordMessage] = useState("");
  const [error, setError] = useState("");

  // Function to check password strength
  const checkPasswordStrength = (password: string) => {
    let strength = 0;
    let message = "";

    if (password.length === 0) {
      setPasswordStrength(0);
      setPasswordMessage("");
      return;
    }

    // Length check
    if (password.length >= 6) strength += 1;
    if (password.length >= 10) strength += 1;

    // Complexity checks
    if (/[A-Z]/.test(password)) strength += 1; // Has uppercase
    if (/[0-9]/.test(password)) strength += 1; // Has number
    if (/[^A-Za-z0-9]/.test(password)) strength += 1; // Has special char

    // Set message based on strength
    if (strength <= 1) {
      message = "Muito fraca";
    } else if (strength <= 2) {
      message = "Fraca";
    } else if (strength <= 3) {
      message = "Média";
    } else if (strength <= 4) {
      message = "Forte";
    } else {
      message = "Muito forte";
    }

    setPasswordStrength(strength);
    setPasswordMessage(message);
  };

  // Function to get password strength color
  const getPasswordStrengthColor = () => {
    if (passwordStrength <= 1) return "bg-red-500";
    if (passwordStrength <= 2) return "bg-orange-500";
    if (passwordStrength <= 3) return "bg-yellow-500";
    if (passwordStrength <= 4) return "bg-lime-500";
    return "bg-green-500";
  };

  // Check if token is valid
  useEffect(() => {
    if (!token) {
      setTokenValid(false);
      toast({
        title: "Erro",
        description: "Token inválido ou expirado",
        variant: "destructive",
      });
    }
  }, [token]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!password) {
      setError("Por favor, digite uma nova senha");
      return;
    }

    if (password.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres");
      return;
    }

    if (password !== confirmPassword) {
      setError("As senhas não coincidem");
      return;
    }

    setIsSubmitting(true);

    // Simulating API delay
    setTimeout(() => {
      if (token) {
        const result = resetPassword(token, password);

        if (result.success) {
          setResetComplete(true);
          toast({
            title: "Senha redefinida",
            description: "Sua senha foi redefinida com sucesso",
          });
        } else {
          setError(result.message);
          toast({
            title: "Erro",
            description: result.message,
            variant: "destructive",
          });
        }
      } else {
        setError("Token inválido");
      }

      setIsSubmitting(false);
    }, 1000);
  };

  if (!tokenValid) {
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
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <X className="w-8 h-8 text-red-400" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Link Inválido</h3>
              <p className="text-gray-300 mb-6">
                Este link de redefinição de senha é inválido ou expirou.
              </p>
              <Link to="/recuperar-senha">
                <Button className="w-full py-5">
                  Solicitar novo link
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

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
          {resetComplete ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-400" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Senha Redefinida!</h3>
              <p className="text-gray-300 mb-6">
                Sua senha foi redefinida com sucesso. Agora você pode fazer login com sua nova senha.
              </p>
              <Link to="/login">
                <Button className="w-full py-5">
                  Fazer Login
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">
                  Redefinir Senha
                </h2>
                <p className="text-gray-300">
                  Digite sua nova senha abaixo.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Nova senha
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Mínimo 6 caracteres"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        checkPasswordStrength(e.target.value);
                      }}
                      className={`w-full pl-10 pr-12 py-3 rounded-lg border ${error ? 'border-red-500 bg-neutral-950' : 'border-neutral-700 bg-neutral-950'} text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary`}
                      disabled={isSubmitting}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-200"
                      onClick={() => setShowPassword(prev => !prev)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>

                  {/* Password strength indicator */}
                  {password && (
                    <div className="mt-2">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-gray-300">Força da senha:</span>
                        <span className={`text-xs font-medium ${passwordStrength <= 1 ? 'text-red-500' :
                          passwordStrength <= 2 ? 'text-orange-500' :
                            passwordStrength <= 3 ? 'text-yellow-500' :
                              passwordStrength <= 4 ? 'text-lime-500' : 'text-green-500'
                          }`}>
                          {passwordMessage}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-neutral-800 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getPasswordStrengthColor()}`}
                          style={{ width: `${Math.min(passwordStrength * 20, 100)}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Confirmar senha
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirme sua senha"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className={`w-full pl-10 pr-12 py-3 rounded-lg border ${error && password !== confirmPassword ? 'border-red-500 bg-neutral-950' : 'border-neutral-700 bg-neutral-950'} text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary`}
                      disabled={isSubmitting}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-200"
                      onClick={() => setShowConfirmPassword(prev => !prev)}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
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
                        Redefinir Senha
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
}

export default PasswordReset;
