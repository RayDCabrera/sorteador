# Sorteador: historias y avance

Marcar con `[x]` cuando esté hecho y probado. Las etapas son las de [plan.md](plan.md).

## Documentación

- [x] Especificaciones ([specs.md](specs.md))
- [x] Tecnología ([stack.md](stack.md))
- [x] Boceto de pantallas ([pantallas.md](pantallas.md))
- [x] Plan por etapas ([plan.md](plan.md))
- [x] Confirmar el formato de los CSV ([qa.md](qa.md))

## Etapa 0: Base

- [x] H01. Como desarrollador, quiero el proyecto creado con Vite, React y TypeScript, para empezar a construir.
- [x] H02. Como desarrollador, quiero una herramienta de tests funcionando, para comprobar la lógica.

## Etapa 1: Lógica

- [ ] H03. Como operador, quiero cargar el CSV de participantes, para saber quiénes juegan y con cuántos cupones. _(lógica lista, falta la pantalla)_
- [ ] H04. Como operador, quiero cargar el CSV de premios, para sortearlos en su orden. _(lógica lista, falta la pantalla)_
- [ ] H05. Como operador, quiero ver las filas con errores y su motivo, para corregirlas antes de sortear. _(lógica lista, falta la pantalla)_
- [x] H06. Como participante, quiero que mi probabilidad dependa de mis cupones y que nadie gane dos veces, para que el sorteo sea justo.

## Etapa 2: Una pantalla

- [ ] H07. Como operador, quiero revisar el resumen e iniciar el sorteo solo si no hay errores.
- [ ] H08. Como operador, quiero sortear y detener premio por premio, para mostrar cada ganador.
- [ ] H09. Como público, quiero ver los botones y los últimos 5 ganadores, para seguir el sorteo.
- [ ] H10. Como operador, quiero que recargar la página no pierda el avance.
- [ ] H11. Como operador, quiero reiniciar desde un menú con confirmación, para no borrar todo por error.

## Etapa 3: Tragamonedas

- [ ] H12. Como público, quiero ver la animación de tragamonedas con el número completo del ganador.
- [ ] H13. Como operador, quiero que un doble clic no sortee dos veces.

## Etapa 4: Dos pantallas

- [ ] H14. Como operador, quiero elegir el modo de dos pantallas y abrir la del público.
- [ ] H15. Como público, quiero ver un aviso cuando el operador hace clic, para confiar en el sorteo.
- [ ] H16. Como operador, quiero que la pantalla del público recupere el estado si se cierra o se recarga.

## Etapa 5: Personalización

- [ ] H17. Como operador, quiero editar el título, para usar la app en cualquier sorteo.
- [ ] H18. Como operador, quiero cambiar o quitar las imágenes de los costados.

## Etapa 6: Resultados

- [ ] H19. Como operador, quiero descargar los ganadores en Excel y PDF.
- [ ] H20. Como operador, quiero un acta con fecha, resultados y huella del archivo de participantes.

## Etapa 7: Publicación

- [ ] H21. Como visitante del portfolio, quiero probar la demo con datos de ejemplo, sin preparar archivos.
- [ ] H22. Como visitante del portfolio, quiero un README que explique el proyecto.
