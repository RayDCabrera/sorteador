# Sorteador: especificaciones

Estado: **borrador**. Las ideas todavía se están armando y todo se puede cambiar.

Ver también: [stack.md](stack.md) (tecnología), [pantallas.md](pantallas.md) (boceto), [plan.md](plan.md) (etapas) y [qa.md](qa.md) (preguntas y respuestas).

## 1. Objetivo

Aplicación web para hacer sorteos de premios en vivo, donde cada participante tiene una cantidad de cupones y con más cupones hay más probabilidad de ganar.

Es un proyecto de portfolio, inspirado en un sorteo de fin de año hecho anteriormente.

## 2. Usuarios

- **Operador:** carga los archivos, maneja el sorteo y descarga los resultados.
- **Público:** mira la pantalla (proyector o transmisión). No interactúa.

### Modos de pantalla

El operador elige el modo al preparar el sorteo.

**Una pantalla.** La preparación (archivos, errores, personalización) se hace primero. Durante el sorteo, el público ve la animación y también los botones **Sortear** y **Detener**, para que se vea cuándo se hace clic.

**Dos pantallas.** Son dos ventanas del mismo navegador, en la misma computadora. La del público se arrastra al proyector (pantalla extendida).

| Pantalla     | Muestra                                                                                   | No muestra                             |
| ------------ | ----------------------------------------------------------------------------------------- | -------------------------------------- |
| **Operador** | Carga de archivos, errores de validación, botones del sorteo, premio que sigue, descargas |                                        |
| **Público**  | Animación, premio en juego, ganador y últimos 5 resultados, con letras grandes              | Botones, archivos ni mensajes de error |

En este modo, la pantalla del público muestra un aviso visual cuando el operador hace clic en **Sortear** o **Detener**.

### Personalización

Permite reutilizar la aplicación para cualquier tipo de sorteo.

- Arriba de todo va un título, que por defecto dice "Sorteador" y se puede editar. También se puede elegir su color, que se aplica en las pantallas y en el PDF.
- Se puede poner un logo arriba del título, o ninguno. Por defecto no hay logo.
- El logo puede ser pequeño, mediano o grande, y aparece también en el PDF.
- Hay una imagen a cada costado del tragamonedas. Cada una se puede cambiar o quitar por separado.
- Las imágenes pueden ser PNG o JPG.
- La aplicación trae imágenes propias por defecto.
- El título, el logo y las imágenes se conservan al recargar y se ven en las dos pantallas.

## 3. Flujo principal

1. Elegir el modo: una o dos pantallas.
2. Personalizar el título y las imágenes (opcional).
3. Cargar el archivo de participantes.
4. Cargar el archivo de premios.
5. Revisar el resumen: participantes, cupones, premios y filas con errores.
6. Confirmar e iniciar el sorteo.
7. Por cada premio: **Sortear** (gira la animación), **Detener**, mostrar ganador y premio.
8. Al terminar, descargar el listado de ganadores.

## 4. Reglas del sorteo

- La probabilidad de ganar es proporcional a los cupones.
- Una persona gana como máximo un premio.
- Los premios se entregan en el orden del archivo.
- Quien sale sorteado gana aunque no esté presente. No hay suplentes ni anulaciones.
- El sorteo termina cuando no quedan premios o participantes.
- El azar se genera con una fuente criptográficamente segura.

## 5. Archivos de entrada

La primera fila lleva los encabezados (`numero,nombre,cupones` y `orden,descripcion`). Se acepta coma o punto y coma como separador, detectado automáticamente.

**Participantes** (CSV)

| Campo   | Regla                           |
| ------- | ------------------------------- |
| Número  | Obligatorio, único, solo dígitos |
| Nombre  | Obligatorio                     |
| Cupones | Obligatorio, entero mayor que 0 |

**Premios** (CSV)

| Campo       | Regla              |
| ----------- | ------------------ |
| Orden       | Obligatorio, entero mayor que 0 y creciente |
| Descripción | Obligatorio        |

## 6. Requisitos

### Validación

- Cada fila rechazada se informa con su número y el motivo.
- No se puede iniciar el sorteo mientras haya errores.
- La última línea se lee aunque el archivo no termine con salto de línea.

### Durante el sorteo

- Solo se muestran los botones que corresponden al momento.
- Un doble clic no puede sortear dos veces.
- Recargar la página no pierde el avance ni repite premios.
- Reiniciar pide confirmación. En el modo de una pantalla está en un menú en la esquina superior derecha.
- Se muestran los últimos 5 ganadores durante el sorteo.
- Al terminar, la pantalla del público muestra los últimos 10. El operador ve la lista completa.
- La animación es un tragamonedas y muestra el número completo del ganador, sin importar su largo.

### Sincronización (modo dos pantallas)

- El operador tiene un botón **Abrir pantalla del público**.
- La pantalla del público refleja lo que hace el operador.
- Si la ventana del público se cierra o se recarga, recupera el estado actual.
- El sorteo se puede manejar aunque la ventana del público no esté abierta.

### Resultados

- Tabla de ganadores en pantalla: orden, número, nombre y premio.
- Descarga directa en PDF y en Excel.
- El PDF, para imprimir y firmar, lleva el logo (si hay), el título del sorteo, la tabla de ganadores, el inicio, el fin y las líneas de firma del responsable y de un testigo.
- El Excel incluye además los totales y la huella del archivo de participantes.

### Seguridad y privacidad

- Los datos no salen del navegador.
- El contenido de los archivos se muestra siempre como texto, nunca como HTML.
- No se piden ni se muestran documentos de identidad.
- El repositorio solo contiene datos inventados.
- Marca propia, sin nombres ni logos de terceros.
- La pantalla "Preparar sorteo" lleva al pie el nombre del autor. No aparece durante el sorteo, en la pantalla del público ni en el PDF.

## 7. Fuera de alcance por ahora

- Usuarios e inicio de sesión.
- Base de datos o servidor.
- Controlar el sorteo desde otro equipo o desde el celular.
- Venta o generación de cupones.
