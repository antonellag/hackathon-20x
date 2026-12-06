import { createContext, useContext, useState, type ReactNode } from 'react';

export interface GovUser {
  nombre: string;
  cargo: string;
  area: string;
}

const DEFAULT_USER: GovUser = {
  nombre: 'Camila Rodríguez',
  cargo: 'Analista de seguimiento',
  area: 'Subsecretaría de Gestión Educativa — GCBA',
};

interface AuthContextValue {
  user: GovUser | null;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<GovUser | null>(null);
  const login = () => setUser(DEFAULT_USER);
  const logout = () => setUser(null);
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
