import type { Role } from '../data/types';

export interface NavItem {
  to: string;
  label: string;
}

export const NAV_BY_ROLE: Record<Role, NavItem[]> = {
  preceptor: [
    { to: '/', label: 'Dashboard' },
    { to: '/alumnos', label: 'Alumnos / Fichas' },
    { to: '/casos', label: 'Casos' },
    { to: '/reinsercion', label: 'Reinserción' },
    { to: '/metricas', label: 'Métricas' },
  ],
  orientador: [
    { to: '/', label: 'Dashboard' },
    { to: '/casos', label: 'Casos' },
    { to: '/derivacion', label: 'Derivación' },
    { to: '/reinsercion', label: 'Reinserción' },
    { to: '/metricas', label: 'Métricas' },
  ],
  director: [
    { to: '/', label: 'Dashboard' },
    { to: '/alumnos', label: 'Alumnos / Fichas' },
    { to: '/derivacion', label: 'Casos escalados' },
    { to: '/metricas', label: 'Métricas' },
  ],
  promotor: [
    { to: '/', label: 'Dashboard' },
    { to: '/derivacion', label: 'Casos asignados' },
    { to: '/metricas', label: 'Métricas' },
  ],
  supervision: [
    { to: '/', label: 'Dashboard' },
    { to: '/derivacion', label: 'Escalados a distrito' },
    { to: '/metricas', label: 'Métricas (distrito)' },
  ],
};
