import { ETAPA_LABELS, type EtapaKey, type School, type Student, type Tendencia } from './types';

function etapas(d: number, a: number, c: number, i: number, r: number): School['etapas'] {
  const t = (v: number): Tendencia => (v >= 70 ? 'subiendo' : v >= 50 ? 'estable' : 'bajando');
  return {
    deteccion: { valor: d, tendencia: t(d) },
    alerta: { valor: a, tendencia: t(a) },
    contacto: { valor: c, tendencia: t(c) },
    intervencion: { valor: i, tendencia: t(i) },
    reinsercion: { valor: r, tendencia: t(r) },
  };
}

export const schools: School[] = [
  { id: 'sc-21', nombre: 'Escuela N.° 21 "San Martín"', comuna: 'Comuna 4', distrito: 'Distrito Escolar 4', totalAlumnos: 410, ausentismo: 24.8, ausentismoTendencia: 'bajando', etapas: etapas(58, 44, 39, 35, 41) },
  { id: 'sc-4', nombre: 'Escuela N.° 4 "Sarmiento"', comuna: 'Comuna 8', distrito: 'Distrito Escolar 8', totalAlumnos: 365, ausentismo: 22.4, ausentismoTendencia: 'bajando', etapas: etapas(63, 52, 48, 44, 50) },
  { id: 'sc-12', nombre: 'Escuela N.° 12 "Almafuerte"', comuna: 'Comuna 7', distrito: 'Distrito Escolar 7', totalAlumnos: 388, ausentismo: 19.6, ausentismoTendencia: 'subiendo', etapas: etapas(74, 71, 68, 64, 68) },
  { id: 'sc-9', nombre: 'Escuela N.° 9 "Belgrano"', comuna: 'Comuna 5', distrito: 'Distrito Escolar 5', totalAlumnos: 340, ausentismo: 15.1, ausentismoTendencia: 'subiendo', etapas: etapas(85, 81, 79, 75, 76) },
  { id: 'sc-33', nombre: 'Escuela N.° 33 "Rivadavia"', comuna: 'Comuna 1', distrito: 'Distrito Escolar 1', totalAlumnos: 295, ausentismo: 27.3, ausentismoTendencia: 'bajando', etapas: etapas(49, 38, 33, 29, 34) },
  { id: 'sc-18', nombre: 'Escuela N.° 18 "Moreno"', comuna: 'Comuna 9', distrito: 'Distrito Escolar 9', totalAlumnos: 322, ausentismo: 17.9, ausentismoTendencia: 'estable', etapas: etapas(77, 73, 70, 66, 70) },
  { id: 'sc-27', nombre: 'Escuela N.° 27 "Alberdi"', comuna: 'Comuna 12', distrito: 'Distrito Escolar 12', totalAlumnos: 356, ausentismo: 21.2, ausentismoTendencia: 'estable', etapas: etapas(66, 60, 55, 50, 54) },
  { id: 'sc-6', nombre: 'Escuela N.° 6 "Mitre"', comuna: 'Comuna 15', distrito: 'Distrito Escolar 15', totalAlumnos: 301, ausentismo: 13.4, ausentismoTendencia: 'subiendo', etapas: etapas(88, 85, 83, 80, 81) },
];

const CAUSAS = ['Salud', 'Cuidado familiar', 'Económica / trabajo', 'Desconexión / falta de motivación', 'Violencia / convivencia', 'Transporte / distancia', 'Sin registrar'];
const NOMBRES = [
  'Lautaro Benítez', 'Milagros Acuña', 'Joaquín Paredes', 'Abril Quiroga', 'Franco Ibáñez', 'Catalina Rojas',
  'Valentina Sosa', 'Bautista Gómez', 'Priscila Juárez', 'Tomás Herrera', 'Agustina Leiva', 'Nicolás Vega',
];
const CURSOS = ['1° "A"', '1° "B"', '2° "A"', '3° "B"', '4° "A"', '5° "C"'];

