# Sorteador: estructura de carpetas

```
src/
  assets/           Imágenes que vienen con la app
  app/              Arranque de la aplicación y componente principal
  domain/           Reglas en TypeScript puro: CSV, validación, sorteo y vista del público
  features/
    setup/          Preparación: modo, título, imágenes y archivos
    draw/           Sorteo y tragamonedas
    results/        Ganadores, descargas y acta
    public-screen/  Pantalla del público
  shared/
    components/     Componentes usados por varias funciones
    images/         Logo e imágenes de los costados
    stage/          Escenario del sorteo: premio, rodillos y ganadores
    storage/        Guardado en el navegador
    sync/           Comunicación entre las dos pantallas
  styles/           Estilos globales
```

## Reglas

- `domain/` no importa React ni usa el navegador para guardar o mostrar datos.
- Cada carpeta de `features/` tiene sus componentes, hooks y estilos.
- Algo pasa a `shared/` cuando lo usan dos funciones o más.
- Cada test va al lado del archivo que prueba (`draw.ts` y `draw.test.ts`).
- Los nombres en el código van en inglés; los textos de la app y la documentación, en español.
