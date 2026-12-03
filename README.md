# Taller: Feriados de Chile - Frontend

Integrante: Marco Antonio Canquil Concha.
Rol USM: 201849518-2. Correo: mcanquil@usm.cl.

React 19, Vite, Material UI, Roboto (textos), Montserrat (títulos), Bootstrap Grid/Utilities, React Router y Dayjs.

## Ejecutar

Se usa Node.js 24 con npm. Desde la carpeta `back`, iniciar el BFF:

```sh
npm ci
npm run start:dev
```

En otra terminal, desde `front`:

```sh
npm ci
npm run dev
```

Abrir [http://localhost:3001](http://localhost:3001).
El BFF debe estar disponible en `http://localhost:3000/api/feriados`.

## Pantallas

- `/`: presentación del proyecto, API e integrante.
- `/implementacion`: próximos feriados y pasados, tarjetas, chips, diálogo de detalle, recarga, carga y alertas.

El estado se comparte mediante Context/Provider. Los Containers coordinan la lógica y los componentes muestran la interfaz. El frontend consulta solamente al BFF; no consulta directamente a Boostr.

Se muestran las fechas que entrega Boostr, sin fijar un año en el código. Los días restantes se calculan al consultar; para actualizarlos, pulsar **Recargar datos**.
Durante la consulta se muestra un skeleton durante al menos 1,5 segundos.

## Comprobación

```sh
npm run build
npm run lint
```

Para comprobar el error de conexión, detener el BFF y pulsar **Recargar datos**. Al iniciarlo nuevamente, volver a recargar.
