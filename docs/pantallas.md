# Sorteador: boceto de pantallas

Dibujos para ordenar ideas. No definen colores, tamaños ni diseño final. Los datos son inventados.

Ver los requisitos en [specs.md](specs.md).

## 1. Preparación (igual en los dos modos)

```
+----------------------------------------------------------+
|  Preparar sorteo                                         |
|                                                          |
|  Modo:     (o) Una pantalla     ( ) Dos pantallas        |
|                                                          |
|  Título:   [ Sorteador______________________ ]           |
|  Imagen izquierda:  [ Cambiar ]  [ Quitar ]              |
|  Imagen derecha:    [ Cambiar ]  [ Quitar ]              |
|                                                          |
|  Participantes:  [ Elegir CSV ]   120 filas, 2 con error |
|  Premios:        [ Elegir CSV ]    15 premios            |
|                                                          |
|  Errores                                                 |
|   - Fila 14: cupones vacío                               |
|   - Fila 57: número repetido                             |
|                                                          |
|                              [ Iniciar sorteo ] (inactivo)
+----------------------------------------------------------+
```

"Iniciar sorteo" se activa cuando no quedan errores.

## 2. Modo una pantalla

El operador y el público ven lo mismo.

### Listo para sortear

```
+----------------------------------------------------------+
|                        SORTEADOR                   [ ⋮ ] |
|                                                          |
|              Premio 1 de 15: Licuadora                   |
|                                                          |
|  [imagen]     [ ? ][ ? ][ ? ][ ? ][ ? ]     [imagen]    |
|                                                          |
|                       [ SORTEAR ]                        |
+----------------------------------------------------------+
```

El menú **⋮** de la esquina superior derecha contiene **Reiniciar**, que pide confirmación. Está en todos los momentos del sorteo, salvo mientras gira o se detiene.

### Girando

```
|  [imagen]     [ 7 ][ 1 ][ 9 ][ 4 ][ 2 ]     [imagen]    |
|                                                          |
|                       [ DETENER ]                        |
```

Después de hacer clic en Detener no hay botones hasta que se muestra el ganador.

### Ganador

```
+----------------------------------------------------------+
|                        SORTEADOR                         |
|                                                          |
|              Premio 1 de 15: Licuadora                   |
|                                                          |
|  [imagen]     [ 1 ][ 0 ][ 4 ][ 8 ][ 2 ]     [imagen]    |
|                                                          |
|                 GANADOR: Ana Ejemplo                     |
|                                                          |
|                   [ SIGUIENTE PREMIO ]                   |
|                                                          |
|  Últimos ganadores                                       |
|   1 | 10482 | Ana Ejemplo | Licuadora                    |
|   (se muestran los últimos 5)                            |
+----------------------------------------------------------+
```

## 3. Modo dos pantallas

| Momento            | Operador                         | Público                                  |
| ------------------ | -------------------------------- | ---------------------------------------- |
| Preparación        | Pantalla de preparación          | Título e imágenes, en espera             |
| Listo para sortear | Premio que sigue y botón Sortear | Premio en juego                          |
| Girando            | Botón Detener                    | Tragamonedas girando y aviso "Sorteando" |
| Deteniendo         | Sin botones                      | Aviso "Detener"                          |
| Ganador            | Ganador y botón Siguiente premio | Número, nombre y premio en grande        |
| Final              | Tabla y descargas                | Listado de ganadores                     |

### Operador

```
+----------------------------------------------------------+
|  Operador                  [ Abrir pantalla del público ] |
|                                                          |
|  Premio 2 de 15: Ventilador                              |
|  Quedan 119 participantes                                |
|                                                          |
|                       [ SORTEAR ]                        |
|                                                          |
|  Ganadores                                               |
|   1 | 10482 | Ana Ejemplo | Licuadora                    |
|                                                          |
|  [ Reiniciar ]                                           |
+----------------------------------------------------------+
```

### Público

```
+----------------------------------------------------------+
|                        SORTEADOR                         |
|              Premio 2 de 15: Ventilador                  |
|                                                          |
|  [imagen]     [ ? ][ ? ][ ? ][ ? ][ ? ]     [imagen]    |
|                                                          |
|  Últimos ganadores                                       |
|   1 | 10482 | Ana Ejemplo | Licuadora                    |
|   (se muestran los últimos 5)                            |
+----------------------------------------------------------+
```

## 4. Final

```
+----------------------------------------------------------+
|                        SORTEADOR                         |
|                   Sorteo finalizado                      |
|                                                          |
|   #  | Número | Nombre        | Premio                   |
|   1  | 10482  | Ana Ejemplo   | Licuadora                |
|   2  | 20915  | Luis Prueba   | Ventilador               |
|                                                          |
|   [ Excel ]   [ PDF ]   [ Acta ]           [ Reiniciar ] |
+----------------------------------------------------------+
```

En el modo dos pantallas, los botones de descarga y Reiniciar solo aparecen en la del operador.
