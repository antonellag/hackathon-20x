import { useEffect, useRef, useState } from 'react';
import { IconLogout, IconSettings, IconUser } from './icons';

interface ProfileMenuProps {
  nombre: string;
  cargo: string;
  initials: string;
  onLogout: () => void;
  compact?: boolean;
}

export function ProfileMenu({ nombre, cargo, initials, onLogout, compact }: ProfileMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [open]);

  return (
    <div className="profile-menu-wrap" ref={ref}>
      <button type="button" className={compact ? 'mobile-profile' : 'profile-chip'} onClick={() => setOpen((v) => !v)}>
        {!compact && (
          <div className="who">
            <strong>{nombre}</strong>
            <span>{cargo}</span>
          </div>
        )}
        <div className="avatar">{initials}</div>
      </button>
      {open && (
        <div className="profile-menu-panel">
          <button type="button" className="profile-menu-item" onClick={() => setOpen(false)}>
            <IconUser />
            Datos de perfil
          </button>
          <button type="button" className="profile-menu-item" onClick={() => setOpen(false)}>
            <IconSettings />
            Configuración
          </button>
          <div className="profile-menu-divider" />
          <button
            type="button"
            className="profile-menu-item danger"
            onClick={() => {
              setOpen(false);
              onLogout();
            }}
          >
            <IconLogout />
            Cerrar sesión
          </button>
        </div>
      )}
    </div>
  );
}
