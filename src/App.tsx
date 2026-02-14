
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
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Profile from "./pages/Profile";
import MyMovies from "./pages/MyMovies";
import Films from "./pages/Films";
import Series from "./pages/Series";
import Plans from "./pages/Plans";
import { StickyCTA } from "./components/StickyCTA";
import { ThemeProvider } from "./components/ThemeProvider";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <Helmet>
          <title>MatchFlix - Sua Plataforma de Streaming</title>
          <meta name="description" content="MatchFlix oferece os melhores filmes e séries com acesso vitalício e qualidade incomparável." />
          <meta name="keywords" content="filmes, séries, streaming, matchflix, plataforma" />
          <meta property="og:title" content="MatchFlix - Sua Plataforma de Streaming" />
          <meta property="og:description" content="MatchFlix oferece os melhores filmes e séries com acesso vitalício e qualidade incomparável." />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://matchflix.com" />
          <meta property="og:image" content="/og-image.png" />
          <meta name="theme-color" content="#ec4899" />
        </Helmet>
        <ThemeProvider>
          <TooltipProvider>
            <BrowserRouter>
              <AuthProvider>
                <Toaster />
                <Sonner />
                <StickyCTA />
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/cadastro" element={<Register />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/privacidade" element={<Privacy />} />
                  <Route path="/termos" element={<Terms />} />
                  <Route path="/perfil" element={<Profile />} />
                  <Route path="/meus-filmes" element={<MyMovies />} />
                  <Route path="/filmes" element={<Films />} />
                  <Route path="/series" element={<Series />} />
                  <Route path="/planos" element={<Plans />} />
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </AuthProvider>
            </BrowserRouter>
          </TooltipProvider>
        </ThemeProvider>
      </HelmetProvider>
    </QueryClientProvider>
  );
};

export default App;
