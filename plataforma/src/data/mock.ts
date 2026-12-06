import type { Case, SchoolMetrics, Student } from './types';

export const ESCUELA = 'Escuela N.° 12 "Almafuerte" — Comuna 7';
export const DISTRITO = 'Distrito Escolar 7';

export const students: Student[] = [
  {
    id: 'al-001',
    nombre: 'Lautaro Benítez',
    curso: '3° "B"',
    riesgoInicial: 'alto',
    fichaCompleta: true,
    escuela: ESCUELA,
    distrito: DISTRITO,
    factores: [
      { label: 'Salud', value: 70 },
      { label: 'Cuidado familiar', value: 40 },
      { label: 'Transporte', value: 55 },
      { label: 'Situación socioeconómica', value: 85 },
    ],
  },
  {
    id: 'al-002',
    nombre: 'Milagros Acuña',
    curso: '2° "A"',
    riesgoInicial: 'medio',
    fichaCompleta: true,
    escuela: ESCUELA,
    distrito: DISTRITO,
    factores: [
      { label: 'Salud', value: 20 },
      { label: 'Cuidado familiar', value: 75 },
      { label: 'Transporte', value: 30 },
      { label: 'Situación socioeconómica', value: 50 },
    ],
  },
  {
    id: 'al-003',
    nombre: 'Joaquín Paredes',
    curso: '5° "C"',
    riesgoInicial: 'bajo',
    fichaCompleta: true,
    escuela: ESCUELA,
    distrito: DISTRITO,
    factores: [
      { label: 'Salud', value: 10 },
      { label: 'Cuidado familiar', value: 15 },
      { label: 'Transporte', value: 20 },
      { label: 'Situación socioeconómica', value: 25 },
    ],
  },
  {
    id: 'al-004',
    nombre: 'Abril Quiroga',
    curso: '1° "D"',
    riesgoInicial: 'medio',
    fichaCompleta: false,
    escuela: ESCUELA,
    distrito: DISTRITO,
    factores: [
      { label: 'Salud', value: 35 },
      { label: 'Cuidado familiar', value: 20 },
      { label: 'Transporte', value: 60 },
      { label: 'Situación socioeconómica', value: 45 },
    ],
  },
  {
    id: 'al-005',
    nombre: 'Franco Ibáñez',
    curso: '4° "A"',
    riesgoInicial: 'alto',
    fichaCompleta: true,
    escuela: ESCUELA,
    distrito: DISTRITO,
    factores: [
      { label: 'Salud', value: 25 },
      { label: 'Cuidado familiar', value: 30 },
      { label: 'Transporte', value: 40 },
      { label: 'Situación socioeconómica', value: 90 },
    ],
  },
  {
    id: 'al-006',
    nombre: 'Catalina Rojas',
    curso: '3° "B"',
    riesgoInicial: 'bajo',
    fichaCompleta: true,
    escuela: ESCUELA,
    distrito: DISTRITO,
    factores: [
      { label: 'Salud', value: 15 },
      { label: 'Cuidado familiar', value: 10 },
      { label: 'Transporte', value: 20 },
      { label: 'Situación socioeconómica', value: 20 },
    ],
  },
];

