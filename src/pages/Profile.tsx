
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

const Profile = () => {
  const { currentUser, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [avatarUrl, setAvatarUrl] = useState(currentUser?.avatarUrl || "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string>(currentUser?.avatarUrl || "");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  if (!currentUser) {
    navigate("/login");
    return null;
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setPreviewUrl(dataUrl);
      setAvatarUrl(dataUrl);
    };
    reader.readAsDataURL(file);
  };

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
      
      // Update avatar in authData
      if (authData.users[currentUser.email]) {
        authData.users[currentUser.email].avatarUrl = avatarUrl;
        localStorage.setItem('authData', JSON.stringify(authData));
        
        // Update current user in session
        const updatedUser = {
          ...currentUser,
          avatarUrl: avatarUrl
        };
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        
        // Refresh user data in context
        refreshUser();
        
        toast({
          title: "Foto atualizada",
          description: "Sua foto de perfil foi atualizada com sucesso",
        });
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Ocorreu um erro ao atualizar a foto de perfil",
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
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Foto de Perfil</CardTitle>
                <CardDescription>Selecione uma foto do seu celular</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUpdateProfile}>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label htmlFor="file" className="text-sm font-medium">
                        Escolha uma foto
                      </label>
                      <input
                        id="file"
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="block w-full text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                      />
                      {previewUrl && (
                        <div className="mt-2">
                          <img
                            src={previewUrl}
                            alt="Prévia do avatar"
                            className="h-24 w-24 rounded-full object-cover border"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <Button className="mt-6 w-full" disabled={isSubmitting || (!selectedFile && !avatarUrl)}>
                    {isSubmitting ? "Salvando..." : "Salvar Foto"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
          <div className="col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Trocar Senha</CardTitle>
                <CardDescription>
                  Enviaremos um código para o seu email para você criar uma nova senha.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-300 mb-4">
                  Para sua segurança, a troca de senha é feita por um link enviado
                  para o email <span className="font-semibold">{currentUser.email}</span>.
                </p>
                <Link to="/recuperar-senha">
                  <Button className="w-full">
                    Receber código por email
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default Profile;
