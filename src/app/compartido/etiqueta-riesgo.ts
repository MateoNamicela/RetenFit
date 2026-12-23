import { Component, computed, input } from '@angular/core';
import { PercentPipe } from '@angular/common';
import { nivelRiesgo } from '../datos/reglas';

@Component({
  selector: 'app-etiqueta-riesgo',
  imports: [PercentPipe],
  template: `<span class="etiqueta" [class]="'etiqueta ' + nivel()"
    >{{ nombres[nivel()] }} · {{ probabilidad() | percent }}</span
  >`,
})
export class EtiquetaRiesgo {
  readonly probabilidad = input.required<number>();
  protected readonly nivel = computed(() => nivelRiesgo(this.probabilidad()));
  protected readonly nombres = { alto: 'Alto', medio: 'Medio', bajo: 'Bajo' };
}
