# Cristina Poch

Portfolio de teatro y música de Cristina Poch.

[Visitar la web](https://mrcausalidad.github.io/cristina-poch/)

El sitio utiliza HTML, CSS y JavaScript sin compilación ni servidor propio. Para verlo en local basta con abrir `index.html`. GitHub Pages publica la raíz de la rama `main`.

## Edición

- `index.html` contiene la presentación, la biografía y el contacto.
- `archivo.js` reúne las obras, el repertorio, la música y la galería.
- `programa.js` relaciona los identificadores de YouTube y Spotify con las fichas del catálogo.
- `estilo.css` y `escena.js` controlan el diseño y las interacciones.
- `img/` y `fonts/` contienen las imágenes y tipografías locales.

Los enlaces abren las publicaciones originales en Spotify, Apple Music o YouTube. Las miniaturas se cargan desde YouTube. Si no están disponibles se muestran imágenes del archivo local.

Para incorporar una grabación, guarda el archivo en `media/` y añade a la ficha correspondiente el campo `audio: "media/tema.mp3"` o `video: "media/funcion.mp4"`. Los reproductores aparecen al configurar estos campos.

La imagen panorámica de la portada es una reinterpretación con IA de la fotografía de archivo que se conserva en la galería. Las licencias de DM Sans e Instrument Serif se incluyen en `fonts/`.
