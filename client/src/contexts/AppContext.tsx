import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ThemeMode, User, AppState } from 'shared';
import { authAPI } from '../lib/api';

interface AppContextType extends AppState {
  toggleTheme: () => void;
  login: (user: User, token: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const defaultAppState: AppState = {
  theme: 'light',
  user: null,
};

const AppContext = createContext<AppContextType>({
  ...defaultAppState,
  toggleTheme: () => {},
  login: () => {},
  logout: () => {},
  isAuthenticated: false,
});

export function AppProvider({ children }: { children: ReactNode }) {
  // Initialize state from localStorage if available
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const savedTheme = localStorage.getItem('theme');
    return (savedTheme as ThemeMode) || 'light';
  });
  
  const [user, setUser] = useState<User | null>(null);
  const isAuthenticated = !!user;
  
  // Apply theme class to document
  useEffect(() => {
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  // Check for authentication on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const userData = await authAPI.getCurrentUser();
          if (userData) {
            setUser(userData);
          }
        } catch (error) {
          // Token is invalid or expired
          localStorage.removeItem('token');
        }
      }
    };
    
    checkAuth();
  }, []);
  
  // Theme toggle handler
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };
  
  // Login handler
  const login = (userData: User, token: string) => {
    localStorage.setItem('token', token);
    setUser(userData);
  };
  
  // Logout handler
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };
  
  return (
    <AppContext.Provider value={{
      theme,
      user,
      toggleTheme,
      login,
      logout,
      isAuthenticated,
    }}>
      {children}
    </AppContext.Provider>
  );
}

// Custom hook to use the app context
export const useAppContext = () => useContext(AppContext);
