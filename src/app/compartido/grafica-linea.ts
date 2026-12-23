import { Component, computed, input } from '@angular/core';
import { PuntoPermanencia } from '../datos/modelos';

/** Curva escalonada de permanencia dibujada en SVG */
@Component({
  selector: 'app-grafica-linea',
  template: `
    <div class="lienzo">
      <span class="eje arriba">100%</span>
      <span class="eje medio">50%</span>
      <span class="eje abajo">0%</span>
      <div class="area">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          role="img"
          aria-label="Porcentaje de socios nuevos que sigue viniendo según los días"
        >
          <line x1="0" x2="100" y1="50" y2="50" />
          <path [attr.d]="trazo()" />
        </svg>
        @for (p of puntos(); track p.dia) {
          <span
            class="punto"
            [style.left.%]="p.x"
            [style.top.%]="p.y"
            [title]="'Día ' + p.dia + ': ' + p.porcentaje + '%'"
          ></span>
        }
      </div>
    </div>
    <p class="nota">
      Días desde la primera visita (0 a {{ ultimoDia() }}). Pasa el cursor por los puntos.
    </p>
  `,
  styles: `
    .lienzo {
      position: relative;
      height: 190px;
      padding: 6px 8px 0 40px;
    }
    .area {
      position: relative;
      height: 100%;
      border-bottom: 1px solid var(--borde);
    }
    svg {
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    line {
      stroke: var(--borde);
      vector-effect: non-scaling-stroke;
    }
    path {
      fill: none;
      stroke: var(--rojo);
      stroke-width: 2;
      vector-effect: non-scaling-stroke;
    }
    .punto {
      position: absolute;
      width: 9px;
      height: 9px;
      margin: -4.5px;
      border-radius: 50%;
      background: var(--rojo);
      border: 2px solid #fff;
      box-sizing: content-box;
    }
    .eje {
      position: absolute;
      left: 0;
      font-size: 0.7rem;
      color: var(--gris);
    }
    .arriba {
      top: 0;
    }
    .medio {
      top: calc(50% - 4px);
    }
    .abajo {
      bottom: -6px;
    }
  `,
})
export class GraficaLinea {
  readonly datos = input.required<PuntoPermanencia[]>();

  protected readonly ultimoDia = computed(() => this.datos().at(-1)?.dia ?? 0);

  protected readonly puntos = computed(() => {
    const maximo = this.ultimoDia() || 1;
    return this.datos().map((d) => ({ ...d, x: (d.dia / maximo) * 100, y: 100 - d.porcentaje }));
  });

  protected readonly trazo = computed(() =>
    this.puntos()
      .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `H ${p.x} V ${p.y}`))
      .join(' '),
  );
}
