# RetenFit · Panel del administrador

Panel en Angular para el dueño o administrador del gimnasio.
Por ahora funciona con **datos inventados**; el backend con Firebase se conecta aparte.

## Cómo ejecutarlo

```
npm install
npm start
```

Luego abrir http://localhost:4200

Pruebas: `npm test`

## Pantallas

| Ruta | Qué muestra |
| --- | --- |
| `/inicio` | Resumen y dos gráficas |
| `/riesgo` | Socios en riesgo y envío de mensajes |
| `/socios` | Buscador y ficha de cada socio |
| `/ingresos` | Registro de entradas y planes vencidos |

## Estructura

```
src/app/
  datos/        modelos, reglas y servicios de datos
  paginas/      una carpeta por pantalla
  compartido/   gráficas y etiqueta de riesgo
```

## Cómo conectar Firebase

1. Crear `src/app/datos/datos-firebase.service.ts` con una clase que extienda `DatosService`.
2. Implementar sus métodos:

| Método | Devuelve o hace |
| --- | --- |
| `socios()` | Lista de `Socio` |
| `ingresos()` | `Ingreso` de los últimos 30 días, del más reciente al más antiguo |
| `sociosPorMes()` | Socios distintos que vinieron cada mes (`SociosPorMes`) |
| `permanencia()` | Puntos de la curva de socios nuevos (`PuntoPermanencia`) |
| `registrarIngreso(codigo)` | Guarda la entrada, actualiza `ultimaVisita` y `visitas4Semanas` y devuelve el `Ingreso`. Si el socio no existe, lanza un `Error` con un mensaje en español |
| `enviarMensaje(codigo, texto)` | Envía el mensaje y guarda `mensajeEnviadoEl` |

3. Poner `esDePrueba = false`.
4. En `src/app/app.config.ts`, cambiar `DatosPruebaService` por la clase nueva.

Los campos de cada dato están en `src/app/datos/modelos.ts`.

`ultimaVisita`, `visitas4Semanas` y `probabilidadAbandono` cambian con el paso de los días,
aunque no haya entradas nuevas: el backend debe recalcularlos a diario.

## Lo que le toca al backend

- **Calcular `probabilidadAbandono`** (0 a 1). El panel no la calcula.
  Desde 0.60 es riesgo alto y desde 0.35 es riesgo medio.
- Los **mensajes automáticos**. El panel solo permite enviarlos a mano.
- El **inicio de sesión** y las reglas de seguridad de Firebase. El panel todavía no tiene login:
  no debe publicarse con datos reales sin él.

No subir al repositorio datos reales de socios ni claves privadas.
