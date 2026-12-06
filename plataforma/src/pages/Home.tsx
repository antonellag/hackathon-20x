import { useNavigate } from 'react-router-dom';
import {
  cabaAusentismo,
  cabaAverage,
  schools,
  studentCountByEtapa,
  studentCountByRiesgo,
  totalAlumnosSeguimiento,
  trend,
} from '../data/mock';
import { ETAPA_LABELS, ETAPA_ORDER } from '../data/types';
import { Badge, Card, StatTile, TrendPill } from '../components/ui';
import {
  AusentismoTrendChart,
  EtapaCountChart,
  EtapaHeatmap,
  EtapaProgressTrendChart,
  SchoolRankChart,
} from '../components/charts';

export function Home() {
  const navigate = useNavigate();
  const prioritarias = [...schools].sort((a, b) => b.ausentismo - a.ausentismo).slice(0, 5);
  const porEtapa = studentCountByEtapa();
  const porRiesgo = studentCountByRiesgo();
  const total = totalAlumnosSeguimiento();
  const ausentismoActual = trend[trend.length - 1].ausentismo;
  const ausentismoInicial = trend[0].ausentismo;
  const mejoraAusentismo = Number((ausentismoInicial - ausentismoActual).toFixed(1));
  const peorEtapaCaba = ETAPA_ORDER.reduce((min, k) => (cabaAverage(k) < cabaAverage(min) ? k : min), ETAPA_ORDER[0]);

  return (
    <>
      <div className="page-title-row">
        <div>
          <h1>Seguimiento de ausentismo escolar</h1>
          <div className="sub">Estado de las 5 etapas de Sistema Presente en {schools.length} escuelas piloto de CABA.</div>
        </div>
      </div>

      <div className="kpi-row">
        <StatTile n={String(total)} l="Alumnos en seguimiento activo" />
        <StatTile
          n={`${cabaAusentismo()}%`}
          l="Ausentismo promedio CABA"
          tendencia="bajando"
          invert
          labels={{ subiendo: 'Empeorando', bajando: 'Mejorando', estable: 'Estable' }}
        />
        <StatTile
          n={`-${mejoraAusentismo} pts`}
          l="Mejora de ausentismo en 8 semanas"
          tendencia="bajando"
          invert
          labels={{ subiendo: 'Empeorando', bajando: 'Mejorando', estable: 'Estable' }}
        />
        <StatTile n={`${porRiesgo.alto}`} l="Alumnos en riesgo alto" />
        <StatTile n={`${porRiesgo.bajo}`} l="Alumnos en riesgo bajo" />
      </div>

      <div className="grid grid-2" style={{ marginBottom: 16, alignItems: 'start' }}>
        <Card title="Alumnos por etapa" action={<span className="pill-tag">{total} en total</span>}>
          <EtapaCountChart counts={porEtapa} />
        </Card>
        <Card title="Escuelas por ausentismo" action={<a href="#/escuelas" onClick={(e) => { e.preventDefault(); navigate('/escuelas'); }} className="btn btn-ghost btn-sm">Ver todas</a>}>
          <SchoolRankChart schools={schools} />
        </Card>
      </div>

      <div className="grid grid-2" style={{ marginBottom: 16, alignItems: 'start' }}>
        <Card title="Tendencia de ausentismo CABA" action={<TrendPill tendencia="bajando" invert labels={{ subiendo: 'Empeorando', bajando: 'Mejorando', estable: 'Estable' }} />}>
          <AusentismoTrendChart data={trend} />
        </Card>
        <Card
          title="Progreso por etapa en el tiempo"
          action={<span className="pill-tag">Más atrasada: {ETAPA_LABELS[peorEtapaCaba]}</span>}
        >
          <EtapaProgressTrendChart data={trend} />
        </Card>
      </div>

      <Card title="Mapa de calor: progreso por etapa y escuela">
        <EtapaHeatmap schools={schools} />
      </Card>

      <Card title="Escuelas que más necesitan atención" action={<a href="#/escuelas" onClick={(e) => { e.preventDefault(); navigate('/escuelas'); }} className="btn btn-ghost btn-sm">Ver todas</a>}>
        <table className="dtable">
          <thead>
            <tr><th>Escuela</th><th>Comuna</th><th>Ausentismo</th><th>Tendencia</th><th>Etapa más atrasada</th></tr>
          </thead>
          <tbody>
            {prioritarias.map((s) => {
              const peorEtapa = ETAPA_ORDER.reduce((min, k) => (s.etapas[k].valor < s.etapas[min].valor ? k : min), ETAPA_ORDER[0]);
              return (
                <tr key={s.id} className="clickable" onClick={() => navigate(`/escuelas/${s.id}`)}>
                  <td className="cell-name">{s.nombre}<span className="cell-sub">{s.totalAlumnos} alumnos</span></td>
                  <td>{s.comuna}</td>
                  <td><Badge riesgo={s.ausentismo >= 22 ? 'alto' : s.ausentismo >= 17 ? 'medio' : 'bajo'}>{s.ausentismo}%</Badge></td>
                  <td><TrendPill tendencia={s.ausentismoTendencia} invert labels={{ subiendo: 'Empeorando', bajando: 'Mejorando', estable: 'Estable' }} /></td>
                  <td>{ETAPA_LABELS[peorEtapa]} ({s.etapas[peorEtapa].valor}%)</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </>
  );
}
