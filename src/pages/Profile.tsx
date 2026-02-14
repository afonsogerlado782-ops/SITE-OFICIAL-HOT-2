
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const Profile = () => {
  const { currentUser, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(currentUser?.name || "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!currentUser) {
    navigate("/login");
    return null;
  }

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Get current auth data
      const authDataStr = localStorage.getItem('authData');
      if (!authDataStr) {
        toast({
          title: "Erro",
          description: "Dados de autenticação não encontrados",
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }
      
      const authData = JSON.parse(authDataStr);
      
      // Update user name in authData
      if (authData.users[currentUser.email]) {
        authData.users[currentUser.email].name = name;
        localStorage.setItem('authData', JSON.stringify(authData));
        
        // Update current user in session
        const updatedUser = {
          ...currentUser,
          name: name
        };
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        
        // Refresh user data in context
        refreshUser();
        
        toast({
          title: "Perfil Atualizado",
          description: "Suas informações foram atualizadas com sucesso",
        });
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Ocorreu um erro ao atualizar o perfil",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-black to-gray-900">
      <Header />
      
      <div className="container max-w-4xl mx-auto px-4 py-12 flex-grow">
        <h1 className="text-3xl font-bold text-white mb-8">Meu Perfil</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Informações Pessoais</CardTitle>
                <CardDescription>Atualize seus dados pessoais</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUpdateProfile}>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        Nome Completo
                      </label>
                      <Input
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Seu nome"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Email
                      </label>
                      <Input
                        id="email"
                        value={currentUser.email}
                        readOnly
                        disabled
                        className="bg-gray-100 cursor-not-allowed"
                      />
                      <p className="text-xs text-gray-500">
                        O email não pode ser alterado
                      </p>
                    </div>
                  </div>
                  
                  <Button className="mt-6 w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Salvando..." : "Salvar Alterações"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
          
          <div className="col-span-1 md:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Sua Assinatura</CardTitle>
                <CardDescription>Detalhes da sua assinatura atual</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                  <h3 className="font-bold text-lg text-primary">Plano Premium</h3>
                  <p className="text-sm mt-1">Acesso ilimitado a todo o conteúdo</p>
                  <p className="font-bold mt-4">R$ 29,90/mês</p>
                </div>
                
                <div className="mt-6 space-y-4">
                  <div className="flex justify-between items-center pb-2 border-b">
                    <span>Status</span>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">
                      Ativo
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b">
                    <span>Próxima cobrança</span>
                    <span className="font-medium">15 de Junho, 2024</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b">
                    <span>Método de pagamento</span>
                    <span className="font-medium">Cartão de Crédito (•••• 4563)</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline">Alterar Plano</Button>
                <Button variant="destructive">Cancelar Assinatura</Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Profile;
