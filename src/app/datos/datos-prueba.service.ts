import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { DatosService } from './datos.service';
import { Ingreso, PuntoPermanencia, Socio, SociosPorMes } from './modelos';
import {
  crearIngresosDePrueba,
  crearPermanenciaDePrueba,
  crearSociosDePrueba,
  crearSociosPorMesDePrueba,
} from './datos-prueba';
import { diasDesde, planVencido } from './reglas';

/** Guarda todo en memoria: al recargar la página se reinicia */
@Injectable()
export class DatosPruebaService extends DatosService {
  readonly esDePrueba = true;

  private readonly socios$ = new BehaviorSubject<Socio[]>(crearSociosDePrueba());
  private readonly ingresos$ = new BehaviorSubject<Ingreso[]>(
    crearIngresosDePrueba(this.socios$.value),
  );

  socios(): Observable<Socio[]> {
    return this.socios$;
  }

  ingresos(): Observable<Ingreso[]> {
    return this.ingresos$;
  }

  sociosPorMes(): Observable<SociosPorMes[]> {
    return of(crearSociosPorMesDePrueba());
  }

  permanencia(): Observable<PuntoPermanencia[]> {
    return of(crearPermanenciaDePrueba());
  }

  async registrarIngreso(codigoSocio: string): Promise<Ingreso> {
    const socio = this.buscar(codigoSocio);
    const ahora = new Date();
    const ingreso: Ingreso = {
      id: `${codigoSocio}-${ahora.getTime()}`,
      codigoSocio,
      fecha: ahora.toISOString(),
      planVencido: planVencido(socio, ahora),
    };
    // Varias marcas el mismo día cuentan como una sola visita
    const yaVinoHoy = diasDesde(socio.ultimaVisita, ahora) === 0;
    this.ingresos$.next([ingreso, ...this.ingresos$.value]);
    this.actualizar(codigoSocio, {
      ultimaVisita: ingreso.fecha,
      visitas4Semanas: socio.visitas4Semanas + (yaVinoHoy ? 0 : 1),
    });
    return ingreso;
  }

  /** En modo de prueba no se envía nada, solo se anota la fecha */
  async enviarMensaje(codigoSocio: string, _texto: string): Promise<void> {
    this.buscar(codigoSocio);
    this.actualizar(codigoSocio, { mensajeEnviadoEl: new Date().toISOString() });
  }

  private buscar(codigo: string): Socio {
    const socio = this.socios$.value.find((s) => s.codigo === codigo);
    if (!socio) throw new Error(`No existe un socio con el código ${codigo}`);
    return socio;
  }

  private actualizar(codigo: string, cambios: Partial<Socio>): void {
    this.socios$.next(
      this.socios$.value.map((s) => (s.codigo === codigo ? { ...s, ...cambios } : s)),
    );
  }
}
