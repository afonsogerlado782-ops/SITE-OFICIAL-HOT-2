import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, User, Film, Play, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export const Header = () => {
  const { currentUser, isLoggedIn, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/95 backdrop-blur-sm border-b border-border py-2' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-1.5 z-50">
          <Play className="w-5 h-5 text-primary fill-current" />
          <span className="text-xl font-bold text-foreground">MatchFlix</span>
        </Link>
        
        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-3">
          {isLoggedIn ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-9 w-9 rounded-full p-0">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                      {currentUser?.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <Link to="/perfil"><DropdownMenuItem><User className="mr-2 h-4 w-4" />Perfil</DropdownMenuItem></Link>
                <Link to="/meus-filmes"><DropdownMenuItem><Film className="mr-2 h-4 w-4" />Meus Filmes</DropdownMenuItem></Link>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout}><LogOut className="mr-2 h-4 w-4" />Sair</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login"><Button variant="ghost" size="sm">Login</Button></Link>
              <Link to="/cadastro"><Button size="sm">Cadastrar</Button></Link>
            </div>
          )}
        </nav>
        
        {/* Mobile toggle */}
        <button 
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        
        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 top-14 z-40 bg-background/98 backdrop-blur-sm md:hidden"
            >
              <nav className="container mx-auto px-6 py-8 flex flex-col gap-4">
                {isLoggedIn ? (
                  <>
                    <Link to="/perfil" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 py-3 border-b border-border">
                      <User className="w-5 h-5" /> Perfil
                    </Link>
                    <Link to="/meus-filmes" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 py-3 border-b border-border">
                      <Film className="w-5 h-5" /> Meus Filmes
                    </Link>
                    <button onClick={() => { logout(); setMobileMenuOpen(false); }} className="flex items-center gap-3 py-3 text-destructive">
                      <LogOut className="w-5 h-5" /> Sair
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col gap-3 pt-4">
                    <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="outline" className="w-full">Login</Button>
                    </Link>
                    <Link to="/cadastro" onClick={() => setMobileMenuOpen(false)}>
                      <Button className="w-full">Cadastrar</Button>
                    </Link>
                  </div>
                )}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
