import { Component, computed, input } from '@angular/core';
import { SociosPorMes } from '../datos/modelos';

/** Barras hechas con HTML y CSS, sin librerías */
@Component({
  selector: 'app-grafica-barras',
  template: `
    <ul class="barras">
      @for (b of barras(); track b.mes) {
        <li [title]="b.nombre + ': ' + b.socios + ' socios'">
          <span class="valor">{{ b.socios }}</span>
          <span class="barra" [style.height.%]="b.alto"></span>
          <span class="mes">{{ b.nombre }}</span>
        </li>
      }
    </ul>
  `,
  styles: `
    .barras {
      display: flex;
      align-items: stretch;
      gap: 6px;
      height: 210px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      flex: 1;
      min-width: 0;
      display: grid;
      grid-template-rows: 1fr auto;
      position: relative;
      padding-top: 18px;
    }
    .barra {
      align-self: end;
      grid-row: 1;
      background: var(--azul);
      border-radius: 4px 4px 0 0;
    }
    .valor {
      position: absolute;
      top: 0;
      inset-inline: 0;
      text-align: center;
      font-size: 0.7rem;
      color: var(--gris);
    }
    .mes {
      grid-row: 2;
      border-top: 1px solid var(--borde);
      padding-top: 4px;
      text-align: center;
      font-size: 0.7rem;
      color: var(--gris);
    }
    li:hover .barra {
      background: var(--rojo);
    }
  `,
})
export class GraficaBarras {
  readonly datos = input.required<SociosPorMes[]>();

  protected readonly barras = computed(() => {
    const maximo = Math.max(1, ...this.datos().map((d) => d.socios));
    const formato = new Intl.DateTimeFormat('es-EC', { month: 'short' });
    return this.datos().map((d) => {
      const [anio, mes] = d.mes.split('-').map(Number);
      return {
        ...d,
        alto: (d.socios / maximo) * 100,
        nombre: formato.format(new Date(anio, mes - 1, 1)).replace('.', ''),
      };
    });
  });
}
