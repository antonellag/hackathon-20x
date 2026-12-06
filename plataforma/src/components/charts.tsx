import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ETAPA_LABELS, ETAPA_ORDER, type EtapaKey, type School } from '../data/types';
import type { WeekPoint } from '../data/mock';

// Gama azul/cian única para todo el módulo de insights.
const RISK_COLOR = { alto: '#0b3d63', medio: '#1382ad', bajo: '#8fe0ea' } as const;
const ETAPA_COLOR: Record<EtapaKey, string> = {
  deteccion: '#0b3d63',
  alerta: '#0e5c8c',
  contacto: '#1382ad',
  intervencion: '#22b2c9',
  reinsercion: '#5fc9d6',
};
const TREND_LINE_COLOR = '#0e6ba8';

function TooltipCard({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ background: '#151319', color: '#fff', padding: '7px 12px', borderRadius: 10, fontSize: '.76rem', fontWeight: 600 }}>
      <div style={{ opacity: 0.6, fontSize: '.66rem', marginBottom: 2 }}>{label}</div>
      {value}
    </div>
  );
}

export function EtapaCountChart({ counts }: { counts: Record<EtapaKey, number> }) {
  const data = ETAPA_ORDER.map((k) => ({ key: k, label: ETAPA_LABELS[k], n: counts[k] }));
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="#ece9f4" />
        <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#6b6878' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: '#6b6878' }} axisLine={false} tickLine={false} allowDecimals={false} />
        <Tooltip
          cursor={{ fill: '#f3f2f8' }}
          content={({ active, payload }) =>
            active && payload?.length ? <TooltipCard label={payload[0].payload.label} value={`${payload[0].value} alumnos`} /> : null
          }
        />
        <Bar dataKey="n" radius={[8, 8, 8, 8]} maxBarSize={44}>
          {data.map((d) => (
            <Cell key={d.key} fill={ETAPA_COLOR[d.key]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function SchoolRankChart({ schools }: { schools: School[] }) {
  const data = [...schools]
    .sort((a, b) => b.ausentismo - a.ausentismo)
    .map((s) => ({
      nombre: s.nombre.replace('Escuela N.° ', 'N.° '),
      ausentismo: s.ausentismo,
      nivel: s.ausentismo >= 22 ? 'alto' : s.ausentismo >= 17 ? 'medio' : 'bajo',
    }));
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 24, left: 8, bottom: 0 }}>
        <CartesianGrid horizontal={false} stroke="#ece9f4" />
        <XAxis type="number" tick={{ fontSize: 11, fill: '#6b6878' }} axisLine={false} tickLine={false} unit="%" />
        <YAxis type="category" dataKey="nombre" width={90} tick={{ fontSize: 11, fill: '#151319' }} axisLine={false} tickLine={false} />
        <Tooltip
          cursor={{ fill: '#f3f2f8' }}
          content={({ active, payload }) =>
            active && payload?.length ? <TooltipCard label={payload[0].payload.nombre} value={`${payload[0].value}% ausentismo`} /> : null
          }
        />
        <Bar dataKey="ausentismo" radius={[0, 8, 8, 0]} maxBarSize={16}>
          {data.map((d) => (
            <Cell key={d.nombre} fill={RISK_COLOR[d.nivel as keyof typeof RISK_COLOR]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function AusentismoTrendChart({ data }: { data: WeekPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 8, right: 16, left: -20, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="#ece9f4" />
        <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#6b6878' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: '#6b6878' }} axisLine={false} tickLine={false} unit="%" domain={['dataMin - 1', 'dataMax + 1']} />
        <Tooltip
          cursor={{ stroke: '#ece9f4' }}
          content={({ active, payload, label }) =>
            active && payload?.length ? <TooltipCard label={String(label)} value={`${payload[0].value}% ausentismo`} /> : null
          }
        />
        <Line type="monotone" dataKey="ausentismo" stroke={TREND_LINE_COLOR} strokeWidth={2.5} dot={{ r: 3, fill: TREND_LINE_COLOR, strokeWidth: 0 }} activeDot={{ r: 5 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function EtapaProgressTrendChart({ data }: { data: WeekPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data} margin={{ top: 8, right: 16, left: -20, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="#ece9f4" />
        <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#6b6878' }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fontSize: 11, fill: '#6b6878' }} axisLine={false} tickLine={false} unit="%" />
        <Tooltip
          cursor={{ stroke: '#ece9f4' }}
          content={({ active, payload, label }) =>
            active && payload?.length ? (
              <div style={{ background: '#151319', color: '#fff', padding: '8px 12px', borderRadius: 10, fontSize: '.74rem' }}>
                <div style={{ opacity: 0.6, fontSize: '.66rem', marginBottom: 4 }}>{label}</div>
                {payload.map((p) => (
                  <div key={p.dataKey as string} style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                    <span>{ETAPA_LABELS[p.dataKey as EtapaKey]}</span>
                    <strong>{p.value}%</strong>
                  </div>
                ))}
              </div>
            ) : null
          }
        />
        <Legend
          iconType="circle"
          wrapperStyle={{ fontSize: '.72rem' }}
          formatter={(value) => ETAPA_LABELS[value as EtapaKey]}
        />
        {ETAPA_ORDER.map((k) => (
          <Line key={k} type="monotone" dataKey={k} stroke={ETAPA_COLOR[k]} strokeWidth={2} dot={false} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

function lerp(a: number, b: number, t: number) {
  return Math.round(a + (b - a) * t);
}

function mixHex(c1: string, c2: string, t: number) {
  const p1 = [1, 3, 5].map((i) => parseInt(c1.slice(i, i + 2), 16));
  const p2 = [1, 3, 5].map((i) => parseInt(c2.slice(i, i + 2), 16));
  const [r, g, b] = p1.map((v, i) => lerp(v, p2[i], t));
  return `rgb(${r},${g},${b})`;
}

// Escala secuencial en azul/cian: valor bajo (etapa estancada) = celeste pálido, valor alto (progresando) = azul profundo.
function heatColor(valor: number) {
  const PALE = '#e1f0f5';
  const DEEP = '#0b3d63';
  return mixHex(PALE, DEEP, valor / 100);
}

export function EtapaHeatmap({ schools }: { schools: School[] }) {
  const ordered = [...schools].sort((a, b) => b.ausentismo - a.ausentismo);
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="heatmap">
        <thead>
          <tr>
            <th></th>
            {ETAPA_ORDER.map((k) => (
              <th key={k}>{ETAPA_LABELS[k]}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ordered.map((s) => (
            <tr key={s.id}>
              <td className="heatmap-label">{s.nombre.replace('Escuela N.° ', 'N.° ')}</td>
              {ETAPA_ORDER.map((k) => {
                const v = s.etapas[k].valor;
                return (
                  <td key={k}>
                    <div className="heatmap-cell" style={{ background: heatColor(v), color: v >= 55 ? '#fff' : '#0b3d63' }}>
                      {v}%
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
