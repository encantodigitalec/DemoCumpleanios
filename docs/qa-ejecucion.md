# QA de esta entrega local

Fecha: 2026-11-28. No se ejecutó build.

## Comprobaciones realizadas

- Se cargaron las seis URLs `?demo=` en Chromium: nombres, edades, paletas e ilustraciones corresponden al preset.
- Se revisaron visualmente las seis portadas a 390 × 844 px con preferencia de movimiento reducido.
- Se corrigió la galería: se anuló el min-height heredado que, junto con el aspect-ratio, ensanchaba la primera foto. En móvil, las dos tarjetas ahora van a ancho completo y no generan desbordamiento horizontal.
- Se comprobó el ancho del documento a 320, 375, 390, 430, 768 y 1440 px. Ningún ancho observado excedió el viewport.
- Las imágenes de hero y galería del preset neutro cargaron. Se recorrió la página para activar carga diferida.
- Se activó el enlace RSVP de demo: mostró el texto de simulación y no navegó a WhatsApp.
- La consola de Chromium no informó errores al cargar la demo neutra.
- El MP3 existente está configurado en las seis variantes. Chromium verificó que no se solicita antes de abrir y que comienza a reproducirse al abrir el sobre.
- `node --check` pasó en los 10 archivos JavaScript. Los 18 SVG se parsearon como XML y coinciden en ruta y bytes con el manifiesto; también se verificaron el WAV y el JSON.
- La resolución del parámetro, fallback base, valores repetidos y validación de configuración se probaron con un script temporal de Node; dicho script no forma parte de la entrega.

## Límites y riesgos pendientes

- Las capturas se visualizaron desde Chromium, pero no quedaron adjuntas al repositorio: la herramienta de captura solo permitió escribir dentro de la raíz de bodas y rechazó la ruta de esta copia. No se escribió en la carpeta de bodas.
- La emulación no sustituye pruebas en iPhone o Android físicos.
- La copia conserva cuatro recursos gráficos heredados de bodas, sin referencias en la invitación y enumerados en `asset-manifest.json`. La revisión automática bloqueó el intento de retirarlos con el motivo “blocked by policy”. La canción MP3 existente fue conectada a solicitud del usuario; sus derechos de distribución no se verificaron de forma independiente.
- No se ejecutó un despliegue ni se publicó el sitio. La verificación de GitHub Pages en producción queda pendiente.

## Revisión de la variante de 15 años

- En el sitio local, los identificadores 15anos y 15anios cargan a Isabella, 15 años. El segundo se admite como alias para evitar que un error de escritura muestre la variante base.
- El tema completo usa rosa oscuro y blush; las tres ilustraciones SVG se ajustaron a esos tonos. El rosa principal supera AA para texto blanco con contraste 5.79:1.

## Fotos de demo

- Se incorporaron 12 fotos WebP locales de Pexels para las galerias y cierres. Cada cierre reutiliza la segunda foto. Ademas, seis fotos JPEG de pasteles de Pexels se usan en las portadas internas, una por variante. La pantalla del sobre permanece intacta.
- Chromium cargo las dos fotos de galeria y la foto de cierre en neutro, hombre, mujer, nino, nina y 15 anos. No se observo desbordamiento horizontal.
- Las fotos de portada muestran pasteles de stock y son demostrativas; no son retratos de las personas ficticias. La apertura del sobre no cambia. En una invitacion de cliente, sustituye las fotos demostrativas por recursos aprobados por esa persona.

## Mapas de demo

- El mapa se completa a partir de la direccion configurada para el primer lugar del evento. El modal muestra Google Maps y ofrece un enlace para abrir la busqueda. Chromium verifico el boton y la apertura del modal en la base y las seis variantes. Los demos usan solo ciudades de ejemplo; para ubicar un salon concreto, configura su direccion exacta o coordenadas.


## Portadas internas con foto

- Las seis variantes cargan una foto JPEG local distinta dentro de la portada posterior a la apertura del sobre. La hero neutral tambien se usa como valor base.
- El contraste de texto se mantiene con el gradiente oscuro existente sobre la foto; el sobre y las fotos de galeria y cierre conservan sus recursos.
- Los seis recursos y sus atribuciones constan en `docs/asset-manifest.json`.
- Verificacion posterior: las seis fotos de portada cargaron en Chromium movil (412 x 924); el documento no excedio el ancho del viewport. En cada demo se abrio el sobre, su SVG siguio presente y la pantalla de apertura no agrego imagenes.

- El indicador Desliza para descubrir queda centrado horizontalmente en las seis portadas; se verificaron las coordenadas en Chromium movil.
