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

La sala de vídeo abre la selección de teatro y televisión en un diálogo con el reproductor de YouTube. Se carga solo al elegir una pieza. Para que el reproductor reciba la referencia de la página, usa GitHub Pages o un servidor HTTP local. Si una miniatura no carga, aparece una imagen del archivo local. La música y las actuaciones musicales se enlazan a las plataformas originales.

Para incorporar una grabación, guarda el archivo en `media/` y añade a la ficha correspondiente el campo `audio: "media/tema.mp3"` o `video: "media/funcion.mp4"`. Los reproductores aparecen al configurar estos campos.

Para añadir archivos de la artista a canciones individuales o a la sala, usa `archivosLocales` en `programa.js`. Los valores son rutas relativas dentro de la carpeta `media/`. En `audio` se usa el título de la pista y en `video` la clave de la ficha. Solo se deben publicar archivos autorizados.

La imagen panorámica de la portada es una reinterpretación con IA de la fotografía de archivo que se conserva en la galería. Las licencias de DM Sans e Instrument Serif se incluyen en `fonts/`.
