export type Riesgo = 'bajo' | 'medio' | 'alto';

export type Role =
  | 'preceptor'
  | 'orientador'
  | 'director'
  | 'promotor'
  | 'supervision';

export interface RiskFactor {
  label: string;
  value: number; // 0-100, completitud / intensidad del factor
}

export interface Student {
  id: string;
  nombre: string;
  curso: string;
  riesgoInicial: Riesgo;
  factores: RiskFactor[];
  fichaCompleta: boolean;
  escuela: string;
  distrito: string;
}

export type CausaReal =
  | 'Salud'
  | 'Cuidado familiar'
  | 'Económica / trabajo'
  | 'Desconexión / falta de motivación'
  | 'Violencia / convivencia'
  | 'Transporte / distancia'
  | 'Otra'
  | 'Sin registrar';

export type EtapaCaso =
  | 'deteccion'      // Etapa 2 — recién abierto
  | 'intervencion'   // Etapa 3 — derivado
  | 'reinsercion'    // Etapa 4 — volvió, en seguimiento
  | 'resuelto'
  | 'escalado';

export type Responsable =
  | 'Preceptor'
  | 'Orientador'
  | 'Promotor de Educación'
  | 'Red de mentores'
  | 'Salud pública'
  | 'Dirección / supervisión';

export interface CaseEvent {
  fecha: string;
  texto: string;
}

export interface Case {
  id: string;
  studentId: string;
  disparador: string;
  causa: CausaReal;
  riesgo: Riesgo;
  etapa: EtapaCaso;
  responsable: Responsable;
  slaHoras: number;
  horasTranscurridas: number;
  contactoRealizado: boolean;
  abiertoHace: string;
  historial: CaseEvent[];
  escuela: string;
  distrito: string;
}

export interface SchoolMetrics {
  escuela: string;
  distrito: string;
  ausentismo: number;
  causaRegistrada: number;
  tiempoPrimerContacto: number;
  resolucion4sem: number;
  recaida: number;
}
