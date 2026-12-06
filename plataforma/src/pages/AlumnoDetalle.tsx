import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { schoolById, studentById } from '../data/mock';
import { ETAPA_LABELS } from '../data/types';
import type { Nota } from '../data/types';
import { Badge, Card, EmptyState } from '../components/ui';

export function AlumnoDetalle() {
  const { schoolId, studentId } = useParams();
  const student = studentById(studentId ?? '');
  const school = schoolById(schoolId ?? '');
  const [notas, setNotas] = useState<Nota[]>(student?.notas ?? []);
  const [texto, setTexto] = useState('');

  if (!student || !school) {
    return <EmptyState>No se encontró el alumno.</EmptyState>;
  }

  const addNota = (e: React.FormEvent) => {
    e.preventDefault();
    if (!texto.trim()) return;
    setNotas([{ fecha: 'Ahora', autor: 'Vos', texto: texto.trim() }, ...notas]);
    setTexto('');
  };

  return (
    <>
      <div className="header-group">
        <div className="breadcrumb">
          <Link to="/escuelas">Escuelas</Link><span>/</span>
          <Link to={`/escuelas/${school.id}`}>{school.nombre}</Link><span>/</span>
          <span>{student.nombre}</span>
        </div>
        <div className="page-title-row">
          <div>
            <h1>{student.nombre}</h1>
            <div className="sub">{student.curso} · {school.nombre}</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Badge riesgo={student.riesgo}>riesgo {student.riesgo}</Badge>
            <Badge>{ETAPA_LABELS[student.etapaActual]}</Badge>
          </div>
        </div>
      </div>

      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <div className="col-stack">
          <Card title="Histórico">
            <ul className="timeline">
              {student.historial.map((ev, i) => (
                <li key={i}>
                  <span className="dot" />
                  <div><span className="when">{ev.fecha}</span>{ev.texto}</div>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="Intervenciones">
            {student.intervenciones.length === 0 ? (
              <EmptyState>Sin intervenciones registradas.</EmptyState>
            ) : (
              student.intervenciones.map((iv, i) => (
                <div key={i} className="note">
                  <div className="meta">{iv.fecha} · {iv.tipo} · {iv.responsable}</div>
                  {iv.descripcion}
                </div>
              ))
            )}
          </Card>
        </div>

        <div className="col-stack">
          <Card title="Causa real">
            <p>{student.causa}</p>
          </Card>

          <Card title="Notas de seguimiento">
            <form onSubmit={addNota} style={{ marginBottom: 14 }}>
              <div className="field">
                <label htmlFor="nota">Agregar nota</label>
                <textarea id="nota" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escribí una observación de seguimiento…" />
              </div>
              <button type="submit" className="btn btn-dark btn-sm">Guardar nota</button>
            </form>
            {notas.length === 0 ? (
              <EmptyState>Todavía no hay notas.</EmptyState>
            ) : (
              notas.map((n, i) => (
                <div key={i} className="note">
                  <div className="meta">{n.fecha} · {n.autor}</div>
                  {n.texto}
                </div>
              ))
            )}
          </Card>
        </div>
      </div>
    </>
  );
}
