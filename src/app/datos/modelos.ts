/**
 * Formas de los datos que usa el panel.
 * El backend (Firebase) debe entregar la información con estos mismos nombres.
 */
export interface Socio {
  codigo: string;
  nombre: string;
  plan: string;
  /** Fecha en que vence el plan, en formato AAAA-MM-DD */
  venceEl: string;
  /** Fecha y hora de la última entrada (ISO 8601) */
  ultimaVisita: string;
  /** Entradas en los últimos 28 días */
  visitas4Semanas: number;
  /** Entre 0 y 1. La calcula el backend, el panel solo la muestra */
  probabilidadAbandono: number;
  /** Fecha y hora del último mensaje enviado, o null si nunca se envió */
  mensajeEnviadoEl: string | null;
}

export interface Ingreso {
  id: string;
  codigoSocio: string;
  /** Fecha y hora (ISO 8601) */
  fecha: string;
  planVencido: boolean;
}

export interface SociosPorMes {
  /** AAAA-MM */
  mes: string;
  socios: number;
}

export interface PuntoPermanencia {
  /** Días desde la primera visita */
  dia: number;
  /** Porcentaje de socios nuevos que sigue viniendo (0 a 100) */
  porcentaje: number;
}

export type NivelRiesgo = 'alto' | 'medio' | 'bajo';