function buildStudents(schoolId: string, count: number, seedOffset: number): Student[] {
  const list: Student[] = [];
  for (let i = 0; i < count; i++) {
    const idx = (i + seedOffset) % NOMBRES.length;
    const riesgoPool: ('bajo' | 'medio' | 'alto')[] = ['alto', 'medio', 'medio', 'bajo'];
    const riesgo = riesgoPool[(i + seedOffset) % riesgoPool.length];
    const etapaPool: EtapaKey[] = ['deteccion', 'alerta', 'contacto', 'intervencion', 'reinsercion'];
    const etapaActual = etapaPool[(i + seedOffset * 2) % etapaPool.length];
    const causa = CAUSAS[(i + seedOffset) % CAUSAS.length];
    list.push({
      id: `${schoolId}-al-${i + 1}`,
      schoolId,
      nombre: NOMBRES[idx],
      curso: CURSOS[(i + seedOffset) % CURSOS.length],
      riesgo,
      ausentismo: 12 + ((i * 7 + seedOffset * 3) % 30),
      etapaActual,
      causa,
      historial: [
        { fecha: 'Hace 5 semanas', texto: 'Sistema detecta patrón de faltas y genera ficha de riesgo automáticamente.' },
        { fecha: 'Hace 4 semanas', texto: `Preceptor confirma causa real: ${causa.toLowerCase()}.` },
        { fecha: 'Hace 2 semanas', texto: `Caso avanza a etapa de ${ETAPA_LABELS[etapaActual].toLowerCase()}.` },
      ],
      intervenciones: [
        { fecha: 'Hace 3 semanas', tipo: 'Contacto familiar', responsable: 'Preceptor', descripcion: 'Llamado telefónico a la familia, se acuerda seguimiento semanal.' },
        { fecha: 'Hace 1 semana', tipo: 'Derivación', responsable: 'Orientador', descripcion: 'Derivado a equipo de orientación para evaluación de causa y plan de acompañamiento.' },
      ],
      notas: [
        { fecha: 'Hace 6 días', autor: 'Orientador', texto: 'Familia receptiva, se coordina visita domiciliaria para la próxima semana.' },
      ],
    });
  }
  return list;
}

export const students: Student[] = schools.flatMap((s, i) => buildStudents(s.id, 6 + (i % 3), i));

// Caso testigo: recorre las 5 etapas completas del proceso (línea de base, prevención,
// detección temprana, intervención con derivación por causa y SLA, y reinserción tras
// ausencia prolongada), para poder mostrar el flujo de punta a punta en la demo.
const flagship: Student = {
  id: 'sc-12-al-1',
  schoolId: 'sc-12',
  nombre: 'Thiago Medina',
  curso: '2° "A"',
  riesgo: 'bajo',
  ausentismo: 14,
  etapaActual: 'reinsercion',
  causa: 'Cuidado familiar',
  historial: [
    { fecha: 'Inicio de ciclo lectivo (hace 9 meses)', texto: 'Etapa 0 · Línea de base: ficha de riesgo inicial completada por el equipo de orientación. Antecedente de ausentismo el año anterior y responsabilidad de cuidado de un hermano menor. Clasificado en riesgo medio.' },
    { fecha: 'Hace 7 meses', texto: 'Etapa 1 · Prevención: incluido en el reporte mensual proactivo a la familia. El equipo de orientación mantiene contacto preventivo periódico por el riesgo social ya conocido desde la línea de base.' },
    { fecha: 'Hace 10 semanas', texto: 'Etapa 2 · Detección temprana: el sistema marca el caso automáticamente. Disparador: patrón de 3 faltas en 30 días, concentradas los lunes.' },
    { fecha: 'Hace 10 semanas', texto: 'Etapa 2 · Preceptor contacta a la familia dentro de las 48 horas (SLA cumplido). Causa real registrada: cuidado familiar — Thiago cuida a su hermano menor los lunes.' },
    { fecha: 'Hace 9 semanas', texto: 'Etapa 2 · El sistema cruza asistencia + causa + rendimiento + conducta. Nivel de riesgo: alto. El caso deriva automáticamente a Intervención.' },
    { fecha: 'Hace 9 semanas', texto: 'Etapa 3 · Derivado a Promotores de Educación (visita domiciliaria) por causa social/familiar. SLA de primera respuesta: 10 días hábiles.' },
    { fecha: 'Hace 5 semanas', texto: 'Thiago falta 15 días corridos: el hermano a cargo atraviesa una complicación de salud y no tiene con quién quedarse por las mañanas.' },
    { fecha: 'Hace 3 semanas', texto: 'Etapa 4 · Reinserción: vuelve a clases tras la ausencia prolongada. Reunión de regreso registrada con la familia en la primera semana.' },
    { fecha: 'Hace 1 semana', texto: 'Etapa 4 · Seguimiento reforzado (chequeo semanal): asistencia estable desde el regreso, sin faltas los lunes.' },
    { fecha: 'Hace 2 días', texto: 'Etapa 4 · A 4 semanas del regreso la asistencia se mantiene estable. Caso en vías de cierre; una semana más de seguimiento reforzado antes de volver a Prevención (Etapa 1).' },
  ],
  intervenciones: [
    { fecha: 'Hace 8 semanas', tipo: 'Visita domiciliaria', responsable: 'Promotor de Educación', descripcion: 'Primera visita a la familia dentro del plazo de SLA. Se detecta que el hermano menor no tiene vacante en jardín cercano; se inicia gestión conjunta con Ciudadanía Porteña para apoyo económico y búsqueda de vacante.' },
    { fecha: 'Hace 6 semanas', tipo: 'Revisión quincenal', responsable: 'Promotor de Educación', descripcion: 'Primera revisión del plan: la vacante de jardín sigue en trámite. La asistencia de los lunes mejora levemente.' },
    { fecha: 'Hace 4 semanas', tipo: 'Revisión quincenal', responsable: 'Promotor de Educación', descripcion: 'Vacante de jardín asignada para el hermano menor. La asistencia de los lunes se normaliza. Tras 2 ciclos de revisión el riesgo baja de alto a medio y el caso no escala a dirección.' },
    { fecha: 'Hace 3 semanas', tipo: 'Reunión de regreso', responsable: 'Orientador', descripcion: 'Reunión con la familia en la primera semana de vuelta. La causa original (cuidado del hermano) está resuelta: ya asiste al jardín. Se arma un plan de nivelación en Matemática y Lengua.' },
    { fecha: 'Hace 2 semanas', tipo: 'Tutoría de recuperación', responsable: 'Profesor de Matemática', descripcion: 'Tutoría de nivelación generada a partir de la planificación de contenidos ya cargada por el profesor. Primera semana con buena respuesta de Thiago.' },
  ],
  notas: [
    { fecha: 'Hace 6 días', autor: 'Orientador', texto: 'Familia agradece el acompañamiento; el hermano menor ya asiste a jardín, lo que estabiliza la rutina de la mañana y la asistencia de Thiago.' },
    { fecha: 'Hace 2 semanas', autor: 'Profesor de Matemática', texto: 'Buena predisposición en la tutoría de recuperación; va a ritmo para cerrar la brecha de contenidos antes de fin de trimestre.' },
  ],
};

