import { useNavigate } from 'react-router-dom';
import { students } from '../data/mock';
import { Badge, PageHead, Panel } from '../components/ui';

export function Alumnos() {
  const navigate = useNavigate();
  return (
    <div className="page">
      <PageHead eyebrow="Etapa 0" title="Alumnos y fichas de riesgo">
        Fichas generadas automáticamente a partir de patrones de asistencia, actualizadas en tiempo real.
      </PageHead>
      <Panel>
        <table className="dtable">
          <thead>
            <tr><th>Alumno</th><th>Curso</th><th>Riesgo inicial</th><th>Ficha</th></tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="clickable" onClick={() => navigate(`/alumnos/${s.id}`)}>
                <td className="cell-name">{s.nombre}<span className="cell-sub">{s.escuela}</span></td>
                <td>{s.curso}</td>
                <td><Badge riesgo={s.riesgoInicial}>{s.riesgoInicial}</Badge></td>
                <td>{s.fichaCompleta ? <Badge riesgo="bajo">completa</Badge> : <Badge riesgo="medio">incompleta</Badge>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}
