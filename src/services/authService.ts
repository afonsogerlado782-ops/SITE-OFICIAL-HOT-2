
interface User {
  id: string;
  name: string;
  email: string;
  cpf?: string;
  avatarUrl?: string;
}

interface AuthData {
  users: {
    [email: string]: {
      id: string;
      name: string;
      email: string;
      password: string;
      cpf?: string;
      avatarUrl?: string;
    };
  };
  resetTokens?: {
    [token: string]: {
      email: string;
      expiry: number;
    }
  };
}

// Initialize auth data structure in localStorage
const initAuthData = (): AuthData => {
  const existingData = localStorage.getItem('authData');
  if (existingData) {
    return JSON.parse(existingData);
  }
  const initialData: AuthData = { 
    users: {},
    resetTokens: {} 
  };
  localStorage.setItem('authData', JSON.stringify(initialData));
  return initialData;
};

// Register a new user
export const registerUser = (name: string, email: string, password: string, cpf?: string, acceptTerms: boolean = false, avatarUrl?: string): { success: boolean; message: string } => {
  if (!acceptTerms) {
    return {
      success: false,
      message: "Você precisa aceitar os termos e condições para criar uma conta."
    };
  }

  const authData = initAuthData();
  
  // Check if user already exists
  if (authData.users[email]) {
    return { 
      success: false, 
      message: "Este email já está registrado. Por favor, faça login." 
    };
  }
  
  // Check if CPF already exists
  if (cpf) {
    const userWithCpf = Object.values(authData.users).find(user => user.cpf === cpf);
    if (userWithCpf) {
      return {
        success: false,
        message: "Este CPF já está cadastrado. Por favor, utilize outro CPF ou faça login."
      };
    }
  }
  
  // Create new user
  const userId = `user_${Date.now()}`;
  const defaultAvatar = avatarUrl || `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(name)}`;
  authData.users[email] = {
    id: userId,
    name,
    email,
    password,
    cpf,
    avatarUrl: defaultAvatar
  };
  
  // Save to localStorage
  localStorage.setItem('authData', JSON.stringify(authData));
  
  // Set current user in session
  localStorage.setItem('currentUser', JSON.stringify({
    id: userId,
    name,
    email,
    cpf,
    avatarUrl: defaultAvatar
  }));
  try { window.dispatchEvent(new Event('authChanged')); } catch {}
  
  return { 
    success: true, 
    message: "Cadastro realizado com sucesso!" 
  };
};

// Login user
export const loginUser = (email: string, password: string, rememberMe: boolean = false): { success: boolean; message: string; user?: User } => {
  const authData = initAuthData();
  
  // Check if user exists
  const user = authData.users[email];
  if (!user) {
    return { 
      success: false, 
      message: "Usuário não encontrado. Por favor, cadastre-se." 
    };
  }
  
  // Check password
  if (user.password !== password) {
    return { 
      success: false, 
      message: "Senha incorreta. Por favor, tente novamente." 
    };
  }
  
  // Set current user in session
  const currentUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    cpf: user.cpf,
    avatarUrl: user.avatarUrl
  };
  
  // Store using appropriate storage based on rememberMe
  if (rememberMe) {
    // Use localStorage for persistent login
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('authPersistent', 'true');
  } else {
    // Use sessionStorage for session-only login
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('authPersistent', 'false');
  }
  try { window.dispatchEvent(new Event('authChanged')); } catch {}
  
  return { 
    success: true, 
    message: "Login realizado com sucesso!", 
    user: currentUser
  };
};

// Check if user is logged in
export const isUserLoggedIn = (): boolean => {
  return localStorage.getItem('currentUser') !== null;
};

// Get current user
export const getCurrentUser = (): User | null => {
  const userStr = localStorage.getItem('currentUser');
  if (!userStr) return null;
  return JSON.parse(userStr);
};

// Logout user
export const logoutUser = (): void => {
  localStorage.removeItem('currentUser');
  localStorage.removeItem('authPersistent');
  try { window.dispatchEvent(new Event('authChanged')); } catch {}
};

// Generate password reset token
export const generateResetToken = (email: string): { success: boolean; message: string; token?: string } => {
  const authData = initAuthData();
  
  // Check if user exists
  if (!authData.users[email]) {
    return { 
      success: false, 
      message: "Email não encontrado. Verifique se digitou corretamente." 
    };
  }
  
  // Create reset token
  const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
  
  // Initialize resetTokens if it doesn't exist
  if (!authData.resetTokens) {
    authData.resetTokens = {};
  }
  
  // Set token with 24 hour expiry
  const expiry = Date.now() + 24 * 60 * 60 * 1000;
  authData.resetTokens[token] = {
    email,
    expiry
  };
  
  // Save to localStorage
  localStorage.setItem('authData', JSON.stringify(authData));
  
  return {
    success: true,
    message: "Link de recuperação enviado para seu email.",
    token
  };
};

// Reset password using token
export const resetPassword = (token: string, newPassword: string): { success: boolean; message: string } => {
  const authData = initAuthData();
  
  // Check if resetTokens exists
  if (!authData.resetTokens || !authData.resetTokens[token]) {
    return {
      success: false,
      message: "Token inválido ou expirado. Por favor, solicite um novo link de redefinição."
    };
  }
  
  const resetData = authData.resetTokens[token];
  
  // Check if token is expired
  if (resetData.expiry < Date.now()) {
    // Clean up expired token
    delete authData.resetTokens[token];
    localStorage.setItem('authData', JSON.stringify(authData));
    
    return {
      success: false,
      message: "Token expirado. Por favor, solicite um novo link de redefinição."
    };
  }
  
  // Update user password
  const email = resetData.email;
  if (authData.users[email]) {
    authData.users[email].password = newPassword;
    
    // Remove used token
    delete authData.resetTokens[token];
    
    // Save to localStorage
    localStorage.setItem('authData', JSON.stringify(authData));
    
    return {
      success: true,
      message: "Senha redefinida com sucesso! Agora você pode fazer login com sua nova senha."
    };
  }
  
  return {
    success: false,
    message: "Ocorreu um erro ao redefinir sua senha. Por favor, tente novamente."
  };
};

// Social login simulation (for demonstration purposes)
export const socialLogin = (provider: string, userData: {name: string, email: string}): { success: boolean; message: string; user?: User } => {
  const authData = initAuthData();
  
  let user = authData.users[userData.email];
  
  // If user doesn't exist, create a new one
  if (!user) {
    const userId = `user_${Date.now()}`;
    const defaultAvatar = `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(userData.name)}`;
    authData.users[userData.email] = {
      id: userId,
      name: userData.name,
      email: userData.email,
      password: `social_auth_${Math.random().toString(36).substring(2, 15)}`,
      avatarUrl: defaultAvatar
    };
    user = authData.users[userData.email];
    
    // Save to localStorage
    localStorage.setItem('authData', JSON.stringify(authData));
  }
  
  // Set current user in session
  const currentUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    cpf: user.cpf,
    avatarUrl: user.avatarUrl
  };
  
  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  localStorage.setItem('authPersistent', 'true'); // Social logins usually remembered
  try { window.dispatchEvent(new Event('authChanged')); } catch {}
  
  return { 
    success: true, 
    message: `Login com ${provider} realizado com sucesso!`, 
    user: currentUser
  };
};
