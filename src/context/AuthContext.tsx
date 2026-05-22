import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { AuthState, Doctor, User } from '../types';
import { authService } from '../services/apiService';

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [doctorProfile, setDoctorProfile] = useState<Doctor | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('mrms_auth');
    if (stored) {
      const parsed = JSON.parse(stored);
      setUser(parsed.user);
      setDoctorProfile(parsed.doctorProfile ?? null);
      setToken(parsed.token);
    }
    setIsLoading(false);
  }, []);

  const persist = (res: { user: User; doctorProfile?: Doctor | null; token: string }) => {
    setUser(res.user);
    setDoctorProfile(res.doctorProfile ?? null);
    setToken(res.token);
    localStorage.setItem('mrms_auth', JSON.stringify(res));
  };

  const login = async (email: string, password: string) => persist(await authService.login(email, password));
  const register = async (data: { name: string; email: string; phone: string; password: string }) => persist(await authService.register(data));
  const logout = () => {
    setUser(null); setDoctorProfile(null); setToken(null);
    localStorage.removeItem('mrms_auth');
  };

  return <AuthContext.Provider value={{ user, doctorProfile, token, isLoading, login, register, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