export const cases: Case[] = [
  {
    id: 'cs-101',
    studentId: 'al-001',
    disparador: 'Patrón: 3 faltas en 30 días',
    causa: 'Económica / trabajo',
    riesgo: 'alto',
    etapa: 'intervencion',
    responsable: 'Promotor de Educación',
    slaHoras: 240, // 10 días hábiles
    horasTranscurridas: 96,
    contactoRealizado: true,
    abiertoHace: 'hace 4 días',
    escuela: ESCUELA,
    distrito: DISTRITO,
    historial: [
      { fecha: 'Día 0', texto: 'Sistema abre el caso automáticamente por patrón de faltas.' },
      { fecha: 'Día 1', texto: 'Preceptor contacta a la familia dentro de las 48hs y registra causa: económica/trabajo.' },
      { fecha: 'Día 2', texto: 'Sistema asigna riesgo alto y deriva a Promotor de Educación.' },
      { fecha: 'Día 4', texto: 'Promotor de Educación agenda visita domiciliaria.' },
    ],
  },
  {
    id: 'cs-102',
    studentId: 'al-002',
    disparador: 'Falta sin aviso previo',
    causa: 'Cuidado familiar',
    riesgo: 'medio',
    etapa: 'deteccion',
    responsable: 'Preceptor',
    slaHoras: 48,
    horasTranscurridas: 18,
    contactoRealizado: false,
    abiertoHace: 'hace 18 horas',
    escuela: ESCUELA,
    distrito: DISTRITO,
    historial: [
      { fecha: 'Hoy', texto: 'Sistema abre el caso automáticamente: falta sin aviso previo.' },
    ],
  },
  {
    id: 'cs-103',
    studentId: 'al-004',
    disparador: 'Patrón: faltas concentradas los lunes',
    causa: 'Sin registrar',
    riesgo: 'medio',
    etapa: 'deteccion',
    responsable: 'Preceptor',
    slaHoras: 48,
    horasTranscurridas: 51,
    contactoRealizado: false,
    abiertoHace: 'hace 2 días',
    escuela: ESCUELA,
    distrito: DISTRITO,
    historial: [
      { fecha: 'Día 0', texto: 'Sistema abre el caso automáticamente por patrón (mismo día de la semana).' },
    ],
  },
  {
    id: 'cs-104',
    studentId: 'al-005',
    disparador: 'Riesgo alto sostenido, sin mejora en 4 semanas',
    causa: 'Violencia / convivencia',
    riesgo: 'alto',
    etapa: 'escalado',
    responsable: 'Dirección / supervisión',
    slaHoras: 48,
    horasTranscurridas: 40,
    contactoRealizado: true,
    abiertoHace: 'hace 5 semanas',
    escuela: ESCUELA,
    distrito: DISTRITO,
    historial: [
      { fecha: 'Semana 1', texto: 'Caso abierto, causa registrada: violencia/convivencia.' },
      { fecha: 'Semana 2', texto: 'Derivado a equipo de orientación + protocolo de convivencia.' },
      { fecha: 'Semana 4', texto: 'Revisión: sin mejora en la asistencia.' },
      { fecha: 'Semana 5', texto: 'Escala a dirección de la escuela + supervisión distrital.' },
    ],
  },
  {
    id: 'cs-105',
    studentId: 'al-006',
    disparador: 'Vuelta tras ausencia de 18 días',
    causa: 'Salud',
    riesgo: 'bajo',
    etapa: 'reinsercion',
    responsable: 'Orientador',
    slaHoras: 0,
    horasTranscurridas: 0,
    contactoRealizado: true,
    abiertoHace: 'semana 2 de seguimiento',
    escuela: ESCUELA,
    distrito: DISTRITO,
    historial: [
      { fecha: 'Semana 1', texto: 'Reunión de regreso con la familia: causa de salud resuelta.' },
      { fecha: 'Semana 1', texto: 'Plan de nivelación generado a partir de la planificación del profesor.' },
      { fecha: 'Semana 2', texto: 'Chequeo semanal: asistencia estable.' },
    ],
  },
  {
    id: 'cs-106',
    studentId: 'al-003',
    disparador: 'Patrón: 3 faltas en 30 días',
    causa: 'Desconexión / falta de motivación',
    riesgo: 'bajo',
    etapa: 'resuelto',
    responsable: 'Red de mentores',
    slaHoras: 120,
    horasTranscurridas: 110,
    contactoRealizado: true,
    abiertoHace: 'cerrado hace 3 semanas',
    escuela: ESCUELA,
    distrito: DISTRITO,
    historial: [
      { fecha: 'Semana 1', texto: 'Derivado a red de mentores pares por desconexión.' },
      { fecha: 'Semana 3', texto: 'Asistencia recuperada, causa resuelta. Caso cerrado.' },
    ],
  },
];

export const schoolMetrics: SchoolMetrics = {
  escuela: ESCUELA,
  distrito: DISTRITO,
  ausentismo: 19.6,
  causaRegistrada: 71,
  tiempoPrimerContacto: 41,
  resolucion4sem: 68,
  recaida: 12,
};

export const districtMetrics: SchoolMetrics[] = [
  schoolMetrics,
  { escuela: 'Escuela N.° 4 "Sarmiento"', distrito: DISTRITO, ausentismo: 22.4, causaRegistrada: 58, tiempoPrimerContacto: 55, resolucion4sem: 61, recaida: 15 },
  { escuela: 'Escuela N.° 9 "Belgrano"', distrito: DISTRITO, ausentismo: 15.1, causaRegistrada: 83, tiempoPrimerContacto: 32, resolucion4sem: 76, recaida: 8 },
  { escuela: 'Escuela N.° 21 "San Martín"', distrito: DISTRITO, ausentismo: 24.8, causaRegistrada: 49, tiempoPrimerContacto: 63, resolucion4sem: 54, recaida: 19 },
];

export function studentById(id: string): Student | undefined {
  return students.find((s) => s.id === id);
}

export function caseById(id: string): Case | undefined {
  return cases.find((c) => c.id === id);
}
