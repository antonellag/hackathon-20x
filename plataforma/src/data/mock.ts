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
