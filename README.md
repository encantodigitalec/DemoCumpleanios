# Plantilla maestra de cumpleaños

Invitación estática en HTML, CSS y JavaScript nativo. No requiere instalación, paquetes ni backend. Mantén esta carpeta independiente de la plantilla de bodas.

## Demos

El parámetro `demo` acepta únicamente identificadores predefinidos. Sin parámetro, o con uno desconocido, se usa `base`. Si se repite, se toma el primer valor válido. [Abrir catálogo de las seis variantes](docs/catalogo-demos.md).

La configuración se resuelve antes de mostrar la invitación. Los presets son datos ficticios y no realizan envíos ni pagos. La vista demo simula RSVP y oculta métodos y datos bancarios.

## Arquitectura

- `index.html`: estructura compartida y orden de carga.
- `config/birthday.js`: datos base, presets, textos, secciones, temas y recursos.
- `config/birthday.example.js`: ejemplo del modo de cliente sin presets públicos.
- `js/resolve-config.js`: validación de URL/configuración, selección y fusión inmutable de preset y base.
- `js/app.js` y `js/*.js`: render y funciones compartidas (apertura, agenda, cuenta regresiva, galería, Maps, calendario, RSVP y audio).
- `css/birthday.css`: tokens y presentación de cumpleaños sobre estilos funcionales compartidos.
- `js/motion.js`, `js/illustrations.js` y `css/motion.css` controlan las entradas, los ciclos en pantalla y los SVG que heredan la paleta activa.
- `assets/`: ilustraciones SVG originales, melodía WAV original y marca existente.
- `docs/asset-manifest.json`: origen, licencia y peso de los recursos de demo.

## Crear una copia para cliente

1. Duplica esta carpeta en un destino independiente; trabaja solo en la copia.
2. En `config/birthday.js`, configura `base` con nombre, edad, textos, fecha, zona horaria, ubicaciones, secciones, tema y recursos del evento.
3. Para una entrega privada, fija `demoEnabled: false`, deja `presets: {}` y `base.rsvp.demoMode: false`. Sustituye los datos ficticios de `base`; no incluyas información del cliente en presets públicos.
4. Revisa `config/birthday.example.js` como referencia. Las secciones opcionales se controlan mediante `base.sections`; las ubicaciones aceptan hasta dos elementos y la galería de una a cuatro imágenes. Una dirección en el primer lugar habilita el mapa automáticamente; para ubicar el salón con precisión, configura su dirección completa o las coordenadas en `base.map`.
5. Usa rutas locales relativas (`assets/...`). La fecha debe ser ISO 8601 con zona explícita, por ejemplo `2027-08-24T16:00:00-05:00`; `event.timezone` documenta la zona del evento.
6. Completa teléfono internacional, RSVP, mapa y recursos solo con autorización del cliente. Verifica textos, enlaces, recortes, accesibilidad y funcionamiento antes de entregar.
7. Actualiza los datos visibles y los enlaces de mapa y calendario en `index.html` para que coincidan con el evento cuando JavaScript esté desactivado.

La validación del resolver limita imágenes a rutas locales y mapas a URLs HTTPS de Google Maps. El contenido variable se inserta como texto; no agregues HTML recibido de parámetros o datos de cliente.

## Configurar las animaciones

`base.motion` admite `enabled`, intensidad `subtle`, `cinematic` u `off`, velocidad de `0.5` a `2`, `iconLoops` y efecto de foto `reveal`, `zoom` o `none`. Usa `sectionOverrides` con la clave de la sección, por ejemplo `{ gallery: { photoEffect: 'none' }, agenda: { iconLoops: false } }`. Los ajustes globales que desactivan el movimiento y la preferencia de movimiento reducido tienen prioridad.

Cada actividad de `event.agenda` puede fijar un `icon`, por ejemplo `cake`, `camera`, `music`, `gift`, `dinner` o `confetti`. Si se omite, la plantilla elige el dibujo a partir del título.

## GitHub Pages

Publica una copia con `index.html` en su raíz y conserva la estructura de directorios y las rutas relativas. El catálogo usa enlaces relativos para funcionar en repositorios publicados bajo subruta. Abre cada URL con `?demo=ID` para volver a esa variante al recargar. No se ha publicado esta copia.

## Recursos y validación

El manifiesto identifica las ilustraciones originales y las fotografías de stock de Pexels usadas en las galerías y cierres. Las fotos son ejemplos demostrativos, no imágenes de las personas ficticias nombradas en los presets; en una entrega real, sustitúyelas por fotos aprobadas por el cliente. La marca preexistente conserva sus permisos originales. El audio `assets/audio/cancion.mp3` reutiliza la canción existente del proyecto por solicitud del usuario; verifica los derechos de distribución antes de publicar. Los demás recursos heredados de bodas no se usan en el código. Antes de cualquier entrega, revisa `docs/checklist-entrega.md` y actualiza el manifiesto si cambian los archivos.

Esta plantilla se sirve como archivos estáticos; no tiene paso de build. La validación de esta entrega se hizo sin ejecutar build.
