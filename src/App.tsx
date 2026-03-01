
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { HelmetProvider, Helmet } from "react-helmet-async";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Register from "./pages/Register";
import Login from "./pages/Login";
import PasswordResetRequest from "./pages/PasswordResetRequest";
import PasswordReset from "./pages/PasswordReset";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Profile from "./pages/Profile";
import Films from "./pages/Films";
import Series from "./pages/Series";


import { ThemeProvider } from "./components/ThemeProvider";
import { useUtmTracking } from "./hooks/useUtmTracking";

const queryClient = new QueryClient();

const AppRoutes = () => {
  useUtmTracking();
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/cadastro" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/recuperar-senha" element={<PasswordResetRequest />} />
      <Route path="/redefinir-senha/:token" element={<PasswordReset />} />
      <Route path="/privacidade" element={<Privacy />} />
      <Route path="/termos" element={<Terms />} />
      <Route path="/perfil" element={<Profile />} />
      <Route path="/filmes" element={<Films />} />
      <Route path="/series" element={<Series />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <Helmet>
          <title>MatchFlix - Sua Plataforma de Streaming</title>
          <meta name="description" content="MatchFlix oferece os melhores filmes e séries com acesso vitalício e qualidade incomparável." />
          <meta name="theme-color" content="#ec4899" />
        </Helmet>
        <ThemeProvider>
          <TooltipProvider>
            <BrowserRouter>
              <AuthProvider>
                <Toaster />
                <Sonner />
                <AppRoutes />
              </AuthProvider>
            </BrowserRouter>
          </TooltipProvider>
        </ThemeProvider>
      </HelmetProvider>
    </QueryClientProvider>
  );
};

export default App;
