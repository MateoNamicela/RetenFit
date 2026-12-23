import { Routes } from '@angular/router';
import { Inicio } from './paginas/inicio/inicio';
import { Riesgo } from './paginas/riesgo/riesgo';
import { Socios } from './paginas/socios/socios';
import { Ingresos } from './paginas/ingresos/ingresos';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'inicio' },
  { path: 'inicio', component: Inicio, title: 'Inicio | RetenFit' },
  { path: 'riesgo', component: Riesgo, title: 'Socios en riesgo | RetenFit' },
  { path: 'socios', component: Socios, title: 'Socios | RetenFit' },
  { path: 'socios/:codigo', component: Socios, title: 'Socios | RetenFit' },
  { path: 'ingresos', component: Ingresos, title: 'Ingresos | RetenFit' },
  { path: '**', redirectTo: 'inicio' },
];
