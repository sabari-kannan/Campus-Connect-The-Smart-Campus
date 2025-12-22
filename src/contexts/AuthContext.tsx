import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User } from '@/types';
import { storageService } from '@/services/storage';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  loginAdmin: (collegeCode: string, adminPassword: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isLoading: boolean;
  refreshUser: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUser = () => {
      const currentUser = storageService.getCurrentUser();
      setUser(currentUser);
      setIsLoading(false);
    };
    loadUser();
  }, []);

  const refreshUser = () => {
    if (user?.id) {
      const updatedUser = storageService.getUserById(user.id);
      if (updatedUser) {
        setUser(updatedUser);
        storageService.setCurrentUser(updatedUser);
      }
    }
  };

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const foundUser = storageService.getUserByEmail(email);

      if (!foundUser) {
        return { success: false, error: 'User not found' };
      }

      const college = storageService.getCollegeById(foundUser.collegeId);
      if (!college) {
        return { success: false, error: 'College not found' };
      }

      if (foundUser.password !== password) {
        return { success: false, error: 'Invalid password' };
      }

      setUser(foundUser);
      storageService.setCurrentUser(foundUser);
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  const loginAdmin = async (collegeCode: string, adminPassword: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const college = storageService.getCollegeByCode(collegeCode);
      
      if (!college) {
        return { success: false, error: 'College not found' };
      }

      if (college.adminPassword !== adminPassword) {
        return { success: false, error: 'Invalid admin password' };
      }

      // Find any admin user for this college
      const users = storageService.getUsersByCollege(college.id);
      let adminUser = users.find(u => u.role === 'admin');

      if (!adminUser) {
        // Create admin user if doesn't exist
        const adminEmail = `admin@${college.code.toLowerCase()}.edu`;
        adminUser = {
          id: crypto.randomUUID(),
          email: adminEmail,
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
    } catch (error) {
      console.error('Admin login error:', error);
      return { success: false, error: 'Admin login failed. Please try again.' };
    }
  };

  const logout = () => {
    setUser(null);
    storageService.setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, loginAdmin, logout, isLoading, refreshUser }}>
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
