import { Observable } from 'rxjs';
import { Ingreso, PuntoPermanencia, Socio, SociosPorMes } from './modelos';

/**
 * Contrato entre el panel y el backend.
 * Las pantallas solo conocen esta clase. Para conectar Firebase se crea otra
 * clase que la extienda y se cambia una línea en app.config.ts
 */
export abstract class DatosService {
  /** true mientras se usan datos inventados. Muestra el aviso en el panel */
  abstract readonly esDePrueba: boolean;

  abstract socios(): Observable<Socio[]>;
  /** Entradas de los últimos 30 días, de la más reciente a la más antigua */
  abstract ingresos(): Observable<Ingreso[]>;
  abstract sociosPorMes(): Observable<SociosPorMes[]>;
  abstract permanencia(): Observable<PuntoPermanencia[]>;

  abstract registrarIngreso(codigoSocio: string): Promise<Ingreso>;
  abstract enviarMensaje(codigoSocio: string, texto: string): Promise<void>;
}
