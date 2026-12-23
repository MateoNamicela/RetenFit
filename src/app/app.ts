import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DatosService } from './datos/datos.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly esDePrueba = inject(DatosService).esDePrueba;
  protected readonly menu = [
    { ruta: '/inicio', texto: 'Inicio' },
    { ruta: '/riesgo', texto: 'Socios en riesgo' },
    { ruta: '/socios', texto: 'Socios' },
    { ruta: '/ingresos', texto: 'Ingresos' },
  ];
}
