# El mago binario

**Bits de paridad: el truco de magia que detecta y corrige errores.**
Web interactiva (producto final, opción B «Aplicación») sobre aritmética módulo 2, paridad par e impar, paridad bidimensional y la operación XOR.

🔗 **Web:** https://nestro08.github.io/mago-paridad/

## Qué cubre

| # | Sección | Requisito del trabajo |
|---|---------|-----------------------|
| I | El problema | Motivación: un bit cambiado altera el dato sin que nadie lo note. |
| II | Módulo 2 y XOR | La paridad como suma módulo 2 y la operación XOR (tabla interactiva y calculadora, paridad par e impar). |
| III | Paridad simple | Demostración de que detecta cualquier número impar de errores, pero no los pares, y no corrige. |
| IV | **El mago binario** | El juego: el usuario rellena la cuadrícula (4×4 a 7×7), la app añade la paridad, el usuario voltea casillas en secreto y la app las descubre. Modo explicación con la suma módulo 2 de cada fila y columna. Modo «Tú eres el mago» con rondas de uno y dos errores. |
| V | ¿Cómo funciona? | Ejemplo de la ficha técnica resuelto paso a paso (sumas módulo 2 de cada fila y columna), cargable en el juego. |
| VI | Dos errores | Por qué la paridad bidimensional detecta dos errores pero no puede corregirlos (dos parejas con los mismos síntomas). |
| VII | Redundancia | Calculadora de (n + m + 1) / (n · m) y tabla para cuadrículas de distintos tamaños. |
| VIII | Dónde se usa | RAID (reconstrucción con XOR), puertos serie (trama 8E1/8O1), memorias con paridad y ECC, VRC + LRC. |

## Estructura

```
index.html             página
css/styles.css         estilos y animaciones
js/utils.js            utilidades, tablero de cartas, XOR de filas/columnas, añadir paridad
js/hero.js             animación de la portada
js/ruido.js            I
js/xor.js              II
js/paridad.js          III
js/mago.js             IV · el juego
js/como.js             V · ¿Cómo funciona? (paso a paso)
js/dos.js              VI
js/redundancia.js      VII
js/usos.js             VIII · RAID y UART
codigo/paridad2d.py    el algoritmo en Python
codigo/Paridad2D.java  el algoritmo en Java
```

Sin librerías ni servidor: HTML, CSS y JavaScript. Para verla en local, abre `index.html`.

El mago **no hace trampa**: para adivinar solo recalcula la paridad de filas y columnas (`failing()` en `js/utils.js`); la lista de casillas volteadas solo se usa para el botón «Ver qué volteé».

## Probar el código

```bash
python codigo/paridad2d.py
javac codigo/Paridad2D.java && java -cp codigo Paridad2D
```
