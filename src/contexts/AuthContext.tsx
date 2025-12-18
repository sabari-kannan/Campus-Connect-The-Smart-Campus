import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User } from '@/types';
import { storageService } from '@/services/storage';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  loginAdmin: (collegeCode: string, adminPassword: string) => Promise<{ success: boolean; error?: string }>;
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

  const loginAdmin = async (collegeCode: string, adminPassword: string): Promise<{ success: boolean; error?: string }> => {
    const college = storageService.getCollegeByCode(collegeCode);
    
    if (!college) {
      return { success: false, error: 'College not found' };
    }

    if (college.adminPassword !== adminPassword) {
      return { success: false, error: 'Invalid admin password' };
    }

    // Find or create admin user for this college
    const users = storageService.getUsers();
    let adminUser = users.find((u) => u.collegeId === college.id && u.role === 'admin');

    if (!adminUser) {
      // Create admin user if doesn't exist
      adminUser = {
        id: `admin-${college.id}`,
        email: `admin@${college.code.toLowerCase()}.edu`,
        password: college.adminPassword,
        name: 'Administrator',
        role: 'admin',
        collegeId: college.id,
        createdAt: new Date().toISOString(),
      };
      storageService.addUser(adminUser);
    }

    setUser(adminUser);
    storageService.setCurrentUser(adminUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    storageService.setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, loginAdmin, logout, isLoading }}>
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
