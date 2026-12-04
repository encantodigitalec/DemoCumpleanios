/* Datos públicos ficticios para la plantilla maestra y su catálogo de demos. */
window.BIRTHDAY_CONFIG = {
  demoEnabled: true,
  base: {
    celebrant: { name: 'Alex', age: 25, showAge: true },
    labels: {
      invitationTitle: 'Invitación de cumpleaños', date: 'Fecha', location: 'Lugar de la celebración',
      openInvitation: 'Ver invitación', openingHelp: 'Una celebración especial te espera.',
      mapsOpen: 'Abrir en Google Maps', calendar: 'Agregar fecha al calendario',
      whatsapp: 'Confirmar por WhatsApp', musicPlay: 'Reproducir música', musicPause: 'Pausar música'
    },
    copy: {
      hostVoice: 'celebrant',
      openingTitle: 'Celebremos juntos',
      invitationTitle: 'Invitación de cumpleaños',
      eventTitle: 'Celebremos juntos',
      invitationMessage: 'Quiero compartir este día especial contigo y crear nuevos recuerdos juntos.',
      messageTitle: 'Una fecha para celebrar',
      message: 'Tu compañía hará que esta celebración sea aún más especial. ¡Te espero!',
      eventDetails: 'Será una alegría compartir este momento contigo.',
      countdownTitle: '¡Se acerca la celebración!',
      countdownStarted: 'La celebración ya comenzó',
      countdownOngoing: 'El mejor momento es compartirlo contigo.',
      countdownFinished: 'Gracias por ser parte de este recuerdo.',
      countdownFinishedTitle: 'La celebración terminó',
      celebrationTitle: 'Prepárate para celebrar',
      celebration: [],
      agendaTitle: 'Agenda de la celebración',
      closingTitle: 'Gracias por acompañarme',
      closing: 'Gracias por ser parte de este día. ¡Prepárate para celebrar!',
      finalHighlight: '¡Nos vemos en la fiesta!',
      dressCodeTitle: 'Código de vestimenta',
      rsvpTitle: 'Confirma tu asistencia',
      giftsTitle: 'Regalos',
      galleryTitle: 'Momentos para recordar'
    },
    event: {
      start: '2027-07-24T16:00:00-05:00',
      end: null,
      timezone: 'America/Guayaquil',
      weekday: 'Sábado',
      display: '24 de julio de 2027',
      shortDisplay: '24 jul 2027',
      locations: [{ label: 'Celebración', name: 'Un lugar especial', time: '16:00', address: 'Quito, Ecuador' }],
      agenda: [
        { time: '16:00', title: 'Bienvenida', description: 'Nos encontramos en la terraza para empezar la celebración.', icon: 'confetti' },
        { time: '16:30', title: 'Fotos con Alex', description: 'Guardamos un recuerdo de la tarde juntos.', icon: 'camera' },
        { time: '17:30', title: 'Pastel y velas', description: 'Cantamos cumpleaños feliz y compartimos el pastel.', icon: 'cake' },
        { time: '18:00', title: 'Música y baile', description: 'Seguimos la fiesta en la pista de baile.', icon: 'music' }
      ]
    },
    map: { latitude: null, longitude: null, zoom: 15, mapsUrl: '', addressText: '' },
    media: { hero: 'assets/images/demos/neutro/hero-cover.jpg', heroAlt: 'Pastel de cumpleaños elegante en tonos crema con velas encendidas', heroPosition: 'center center', gallery: [{ src: 'assets/images/demos/neutro/gallery-01.webp', alt: 'Grupo de amistades celebra un cumpleaños' }, { src: 'assets/images/demos/neutro/gallery-02.webp', alt: 'Mesa elegante con torta y postres de cumpleaños' }], closing: 'assets/images/demos/neutro/gallery-02.webp', closingAlt: 'Mesa elegante con torta y postres de cumpleaños', music: 'assets/audio/cancion.mp3', musicVolume: 0.35, musicLoop: true, brand: 'assets/images/logoencanto.png' },
    theme: { mode: 'modern', primary: '#16756F', secondary: '#F2D47C', background: '#F7F5F2', surface: '#FFFFFF', text: '#292929', textSecondary: '#6F6B67', buttonText: '#FFFFFF', decoration: 'confetti', fontHeading: 'DM Sans', fontBody: 'DM Sans', radiusStyle: 'soft' },
    motion: { enabled: true, intensity: 'cinematic', speed: 1, iconLoops: true, photoEffect: 'reveal', sectionOverrides: {} },
    sections: { message: true, event: true, countdown: true, celebration: true, agenda: true, gallery: true, dressCode: false, gifts: false, bank: false, rsvp: true, closing: true, closingImage: true },
    dressCode: { title: '', description: '', reservedColors: [] },
    gifts: { message: '', methods: [], bank: null },
    rsvp: { phone: '', deadline: '', message: '', demoMode: true }
  },
  presets: {
    hombre: {
      celebrant: { name: 'Alejandro', age: 40, showAge: true },
      event: { start: '2027-02-20T19:00:00-05:00', weekday: 'Sábado', display: '20 de febrero de 2027', shortDisplay: '20 feb 2027', locations: [{ label: 'Celebración', name: 'Terraza del Mirador', time: '19:00', address: 'Quito, Ecuador' }], agenda: [{ time: '19:00', title: 'Bienvenida', description: 'Nos encontramos y empezamos a celebrar.' }, { time: '20:00', title: 'Cena', description: 'Compartimos la mesa.' }, { time: '21:30', title: 'Brindis', description: 'Celebramos juntos.' }] },
      theme: { mode: 'modern', primary: '#245564', secondary: '#B8CCD3', decoration: 'geometry', fontHeading: 'DM Sans', fontBody: 'DM Sans' },
      media: { hero: 'assets/images/demos/hombre/hero-cover.jpg', heroAlt: 'Pastel de cumpleaños decorado en tonos azul y naranja con una vela', gallery: [{ src: 'assets/images/demos/hombre/gallery-01.webp', alt: 'Retrato fotográfico de un hombre celebrando con torta', position: 'center top' }, { src: 'assets/images/demos/hombre/gallery-02.webp', alt: 'Amistades sorprenden a un festejado con una torta' }], closing: 'assets/images/demos/hombre/gallery-02.webp', closingAlt: 'Amistades sorprenden a un festejado con una torta', music: 'assets/audio/cancion.mp3' },
      sections: { message: true, gallery: true, countdown: true, celebration: true, agenda: true, dressCode: false, gifts: false, bank: false, rsvp: true, closing: true },
      copy: { eventTitle: 'Celebremos juntos', invitationMessage: 'Me encantará compartir contigo una noche para celebrar, conversar y brindar por los nuevos recuerdos.', messageTitle: 'Una vida de momentos', message: 'Los mejores cumpleaños se celebran con las personas que han sido parte del camino. ¡Te espero!', eventDetails: 'Una noche relajada para compartir buena música y grandes conversaciones.', celebration: [{ title: 'Buena música', text: 'Una selección para acompañar la noche.' }, { title: 'Algo rico', text: 'Compartiremos sabores y brindis.' }, { title: 'Grandes historias', text: 'Trae tus mejores recuerdos y anécdotas.' }], agendaTitle: 'Plan de la noche' }
    },
    mujer: {
      celebrant: { name: 'Valentina', age: 30, showAge: true },
      copy: { eventTitle: 'Una noche para celebrar', invitationMessage: 'Quiero celebrar esta nueva vuelta al sol rodeada de las personas que hacen mi vida más bonita.', messageTitle: 'Una noche especial', message: 'Me hace ilusión reunir a quienes quiero para celebrar, conversar y crear recuerdos juntas y juntos.', eventDetails: 'Ven con ganas de compartir una velada cálida y llena de alegría.' },
      event: { start: '2027-03-20T18:30:00-05:00', weekday: 'Sábado', display: '20 de marzo de 2027', shortDisplay: '20 mar 2027', locations: [{ label: 'Celebración', name: 'Patio de los Naranjos', time: '18:30', address: 'Cuenca, Ecuador' }], agenda: [] },
      theme: { mode: 'elegant', primary: '#A45449', secondary: '#EAD8C8', decoration: 'florals', fontHeading: 'Cormorant Garamond', fontBody: 'DM Sans' },
      media: { hero: 'assets/images/demos/mujer/hero-cover.jpg', heroAlt: 'Pastel rosa con flores y velas para una celebración especial', gallery: [{ src: 'assets/images/demos/mujer/gallery-01.webp', alt: 'Mujer celebra su cumpleaños con pastel y tiara' }, { src: 'assets/images/demos/mujer/gallery-02.webp', alt: 'Mujer sostiene una torta con una vela en su cumpleaños' }], closing: 'assets/images/demos/mujer/gallery-02.webp', closingAlt: 'Mujer sostiene una torta con una vela en su cumpleaños', music: 'assets/audio/cancion.mp3' },
      sections: { message: true, gallery: true, countdown: true, celebration: true, agenda: false, dressCode: true, gifts: false, bank: false, rsvp: true, closing: true },
      dressCode: { title: 'Un toque de color', description: 'Ven como te sientas mejor. Si quieres, acompaña la noche con tonos cálidos.', reservedColors: [] }
    },
    nino: {
      celebrant: { name: 'Mateo', age: 6, showAge: true },
      copy: { hostVoice: 'family', eventTitle: 'Mateo cumple 6', invitationMessage: 'Nuestra familia quiere invitarte a celebrar los seis años de Mateo con juegos, pastel y mucha diversión.', messageTitle: '¡Seis años de alegría!', message: 'A Mateo le encantará compartir una tarde de juegos y risas contigo.', eventDetails: 'Acompáñanos en una tarde alegre para celebrar en familia.', celebration: [{ title: 'Juegos', text: 'Habrá un espacio para jugar y compartir.' }, { title: 'Pastel', text: 'Cantaremos y celebraremos juntos.' }, { title: 'Sorpresas', text: 'Nos esperan momentos divertidos.' }], agendaTitle: 'Tarde de fiesta' },
      event: { start: '2027-04-17T15:00:00-05:00', weekday: 'Sábado', display: '17 de abril de 2027', shortDisplay: '17 abr 2027', locations: [{ label: 'Fiesta', name: 'Jardín Arcoíris', time: '15:00', address: 'Guayaquil, Ecuador' }], agenda: [{ time: '15:00', title: 'Bienvenida', description: 'Empieza la tarde de juegos.' }, { time: '16:30', title: 'Pastel', description: 'Cantamos cumpleaños feliz.' }, { time: '17:00', title: 'Más juegos', description: 'Seguimos celebrando.' }] },
      theme: { mode: 'kids', primary: '#2859A6', secondary: '#F4C94F', decoration: 'balloons', fontHeading: 'Montserrat', fontBody: 'DM Sans' },
      media: { hero: 'assets/images/demos/nino/hero-cover.jpg', heroAlt: 'Pastel de chocolate con dulces de colores y velas', gallery: [{ src: 'assets/images/demos/nino/gallery-01.webp', alt: 'Manos colocan velas sobre un pastel de cumpleaños' }, { src: 'assets/images/demos/nino/gallery-02.webp', alt: 'Pastel rosado y decoración para una fiesta infantil' }], closing: 'assets/images/demos/nino/gallery-02.webp', closingAlt: 'Pastel rosado y decoración para una fiesta infantil', music: 'assets/audio/cancion.mp3' },
      sections: { message: true, gallery: true, countdown: true, celebration: true, agenda: true, dressCode: false, gifts: false, bank: false, rsvp: true, closing: true },
    },
    nina: {
      celebrant: { name: 'Sofía', age: 7, showAge: true },
      copy: { hostVoice: 'family', eventTitle: 'Sofía cumple 7', invitationMessage: 'Acompáñanos a celebrar los siete años de Sofía en una tarde llena de alegría y color.', messageTitle: '¡Siete años maravillosos!', message: 'Sofía está feliz de compartir su cumpleaños con sus personas favoritas.', eventDetails: 'Preparamos una tarde para reír, jugar y crear recuerdos.', celebration: [{ title: 'Juegos y risas', text: 'Un espacio para disfrutar juntos.' }, { title: 'Pastel', text: 'El momento favorito de la cumpleañera.' }, { title: 'Sorpresas', text: 'Pequeños detalles para compartir.' }], agendaTitle: 'Nuestra tarde' },
      event: { start: '2027-05-15T15:30:00-05:00', weekday: 'Sábado', display: '15 de mayo de 2027', shortDisplay: '15 may 2027', locations: [{ label: 'Fiesta', name: 'Casa de las Estrellas', time: '15:30', address: 'Loja, Ecuador' }], agenda: [{ time: '15:30', title: 'Bienvenida', description: 'Nos preparamos para jugar.' }, { time: '16:30', title: 'Pastel y deseos', description: 'Celebramos a Sofía.' }, { time: '17:00', title: 'Sorpresas', description: 'Compartimos el resto de la tarde.' }] },
      theme: { mode: 'kids', primary: '#B34E68', secondary: '#DCCCF2', decoration: 'stars', fontHeading: 'Montserrat', fontBody: 'DM Sans' },
      media: { hero: 'assets/images/demos/nina/hero-cover.jpg', heroAlt: 'Pastel rosa decorado con flores en tonos pastel', gallery: [{ src: 'assets/images/demos/nina/gallery-01.webp', alt: 'Mesa infantil de cumpleaños con pastel rosado' }, { src: 'assets/images/demos/nina/gallery-02.webp', alt: 'Mesa de postres floral en tonos rosa para un cumpleaños' }], closing: 'assets/images/demos/nina/gallery-02.webp', closingAlt: 'Mesa de postres floral en tonos rosa para un cumpleaños', music: 'assets/audio/cancion.mp3' },
      sections: { message: true, gallery: true, countdown: true, celebration: true, agenda: true, dressCode: false, gifts: false, bank: false, rsvp: true, closing: true },
    },
    '15anos': {
      celebrant: { name: 'Isabella', age: 15, showAge: true },
      copy: { eventTitle: 'Mis 15 años', invitationMessage: 'Con mucha ilusión quiero compartir contigo una noche que recordaré siempre.', messageTitle: 'Un sueño que quiero compartir contigo', message: 'Me hará muy feliz celebrar esta nueva etapa con mi familia y mis amistades.', eventDetails: 'Te espero para vivir juntos una noche llena de emoción y buenos recuerdos.', celebration: [{ title: 'Una noche especial', text: 'Gracias por acompañarme en este momento.' }, { title: 'Baile y música', text: 'Celebraremos juntos toda la noche.' }, { title: 'Recuerdos', text: 'Cada momento será parte de una historia inolvidable.' }], agendaTitle: 'Momentos de la noche' },
      event: { start: '2027-06-12T18:00:00-05:00', weekday: 'Sábado', display: '12 de junio de 2027', shortDisplay: '12 jun 2027', locations: [{ label: 'Celebración', name: 'Salón Luz de Luna', time: '18:00', address: 'Ambato, Ecuador' }], agenda: [{ time: '18:00', title: 'Bienvenida', description: 'Recibimos a nuestros invitados.' }, { time: '19:30', title: 'Vals y brindis', description: 'Compartimos un momento especial.' }, { time: '20:00', title: 'Baile', description: 'La pista queda abierta para celebrar.' }] },
      theme: { mode: 'premium', primary: '#A84263', secondary: '#EAD4DD', decoration: 'sparkles', fontHeading: 'Cormorant Garamond', fontBody: 'DM Sans' },
      media: { hero: 'assets/images/demos/15anos/hero-cover.jpg', heroAlt: 'Pastel rosa de varios niveles con adorno de quince años', gallery: [{ src: 'assets/images/demos/15anos/gallery-01.webp', alt: 'Quinceañera posa con vestido rosa y ramo' }, { src: 'assets/images/demos/15anos/gallery-02.webp', alt: 'Quinceañera posa con vestido rosa en un jardín' }], closing: 'assets/images/demos/15anos/gallery-02.webp', closingAlt: 'Quinceañera posa con vestido rosa en un jardín', music: 'assets/audio/cancion.mp3' },
      sections: { message: true, gallery: true, countdown: true, celebration: true, agenda: true, dressCode: true, gifts: false, bank: false, rsvp: true, closing: true },
      dressCode: { title: 'Vestimenta', description: 'Elegante. Ven con algo cómodo para disfrutar de la noche.', reservedColors: [] }
    },
    neutro: {
      celebrant: { name: 'Alex', age: 25, showAge: true },
      copy: { eventTitle: 'Celebremos juntos', invitationMessage: 'Quiero compartir este día especial contigo y crear nuevos recuerdos juntos.', messageTitle: 'Una fecha para celebrar', message: 'Tu compañía hará que esta celebración sea aún más especial. ¡Te espero!', eventDetails: 'Una celebración contemporánea para compartir con las personas que quiero.', celebration: [{ title: 'Buena compañía', text: 'Un momento para reencontrarnos.' }, { title: 'Música', text: 'Sonidos para acompañar la celebración.' }, { title: 'Sorpresas', text: 'Una noche con detalles especiales.' }] },
      event: { start: '2027-07-24T16:00:00-05:00', weekday: 'Sábado', display: '24 de julio de 2027', shortDisplay: '24 jul 2027', locations: [{ label: 'Celebración', name: 'Terraza Urbana', time: '16:00', address: 'Quito, Ecuador' }] },
      theme: { mode: 'modern', primary: '#16756F', secondary: '#F2D47C', decoration: 'confetti', fontHeading: 'DM Sans', fontBody: 'DM Sans' },
      media: { hero: 'assets/images/demos/neutro/hero-cover.jpg', heroAlt: 'Pastel de cumpleaños elegante en tonos crema con velas encendidas', gallery: [{ src: 'assets/images/demos/neutro/gallery-01.webp', alt: 'Grupo de amistades celebra un cumpleaños' }, { src: 'assets/images/demos/neutro/gallery-02.webp', alt: 'Mesa elegante con torta y postres de cumpleaños' }], closing: 'assets/images/demos/neutro/gallery-02.webp', closingAlt: 'Mesa elegante con torta y postres de cumpleaños', music: 'assets/audio/cancion.mp3' },
      sections: { message: true, gallery: true, countdown: true, celebration: true, agenda: true, dressCode: false, gifts: false, bank: false, rsvp: true, closing: true }
    }
  }
};
