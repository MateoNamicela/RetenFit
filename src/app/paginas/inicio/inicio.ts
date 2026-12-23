import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { DatosService } from '../../datos/datos.service';
import { diasDesde, estaActivo, nivelRiesgo } from '../../datos/reglas';
import { GraficaBarras } from '../../compartido/grafica-barras';
import { GraficaLinea } from '../../compartido/grafica-linea';

@Component({
  selector: 'app-inicio',
  imports: [RouterLink, GraficaBarras, GraficaLinea],
  templateUrl: './inicio.html',
})
export class Inicio {
  private readonly datos = inject(DatosService);

  private readonly socios = toSignal(this.datos.socios(), { initialValue: [] });
  private readonly ingresos = toSignal(this.datos.ingresos(), { initialValue: [] });
  protected readonly porMes = toSignal(this.datos.sociosPorMes(), { initialValue: [] });
  protected readonly permanencia = toSignal(this.datos.permanencia(), { initialValue: [] });

  private readonly activos = computed(() => this.socios().filter((s) => estaActivo(s)));

  protected readonly resumen = computed(() => {
    const activos = this.activos();
    return {
      activos: activos.length,
      alto: activos.filter((s) => nivelRiesgo(s.probabilidadAbandono) === 'alto').length,
      medio: activos.filter((s) => nivelRiesgo(s.probabilidadAbandono) === 'medio').length,
      entradasHoy: this.ingresos().filter((i) => diasDesde(i.fecha) === 0).length,
    };
  });
}
