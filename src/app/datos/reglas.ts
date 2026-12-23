import { NivelRiesgo, Socio } from './modelos';

/** Un socio deja de estar activo cuando pasa estos días sin entrar */
export const DIAS_PARA_INACTIVO = 30;
export const RIESGO_ALTO = 0.6;
export const RIESGO_MEDIO = 0.35;

export function nivelRiesgo(probabilidad: number): NivelRiesgo {
  if (probabilidad >= RIESGO_ALTO) return 'alto';
  if (probabilidad >= RIESGO_MEDIO) return 'medio';
  return 'bajo';
}

/** Días de calendario transcurridos desde una fecha hasta hoy */
export function diasDesde(fecha: string, hoy: Date = new Date()): number {
  const inicioDelDia = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  return Math.round((inicioDelDia(hoy) - inicioDelDia(new Date(fecha))) / 86_400_000);
}

export function estaActivo(socio: Socio, hoy: Date = new Date()): boolean {
  return diasDesde(socio.ultimaVisita, hoy) < DIAS_PARA_INACTIVO;
}

/** Fecha local en formato AAAA-MM-DD */
export function fechaCorta(d: Date): string {
  const dos = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
}

export function planVencido(socio: Socio, hoy: Date = new Date()): boolean {
  return socio.venceEl < fechaCorta(hoy);
}
