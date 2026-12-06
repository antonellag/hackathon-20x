import { useNavigate } from 'react-router-dom';
import { cases, studentById } from '../data/mock';
import { Badge, PageHead, Panel } from '../components/ui';

const ETAPA_LABEL: Record<string, string> = {
  deteccion: 'Detección',
  intervencion: 'Intervención',
  reinsercion: 'Reinserción',
  resuelto: 'Resuelto',
  escalado: 'Escalado',
};

export function Casos() {
  const navigate = useNavigate();
  const abiertos = cases.filter((c) => c.etapa !== 'resuelto');
  const cerrados = cases.filter((c) => c.etapa === 'resuelto');

  return (
    <div className="page">
      <PageHead eyebrow="Etapa 2 – 3" title="Casos">
        Casos abiertos automáticamente por el sistema a partir de patrones de asistencia.
      </PageHead>
      <Panel title="Abiertos">
        <table className="dtable">
          <thead><tr><th>Alumno</th><th>Disparador</th><th>Causa</th><th>Riesgo</th><th>Etapa</th><th>SLA</th></tr></thead>
          <tbody>
            {abiertos.map((c) => {
              const st = studentById(c.studentId);
              const vencido = c.horasTranscurridas > c.slaHoras;
              return (
                <tr key={c.id} className="clickable" onClick={() => navigate(`/casos/${c.id}`)}>
                  <td className="cell-name">{st?.nombre}<span className="cell-sub">{st?.curso}</span></td>
                  <td>{c.disparador}</td>
                  <td>{c.causa}</td>
                  <td><Badge riesgo={c.riesgo}>{c.riesgo}</Badge></td>
                  <td><Badge>{ETAPA_LABEL[c.etapa]}</Badge></td>
                  <td>{vencido ? <Badge riesgo="alto">vencido</Badge> : `${c.horasTranscurridas}h / ${c.slaHoras}h`}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Panel>
      <Panel title="Resueltos">
        <table className="dtable">
          <thead><tr><th>Alumno</th><th>Causa</th><th>Responsable</th></tr></thead>
          <tbody>
            {cerrados.map((c) => {
              const st = studentById(c.studentId);
              return (
                <tr key={c.id} className="clickable" onClick={() => navigate(`/casos/${c.id}`)}>
                  <td className="cell-name">{st?.nombre}</td>
                  <td>{c.causa}</td>
                  <td>{c.responsable}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}
