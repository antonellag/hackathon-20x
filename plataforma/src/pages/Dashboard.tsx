import { Link, useNavigate } from 'react-router-dom';
import { useRole } from '../context/RoleContext';
import { cases, districtMetrics, schoolMetrics, students } from '../data/mock';
import { Badge, Callout, PageHead, Panel, StatCard } from '../components/ui';

function pct(n: number) {
  return `${n}%`;
}

export function Dashboard() {
  const { role } = useRole();
  const navigate = useNavigate();

  const casosAbiertos = cases.filter((c) => c.etapa !== 'resuelto');
  const vencidos = casosAbiertos.filter((c) => c.horasTranscurridas > c.slaHoras);
  const sinContacto = cases.filter((c) => !c.contactoRealizado);
  const escalados = cases.filter((c) => c.etapa === 'escalado');
  const enReinsercion = cases.filter((c) => c.etapa === 'reinsercion');

  if (role.value === 'preceptor') {
    return (
      <div className="page">
        <PageHead eyebrow="Etapa 0 – 2" title="Buen día, Rocío">
          Esto es lo que necesita tu atención hoy en {role.escuela}.
        </PageHead>
        <div className="grid grid-4" style={{ marginBottom: 20 }}>
          <StatCard n={String(students.length)} l="Fichas de riesgo activas" />
          <StatCard n={String(casosAbiertos.length)} l="Casos abiertos" />
          <StatCard n={String(sinContacto.length)} l="Sin contacto aún" trend={sinContacto.length ? { dir: 'down', label: 'Revisar hoy' } : undefined} />
          <StatCard n={String(vencidos.length)} l="SLA vencido" trend={vencidos.length ? { dir: 'down', label: 'Urgente' } : undefined} />
        </div>
        <Panel title="Casos que necesitan contacto en las próximas 48hs" action={<Link className="btn btn-ghost btn-sm" to="/casos">Ver todos</Link>}>
          {sinContacto.length === 0 ? (
            <p>No hay casos pendientes de primer contacto. 🎉</p>
          ) : (
            <table className="dtable">
              <thead>
                <tr><th>Alumno</th><th>Disparador</th><th>Riesgo</th><th>SLA</th></tr>
              </thead>
              <tbody>
                {sinContacto.map((c) => {
                  const st = students.find((s) => s.id === c.studentId);
                  return (
                    <tr key={c.id} className="clickable" onClick={() => navigate(`/casos/${c.id}`)}>
                      <td className="cell-name">{st?.nombre}<span className="cell-sub">{st?.curso}</span></td>
                      <td>{c.disparador}</td>
                      <td><Badge riesgo={c.riesgo}>{c.riesgo}</Badge></td>
                      <td>{c.horasTranscurridas}h / {c.slaHoras}h</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </Panel>
        <Callout><strong>Etapa 0 → 1:</strong> el sistema ya generó automáticamente las fichas de riesgo y detectó patrones de faltas. Tu trabajo es confirmar la causa real dentro de las 48hs.</Callout>
      </div>
    );
  }

  if (role.value === 'orientador') {
    return (
      <div className="page">
        <PageHead eyebrow="Etapa 2 – 4" title="Panel de orientación">
          Casos derivados que requieren intervención y seguimiento de reinserción.
        </PageHead>
        <div className="grid grid-4" style={{ marginBottom: 20 }}>
          <StatCard n={String(casosAbiertos.length)} l="Casos en curso" />
          <StatCard n={String(cases.filter((c) => c.etapa === 'intervencion').length)} l="En intervención" />
          <StatCard n={String(enReinsercion.length)} l="En reinserción" />
          <StatCard n={String(escalados.length)} l="Escalados" trend={escalados.length ? { dir: 'down', label: 'Seguir de cerca' } : undefined} />
        </div>
        <Panel title="Casos en intervención" action={<Link className="btn btn-ghost btn-sm" to="/casos">Ver todos</Link>}>
          <table className="dtable">
            <thead><tr><th>Alumno</th><th>Causa</th><th>Responsable</th><th>Riesgo</th></tr></thead>
            <tbody>
              {cases.filter((c) => c.etapa === 'intervencion').map((c) => {
                const st = students.find((s) => s.id === c.studentId);
                return (
                  <tr key={c.id}>
                    <td className="cell-name">{st?.nombre}</td>
                    <td>{c.causa}</td>
                    <td>{c.responsable}</td>
                    <td><Badge riesgo={c.riesgo}>{c.riesgo}</Badge></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Panel>
      </div>
    );
  }

  if (role.value === 'director') {
    return (
      <div className="page">
        <PageHead eyebrow="Vista institucional" title={role.escuela}>
          Acuerdo institucional de asistencia y casos que escalaron a dirección.
        </PageHead>
        <div className="grid grid-4" style={{ marginBottom: 20 }}>
          <StatCard n={pct(schoolMetrics.ausentismo)} l="Ausentismo" trend={{ dir: 'down', label: '-3.1 pts vs. año anterior' }} />
          <StatCard n={pct(schoolMetrics.causaRegistrada)} l="Causa real registrada" />
          <StatCard n={pct(schoolMetrics.resolucion4sem)} l="Resolución a 4 semanas" />
          <StatCard n={String(escalados.length)} l="Casos escalados a dirección" />
        </div>
        <Panel title="Casos escalados">
          <table className="dtable">
            <thead><tr><th>Alumno</th><th>Motivo</th><th>Tiempo abierto</th></tr></thead>
            <tbody>
              {escalados.map((c) => {
                const st = students.find((s) => s.id === c.studentId);
                return (
                  <tr key={c.id}>
                    <td className="cell-name">{st?.nombre}</td>
                    <td>{c.disparador}</td>
                    <td>{c.abiertoHace}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Panel>
      </div>
    );
  }

  if (role.value === 'promotor') {
    const asignados = cases.filter((c) => c.responsable === 'Promotor de Educación');
    return (
      <div className="page">
        <PageHead eyebrow="Etapa 3" title="Casos asignados">
          Intervención socioeducativa fuera de la escuela.
        </PageHead>
        <div className="grid grid-3" style={{ marginBottom: 20 }}>
          <StatCard n={String(asignados.length)} l="Casos asignados" />
          <StatCard n={String(asignados.filter((c) => c.contactoRealizado).length)} l="Con contacto realizado" />
          <StatCard n={String(asignados.filter((c) => c.horasTranscurridas > c.slaHoras).length)} l="SLA vencido" />
        </div>
        <Panel title="Mis casos">
          <table className="dtable">
            <thead><tr><th>Alumno</th><th>Causa</th><th>Escuela</th><th>Abierto</th></tr></thead>
            <tbody>
              {asignados.map((c) => {
                const st = students.find((s) => s.id === c.studentId);
                return (
                  <tr key={c.id}>
                    <td className="cell-name">{st?.nombre}</td>
                    <td>{c.causa}</td>
                    <td>{c.escuela}</td>
                    <td>{c.abiertoHace}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Panel>
      </div>
    );
  }

  // supervision
  return (
    <div className="page">
      <PageHead eyebrow="Vista distrital" title="Distrito Escolar 7">
        Monitoreo de ausentismo y casos escalados en todas las escuelas del distrito.
      </PageHead>
      <div className="grid grid-4" style={{ marginBottom: 20 }}>
        <StatCard n={pct(Number((districtMetrics.reduce((a, m) => a + m.ausentismo, 0) / districtMetrics.length).toFixed(1)))} l="Ausentismo promedio distrito" />
        <StatCard n={String(escalados.length)} l="Casos escalados al distrito" />
        <StatCard n={String(districtMetrics.length)} l="Escuelas monitoreadas" />
        <StatCard n={pct(Number((districtMetrics.reduce((a, m) => a + m.resolucion4sem, 0) / districtMetrics.length).toFixed(1)))} l="Resolución 4 sem. promedio" />
      </div>
      <Panel title="Ausentismo por escuela">
        <table className="dtable">
          <thead><tr><th>Escuela</th><th>Ausentismo</th><th>Causa registrada</th><th>Resolución 4 sem.</th></tr></thead>
          <tbody>
            {districtMetrics.map((m) => (
              <tr key={m.escuela}>
                <td className="cell-name">{m.escuela}</td>
                <td>{pct(m.ausentismo)}</td>
                <td>{pct(m.causaRegistrada)}</td>
                <td>{pct(m.resolucion4sem)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </div>
  );
}
