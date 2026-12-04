/* Copia este contrato en config/birthday.js al preparar un cliente. */
window.BIRTHDAY_CONFIG = {
  demoEnabled: false,
  base: {
    celebrant: { name: 'Nombre del festejado', age: 30, showAge: true },
    copy: {
      hostVoice: 'celebrant', openingTitle: 'Celebremos juntos', invitationTitle: 'Invitación de cumpleaños',
      eventTitle: 'Celebremos juntos', invitationMessage: 'Mensaje de invitación.',
      messageTitle: 'Un mensaje especial', message: 'Texto personal.', eventDetails: '',
      countdownTitle: '¡Se acerca la celebración!', countdownStarted: 'La celebración ya comenzó',
      countdownOngoing: 'El mejor momento es compartirlo contigo.', countdownFinished: 'Gracias por acompañarnos.',
      countdownFinishedTitle: 'La celebración terminó', celebrationTitle: 'Prepárate para celebrar', celebration: [],
      agendaTitle: 'Agenda', closingTitle: 'Gracias por acompañarme', closing: '',
      finalHighlight: '¡Nos vemos en la fiesta!', dressCodeTitle: 'Código de vestimenta',
      rsvpTitle: 'Confirma tu asistencia', giftsTitle: 'Regalos', galleryTitle: 'Momentos para recordar'
    },
    labels: {
      date: 'Fecha', location: 'Lugar de la celebración', openInvitation: 'Ver invitación',
      openingHelp: 'Una celebración especial te espera.', mapsOpen: 'Abrir en Google Maps',
      calendar: 'Agregar fecha al calendario', whatsapp: 'Confirmar por WhatsApp',
      musicPlay: 'Reproducir música', musicPause: 'Pausar música'
    },
    event: {
      start: '2027-08-24T16:00:00-05:00', end: null, timezone: 'America/Guayaquil',
      weekday: 'Martes', display: '24 de agosto de 2027', shortDisplay: '24 ago 2027',
      locations: [{ label: 'Celebración', name: 'Lugar del evento', time: '16:00', address: '' }], agenda: []
    },
    map: { latitude: null, longitude: null, zoom: 15, mapsUrl: '', addressText: '' },
    media: { hero: '', heroAlt: '', heroPosition: 'center center', gallery: [], closing: '', music: '', brand: 'assets/images/logoencanto.png' },
    theme: { mode: 'modern', primary: '#16756F', secondary: '#F2D47C', background: '#F7F5F2', surface: '#FFFFFF', text: '#292929', textSecondary: '#6F6B67', buttonText: '#FFFFFF', decoration: 'confetti', fontHeading: 'DM Sans', fontBody: 'DM Sans', radiusStyle: 'soft' },
    motion: { enabled: true, intensity: 'cinematic', speed: 1, iconLoops: true, photoEffect: 'reveal', sectionOverrides: {} },
    sections: { message: true, event: true, countdown: true, celebration: false, agenda: false, gallery: true, dressCode: false, gifts: false, bank: false, rsvp: true, closing: true, closingImage: true },
    dressCode: { title: '', description: '', reservedColors: [] },
    gifts: { message: '', methods: [], bank: null },
    rsvp: { phone: '', deadline: '', message: '', demoMode: false }
  },
  presets: {}
};
