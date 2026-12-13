# Sorteador: plan por etapas

Ver los requisitos en [specs.md](specs.md) y la tecnología en [stack.md](stack.md).

Cada etapa termina en algo que se puede probar.

| Etapa | Contenido | Lista cuando |
|---|---|---|
| 0. Base | Proyecto con Vite, React, TypeScript y herramienta de tests | La app vacía abre y corre un test de ejemplo |
| 1. Lógica | Lectura y validación de CSV; sorteo ponderado por cupones | Los tests cubren filas inválidas, última línea, números repetidos y un solo premio por persona |
| 2. Una pantalla | Preparación, sorteo y final, sin animación; guardado del avance | Se hace un sorteo completo y recargar no pierde nada |
| 3. Tragamonedas | Animación y protección contra doble clic | El número completo se ve bien y no se puede sortear dos veces |
| 4. Dos pantallas | Ventana del público y sincronización | Cerrar o recargar la ventana del público recupera el estado |
| 5. Personalización | Título e imágenes editables | Se conservan al recargar y se ven en las dos pantallas |
| 6. Resultados | Excel, PDF y acta | Los archivos descargados coinciden con la tabla |
| 7. Publicación | Datos de ejemplo, README y demo en GitHub Pages | Alguien puede probar la demo sin preparar archivos |

## Ejemplo de los archivos (datos inventados)

```
numero,nombre,cupones
10482,Ana Ejemplo,3
20915,Luis Prueba,1
```

```
orden,descripcion
1,Licuadora
2,Ventilador
```
