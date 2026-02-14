
import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, User, Film, Play, Bell, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const Header = () => {
  const { currentUser, isLoggedIn, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  return (
    <header 
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        isScrolled 
          ? 'bg-black/95 backdrop-blur-sm border-white/10 py-2' 
          : 'bg-black/70 backdrop-blur-sm border-transparent py-4'
      }`}
      role="banner"
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 z-50" aria-label="MatchFlix home page">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-1.5"
          >
            <span className="text-primary" aria-hidden="true">
              <Play className="w-5 h-5 fill-current" />
            </span>
            <span className="text-2xl font-bold text-white">MatchFlix</span>
          </motion.div>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {/* Removidos os links de Filmes, Séries e Planos */}
          
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <button 
                className="text-white/80 hover:text-white transition-colors"
                aria-label="Notificações"
              >
                <Bell className="w-5 h-5" />
              </button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full" aria-label="Menu de usuário">
                    <Avatar className="h-10 w-10 border-2 border-primary/20 hover:border-primary transition-colors">
                      <AvatarFallback className="bg-primary text-white">
                        {currentUser?.name.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                  <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <Link to="/perfil">
                    <DropdownMenuItem>
                      <User className="mr-2 h-4 w-4" />
                      <span>Perfil</span>
                    </DropdownMenuItem>
                  </Link>
                  <Link to="/meus-filmes">
                    <DropdownMenuItem>
                      <Film className="mr-2 h-4 w-4" />
                      <span>Meus Filmes</span>
                    </DropdownMenuItem>
                  </Link>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sair</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/login">
                <Button variant="ghost" className="text-white hover:text-white/80">
                  Login
                </Button>
              </Link>
              <Link to="/cadastro">
                <Button className="hover-glow">Cadastrar</Button>
              </Link>
            </div>
          )}
        </nav>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        
        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="fixed inset-0 top-16 z-40 bg-black/95 backdrop-blur-md flex flex-col md:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Menu mobile"
            >
              <nav className="container mx-auto px-4 py-8 flex flex-col gap-6" aria-label="Mobile navigation">
                {/* Removidos os links de Filmes, Séries e Planos */}
                
                <div className="pt-4 mt-auto">
                  {isLoggedIn ? (
                    <div className="space-y-4">
                      <Link to="/perfil" className="flex items-center gap-3 text-white py-2">
                        <User className="w-5 h-5" />
                        <span>Meu Perfil</span>
                      </Link>
                      <Link to="/meus-filmes" className="flex items-center gap-3 text-white py-2">
                        <Film className="w-5 h-5" />
                        <span>Meus Filmes</span>
                      </Link>
                      <button 
                        onClick={logout}
                        className="flex items-center gap-3 text-white py-2"
                        aria-label="Sair da conta"
                      >
                        <LogOut className="w-5 h-5" />
                        <span>Sair</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Link to="/login">
                        <Button variant="outline" className="w-full">Login</Button>
                      </Link>
                      <Link to="/cadastro">
                        <Button className="w-full">Cadastrar</Button>
                      </Link>
                    </div>
                  )}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