const flagshipIdx = students.findIndex((s) => s.id === flagship.id);
if (flagshipIdx !== -1) students[flagshipIdx] = flagship;

export function schoolById(id: string): School | undefined {
  return schools.find((s) => s.id === id);
}

export function studentsBySchool(schoolId: string): Student[] {
  return students.filter((s) => s.schoolId === schoolId);
}

export function studentById(id: string): Student | undefined {
  return students.find((s) => s.id === id);
}

export function cabaAverage(key: EtapaKey) {
  const vals = schools.map((s) => s.etapas[key].valor);
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
}

export function cabaAusentismo() {
  const vals = schools.map((s) => s.ausentismo);
  return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1));
}

export function totalAlumnosSeguimiento() {
  return students.length;
}

export function studentCountByEtapa(): Record<EtapaKey, number> {
  const base: Record<EtapaKey, number> = { deteccion: 0, alerta: 0, contacto: 0, intervencion: 0, reinsercion: 0 };
  for (const s of students) base[s.etapaActual] += 1;
  return base;
}

export function studentCountByRiesgo() {
  const base = { bajo: 0, medio: 0, alto: 0 };
  for (const s of students) base[s.riesgo] += 1;
  return base;
}

export interface WeekPoint {
  label: string;
  ausentismo: number;
  deteccion: number;
  alerta: number;
  contacto: number;
  intervencion: number;
  reinsercion: number;
}

export const trend: WeekPoint[] = [
  { label: 'Sem 1', ausentismo: 23.4, deteccion: 61, alerta: 54, contacto: 49, intervencion: 46, reinsercion: 50 },
  { label: 'Sem 2', ausentismo: 22.9, deteccion: 63, alerta: 56, contacto: 51, intervencion: 48, reinsercion: 52 },
  { label: 'Sem 3', ausentismo: 22.1, deteccion: 64, alerta: 58, contacto: 53, intervencion: 50, reinsercion: 54 },
  { label: 'Sem 4', ausentismo: 21.8, deteccion: 66, alerta: 59, contacto: 54, intervencion: 51, reinsercion: 55 },
  { label: 'Sem 5', ausentismo: 21.3, deteccion: 67, alerta: 60, contacto: 56, intervencion: 52, reinsercion: 56 },
  { label: 'Sem 6', ausentismo: 20.9, deteccion: 68, alerta: 61, contacto: 57, intervencion: 53, reinsercion: 57 },
  { label: 'Sem 7', ausentismo: 20.5, deteccion: 69, alerta: 62, contacto: 58, intervencion: 54, reinsercion: 58 },
  { label: 'Sem 8', ausentismo: 20.2, deteccion: 70, alerta: 63, contacto: 59, intervencion: 55, reinsercion: 59 },
];
