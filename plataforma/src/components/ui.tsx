import type { ReactNode } from 'react';
import type { Riesgo, Tendencia } from '../data/types';

export function Badge({ riesgo, children }: { riesgo?: Riesgo; children: ReactNode }) {
  const cls = riesgo ?? 'neutral';
  return <span className={`badge ${cls}`}>{children}</span>;
}

export function TrendPill({
  tendencia,
  labels,
  invert,
}: {
  tendencia: Tendencia;
  labels?: Record<Tendencia, string>;
  invert?: boolean;
}) {
  const map = labels ?? { subiendo: 'Progresando', bajando: 'Estancada', estable: 'Estable' };
  const good = invert ? 'bajando' : 'subiendo';
  const bad = invert ? 'subiendo' : 'bajando';
  const cls = tendencia === good ? 'up' : tendencia === bad ? 'down' : 'flat';
  return <span className={`trend ${cls}`}>{map[tendencia]}</span>;
}

export function Bar({ value }: { value: number }) {
  return (
    <div className="bar">
      <span style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}

export function StatTile({
  n,
  l,
  tendencia,
  barValue,
  invert,
  labels,
}: {
  n: string;
  l: string;
  tendencia?: Tendencia;
  barValue?: number;
  invert?: boolean;
  labels?: Record<Tendencia, string>;
}) {
  return (
    <div className="stat-tile">
      <div className="n">{n}</div>
      <div className="l">{l}</div>
      {typeof barValue === 'number' && (
        <div className="bar-wrap"><Bar value={barValue} /></div>
      )}
      {tendencia && <TrendPill tendencia={tendencia} invert={invert} labels={labels} />}
    </div>
  );
}

export function Card({ title, action, children }: { title?: string; action?: ReactNode; children: ReactNode }) {
  return (
    <div className="card">
      {title && (
        <div className="card-head">
          <h3>{title}</h3>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <div className="empty-state">{children}</div>;
}

export function Avatar({ nombre }: { nombre: string }) {
  const initials = nombre
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();
  return <span className="avatar-sm">{initials}</span>;
}
