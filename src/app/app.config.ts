import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es-EC';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';
import { DatosService } from './datos/datos.service';
import { DatosPruebaService } from './datos/datos-prueba.service';

registerLocaleData(localeEs);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    { provide: LOCALE_ID, useValue: 'es-EC' },
    // Para conectar Firebase, cambiar DatosPruebaService por la clase del backend
    { provide: DatosService, useClass: DatosPruebaService },
  ],
};
