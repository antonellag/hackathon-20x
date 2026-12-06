import { useNavigate } from 'react-router-dom';
import { cabaAusentismo, cabaAverage, schools } from '../data/mock';
import { ETAPA_LABELS, ETAPA_ORDER } from '../data/types';
import { Badge, Card, StatTile, TrendPill } from '../components/ui';

export function Home() {
  const navigate = useNavigate();
  const prioritarias = [...schools].sort((a, b) => b.ausentismo - a.ausentismo).slice(0, 5);

  return (
    <>
      <div className="page-title-row">
        <div>
          <h1>Seguimiento de ausentismo escolar</h1>
          <div className="sub">Estado de las 5 etapas de Sistema Presente en {schools.length} escuelas piloto de CABA.</div>
        </div>
        <StatTile
          n={`${cabaAusentismo()}%`}
          l="Ausentismo promedio CABA"
          tendencia="bajando"
          invert
          labels={{ subiendo: 'Empeorando', bajando: 'Mejorando', estable: 'Estable' }}
        />
      </div>

      <div className="grid grid-5" style={{ marginBottom: 20 }}>
        {ETAPA_ORDER.map((key) => {
          const valor = cabaAverage(key);
          const tendencia = valor >= 70 ? 'subiendo' : valor >= 50 ? 'estable' : 'bajando';
          return (
            <StatTile
              key={key}
              n={`${valor}%`}
              l={`${ETAPA_LABELS[key]} — en término`}
              barValue={valor}
              tendencia={tendencia}
            />
          );
        })}
      </div>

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
