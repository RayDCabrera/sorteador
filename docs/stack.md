# Sorteador: tecnología

Ver los requisitos en [specs.md](specs.md).

| Tema | Elección | Motivo |
|---|---|---|
| Arquitectura | Sin backend | Los datos no salen del navegador y la demo es fácil de publicar |
| Lenguaje | TypeScript | Detecta errores de tipos antes de ejecutar |
| Interfaz | React | Muy pedido en ofertas de trabajo; las dos pantallas comparten componentes |
| Herramienta de build | Vite | |
| Lectura de CSV | Código propio en `domain/` | El formato es simple y permite informar el número de línea |
| Tests | Vitest | Se integra con Vite |
| Revisión de código | Oxlint | Viene con la plantilla de Vite |
| Sincronización entre pantallas | `BroadcastChannel` | Comunica ventanas del mismo navegador sin servidor |
| Avance del sorteo | `localStorage` | Probado con 25.000 participantes: ocupa unos 2 millones de caracteres |
| Modo de pantalla | `localStorage` | Se conserva al recargar y al reiniciar |
| Imágenes personalizadas | IndexedDB | `localStorage` se llena rápido con archivos; las imágenes no salen del navegador |
| Azar | `crypto.getRandomValues` | Fuente criptográficamente segura |
| Publicación de la demo | GitHub Pages, con datos de ejemplo | |

## Organización

Ver [estructura.md](estructura.md).

- La lógica del sorteo y la validación de archivos van en TypeScript puro, separadas de React.
- Esa lógica tiene tests.

## Por definir

- Librerías para exportar a Excel y PDF.
- Dónde se guarda el título en el navegador.
