import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User } from '@/types';
import { getUserByEmail, getCollegeByCode, getCollegeById, createUser, getUserById } from '@/db/api';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  loginAdmin: (collegeCode: string, adminPassword: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  isLoading: boolean;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const storedUserId = localStorage.getItem('currentUserId');
      if (storedUserId) {
        try {
          const currentUser = await getUserById(storedUserId);
          setUser(currentUser);
        } catch (error) {
          console.error('Failed to load user:', error);
          localStorage.removeItem('currentUserId');
        }
      }
      setIsLoading(false);
    };
    loadUser();
  }, []);

  const refreshUser = async () => {
    if (user?.id) {
      try {
        const updatedUser = await getUserById(user.id);
        setUser(updatedUser);
      } catch (error) {
        console.error('Failed to refresh user:', error);
      }
    }
  };

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const foundUser = await getUserByEmail(email);

      if (!foundUser) {
        return { success: false, error: 'User not found' };
      }

      const college = await getCollegeById(foundUser.collegeId);
      if (!college) {
        return { success: false, error: 'College not found' };
      }

      if (foundUser.password !== password) {
        return { success: false, error: 'Invalid password' };
      }

      setUser(foundUser);
      localStorage.setItem('currentUserId', foundUser.id);
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed. Please try again.' };
    }
  };

  const loginAdmin = async (collegeCode: string, adminPassword: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const college = await getCollegeByCode(collegeCode);
      
      if (!college) {
        return { success: false, error: 'College not found' };
      }

      if (college.adminPassword !== adminPassword) {
        return { success: false, error: 'Invalid admin password' };
      }

      // Find admin user by email pattern
      const adminEmail = `admin@${college.code.toLowerCase()}.edu`;
      let adminUser = await getUserByEmail(adminEmail);

      if (!adminUser) {
        // Create admin user if doesn't exist
        adminUser = await createUser({
          email: adminEmail,
          password: college.adminPassword,
          name: 'Administrator',
          role: 'admin',
          collegeId: college.id,
        });
      }

      setUser(adminUser);
      localStorage.setItem('currentUserId', adminUser.id);
      return { success: true };
    } catch (error) {
      console.error('Admin login error:', error);
      return { success: false, error: 'Admin login failed. Please try again.' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUserId');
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
