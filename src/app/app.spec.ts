import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { DatosService } from './datos/datos.service';
import { DatosPruebaService } from './datos/datos-prueba.service';
import { diasDesde, nivelRiesgo } from './datos/reglas';

describe('App', () => {
  it('muestra el menú con las cuatro pantallas', async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([]), { provide: DatosService, useClass: DatosPruebaService }],
    }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelectorAll('nav a').length).toBe(4);
  });
});

describe('Reglas', () => {
  it('clasifica el riesgo según la probabilidad', () => {
    expect(nivelRiesgo(0.6)).toBe('alto');
    expect(nivelRiesgo(0.35)).toBe('medio');
    expect(nivelRiesgo(0.34)).toBe('bajo');
  });

  it('cuenta días de calendario', () => {
    expect(diasDesde('2026-12-01T23:50:00', new Date('2026-12-02T00:10:00'))).toBe(1);
  });
});

describe('DatosPruebaService', () => {
  it('registra una entrada y actualiza al socio', async () => {
    const datos = new DatosPruebaService();
    await datos.registrarIngreso('102');
    const socio = (await firstValueFrom(datos.socios())).find((s) => s.codigo === '102')!;
    expect(diasDesde(socio.ultimaVisita)).toBe(0);
    expect(socio.visitas4Semanas).toBe(3);
  });

  it('rechaza un código que no existe', async () => {
    await expect(new DatosPruebaService().registrarIngreso('999')).rejects.toThrow('999');
  });
});
