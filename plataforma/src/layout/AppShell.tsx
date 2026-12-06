import type { ReactNode } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { IconAlert, IconHome, IconSchool, IconSearch } from '../components/icons';
import { ProfileMenu } from '../components/ProfileMenu';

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
            <NavLink to="/mis-casos" className={({ isActive }) => `icon-btn${isActive ? ' active' : ''}`} title="Mis casos">
              <IconAlert />
            </NavLink>
          </nav>
        </div>

        <div className="shell-main">
          <div className="mobile-topbar">
            <div className="mobile-topbar-row">
              <div className="mobile-logo">
                <img src="/logo-ba-mark.webp" alt="Buenos Aires" />
              </div>
              <ProfileMenu nombre={user?.nombre ?? ''} cargo={user?.cargo ?? ''} initials={initials} onLogout={doLogout} compact />
            </div>
            <nav className="mobile-nav">
              <NavLink to="/" end className={({ isActive }) => `icon-btn${isActive ? ' active' : ''}`} title="Inicio">
                <IconHome />
              </NavLink>
              <NavLink to="/escuelas" className={({ isActive }) => `icon-btn${isActive ? ' active' : ''}`} title="Escuelas">
                <IconSchool />
              </NavLink>
              <NavLink to="/mis-casos" className={({ isActive }) => `icon-btn${isActive ? ' active' : ''}`} title="Mis casos">
                <IconAlert />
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
            <ProfileMenu nombre={user?.nombre ?? ''} cargo={user?.cargo ?? ''} initials={initials} onLogout={doLogout} />
          </header>
          {children}
        </div>
      </div>
    </div>
  );
}
