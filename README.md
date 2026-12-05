# AskTheDevil (web v2)

Versión web del proyecto AskTheDevil: un diablito al que le preguntás algo, lo tocás y responde **SÍ** o **NO**. Es independiente de la app de iOS original (hecha en Xcode), que no se toca.

## Qué hace

1. Se abren unas cortinas de teatro.
2. Aparece el diablito: "Preguntame lo que quieras... y tocame".
3. Al tocarlo se sacude, "consulta a las estrellas" y responde SÍ o NO con su cara y una frase.
4. Si lo tocás de nuevo aparece la pantalla intermedia: **"¿Es otra decisión o no te gustó la anterior?"**
   - *Es otra decisión*: vuelve al inicio para otra pregunta.
   - *No me gustó la respuesta*: el diablito lo consulta otra vez.

## Cómo decide

Mezcla el **Sol (signo/constelación del día)** y la **fase de la Luna** con la fecha, un contador de toques y un número aleatorio del dispositivo. De ese conjunto sale un 50/50. El cielo del día se muestra abajo (por ejemplo, "Sagitario · Luna menguante").

## Archivos

```
index.html              <- todo el juego (HTML + CSS + JS, sin librerías)
manifest.webmanifest    <- permite instalarlo en el celular como app
sw.js                   <- funciona sin internet después de la primera visita
icons/                  <- íconos 192, 512 y apple-touch-icon
img/                    <- los 4 diablitos (PNG)
```

## Imágenes del diablito

Usa los mismos 4 dibujos de la app de iOS (copiados de sus assets), en la carpeta `img/`:

| Archivo | Original en la app | Cuándo se ve |
|---|---|---|
| `diablo-idle.png` | `diablito_quieto` | esperando la pregunta |
| `diablo-otra.png` | `diablito_pensando` | mientras consulta y al decir "no me gustó" |
| `diablo-si.png` | `diablito_si` | respuesta SÍ |
| `diablo-no.png` | `diablito_no` | respuesta NO |

Si falta alguna imagen, el juego dibuja un diablito por código para ese estado. El ícono de la web (`icons/`) es el mismo de la app.

## Donaciones

En `index.html`, buscá `DONATION_URL` y pegá el link (Cafecito, Ko-fi, etc.). Mientras esté vacío no se muestra nada.

## Correrlo

- Local: abrir `index.html` en el navegador.
- Publicado: GitHub Pages (Settings → Pages → Deploy from a branch → `main` / root).
- En el iPhone: abrir el link en Safari → Compartir → Añadir a pantalla de inicio.
