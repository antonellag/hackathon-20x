import { Link, useParams } from 'react-router-dom';
import { cases, studentById } from '../data/mock';
import { Badge, Bar, EmptyState, PageHead, Panel } from '../components/ui';

export function AlumnoDetalle() {
  const { id } = useParams();
  const student = studentById(id ?? '');
  const relatedCases = cases.filter((c) => c.studentId === id);

  if (!student) {
    return (
      <div className="page">
        <EmptyState>No se encontró el alumno.</EmptyState>
      </div>
    );
  }

  return (
    <div className="page">
      <PageHead eyebrow={student.curso} title={student.nombre}>
        {student.escuela} · {student.distrito}
      </PageHead>

      <div className="detail-grid">
        <div>
          <Panel title="Factores detectados">
            {student.factores.map((f) => (
              <div key={f.label} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.84rem', marginBottom: 6 }}>
                  <span>{f.label}</span>
                  <strong>{f.value}%</strong>
                </div>
                <Bar value={f.value} />
              </div>
            ))}
          </Panel>

          <Panel title="Casos asociados">
            {relatedCases.length === 0 ? (
              <EmptyState>No hay casos abiertos para este alumno.</EmptyState>
            ) : (
              <table className="dtable">
                <thead><tr><th>Disparador</th><th>Causa</th><th>Etapa</th><th></th></tr></thead>
                <tbody>
                  {relatedCases.map((c) => (
                    <tr key={c.id}>
                      <td>{c.disparador}</td>
                      <td>{c.causa}</td>
                      <td><Badge riesgo={c.riesgo}>{c.etapa}</Badge></td>
                      <td><Link className="btn btn-ghost btn-sm" to={`/casos/${c.id}`}>Ver caso</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Panel>
        </div>

        <div>
          <Panel title="Resumen">
            <p><strong>Riesgo inicial:</strong> <Badge riesgo={student.riesgoInicial}>{student.riesgoInicial}</Badge></p>
            <p><strong>Ficha:</strong> {student.fichaCompleta ? 'completa' : 'incompleta, falta confirmar causa real'}</p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
