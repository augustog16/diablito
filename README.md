# AskTheDevil (web)

Versión web de la app **AskTheDevil**, hecha para verse igual y comportarse igual que la de iOS (proyecto de Xcode `askthedevil`, que no se toca desde acá). Funciona en el navegador del iPhone y de Android, y se puede instalar en la pantalla de inicio.

Piensa en lo que quieres preguntarte, toca la pantalla, y el diablito responde **SÍ** o **NO**. Debajo muestra el cielo del momento (fase de la luna y signo del Sol) y una frase curiosa o una cita.

Publicada con GitHub Pages: `https://augustog16.github.io/diablito/`

## Cómo funciona (igual que la app)

1. Pantalla de carga: fondo oscuro con el diablito pensando.
2. El diablito aparece quieto con «Piensa en lo que quieres preguntarte. Y toca la pantalla.».
3. Primer toque: imagen «pensando», temblor de 0,8 s y vibración (solo en celulares que la permiten). A los 0,9 s muestra **SÍ** o **NO** con su imagen, «Hoy el cielo dice: …» y una frase (dato curioso, o 3 de cada 10 veces una cita; nunca repite la anterior).
4. Segundo toque: pantalla intermedia «¿Es otra decisión o no te gustó la anterior?». Los dos botones lanzan una respuesta nueva.
5. Si la página pasa a segundo plano, todo vuelve al inicio y se descarta cualquier respuesta pendiente.

## Cómo decide

Es el mismo algoritmo de `Cielo.swift`, traducido a JavaScript: el signo del Sol por fecha fija, la fase de la luna por el período sinódico medio, y una semilla que mezcla con **SplitMix64** el segundo exacto, la edad lunar y el signo. La respuesta es un bit del resultado. El cielo es una capa narrativa: en la práctica es una moneda al aire. Es entretenimiento, no adivinación.

Se verificó contra una implementación independiente de `Cielo.swift` (45 instantes, incluidos los cambios de signo) y contra el vector de referencia de SplitMix64.

## Archivos

```
index.html              <- la pantalla y toda la lógica (sin librerías)
datos.js                <- frases y citas ya armadas (generado, no editar a mano)
datos/frases.txt        <- datos curiosos verdaderos (129), una por línea
datos/citas.txt         <- citas célebres, una por línea
build.js                <- arma datos.js desde datos/*.txt
img/                    <- los 4 diablitos de la app + la imagen de carga
icons/                  <- ícono de la app (192, 512 y apple-touch-icon)
manifest.webmanifest    <- para instalarlo como app
sw.js                   <- funciona sin internet después de la primera visita
```

Las imágenes son las mismas de la app: `diablito_quieto`, `diablito_pensando`, `diablito_si`, `diablito_no` y `LaunchDiablito` (como `lanzamiento.png`).

## Agregar o cambiar frases y citas

Se editan `datos/frases.txt` o `datos/citas.txt` (una por línea; las líneas con `#` se ignoran) y se corre:

```
node build.js
```

Eso regenera `datos.js`. Hay que hacerlo cada vez que se edite un `.txt`.

## Diferencias con la app de iOS

- **Citas de Chespirito:** el bloque 2 de `citas.txt` está comentado en la web (la app lo tiene activo). Es la decisión pendiente de `documentacion/05-privacidad-y-legal.md`: son personajes con derechos vigentes y esta página es pública. Para activarlo, sacar el `# ` del comienzo de esas 6 líneas y correr `node build.js`.
- **Vibración:** en Android funciona; Safari en iPhone no permite vibrar desde una página web.
- **Segundo plano:** la web se reinicia al cambiar de pestaña o de app, como la app de iOS al pasar a segundo plano.

## Verlo en el celular

- **iPhone:** abrir el link en Safari → Compartir → Añadir a pantalla de inicio.
- **Android:** abrir el link en Chrome → menú ⋮ → Instalar app (o Añadir a pantalla de inicio).
- **Computadora:** abrir `index.html` en el navegador.

## Pendiente heredado de la app

- Revisar de dónde sale cada dato curioso antes de difundir la web (ver `documentacion/08-frases-y-citas.md` en el proyecto de iOS).
- Elegir licencia para el código y las imágenes.
- Las donaciones van en un sitio aparte (ver `CLAUDE.md` del proyecto de iOS); esta página no lleva enlaces de pago.
