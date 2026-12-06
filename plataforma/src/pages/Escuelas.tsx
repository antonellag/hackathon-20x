import { useNavigate } from 'react-router-dom';
import { schools } from '../data/mock';
import { ETAPA_LABELS, ETAPA_ORDER } from '../data/types';
import { Badge, Card, TrendPill } from '../components/ui';

export function Escuelas() {
  const navigate = useNavigate();
  const ordenadas = [...schools].sort((a, b) => b.ausentismo - a.ausentismo);

  return (
    <>
      <div className="page-title-row">
        <div>
          <h1>Escuelas</h1>
          <div className="sub">Ordenadas por nivel de ausentismo, de mayor a menor prioridad de intervención.</div>
        </div>
      </div>

      <Card>
        <table className="dtable">
          <thead>
            <tr><th>Escuela</th><th>Comuna / distrito</th><th>Alumnos</th><th>Ausentismo</th><th>Tendencia</th><th>Etapa más atrasada</th></tr>
          </thead>
          <tbody>
            {ordenadas.map((s) => {
              const peorEtapa = ETAPA_ORDER.reduce((min, k) => (s.etapas[k].valor < s.etapas[min].valor ? k : min), ETAPA_ORDER[0]);
              return (
                <tr key={s.id} className="clickable" onClick={() => navigate(`/escuelas/${s.id}`)}>
                  <td className="cell-name">{s.nombre}</td>
                  <td>{s.comuna}<span className="cell-sub">{s.distrito}</span></td>
                  <td>{s.totalAlumnos}</td>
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
