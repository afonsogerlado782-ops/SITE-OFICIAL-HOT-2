
import { Link } from "react-router-dom";
import { SocialLinks } from "./SocialLinks";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Shield, Heart } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white/80">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="inline-block mb-4">
              <span className="text-xl font-bold text-white">MatchFlix</span>
            </Link>
            <p className="text-sm text-white/60 mb-4">
              Match Flix oferece conteúdo premium com acesso vitalício e qualidade incomparável.
            </p>
            <SocialLinks variant="circle" color="white" />
          </div>
          
          <div>
            <h3 className="text-white font-medium mb-4">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-white/60 hover:text-white transition-colors">
                  Página Inicial
                </Link>
              </li>
              <li>
                <Link to="/cadastro" className="text-white/60 hover:text-white transition-colors">
                  Cadastro
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-white/60 hover:text-white transition-colors">
                  Login
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-medium mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/termos" className="text-white/60 hover:text-white transition-colors">
                  Termos de Serviço
                </Link>
              </li>
              <li>
                <Link to="/privacidade" className="text-white/60 hover:text-white transition-colors">
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <div className="flex items-center gap-2 text-white/60">
                  <Shield className="w-4 h-4" />
                  <span>100% Seguro</span>
                </div>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-medium mb-4">Contato</h3>
            <ul className="space-y-2">
              <li className="text-white/60">
                <a 
                  href="mailto:contato@matchflix.com" 
                  className="hover:text-white transition-colors"
                >
                  contato@matchflix.com
                </a>
              </li>
              <li className="text-white/60">
                <a 
                  href="https://wa.me/5538992546668" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  +55 (38) 99254-6668
                </a>
              </li>
              <li>
                <LanguageSwitcher />
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-white/60 mb-4 md:mb-0">
            &copy; {currentYear} Match Flix. Todos os direitos reservados.
          </p>
          <p className="text-sm text-white/60 flex items-center gap-1">
            <span>Feito com</span>
            <Heart className="w-4 h-4 text-primary" />
            <span>para nossos clientes</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
