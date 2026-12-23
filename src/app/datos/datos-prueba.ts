/*
 * DATOS INVENTADOS. No pertenecen a ningún gimnasio ni a personas reales.
 * Las fechas se calculan a partir de hoy para que el panel siempre tenga contenido.
 */
import { Ingreso, PuntoPermanencia, Socio, SociosPorMes } from './modelos';
import { fechaCorta } from './reglas';

/** [nombre, plan, días sin venir, visitas en 4 semanas, días para vencer, probabilidad] */
type Fila = [string, string, number, number, number, number];

const FILAS: Fila[] = [
  ['Ana Demo', 'Mensual', 1, 14, 18, 0.05],
  ['Bruno Demo', 'Mensual', 22, 2, 6, 0.81],
  ['Carla Demo', 'Trimestral', 0, 16, 52, 0.03],
  ['Diego Demo', 'Estudiantil', 15, 6, 9, 0.62],
  ['Elena Demo', 'Mensual', 2, 11, -3, 0.09],
  ['Fabián Demo', 'CrossFit', 26, 1, 2, 0.88],
  ['Gabriela Demo', 'Mensual', 13, 7, 11, 0.47],
  ['Hugo Demo', 'Semestral', 3, 10, 120, 0.11],
  ['Irene Demo', 'Estudiantil', 8, 5, 14, 0.39],
  ['Jorge Demo', 'Quincenal', 27, 1, -12, 0.9],
  ['Karla Demo', 'Mensual', 1, 13, 21, 0.06],
  ['Luis Demo', 'Trimestral', 20, 3, 40, 0.68],
  ['María Demo', 'Mensual', 4, 9, -1, 0.18],
  ['Nicolás Demo', 'CrossFit', 19, 5, 7, 0.51],
  ['Olga Demo', 'Mensual', 0, 18, 25, 0.02],
  ['Pedro Demo', 'Estudiantil', 5, 8, 16, 0.21],
  ['Raquel Demo', 'Mensual', 23, 2, -8, 0.77],
  ['Santiago Demo', 'Anual', 2, 12, 230, 0.07],
  ['Tania Demo', 'Mensual', 13, 4, 5, 0.55],
  ['Víctor Demo', 'Trimestral', 6, 7, 33, 0.24],
  ['Ximena Demo', 'Mensual', 41, 0, -15, 0.95],
  ['Yandry Demo', 'Estudiantil', 3, 9, 19, 0.12],
];

function haceDias(dias: number, hora = 7): Date {
  const d = new Date();
  d.setDate(d.getDate() - dias);
  // Las entradas de hoy nunca quedan en el futuro
  if (dias === 0) d.setHours(Math.min(hora, d.getHours()), 0, 0, 0);
  else d.setHours(hora, (dias * 7) % 60, 0, 0);
  return d;
}

export function crearSociosDePrueba(): Socio[] {
  return FILAS.map(([nombre, plan, sinVenir, visitas, paraVencer, probabilidad], i) => ({
    codigo: String(101 + i),
    nombre,
    plan,
    venceEl: fechaCorta(haceDias(-paraVencer)),
    ultimaVisita: haceDias(sinVenir, 6 + (i % 14)).toISOString(),
    visitas4Semanas: visitas,
    probabilidadAbandono: probabilidad,
    mensajeEnviadoEl: null,
  }));
}

/** Reparte las visitas de cada socio entre su última entrada y hace 27 días */
export function crearIngresosDePrueba(socios: Socio[]): Ingreso[] {
  const hoy = new Date();
  const ingresos: Ingreso[] = [];
  socios.forEach((socio, i) => {
    const sinVenir = FILAS[i][2];
    const paso = Math.max(1, Math.floor((27 - sinVenir) / Math.max(1, socio.visitas4Semanas)));
    for (let v = 0; v < socio.visitas4Semanas; v++) {
      const dias = sinVenir + v * paso;
      if (dias > 27) break;
      const fecha = v === 0 ? new Date(socio.ultimaVisita) : haceDias(dias, 6 + (i % 14));
      ingresos.push({
        id: `${socio.codigo}-${v}`,
        codigoSocio: socio.codigo,
        fecha: fecha.toISOString(),
        planVencido: socio.venceEl < fechaCorta(fecha) && socio.venceEl < fechaCorta(hoy),
      });
    }
  });
  return ingresos.sort((a, b) => b.fecha.localeCompare(a.fecha));
}

export function crearSociosPorMesDePrueba(): SociosPorMes[] {
  const valores = [92, 101, 88, 95, 104, 99, 110, 108, 115, 121, 117];
  const hoy = new Date();
  return valores.map((socios, i) => {
    const d = new Date(hoy.getFullYear(), hoy.getMonth() - (valores.length - i), 1);
    return { mes: fechaCorta(d).slice(0, 7), socios };
  });
}

export function crearPermanenciaDePrueba(): PuntoPermanencia[] {
  return [
    [0, 100],
    [15, 82],
    [30, 63],
    [45, 55],
    [60, 49],
    [90, 43],
    [120, 37],
    [150, 33],
    [180, 30],
  ].map(([dia, porcentaje]) => ({ dia, porcentaje }));
}
