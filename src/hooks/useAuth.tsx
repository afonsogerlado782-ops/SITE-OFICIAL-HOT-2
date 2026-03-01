
import { useState, useEffect, createContext, useContext } from "react";
import { getCurrentUser, isUserLoggedIn, logoutUser } from "@/services/authService";
import { useNavigate } from "react-router-dom";
import { toast } from "@/components/ui/use-toast";

interface User {
  id: string;
  name: string;
  email: string;
  cpf?: string;
  avatarUrl?: string;
}

interface AuthContextType {
  currentUser: User | null;
  isLoggedIn: boolean;
  logout: () => void;
  refreshUser: () => void;
  redirectToLogin: (message?: string) => void;
  updateProfile: (updates: Partial<User>) => boolean;
}

const AuthContext = createContext<AuthContextType>({
  currentUser: null,
  isLoggedIn: false,
  logout: () => {},
  refreshUser: () => {},
  redirectToLogin: () => {},
  updateProfile: () => false,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const navigate = useNavigate();

  const refreshUser = () => {
    const user = getCurrentUser();
    setCurrentUser(user);
    setIsLoggedIn(!!user);
  };

  const logout = () => {
    logoutUser();
    refreshUser();
    toast({
      title: "Desconectado",
      description: "Você foi desconectado com sucesso",
    });
    navigate("/");
  };
  
  const redirectToLogin = (message?: string) => {
    if (message) {
      toast({
        title: "Acesso Restrito",
        description: message || "Por favor, faça login para continuar",
      });
    }
    navigate("/login");
  };
  
  const updateProfile = (updates: Partial<User>): boolean => {
    try {
      if (!currentUser) return false;
      
      // Get current auth data
      const authDataStr = localStorage.getItem('authData');
      if (!authDataStr) return false;
      
      const authData = JSON.parse(authDataStr);
      
      // Update user in authData
      if (authData.users[currentUser.email]) {
        // Apply updates
        Object.assign(authData.users[currentUser.email], updates);
        
        // Save to localStorage
        localStorage.setItem('authData', JSON.stringify(authData));
        
        // Update current user in session
        const updatedUser = {
          ...currentUser,
          ...updates
        };
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        
        // Refresh user data in context
        refreshUser();
        return true;
      }
      
      return false;
    } catch (error) {
      console.error("Error updating profile:", error);
      return false;
    }
  };

  useEffect(() => {
    refreshUser();
    
    const handler = () => refreshUser();
    window.addEventListener('authChanged', handler);
    return () => {
      window.removeEventListener('authChanged', handler);
    };
  }, []);

  return (
    <AuthContext.Provider value={{ 
      currentUser, 
      isLoggedIn, 
      logout, 
      refreshUser, 
      redirectToLogin,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default useAuth;
