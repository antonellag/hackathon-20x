import { Link, useNavigate, useParams } from 'react-router-dom';
import { schoolById, studentsBySchool } from '../data/mock';
import { ETAPA_LABELS, ETAPA_ORDER } from '../data/types';
import { Badge, Card, EmptyState, StatTile } from '../components/ui';

export function EscuelaDetalle() {
  const { schoolId } = useParams();
  const navigate = useNavigate();
  const school = schoolById(schoolId ?? '');
  const alumnos = studentsBySchool(schoolId ?? '').sort((a, b) => b.ausentismo - a.ausentismo);

  if (!school) {
    return <EmptyState>No se encontró la escuela.</EmptyState>;
  }

  return (
    <>
      <div className="header-group">
        <div className="breadcrumb">
          <Link to="/escuelas">Escuelas</Link><span>/</span><span>{school.nombre}</span>
        </div>
        <div className="page-title-row">
          <div>
            <h1>{school.nombre}</h1>
            <div className="sub">{school.comuna} · {school.distrito} · {school.totalAlumnos} alumnos</div>
          </div>
          <StatTile
            n={`${school.ausentismo}%`}
            l="Ausentismo"
            tendencia={school.ausentismoTendencia}
            invert
            labels={{ subiendo: 'Empeorando', bajando: 'Mejorando', estable: 'Estable' }}
          />
        </div>
      </div>

      <div className="grid grid-5">
        {ETAPA_ORDER.map((key) => {
          const p = school.etapas[key];
          return <StatTile key={key} n={`${p.valor}%`} l={ETAPA_LABELS[key]} barValue={p.valor} tendencia={p.tendencia} />;
        })}
      </div>

      <Card title={`Alumnos en seguimiento (${alumnos.length})`}>
        {alumnos.length === 0 ? (
          <EmptyState>No hay alumnos cargados para esta escuela.</EmptyState>
        ) : (
          <table className="dtable">
            <thead><tr><th>Alumno</th><th>Curso</th><th>Causa</th><th>Etapa actual</th><th>Ausentismo</th><th>Riesgo</th></tr></thead>
            <tbody>
              {alumnos.map((al) => (
                <tr key={al.id} className="clickable" onClick={() => navigate(`/escuelas/${school.id}/alumnos/${al.id}`)}>
                  <td className="cell-name">{al.nombre}</td>
                  <td>{al.curso}</td>
                  <td>{al.causa}</td>
                  <td><Badge>{ETAPA_LABELS[al.etapaActual]}</Badge></td>
                  <td>{al.ausentismo}%</td>
                  <td><Badge riesgo={al.riesgo}>{al.riesgo}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </>
  );
}
