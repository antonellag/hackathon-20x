import type { ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ROLES, useRole } from '../context/RoleContext';
import { NAV_BY_ROLE } from './navConfig';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Dashboard',
  '/alumnos': 'Alumnos y fichas de riesgo',
  '/casos': 'Casos abiertos',
  '/derivacion': 'Derivación',
  '/reinsercion': 'Reinserción',
  '/metricas': 'Métricas',
};

function titleFor(pathname: string) {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname];
  const base = '/' + pathname.split('/')[1];
  return PAGE_TITLES[base] ?? 'Sistema Presente';
}

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();
}

export function AppShell({ children }: { children: ReactNode }) {
  const { role, setRole } = useRole();
  const location = useLocation();
  const navItems = NAV_BY_ROLE[role.value];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <img src="/logo-ba.jpg" alt="GCBA" />
          <div>
            <div className="name">Sistema Presente</div>
            <span className="tag">Plataforma · Demo</span>
          </div>
        </div>

        <div className="nav-group">
          <div className="nav-group-label">Navegación</div>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="sidebar-footer">
          <div className="role-switch">
            <label htmlFor="role-select">Viendo como</label>
            <select
              id="role-select"
              value={role.value}
              onChange={(e) => setRole(e.target.value as typeof role.value)}
            >
              {ROLES.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </aside>

      <div className="main-col">
        <header className="topbar">
          <div>
            <h1>{titleFor(location.pathname)}</h1>
            <div className="sub">{role.escuela}</div>
          </div>
          <div className="topbar-user">
            <div className="who">
              <strong>{role.nombre}</strong>
              <span>{role.label}</span>
            </div>
            <div className="avatar">{initials(role.nombre)}</div>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
