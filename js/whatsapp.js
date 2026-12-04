(function () {
  const link = document.getElementById('whatsappLink');
  if (!link) return;
  const birthday = window.BIRTHDAY || {};
  const labels = birthday.labels || {};
  const phone = birthday.rsvp?.phone || String(birthday.rsvp?.whatsappPhone || '').replace(/\D/g, '');
  const demoNotice = document.getElementById('rsvpDemoNotice');
  if (birthday.rsvp?.demoMode) {
    const message = birthday.rsvp?.message || `Hola, confirmo mi asistencia al cumpleaños de ${birthday.celebrant?.name || 'Nombre'}. Mi nombre es:`;
    link.hidden = false;
    link.href = '#';
    link.textContent = labels.whatsapp || 'Ver confirmación de ejemplo';
    if (demoNotice) {
      demoNotice.hidden = false;
      demoNotice.textContent = 'Vista de demostración: la confirmación se simulará y no se enviará a WhatsApp.';
    }
    link.addEventListener('click', (event) => {
      event.preventDefault();
      if (demoNotice) demoNotice.textContent = `Simulación: “${message}” · No se envió ningún mensaje.`;
    });
    return;
  }
  if (!/^\d{8,15}$/.test(phone)) {
    link.hidden = true;
    const section = link.closest('[data-section="rsvp"]');
    if (section) section.hidden = true;
    return;
  }
  const name = birthday.celebrant?.name || 'Nombre';
  const message = birthday.rsvp?.message || `Hola, confirmo mi asistencia al cumpleaños de ${name}. Mi nombre es:`;
  link.hidden = false;
  link.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  link.textContent = labels.whatsapp || 'Confirmar por WhatsApp';
})();
