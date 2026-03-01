import { Link } from "react-router-dom";
import { Play } from "lucide-react";

export const Footer = () => {


  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-1.5 mb-3">
              <Play className="w-4 h-4 text-primary fill-current" />
              <span className="font-bold">MatchFlix</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Conteúdo premium com acesso vitalício.
            </p>
          </div>

          <div>
            <h3 className="font-medium text-sm mb-3">Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-foreground transition-colors">Início</Link></li>
              <li><Link to="/cadastro" className="hover:text-foreground transition-colors">Cadastro</Link></li>
              <li><Link to="/login" className="hover:text-foreground transition-colors">Login</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-sm mb-3">Legal</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/termos" className="hover:text-foreground transition-colors">Termos</Link></li>
              <li><Link to="/privacidade" className="hover:text-foreground transition-colors">Privacidade</Link></li>
              <li>
                <a href="mailto:contato@matchflix.com" className="hover:text-foreground transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            &copy; 2023 MatchFlix. Todos os direitos reservados.
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            CNPJ: 58.971.404/0001-02
          </p>
        </div>
      </div>
    </footer>
  );
};
