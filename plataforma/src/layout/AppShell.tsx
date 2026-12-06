import type { ReactNode } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { IconHome, IconLogout, IconSchool, IconSearch } from '../components/icons';

const TODAY = new Date().toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

export function AppShell({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const doLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = (user?.nombre ?? '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  return (
    <div className="app-shell">
      <div className="shell-inner">
        <div className="rail-col">
          <div className="rail-logo">
            <img src="/logo-ba-mark.webp" alt="Buenos Aires" />
          </div>
          <nav className="icon-rail">
            <NavLink to="/" end className={({ isActive }) => `icon-btn${isActive ? ' active' : ''}`} title="Inicio">
              <IconHome />
            </NavLink>
            <NavLink to="/escuelas" className={({ isActive }) => `icon-btn${isActive ? ' active' : ''}`} title="Escuelas">
              <IconSchool />
            </NavLink>
            <button className="icon-btn" title="Cerrar sesión" onClick={doLogout}>
              <IconLogout />
            </button>
          </nav>
        </div>

        <div className="shell-main">
          <div className="mobile-topbar">
            <div className="mobile-topbar-row">
              <div className="mobile-logo">
                <img src="/logo-ba-mark.webp" alt="Buenos Aires" />
              </div>
              <div className="mobile-profile">
                <div className="avatar">{initials}</div>
                <button className="mobile-logout" title="Cerrar sesión" onClick={doLogout}>
                  <IconLogout />
                </button>
              </div>
            </div>
            <nav className="mobile-nav">
              <NavLink to="/" end className={({ isActive }) => `icon-btn${isActive ? ' active' : ''}`} title="Inicio">
                <IconHome />
              </NavLink>
              <NavLink to="/escuelas" className={({ isActive }) => `icon-btn${isActive ? ' active' : ''}`} title="Escuelas">
                <IconSchool />
              </NavLink>
            </nav>
          </div>

          <header className="shell-topbar">
            <div>
              <span className="date" style={{ textTransform: 'capitalize' }}>{TODAY}</span>
            </div>
            <div className="search-pill">
              <IconSearch />
              <span>Buscar escuela o alumno…</span>
            </div>
            <div className="profile-chip">
              <div className="who">
                <strong>{user?.nombre}</strong>
                <span>{user?.cargo}</span>
              </div>
              <div className="avatar">{initials}</div>
            </div>
          </header>
          {children}
        </div>
      </div>
    </div>
  );
}
