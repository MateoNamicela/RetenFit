import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { DatosService } from '../../datos/datos.service';

@Component({
  selector: 'app-ingresos',
  imports: [DatePipe, RouterLink],
  templateUrl: './ingresos.html',
})
export class Ingresos {
  private readonly datos = inject(DatosService);
  private readonly socios = toSignal(this.datos.socios(), { initialValue: [] });
  private readonly ingresos = toSignal(this.datos.ingresos(), { initialValue: [] });

  protected readonly codigo = signal('');
  protected readonly resultado = signal<{ texto: string; alerta: boolean } | null>(null);
  protected readonly guardando = signal(false);

  private readonly nombres = computed(
    () => new Map(this.socios().map((s) => [s.codigo, s.nombre])),
  );

  protected readonly opciones = this.socios;

  protected readonly recientes = computed(() =>
    this.ingresos()
      .slice(0, 15)
      .map((i) => ({ ...i, nombre: this.nombres().get(i.codigoSocio) ?? i.codigoSocio })),
  );

  /** Un renglón por cada socio que entró con el plan vencido en los últimos 30 días */
  protected readonly vencidos = computed(() => {
    const porSocio = new Map<
      string,
      { codigo: string; nombre: string; veces: number; ultima: string }
    >();
    for (const i of this.ingresos().filter((i) => i.planVencido)) {
      const fila = porSocio.get(i.codigoSocio);
      if (fila) fila.veces++;
      else {
        porSocio.set(i.codigoSocio, {
          codigo: i.codigoSocio,
          nombre: this.nombres().get(i.codigoSocio) ?? i.codigoSocio,
          veces: 1,
          ultima: i.fecha,
        });
      }
    }
    return [...porSocio.values()];
  });

  protected async registrar(evento: Event): Promise<void> {
    evento.preventDefault();
    const codigo = this.codigo().trim();
    if (!codigo || this.guardando()) return;
    this.guardando.set(true);
    try {
      const ingreso = await this.datos.registrarIngreso(codigo);
      const nombre = this.nombres().get(codigo) ?? codigo;
      this.resultado.set({
        texto: ingreso.planVencido
          ? `Entrada registrada: ${nombre}. Atención, su plan está vencido.`
          : `Entrada registrada: ${nombre}.`,
        alerta: ingreso.planVencido,
      });
      this.codigo.set('');
    } catch (error) {
      this.resultado.set({
        texto: error instanceof Error ? error.message : 'No se pudo registrar la entrada.',
        alerta: true,
      });
    } finally {
      this.guardando.set(false);
    }
  }
}
