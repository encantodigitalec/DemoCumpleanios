# Plan maestro para Codex — BaseCumpleanos

## 1. Objetivo y reglas de ejecución
Crear una plantilla maestra premium de cumpleaños a partir del código refinado de bodas (referencia visual: https://encantodigitalec.github.io/DemoBodas/). Mantener HTML/CSS/JS estático compatible con GitHub Pages, apertura cinematic, navegación scroll, reproductor flotante y arquitectura parametrizada existente. No crear seis aplicaciones ni modificar el proyecto original de bodas. Crear una copia independiente BaseCumpleanos en la ubicación que confirme el usuario. No publicar ni hacer push sin autorización.

Antes de editar, inspeccionar árbol, configuración, componentes, estilos, scripts, dependencias y funcionalidades reales. Identificar qué se reutiliza y qué requiere adaptación; presentar diagnóstico y plan de archivos. Los nombres de campos de este documento son propuestas semánticas: adaptarlos a la arquitectura real, sin crear configuraciones paralelas. Ejecutar por fases, informar cambios y pruebas y esperar aprobación antes de avanzar. No introducir frameworks ni servicios externos innecesarios.

## 2. Sistema de demos por URL
Una sola página y motor de renderizado. Usar URLSearchParams y una lista cerrada de identificadores. Ejemplos relativos:
- `./?demo=hombre`: Alejandro, 40 años, moderno, azul petróleo.
- `./?demo=mujer`: Valentina, 30 años, elegante, terracota.
- `./?demo=nino`: Mateo, 6 años, infantil, azul y amarillo.
- `./?demo=nina`: Sofía, 7 años, infantil, coral y lavanda.
- `./?demo=15anos`: Isabella, 15 años, premium, lavanda y champagne.
- `./?demo=neutro`: Alex, 25 años, moderno, turquesa.

Todos los datos son ficticios. Usar fechas futuras coherentes y mantenerlas actualizables en configuración, con zona America/Guayaquil. Sin parámetro cargar configuración base (neutro en el sitio de demostración). Si el valor es desconocido, volver a base sin errores. No cargar rutas arbitrarias ni interpolar parámetros en HTML. Usar textContent y validar URLs y valores configurados. Mantener assets con rutas relativas compatibles con subdirectorios de GitHub Pages. Recargar y compartir enlaces debe reproducir la misma demo. No añadir selector visible a la invitación salvo aprobación; el catálogo enlazará cada variante. En copias de clientes deshabilitar demos mediante configuración explícita y cargar exclusivamente los datos del cliente. Nunca almacenar datos privados en presets públicos.

## 3. Arquitectura y contrato de configuración
Reutilizar el mecanismo actual. Separar datos del evento, tokens visuales, presets y comportamiento. Un solo DOM y lógica común. Resolver configuración antes de mostrar el sobre para evitar parpadeos. Fusionar valores base con preset mediante un mecanismo determinista que no mutile objetos anidados ni modifique el original. Validar tipos, campos requeridos y valores por defecto.

Campos orientativos:
```js
{
  celebrant: { name: 'Isabella', age: 15, showAge: true },
  copy: { openingTitle: 'Celebremos juntos', eventTitle: 'Mis 15 años', messageTitle: 'Un sueño que quiero compartir contigo', message: '...', closing: '¡Nos vemos en la fiesta!' },
  event: { start: '2027-08-24T16:00:00-05:00', end: null, venue: '', address: '', mapsUrl: '', timezone: 'America/Guayaquil', agenda: [] },
  media: { hero: '', gallery: [], closing: '', music: '' },
  theme: { mode: 'teen', primary: '#74539A', secondary: '#E9DCC4', background: '#F7F5F2', decoration: 'sparkles', fontStyle: 'elegant', radiusStyle: 'soft' },
  sections: { message: true, gallery: true, countdown: true, celebration: true, agenda: false, dressCode: false, gifts: false, bank: false, rsvp: true },
  dressCode: { title: '', description: '', reservedColors: [] },
  gifts: { message: '', methods: [], bank: null },
  rsvp: { phone: '', deadline: '', message: '', demoMode: true },
  demoEnabled: true
}
```
No imponer esta estructura si existe una equivalente. Permitir edad oculta, múltiples ubicaciones o actividades si el motor original lo admite, fotos opcionales, textos largos, títulos personalizados y decoración independiente del género. Ocultar secciones deshabilitadas sin dejar huecos ni enlaces huérfanos. Validar dependencias (banco requiere datos y regalos habilitados). Conservar opciones existentes no enumeradas aquí.

## 4. Dirección visual
70% elegante/moderno y 30% celebración. Base blanco cálido #F7F5F2, superficie #FFFFFF, texto #292929, secundario #6F6B67. No usar gris corporativo como protagonista. Fondo multicapa: base, halo radial del acento al 5–8%, textura muy sutil y motivos periféricos sin invadir texto. Evitar globos gigantes, ruido visual y animaciones permanentes.

| Demo | Principal | Secundario | Motivo | Tipografía display |
|---|---|---|---|---|
| hombre | #245564 | #B8CCD3 | geométrico | DM Sans |
| mujer | #A45449 | #EAD8C8 | flores estilizadas | Cormorant Garamond |
| nino | #2859A6 | #F4C94F | confeti/globos | Montserrat |
| nina | #B34E68 | #DCCCF2 | estrellas/confeti | Montserrat |
| 15anos | #74539A | #E9DCC4 | destellos | Cormorant Garamond |
| neutro | #16756F | #F2D47C | confeti geométrico | DM Sans |

Paletas iniciales propuestas, no reglas de género; cualquier cliente puede elegir cualquiera. Usar DM Sans o Montserrat para cuerpo. Variables CSS semánticas para fondo, superficie, texto, acentos, color de botón y texto de botón, fuentes, radios, sombras, espaciado y decoración. Derivar tonos suaves sin sacrificar contraste WCAG AA (4.5:1 texto normal, 3:1 texto grande y controles relevantes). Tipografías con fallback local y carga optimizada; respetar licencias. Radios suaves coherentes, no redondear todo indiscriminadamente. SVG decorativos propios, aria-hidden, pointer-events none; evitar emojis del sistema como elementos visuales esenciales.

## 5. Rediseño por sección
1. **Apertura cinematic:** conservar geometría y mecánica del sobre, sustituir ramas y corazones nupciales por motivos del preset. Título «Celebremos juntos» o «¡Estás invitado!», nombre, edad opcional y CTA claro. Reducir espacios excesivos entre fecha y textos. Sello SVG consistente en iOS y Android. Entrada breve, sin loading artificial. Abrir con teclado y toque, impedir doble activación y gestionar foco al contenido.
2. **Hero:** nombre como protagonista, edad opcional con jerarquía visual, título de evento, fecha compacta. Para infantil «Mateo cumple 6»; para quince «Mis 15 años»; adulto «Celebremos juntos». Foto vertical con marco suave y arco/círculo discreto. Admitir ilustración y fallback sin foto. Evitar recortes de rostros mediante object-position configurable.
3. **Mensaje:** reemplazar historia de pareja por título y texto personal parametrizables. Adaptar voz del anfitrión (primera persona o familia).
4. **Fecha, hora y lugar:** tarjetas claras, una ubicación por defecto; mantener soporte de varias si corresponde. Botones Maps y calendario existentes, con fecha, hora, zona y lugar correctos. No mantener etiquetas ceremonia/recepción.
5. **Cuenta regresiva:** reutilizar motor, cambiar textos. Evitar valores negativos; estado de evento iniciado/finalizado configurable. No anunciar cada segundo a lectores de pantalla.
6. **Prepárate para celebrar:** bloque nuevo opcional de hasta tres elementos con SVG lineal, título y texto: diversión, música, sorpresas; para quince, baile y recuerdos. No prometer actividades inexistentes en eventos reales.
7. **Agenda:** preservar funcionalidad original, configurable y opcional. Ejemplos: bienvenida, pastel, baile; para quince, entrada, vals, brindis. Sin imponer protocolos.
8. **Galería:** 2–4 fotos, composición editorial con una principal y secundarias, adaptación a una columna o cuadrícula simple en móvil. Sin espacios vacíos con una sola foto; carga diferida fuera del primer viewport.
9. **Dress code:** título, descripción y colores reservados opcionales. Eliminar restricciones nupciales por defecto. Mostrar etiquetas además de muestras de color.
10. **Regalos y banco:** conservar opciones de sobre cerrado, transferencia y otras existentes. Tabla responsive sin texto pegado, datos largos con wrap, botones de copia si ya existen. Nunca mostrar cuentas reales en demos; usar datos claramente ficticios y deshabilitar acciones financieras.
11. **RSVP:** conservar WhatsApp y opciones originales. Mensaje parametrizable con nombre del festejado, codificado con encodeURIComponent. En demo mostrar vista previa o aviso de simulación, sin enviar a terceros; en cliente validar número internacional y permitir acción explícita. Fecha límite opcional.
12. **Cierre:** «¡Nos vemos en la fiesta!», mensaje y foto opcional. Mantener branding vigente de la plantilla sin cambiar marca unilateralmente.
13. **Música:** conservar reproductor flotante, estados reproducir/pausar y controles accesibles. Iniciar audio solo tras interacción permitida por navegador; manejar rechazo de play() y ausencia de pista. Respetar preferencia de usuario y evitar superposición con RSVP.

## 6. Imágenes y recursos de demo
Codex debe seleccionar y descargar fotografías de Pexels, Unsplash u otras fuentes con licencia comprobable para uso comercial en demos; alternativamente utilizar ilustraciones originales o recursos generados si están disponibles y autorizados. No usar Google Images como fuente de licencia ni hotlinks. No usar personajes comerciales protegidos, marcas visibles ni fotografías privadas. Para infantiles priorizar ilustraciones originales o stock apropiado con derechos y permisos verificables; evitar asociar identidades reales de menores con datos ficticios. Para quince usar retratos apropiados y no sexualizados. Las fotos deben parecer parte de una misma sesión o dirección artística.

Dirección por preset: hombre retrato editorial y celebración sobria; mujer retrato cálido y detalles de fiesta; niño ilustración/fiesta azul amarilla; niña ilustración/fiesta coral lavanda; quince retrato formal y detalles luminosos; neutro celebración contemporánea. Buscar imágenes verticales para hero y variadas para galería. No incrustar textos en fotos. Seleccionar 1 hero y 2–4 fotos coherentes por demo, reutilizar cierre si conviene. Guardar localmente en directorios de assets según arquitectura, convertir a WebP, conservar proporción y optimizar (objetivo hero 150–300 KB, galería 80–180 KB por foto, sin pérdida visible). Definir dimensiones, alt y focal point. Documentar autor, URL de origen, licencia, fecha y cambios en un manifiesto. Música de demo original o con licencia verificable. Si no hay red o licencia comprobable, usar placeholders locales claramente identificados e informar; no inventar procedencia. Este plan no incluye imágenes descargadas.

## 7. Responsive, accesibilidad y rendimiento
Mobile-first: validar 320, 375, 390, 430, 768 y 1440 px. Sin scroll horizontal, texto cortado, saltos de layout ni botones superpuestos. Usar tamaños fluidos y espaciado consistente; áreas táctiles de al menos 44 px como objetivo. Considerar safe-area de iPhone, viewport dinámico, Safari iOS y Chrome Android. Mantener foco visible, encabezados semánticos, navegación por teclado, alt útil, contraste y prefers-reduced-motion. Animaciones de entrada y confeti solo breves al abrir; sin partículas continuas. No bloquear contenido si falla audio, imagen o animación. Cargar configuración y recursos críticos antes de mostrar portada; lazy-load de galería; evitar librerías pesadas. Medir antes/después y documentar resultados reales, no inventar métricas.

## 8. Fases de ejecución y aprobación
- Fase 0: auditoría del proyecto bodas, inventario funcional, baseline visual y técnico, mapa de archivos y riesgos. No modificar todavía.
- Fase 1: copia independiente, adaptación del esquema y eliminación de dependencias semánticas nupciales. Mantener paridad funcional. Validar que bodas no cambió.
- Fase 2: motor de presets y URL, valores base, configuración cliente vs demo, pruebas de fallback y enlaces profundos.
- Fase 3: sistema visual, fondo, fuentes, SVG, portada y hero. Presentar capturas de seis variantes para aprobación.
- Fase 4: adaptar secciones, galería, agenda, regalos, RSVP y microinteracciones. Validar secciones opcionales y mensajes.
- Fase 5: seleccionar recursos, verificar licencias, optimizar imágenes y música, completar presets ficticios. Presentar manifiesto.
- Fase 6: QA funcional, visual, accesibilidad, rendimiento y regresión. Corregir defectos sin ampliar alcance.
- Fase 7: documentación, guía de parametrización por cliente, enlaces relativos de catálogo, instrucciones de despliegue GitHub Pages y checklist de entrega. Publicación solo con aprobación explícita.

## 9. Criterios de aceptación
- Las seis URLs cargan identidad propia sin duplicar HTML/CSS/JS ni mostrar contenido nupcial residual.
- URL sin parámetro, desconocida, repetida o manipulada no rompe el sitio; definir política determinista para repetidos (usar primer valor válido según implementación documentada).
- Cambiar nombre, edad, paleta, fuente, motivo, fotos y secciones no exige editar componentes.
- Apertura, audio, calendario, Maps, contador, agenda, dress code, regalos, banco, confirmación y demás funciones originales conservadas o adaptadas con equivalencia comprobada.
- Probar edad oculta, nombres largos, sin fotos, una foto, cuatro fotos, fecha pasada, varias ubicaciones, sección bancaria apagada y audio fallido.
- Demos no envían mensajes ni pagos reales; copias cliente no permiten activar presets públicos por URL.
- Probar móvil real iPhone/Android cuando estén disponibles, escritorio y teclado; si no hay dispositivos informar limitación y usar emulación sin afirmar pruebas reales.
- Sin errores de consola, enlaces rotos ni recursos faltantes. Verificar despliegue en subruta estática y recarga de URL con query.
- Entregar capturas por variante, lista de archivos modificados, resultados de pruebas, manifiesto de recursos, riesgos pendientes y README para configuración.

## 10. Instrucción inicial para Codex
Lee este documento completo. Comienza únicamente con la fase 0. Inspecciona el repositorio local de bodas y contrasta su arquitectura real con este plan. Identifica componentes reutilizables, configuración existente, dependencias, funcionalidades, riesgos y archivos que se modificarían en una copia independiente. No escribas código, no descargues recursos y no publiques nada todavía. Presenta el diagnóstico, ajustes necesarios al plan y espera mi aprobación para iniciar la fase 1. Conserva todas las funcionalidades existentes salvo decisión explícita del usuario.
