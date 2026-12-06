import { useNavigate } from 'react-router-dom';
import { useRole } from '../context/RoleContext';
import { cases, studentById } from '../data/mock';
import { Badge, EmptyState, PageHead, Panel } from '../components/ui';
import type { Case } from '../data/types';

function filterForRole(role: string): { title: string; subtitle: string; list: Case[] } {
  if (role === 'orientador') {
    return {
      title: 'Casos derivados a orientación',
      subtitle: 'Casos en intervención o escalados, para seguimiento y articulación.',
      list: cases.filter((c) => c.etapa === 'intervencion' || c.etapa === 'escalado'),
    };
  }
  if (role === 'director') {
    return {
      title: 'Casos escalados a dirección',
      subtitle: 'Casos de riesgo alto sostenido sin mejora, requieren decisión institucional.',
      list: cases.filter((c) => c.etapa === 'escalado'),
    };
  }
  if (role === 'promotor') {
    return {
      title: 'Casos asignados al promotor',
      subtitle: 'Intervención socioeducativa fuera de la escuela.',
      list: cases.filter((c) => c.responsable === 'Promotor de Educación'),
    };
  }
  // supervision
  return {
    title: 'Casos escalados al distrito',
    subtitle: 'Casos que superaron la capacidad de resolución escolar.',
    list: cases.filter((c) => c.etapa === 'escalado'),
  };
}

export function Derivacion() {
  const { role } = useRole();
  const navigate = useNavigate();
  const { title, subtitle, list } = filterForRole(role.value);

  return (
    <div className="page">
      <PageHead eyebrow="Etapa 3" title={title}>
        {subtitle}
      </PageHead>
      <Panel>
        {list.length === 0 ? (
          <EmptyState>No hay casos en esta bandeja por ahora.</EmptyState>
        ) : (
          <table className="dtable">
            <thead><tr><th>Alumno</th><th>Causa</th><th>Responsable</th><th>Riesgo</th><th>Abierto</th></tr></thead>
            <tbody>
              {list.map((c) => {
                const st = studentById(c.studentId);
                return (
                  <tr key={c.id} className="clickable" onClick={() => navigate(`/casos/${c.id}`)}>
                    <td className="cell-name">{st?.nombre}<span className="cell-sub">{c.escuela}</span></td>
                    <td>{c.causa}</td>
                    <td>{c.responsable}</td>
                    <td><Badge riesgo={c.riesgo}>{c.riesgo}</Badge></td>
                    <td>{c.abiertoHace}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </Panel>
    </div>
  );
}
