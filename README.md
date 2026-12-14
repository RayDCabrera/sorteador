# Sorteador

Sorteos ponderados por cupones, en vivo: cada participante tiene una cantidad de cupones y, con más cupones, más probabilidad de ganar.

**[Usar la app](https://rdc-sorteador.vercel.app)**: tocá "Probar con datos de ejemplo" y luego "Iniciar sorteo".

Funciona por completo en el navegador, sin servidor. Los archivos que se cargan no salen de la computadora.

![Pantalla del público con el ganador y los últimos resultados](capturas/publico.png)

## Qué hace

- **Carga los participantes y los premios desde CSV**, e indica qué líneas tienen errores y por qué. No deja empezar hasta que estén corregidos.
- **Sortea premio por premio** con una animación de tragamonedas. Nadie gana dos veces.
- **Una o dos pantallas:** el operador puede manejar el sorteo desde su computadora mientras el público lo ve en un proyector, sin botones.
- **Se personaliza** con tema claro u oscuro, título, colores del título y de la tómbola, logo e imágenes a los costados.
- **No pierde el avance** si se recarga o se cierra la página.
- **Descarga los resultados** en PDF, con líneas de firma, y en Excel.

## Probarlo

Se necesita [Node.js](https://nodejs.org) 22.12 o superior.

```bash
npm install
npm run dev
```

Abrir la dirección que aparece, tocar **Probar con datos de ejemplo** y luego **Iniciar sorteo**.

![Preparación del sorteo](capturas/preparacion.png)

## Formato de los archivos

La primera fila lleva los encabezados, con o sin tildes y mayúsculas. Se acepta coma o punto y coma y se ignoran las columnas vacías, así que sirven los CSV que guarda Excel, también con tildes y ñ.

Participantes:

```csv
numero,nombre,cupones
10482,Ana Ejemplo,3
20915,Luis Prueba,1
```

| Columna | Regla |
|---|---|
| `numero` | Obligatorio, único, solo dígitos |
| `nombre` | Obligatorio |
| `cupones` | Entero mayor que 0 |

Premios, que se entregan en el orden del archivo:

```csv
orden,descripcion
1,Licuadora
2,Ventilador
```

| Columna | Regla |
|---|---|
| `orden` | Entero mayor que 0, creciente |
| `descripcion` | Obligatorio |

En la carpeta [`ejemplos/`](ejemplos) hay archivos listos con datos inventados.

## Cómo se garantiza un sorteo limpio

- **Cada cupón tiene la misma probabilidad.** El azar sale de `crypto.getRandomValues` y se descartan los valores que favorecerían a unos cupones sobre otros.
- **El ganador se elige al tocar "Detener"** y se guarda en ese instante. La animación solo lo revela.
- **Un doble clic no sortea dos veces.**
- **El PDF y el Excel incluyen la huella SHA-256** del archivo de participantes, para comprobar después que la lista no cambió.

![PDF con los ganadores](capturas/acta.png)

## Cómo está hecho

React, TypeScript y Vite. Las dos pantallas se comunican con `BroadcastChannel`; el avance se guarda en `localStorage` y las imágenes en `IndexedDB`.

La lógica del sorteo y la validación de archivos están en TypeScript puro, separadas de React:

```
src/
  app/       Arranque y estado general
  domain/    Reglas: CSV, validación y sorteo
  features/  Preparación, sorteo, resultados y pantalla del público
  shared/    Componentes, guardado y comunicación entre pantallas
  assets/    Imágenes que vienen con la app
```

```bash
npm test        # tests
npm run lint    # revisión de código
npm run build   # versión para publicar, en dist/
```

## Limitaciones

- Las dos pantallas tienen que estar en la misma computadora y el mismo navegador.
- Se probó en Chromium y Firefox.
- No es un sistema certificado: quien maneja la computadora tiene control sobre lo que se guarda en ella.

## Autor

Desarrollado por Ramon D. Cabrera.
