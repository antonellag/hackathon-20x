import type { ReactNode } from 'react';
import type { Riesgo } from '../data/types';

export function Badge({ riesgo, children }: { riesgo?: Riesgo; children: ReactNode }) {
  const cls = riesgo ?? 'neutral';
  return <span className={`badge ${cls}`}>{children}</span>;
}

export function PillTag({ children }: { children: ReactNode }) {
  return <span className="pill-tag">{children}</span>;
}

export function StatCard({
  n,
  l,
  trend,
}: {
  n: string;
  l: string;
  trend?: { dir: 'up' | 'down'; label: string };
}) {
  return (
    <div className="stat-card">
      <div className="n">{n}</div>
      <div className="l">{l}</div>
      {trend && <span className={`trend ${trend.dir}`}>{trend.label}</span>}
    </div>
  );
}

export function Panel({
  title,
  action,
  children,
}: {
  title?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="panel">
      {title && (
        <div className="panel-head">
          <h3>{title}</h3>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

export function Bar({ value }: { value: number }) {
  return (
    <div className="bar">
      <span style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <div className="empty-state">{children}</div>;
}

export function Callout({ children }: { children: ReactNode }) {
  return <div className="callout">{children}</div>;
}

export function PageHead({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-head">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  );
}
