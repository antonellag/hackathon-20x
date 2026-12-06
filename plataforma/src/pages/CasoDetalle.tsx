import { Link, useParams } from 'react-router-dom';
import { caseById, studentById } from '../data/mock';
import { Badge, Callout, EmptyState, PageHead, Panel } from '../components/ui';

export function CasoDetalle() {
  const { id } = useParams();
  const caso = caseById(id ?? '');

  if (!caso) {
    return (
      <div className="page">
        <EmptyState>No se encontró el caso.</EmptyState>
      </div>
    );
  }

  const student = studentById(caso.studentId);
  const vencido = caso.horasTranscurridas > caso.slaHoras;

  return (
    <div className="page">
      <PageHead eyebrow={`Caso ${caso.id}`} title={student?.nombre ?? 'Alumno'}>
        {student && <Link to={`/alumnos/${student.id}`}>Ver ficha del alumno</Link>}
      </PageHead>

      <div className="detail-grid">
        <div>
          <Panel title="Historial del caso">
            <ul className="timeline">
              {caso.historial.map((ev, i) => (
                <li key={i}>
                  <span className="dot" />
                  <div>
                    <span className="when">{ev.fecha}</span>
                    {ev.texto}
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
          <Callout>
            <strong>Cómo lo resuelve la plataforma:</strong> el sistema abrió este caso automáticamente al detectar
            el patrón de faltas, calculó el riesgo y lo derivó al responsable correcto según la causa registrada,
            con un SLA de respuesta visible para todo el equipo.
          </Callout>
        </div>

        <div>
          <Panel title="Resumen">
            <p><strong>Disparador:</strong> {caso.disparador}</p>
            <p><strong>Causa:</strong> {caso.causa}</p>
            <p><strong>Riesgo:</strong> <Badge riesgo={caso.riesgo}>{caso.riesgo}</Badge></p>
            <p><strong>Etapa:</strong> <Badge>{caso.etapa}</Badge></p>
            <p><strong>Responsable:</strong> {caso.responsable}</p>
            <p><strong>Contacto realizado:</strong> {caso.contactoRealizado ? 'sí' : 'no'}</p>
            <p><strong>SLA:</strong> {vencido ? <Badge riesgo="alto">vencido</Badge> : `${caso.horasTranscurridas}h / ${caso.slaHoras}h`}</p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
