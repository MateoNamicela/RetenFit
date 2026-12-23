import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { DatosService } from '../../datos/datos.service';
import { Socio } from '../../datos/modelos';
import { diasDesde, estaActivo, nivelRiesgo } from '../../datos/reglas';
import { EtiquetaRiesgo } from '../../compartido/etiqueta-riesgo';

type Filtro = 'todos' | 'alto' | 'medio';

@Component({
  selector: 'app-riesgo',
  imports: [DatePipe, RouterLink, EtiquetaRiesgo],
  templateUrl: './riesgo.html',
})
export class Riesgo {
  private readonly datos = inject(DatosService);
  private readonly socios = toSignal(this.datos.socios(), { initialValue: [] });

  protected readonly esDePrueba = this.datos.esDePrueba;
  protected readonly filtros: { valor: Filtro; texto: string }[] = [
    { valor: 'todos', texto: 'Todos' },
    { valor: 'alto', texto: 'Riesgo alto' },
    { valor: 'medio', texto: 'Riesgo medio' },
  ];
  protected readonly filtro = signal<Filtro>('todos');

  /** Socio al que se le está escribiendo */
  protected readonly elegido = signal<Socio | null>(null);
  protected readonly mensaje = signal('');
  protected readonly enviando = signal(false);
  protected readonly error = signal('');

  protected readonly lista = computed(() =>
    this.socios()
      .filter((s) => estaActivo(s) && nivelRiesgo(s.probabilidadAbandono) !== 'bajo')
      .filter(
        (s) => this.filtro() === 'todos' || nivelRiesgo(s.probabilidadAbandono) === this.filtro(),
      )
      .sort((a, b) => b.probabilidadAbandono - a.probabilidadAbandono)
      .map((s) => ({ ...s, diasSinVenir: diasDesde(s.ultimaVisita) })),
  );

  protected escribir(socio: Socio): void {
    const nombre = socio.nombre.split(' ')[0];
    this.error.set('');
    this.mensaje.set(`Hola ${nombre}, te extrañamos en el gimnasio. ¿Te esperamos esta semana?`);
    this.elegido.set(socio);
  }

  protected async enviar(): Promise<void> {
    const socio = this.elegido();
    const texto = this.mensaje().trim();
    if (!socio || !texto) return;
    this.enviando.set(true);
    try {
      await this.datos.enviarMensaje(socio.codigo, texto);
      this.elegido.set(null);
    } catch {
      this.error.set('No se pudo enviar el mensaje. Inténtalo de nuevo.');
    } finally {
      this.enviando.set(false);
    }
  }
}
