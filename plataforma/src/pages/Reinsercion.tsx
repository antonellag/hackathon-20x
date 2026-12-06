import { cases, studentById } from '../data/mock';
import { Callout, EmptyState, PageHead, Panel } from '../components/ui';

export function Reinsercion() {
  const list = cases.filter((c) => c.etapa === 'reinsercion' || c.etapa === 'resuelto');

  return (
    <div className="page">
      <PageHead eyebrow="Etapa 4" title="Reinserción">
        Seguimiento de alumnos que volvieron a asistir, con plan de nivelación y chequeos periódicos.
      </PageHead>
      <Panel>
        {list.length === 0 ? (
          <EmptyState>No hay alumnos en seguimiento de reinserción.</EmptyState>
        ) : (
          list.map((c) => {
            const st = studentById(c.studentId);
            return (
              <div key={c.id} className="panel" style={{ background: 'var(--surface-soft)', borderStyle: 'dashed' }}>
                <div className="panel-head">
                  <h3>{st?.nombre}</h3>
                  <span className="pill-tag">{c.etapa === 'resuelto' ? 'cerrado' : c.abiertoHace}</span>
                </div>
                <ul className="timeline">
                  {c.historial.map((ev, i) => (
                    <li key={i}>
                      <span className="dot" />
                      <div>
                        <span className="when">{ev.fecha}</span>
                        {ev.texto}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })
        )}
      </Panel>
      <Callout>
        <strong>Cómo lo resuelve la plataforma:</strong> el plan de nivelación se genera a partir de la planificación
        docente ya cargada, y el sistema recuerda los chequeos semanales de asistencia para detectar recaídas a tiempo.
      </Callout>
    </div>
  );
}
