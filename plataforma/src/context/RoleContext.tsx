import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Role } from '../data/types';

export interface RoleInfo {
  value: Role;
  label: string;
  nombre: string;
  escuela: string;
}

export const ROLES: RoleInfo[] = [
  { value: 'preceptor', label: 'Preceptor', nombre: 'Rocío Medina', escuela: 'Escuela N.° 12 "Almafuerte"' },
  { value: 'orientador', label: 'Orientador/a', nombre: 'Martín Suárez', escuela: 'Escuela N.° 12 "Almafuerte"' },
  { value: 'director', label: 'Director/a', nombre: 'Patricia Luna', escuela: 'Escuela N.° 12 "Almafuerte"' },
  { value: 'promotor', label: 'Promotor de Educación', nombre: 'Diego Farías', escuela: 'Distrito Escolar 7' },
  { value: 'supervision', label: 'Supervisión distrital', nombre: 'Elena Castro', escuela: 'Distrito Escolar 7' },
];

interface RoleContextValue {
  role: RoleInfo;
  setRole: (value: Role) => void;
}

const RoleContext = createContext<RoleContextValue | null>(null);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [roleValue, setRoleValue] = useState<Role>('preceptor');
  const role = ROLES.find((r) => r.value === roleValue) ?? ROLES[0];
  const setRole = (value: Role) => setRoleValue(value);
  return <RoleContext.Provider value={{ role, setRole }}>{children}</RoleContext.Provider>;
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error('useRole must be used within RoleProvider');
  return ctx;
}
