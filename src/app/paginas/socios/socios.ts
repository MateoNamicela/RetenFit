import { Component, computed, inject, input, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { DatosService } from '../../datos/datos.service';
import { diasDesde, estaActivo, planVencido } from '../../datos/reglas';
import { EtiquetaRiesgo } from '../../compartido/etiqueta-riesgo';

const sinTildes = (t: string) =>
  t
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

@Component({
  selector: 'app-socios',
  imports: [DatePipe, RouterLink, EtiquetaRiesgo],
  templateUrl: './socios.html',
})
export class Socios {
  private readonly datos = inject(DatosService);
  private readonly socios = toSignal(this.datos.socios(), { initialValue: [] });
  private readonly ingresos = toSignal(this.datos.ingresos(), { initialValue: [] });

  /** Llega desde la dirección /socios/:codigo */
  readonly codigo = input<string>();

  protected readonly busqueda = signal('');

  protected readonly lista = computed(() => {
    const texto = sinTildes(this.busqueda().trim());
    return this.socios()
      .filter((s) => sinTildes(`${s.codigo} ${s.nombre}`).includes(texto))
      .map((s) => ({ ...s, activo: estaActivo(s) }));
  });

  protected readonly ficha = computed(() => {
    const socio = this.socios().find((s) => s.codigo === this.codigo());
    if (!socio) return null;
    return {
      ...socio,
      vencido: planVencido(socio),
      diasSinVenir: diasDesde(socio.ultimaVisita),
      visitas: this.ingresos().filter((i) => i.codigoSocio === socio.codigo),
    };
  });
}
