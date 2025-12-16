import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User } from '@/types';
import { storageService } from '@/services/storage';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const currentUser = storageService.getCurrentUser();
    setUser(currentUser);
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const users = storageService.getUsers();
    const foundUser = users.find((u) => u.email === email);

    if (!foundUser) {
      return { success: false, error: 'User not found' };
    }

    const college = storageService.getCollegeById(foundUser.collegeId);
    if (!college) {
      return { success: false, error: 'College not found' };
    }

    if (foundUser.role === 'admin' && password !== college.adminPassword) {
      return { success: false, error: 'Invalid password' };
    }

    if (foundUser.role === 'student' && password !== 'student123') {
      return { success: false, error: 'Invalid password' };
    }

    setUser(foundUser);
    storageService.setCurrentUser(foundUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    storageService.setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
