import { useNavigate } from 'react-router-dom';
import { schoolById, students } from '../data/mock';
import { ETAPA_LABELS } from '../data/types';
import { Badge, Card, EmptyState, StatTile } from '../components/ui';

export function MisCasos() {
  const navigate = useNavigate();
  const asignados = [...students]
    .filter((s) => s.riesgo === 'alto')
    .sort((a, b) => b.ausentismo - a.ausentismo);

  const urgentes = asignados.filter((s) => s.etapaActual === 'deteccion' || s.etapaActual === 'intervencion').length;

  return (
    <>
      <div className="page-title-row">
        <div>
          <h1>Mis casos</h1>
          <div className="sub">Casos asignados directamente por gravedad para que los gestiones vos, ordenados por urgencia.</div>
        </div>
      </div>

      <div className="kpi-row">
        <StatTile n={String(asignados.length)} l="Casos asignados" />
        <StatTile n={String(urgentes)} l="Requieren revisión urgente" />
        <StatTile n={`${asignados[0]?.ausentismo ?? 0}%`} l="Ausentismo más alto asignado" />
      </div>

      <Card title={`Casos a revisar (${asignados.length})`}>
        {asignados.length === 0 ? (
          <EmptyState>No tenés casos asignados por el momento.</EmptyState>
        ) : (
          <table className="dtable">
            <thead>
              <tr><th>Alumno</th><th>Escuela</th><th>Curso</th><th>Causa</th><th>Etapa actual</th><th>Ausentismo</th><th>Riesgo</th></tr>
            </thead>
            <tbody>
              {asignados.map((al) => {
                const school = schoolById(al.schoolId);
                return (
                  <tr key={al.id} className="clickable" onClick={() => navigate(`/escuelas/${al.schoolId}/alumnos/${al.id}`)}>
                    <td className="cell-name">{al.nombre}</td>
                    <td>{school?.nombre}</td>
                    <td>{al.curso}</td>
                    <td>{al.causa}</td>
                    <td><Badge>{ETAPA_LABELS[al.etapaActual]}</Badge></td>
                    <td>{al.ausentismo}%</td>
                    <td><Badge riesgo={al.riesgo}>{al.riesgo}</Badge></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </Card>
    </>
  );
}
