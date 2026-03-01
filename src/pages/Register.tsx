
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/use-toast";
import { Check, Shield, User, Mail, Lock, CreditCard, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { PaymentMethods } from "@/components/PaymentMethods";
import { SocialLinks } from "@/components/SocialLinks";
import { SocialLoginButtons } from "@/components/SocialLoginButtons";
import { Footer } from "@/components/Footer";
import { registerUser, isUserLoggedIn } from "@/services/authService";
import { Checkbox } from "@/components/ui/checkbox";
import { BackButton } from "@/components/BackButton";
import { UtmifyService } from "@/services/utmify";
import { getUtmParams } from "@/utils/utmUtils";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registrationComplete, setRegistrationComplete] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [passwordMessage, setPasswordMessage] = useState("");
  const [formErrors, setFormErrors] = useState({
    name: "",
    email: "",

    password: "",
    confirmPassword: "",
    terms: ""
  });

  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in
    if (isUserLoggedIn()) {
      navigate("/");
    }
  }, [navigate]);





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

  // Update password and check its strength
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    checkPasswordStrength(newPassword);
    validateField('password', newPassword);

    // Also validate confirm password when password changes
    if (confirmPassword) {
      validateField('confirmPassword', confirmPassword);
    }
  };

  // Field validation
  const validateField = (field: string, value: string | boolean) => {
    const newErrors = { ...formErrors };

    switch (field) {
      case 'name':
        newErrors.name = value.toString().trim() ? "" : "Nome é obrigatório";
        break;
      case 'email':
        if (!value.toString().trim()) {
          newErrors.email = "Email é obrigatório";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.toString())) {
          newErrors.email = "Email inválido";
        } else {
          newErrors.email = "";
        }
        break;

      case 'password':
        if (!value) {
          newErrors.password = "Senha é obrigatória";
        } else if (value.toString().length < 6) {
          newErrors.password = "Senha deve ter pelo menos 6 caracteres";
        } else {
          newErrors.password = "";
        }
        break;
      case 'confirmPassword':
        if (!value) {
          newErrors.confirmPassword = "Confirme sua senha";
        } else if (value.toString() !== password) {
          newErrors.confirmPassword = "As senhas não coincidem";
        } else {
          newErrors.confirmPassword = "";
        }
        break;
      case 'terms':
        newErrors.terms = value ? "" : "Você precisa aceitar os termos e condições";
        break;
      default:
        break;
    }

    setFormErrors(newErrors);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    validateField('name', name);
    validateField('email', email);

    validateField('password', password);
    validateField('confirmPassword', confirmPassword);
    validateField('terms', acceptTerms);

    // Check for any errors
    const hasErrors = Object.values(formErrors).some(error => error !== "");

    if (!acceptTerms) {
      setFormErrors(prev => ({
        ...prev,
        terms: "Você precisa aceitar os termos e condições"
      }));

      toast({
        title: "Erro",
        description: "Você precisa aceitar os termos e condições para continuar.",
        variant: "destructive",
      });
      return;
    }

    if (hasErrors) {
      toast({
        title: "Erro",
        description: "Por favor, corrija os erros nos campos antes de continuar.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    // Using our auth service with CPF now included
    setTimeout(async () => {
      const result = registerUser(name, email, password, undefined, acceptTerms);
      setIsSubmitting(false);

      if (result.success) {
        setRegistrationComplete(true);
        toast({
          title: "Cadastro realizado com sucesso!",
          description: `Bem-vindo(a), ${name.split(' ')[0]}!`,
        });

        // --- UTMIFY INTEGRATION START ---
        try {
          const utmParams = getUtmParams();
          const orderId = `ord_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;

          await UtmifyService.sendOrder({
            orderId: orderId,
            platform: "MatchFlix", // Or your platform name
            paymentMethod: "free_price", // Initial registration might be free or waiting for plan selection
            status: "waiting_payment",
            createdAt: UtmifyService.formatDate(new Date()),
            approvedDate: null,
            refundedAt: null,
            customer: {
              name: name,
              email: email,
              phone: null, // Add phone field to form if needed
              document: null,
              country: "BR",
              ip: "127.0.0.1" // In a real app, this should be the user's IP, often better handled server-side
            },
            products: [
              {
                id: "plan_default", // You might want to grab the selected plan from context/url
                name: "Acesso Premium",
                planId: null,
                planName: null,
                quantity: 1,
                priceInCents: 0 // Update this if you have the price available
              }
            ],
            trackingParameters: utmParams,
            commission: {
              totalPriceInCents: 0,
              gatewayFeeInCents: 0,
              userCommissionInCents: 0
            },
            isTest: true // Set to false in production
          });

          // Store orderId in localStorage for the Simulation Component
          localStorage.setItem("lastOrderId", orderId);

        } catch (error) {
          console.error("Failed to send order to Utmify", error);
        }
        // --- UTMIFY INTEGRATION END ---

      } else {
        toast({
          title: "Falha no cadastro",
          description: result.message,
          variant: "destructive",
        });
      }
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
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-white mb-2">
              Crie sua conta
            </h2>
            <p className="text-gray-300">
              Cadastre-se para acessar ofertas exclusivas e finalizar sua compra com segurança.
            </p>
          </div>

          {registrationComplete ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Cadastro Concluído!</h3>
              <p className="text-gray-300 mb-6">
                Seu cadastro foi realizado com sucesso. Agora você pode acessar todas as funcionalidades.
              </p>
              <Link to="/">
                <Button className="w-full py-5">
                  Voltar para a página inicial
                </Button>
              </Link>

            </div>
          ) : (
            <>
              <div className="mb-6">
                <SocialLoginButtons />

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                  </div>
                  <div className="relative flex justify-center">
                    <span className="bg-neutral-900 px-4 text-sm text-gray-400">ou cadastre-se com email</span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Nome completo
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="Seu nome completo"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        validateField('name', e.target.value);
                      }}
                      onBlur={(e) => validateField('name', e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 rounded-lg border ${formErrors.name ? 'border-red-500 bg-red-950' : 'border-neutral-700 bg-neutral-950'
                        } text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary`}
                      disabled={isSubmitting}
                    />
                  </div>
                  {formErrors.name && <p className="text-red-500 text-sm mt-1">{formErrors.name}</p>}
                </div>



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
                      onChange={(e) => {
                        setEmail(e.target.value);
                        validateField('email', e.target.value);
                      }}
                      onBlur={(e) => validateField('email', e.target.value)}
                      className={`w-full pl-10 pr-4 py-3 rounded-lg border ${formErrors.email ? 'border-red-500 bg-red-950' : 'border-neutral-700 bg-neutral-950'
                        } text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary`}
                      disabled={isSubmitting}
                    />
                  </div>
                  {formErrors.email && <p className="text-red-500 text-sm mt-1">{formErrors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">
                    Senha
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Mínimo 6 caracteres"
                      value={password}
                      onChange={handlePasswordChange}
                      onBlur={(e) => validateField('password', e.target.value)}
                      className={`w-full pl-10 pr-12 py-3 rounded-lg border ${formErrors.password ? 'border-red-500 bg-red-950' : 'border-neutral-700 bg-neutral-950'
                        } text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary`}
                      disabled={isSubmitting}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                      onClick={() => setShowPassword(prev => !prev)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {formErrors.password && <p className="text-red-500 text-sm mt-1">{formErrors.password}</p>}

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
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        validateField('confirmPassword', e.target.value);
                      }}
                      onBlur={(e) => validateField('confirmPassword', e.target.value)}
                      className={`w-full pl-10 pr-12 py-3 rounded-lg border ${formErrors.confirmPassword ? 'border-red-500 bg-red-950' : 'border-neutral-700 bg-neutral-950'
                        } text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary`}
                      disabled={isSubmitting}
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                      onClick={() => setShowConfirmPassword(prev => !prev)}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  {formErrors.confirmPassword && <p className="text-red-500 text-sm mt-1">{formErrors.confirmPassword}</p>}
                </div>

                <div className="flex items-start gap-3 mt-4">
                  <div className="flex items-center h-5 mt-1">
                    <Checkbox
                      id="terms"
                      checked={acceptTerms}
                      onCheckedChange={(checked) => {
                        const isChecked = Boolean(checked);
                        setAcceptTerms(isChecked);
                        validateField('terms', isChecked);
                      }}
                      className={formErrors.terms ? "border-red-500" : ""}
                    />
                  </div>
                  <div>
                    <label htmlFor="terms" className="text-sm text-gray-300">
                      Aceito os <Link to="/termos" className="text-primary hover:underline">Termos de Uso</Link> e a <Link to="/privacidade" className="text-primary hover:underline">Política de Privacidade</Link>
                    </label>
                    {formErrors.terms && <p className="text-red-500 text-sm mt-1">{formErrors.terms}</p>}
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
                        Criar conta
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </>
          )}

          <div className="mt-6 pt-4 border-t border-neutral-800">
            <div className="flex items-center justify-center gap-2 text-sm text-gray-300">
              <Shield className="w-4 h-4 text-primary" />
              <span>Seus dados estão protegidos e seguros</span>
            </div>
          </div>

          <div className="mt-4 text-center">
            <p className="text-sm text-gray-300">
              Já tem uma conta? <Link to="/login" className="text-primary font-medium hover:underline">Entrar</Link>
            </p>
          </div>

          <div className="mt-8">
            <PaymentMethods />
          </div>

          <div className="mt-6 flex justify-center">
            <SocialLinks />
          </div>
        </motion.div>

        <div className="mt-8 max-w-md mx-auto">
          <div className="bg-neutral-900 rounded-xl p-4 border border-neutral-800">
            <h3 className="text-sm font-medium text-gray-200 mb-2 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-primary" />
              Compra Segura
            </h3>
            <p className="text-xs text-gray-400">
              Seus dados são criptografados e nunca compartilhados. Nosso site utiliza conexão segura SSL para proteger todas as suas informações durante o processo de compra.
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <div className="text-sm text-gray-300 space-x-4">
            <Link to="/privacidade" className="hover:underline text-gray-300">Política de Privacidade</Link>
            <span>•</span>
            <Link to="/termos" className="hover:underline text-gray-300">Termos de Uso</Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Register;
