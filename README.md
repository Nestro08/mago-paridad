# El Mago de la Paridad

Web interactiva que explica los **bits de paridad** y el **código de Hamming** a partir de un truco de magia con cartas.

## Secciones

| # | Sección | Qué se puede hacer |
|---|---------|--------------------|
| I | El problema | Lanzar un «rayo cósmico» sobre la palabra HOLA y ver cómo un solo bit cambia la letra. |
| II | Bit de paridad | Elegir los bits, transmitirlos con 0, 1 o 2 errores y ver cuándo se detectan y cuándo se cuelan. |
| III | El truco | Paridad 2D con cartas. El ordenador adivina la carta girada, o lo haces tú (con marcador). |
| IV | Hamming(7,4) | Estropear cualquier bit y ver las comprobaciones, el síndrome y el diagrama de Venn. Corregir con un botón. |
| V | Canal con ruido | Enviar un texto con ruido regulable y comparar: sin protección, con paridad y con Hamming. |
| VI | Dónde se usa | RAM ECC, puertos serie, RAID, QR y una tabla comparativa. |

## Estructura

```
index.html            página principal
css/styles.css        estilos (tapete verde, cartas, animaciones)
js/utils.js           utilidades compartidas y navegación
js/hamming-core.js    codificar / comprobar / decodificar Hamming(7,4)
js/hero.js            animación de la portada (canvas)
js/ruido.js           sección I
js/paridad.js         sección II
js/truco.js           sección III
js/hamming.js         sección IV
js/canal.js           sección V
img/favicon.svg       icono
codigo/hamming.py     el algoritmo en Python (ejecutable)
codigo/Hamming.java   el algoritmo en Java (ejecutable)
```

No necesita servidor ni instalar nada: es HTML, CSS y JavaScript sin librerías. Para verla en local, abre `index.html` en el navegador.

## Publicar en GitHub Pages

1. Crea un repositorio público y sube todo el contenido de esta carpeta (no la carpeta en sí).
2. Ve a **Settings → Pages**, elige la rama `main` y la carpeta `/ (root)`, y guarda.
3. En un par de minutos estará en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Probar el código

```bash
python codigo/hamming.py
javac codigo/Hamming.java && java -cp codigo Hamming
```
