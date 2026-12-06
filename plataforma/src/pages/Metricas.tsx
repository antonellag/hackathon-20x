import { useRole } from '../context/RoleContext';
import { districtMetrics, schoolMetrics } from '../data/mock';
import { PageHead, Panel, StatCard } from '../components/ui';

function pct(n: number) {
  return `${n}%`;
}

export function Metricas() {
  const { role } = useRole();

  if (role.value === 'supervision') {
    return (
      <div className="page">
        <PageHead eyebrow="Vista distrital" title="Métricas del distrito">
          Los 5 indicadores de éxito de Sistema Presente, comparados entre escuelas del distrito.
        </PageHead>
        <Panel>
          <table className="dtable">
            <thead>
              <tr><th>Escuela</th><th>Ausentismo</th><th>Causa registrada</th><th>1er contacto</th><th>Resolución 4 sem.</th><th>Recaída</th></tr>
            </thead>
            <tbody>
              {districtMetrics.map((m) => (
                <tr key={m.escuela}>
                  <td className="cell-name">{m.escuela}</td>
                  <td>{pct(m.ausentismo)}</td>
                  <td>{pct(m.causaRegistrada)}</td>
                  <td>{m.tiempoPrimerContacto}h</td>
                  <td>{pct(m.resolucion4sem)}</td>
                  <td>{pct(m.recaida)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>
    );
  }

  const limited = role.value === 'promotor';

  return (
    <div className="page">
      <PageHead eyebrow="Vista escolar" title={schoolMetrics.escuela}>
        Indicadores de éxito del sistema, calculados a partir de los casos y fichas registrados.
      </PageHead>
      <div className="grid grid-4">
        <StatCard n={pct(schoolMetrics.ausentismo)} l="Ausentismo" />
        {!limited && <StatCard n={pct(schoolMetrics.causaRegistrada)} l="Causa real registrada" />}
        {!limited && <StatCard n={`${schoolMetrics.tiempoPrimerContacto}h`} l="Tiempo a primer contacto" />}
        <StatCard n={pct(schoolMetrics.resolucion4sem)} l="Resolución a 4 semanas" />
        {!limited && <StatCard n={pct(schoolMetrics.recaida)} l="Recaída" />}
      </div>
    </div>
  );
}
