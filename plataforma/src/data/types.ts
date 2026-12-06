export type Riesgo = 'bajo' | 'medio' | 'alto';

export type EtapaKey = 'deteccion' | 'alerta' | 'contacto' | 'intervencion' | 'reinsercion';

export const ETAPA_LABELS: Record<EtapaKey, string> = {
  deteccion: 'Detección',
  alerta: 'Alerta',
  contacto: 'Contacto',
  intervencion: 'Intervención',
  reinsercion: 'Reinserción',
};

export const ETAPA_ORDER: EtapaKey[] = ['deteccion', 'alerta', 'contacto', 'intervencion', 'reinsercion'];

export type Tendencia = 'subiendo' | 'bajando' | 'estable';

export interface EtapaProgreso {
  valor: number; // 0-100, % de casos resueltos en tiempo en esa etapa
  tendencia: Tendencia;
}

export interface School {
  id: string;
  nombre: string;
  comuna: string;
  distrito: string;
  totalAlumnos: number;
  ausentismo: number;
  ausentismoTendencia: Tendencia;
  etapas: Record<EtapaKey, EtapaProgreso>;
}

export interface HistorialEvent {
  fecha: string;
  texto: string;
}

export interface Intervencion {
  fecha: string;
  tipo: string;
  responsable: string;
  descripcion: string;
}

export interface Nota {
  fecha: string;
  autor: string;
  texto: string;
}

export interface Student {
  id: string;
  schoolId: string;
  nombre: string;
  curso: string;
  riesgo: Riesgo;
  ausentismo: number;
  etapaActual: EtapaKey;
  causa: string;
  historial: HistorialEvent[];
  intervenciones: Intervencion[];
  notas: Nota[];
}
