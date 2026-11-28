(function () {
  const birthday = window.BIRTHDAY || {};
  const celebrant = birthday.celebrant || {};
  const labels = birthday.labels || {};
  const copy = birthday.copy || {};
  const event = birthday.event || {};
  const sections = birthday.sections || {};
  const locations = Array.isArray(event.locations) ? event.locations : [];
  const media = birthday.media || {};
  const name = celebrant.name || 'Nombre';
  const byId = (id) => document.getElementById(id);
  const set = (selector, value) => document.querySelectorAll(selector).forEach((element) => {
    element.textContent = value == null ? '' : String(value);
  });
  const setElement = (element, value) => { if (element) element.textContent = value == null ? '' : String(value); };

  function normalizeTime(value) {
    if (!value) return '';
    const raw = String(value).trim();
    const match = raw.match(/^(\d{1,2})\s*[:h]\s*(\d{2})(?:\s*(am|pm))?$/i);
    if (!match) return raw;
    let hour = Number(match[1]);
    const suffix = match[3]?.toUpperCase();
    if (suffix === 'PM' && hour < 12) hour += 12;
    if (suffix === 'AM' && hour === 12) hour = 0;
    return hour >= 0 && hour <= 23 ? `${String(hour).padStart(2, '0')}:${match[2]}` : raw;
  }

  document.title = `${copy.invitationTitle || 'Invitación de cumpleaños'} | ${name}`;
  set('.intro-title', copy.openingTitle || '¡Estás invitado!');
  set('.intro-highlight', celebrant.showAge && celebrant.age !== null ? `${name}, ${celebrant.age} años` : name);
  set('.letter-subtitle', copy.eventTitle || 'Mi cumpleaños');
  set('.envelope-text', labels.openInvitation || 'Ver invitación');
  set('.opening-help', labels.openingHelp || 'Una celebración especial te espera.');
  const openButton = byId('openInvitation');
  if (openButton) openButton.setAttribute('aria-label', `Abrir invitación de cumpleaños de ${name}`);
  const initials = name.split(/\s+/).filter(Boolean).map((part) => part[0]).slice(0, 2).join('');
  set('.initials', initials);
  set('#sealMonogram', initials);

  set('.badge', copy.eventTitle || 'Celebremos juntos');
  set('.small-title', copy.invitationTitle || 'Invitación de cumpleaños');
  set('.hero h1, .final-names', name);
  set('#eventTitle', copy.eventTitle || 'Celebremos juntos');
  const age = byId('celebrantAge');
  if (age) {
    age.hidden = !celebrant.showAge || celebrant.age === null;
    age.textContent = age.hidden ? '' : `${celebrant.age} años`;
  }
  set('.date-row', event.weekday);
  set('.date-main', event.display);
  const dateCard = document.querySelector('.date-card');
  if (dateCard) dateCard.hidden = !event.display;
  const heroImage = document.querySelector('.hero-image');
  if (heroImage) {
    if (media.hero) {
      heroImage.src = media.hero;
      heroImage.alt = media.heroAlt || `Ilustración de ${name} en su cumpleaños`;
      heroImage.style.objectPosition = media.heroPosition || 'center center';
      heroImage.addEventListener('error', () => { heroImage.closest('.hero-visual').hidden = true; }, { once: true });
    } else heroImage.closest('.hero-visual').hidden = true;
  }

  const badge = document.querySelector('.hero .badge');
  if (badge) badge.hidden = !copy.eventTitle;
  set('.quote', copy.invitationMessage ? `“${copy.invitationMessage}”` : '');
  set('.message-title', copy.messageTitle);
  set('.message-copy', copy.message);
  const messageSection = document.querySelector('[data-section="message"]');
  if (messageSection) messageSection.hidden = !copy.messageTitle && !copy.message;
  set('#countdownTitle', copy.countdownTitle);
  set('#celebrationTitle', copy.celebrationTitle || 'Prepárate para celebrar');
  set('#agendaTitle', copy.agendaTitle || 'Agenda');
  set('#galleryTitle', copy.galleryTitle || 'Momentos para recordar');
  set('#giftsTitle', copy.giftsTitle || 'Regalos');
  set('#closingTitle', copy.closingTitle || 'Gracias por acompañarme');
  set('.final-highlight', copy.finalHighlight || '¡Nos vemos en la fiesta!');
  set('.event-details-section > p:not(.event-intro)', copy.eventDetails);
  set('.event-intro', copy.introduction || `Acompáñame a celebrar el cumpleaños de ${name}.`);
  set('#dressCodeTitle', birthday.dressCode?.title || copy.dressCodeTitle || 'Código de vestimenta');
  set('#dressCodeDescription', birthday.dressCode?.description || '');
  set('#rsvpTitle', copy.rsvpTitle || 'Confirma tu asistencia');
  set('#rsvpMessage', birthday.rsvp?.deadline
    ? `Confirma tu asistencia antes del ${birthday.rsvp.deadline}. ¡Te esperamos!`
    : (birthday.rsvp?.message || `Confirma tu asistencia y acompáñame a celebrar a ${name}.`));
  set('#giftsMessage', birthday.gifts?.message || '');
  set('.closing-copy', copy.closing);

  const eventCards = [...document.querySelectorAll('.event-large-card')];
  if (eventCards[0]) {
    setElement(eventCards[0].querySelector('h3'), event.shortDisplay);
    setElement(eventCards[0].querySelector('.event-label'), labels.date || 'Fecha');
    eventCards[0].hidden = !event.shortDisplay;
  }
  locations.slice(0, eventCards.length - 1).forEach((location, index) => {
    const card = eventCards[index + 1];
    const content = card?.querySelector('.event-large-content');
    if (!card || !content) return;
    setElement(content.querySelector('.event-label'), location.label || labels.location || 'Lugar de la celebración');
    setElement(content.querySelector('h3'), location.name);
    setElement(content.querySelector('.event-time'), location.time ? `Hora: ${normalizeTime(location.time)}` : '');
    setElement(content.querySelector('.event-address'), location.address);
    card.hidden = !location.name;
  });
  for (let index = locations.length + 1; index < eventCards.length; index += 1) eventCards[index].hidden = true;

  const imageGrid = byId('galleryGrid');
  const gallerySection = document.querySelector('[data-section="gallery"]');
  if (imageGrid) {
    const syncGallery = () => {
      const count = imageGrid.querySelectorAll('.gallery-card:not([hidden])').length;
      imageGrid.dataset.count = String(count);
      if (gallerySection) gallerySection.hidden = count === 0;
    };
    (media.gallery || []).forEach((photo) => {
      const figure = document.createElement('figure');
      figure.className = 'photo-card gallery-card';
      const image = document.createElement('img');
      image.src = photo.src;
      image.alt = photo.alt || `Imagen de la celebración de ${name}`;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.width = 1100;
      image.height = 820;
      image.style.objectPosition = photo.position || 'center center';
      image.addEventListener('error', () => { figure.hidden = true; syncGallery(); }, { once: true });
      figure.append(image);
      imageGrid.append(figure);
    });
    syncGallery();
  }

  const celebrationItems = byId('celebrationItems');
  const celebrationSection = document.querySelector('[data-section="celebration"]');
  if (celebrationItems && Array.isArray(copy.celebration)) {
    copy.celebration.slice(0, 3).forEach((item, index) => {
      const card = document.createElement('article');
      card.className = 'celebration-card';
      const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      icon.setAttribute('viewBox', '0 0 48 48');
      icon.setAttribute('aria-hidden', 'true');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', ['M24 5v9m0 20v9M5 24h9m20 0h9M11 11l6 6m14 14 6 6m0-26-6 6M17 31l-6 6', 'M8 15h32v25H8zM5 11h38v7H5zM24 11v29M24 11c-10 0-15-1-15-5s7-4 15 5Zm0 0c10 0 15-1 15-5s-7-4-15 5Z', 'M8 20h32M12 20v21h24V20M24 20v21M7 13h34v7H7zM24 13c-8 0-12-1-12-5s6-3 12 5Zm0 0c8 0 12-1 12-5s-6-3-12 5Z'][index] || 'M24 5v9m0 20v9M5 24h9m20 0h9M11 11l6 6m14 14 6 6m0-26-6 6M17 31l-6 6');
      icon.append(path);
      const title = document.createElement('h3');
      title.textContent = item.title || '';
      const description = document.createElement('p');
      description.textContent = item.text || '';
      card.append(icon, title, description);
      celebrationItems.append(card);
    });
  }
  if (celebrationSection) celebrationSection.hidden = !(copy.celebration || []).length;

  const agendaItems = byId('agendaItems');
  const agendaSection = document.querySelector('[data-section="agenda"]');
  if (agendaItems) (event.agenda || []).slice(0, 12).forEach((item) => {
    const row = document.createElement('li');
    row.className = 'agenda-item';
    const time = document.createElement('time');
    time.textContent = item.time || '';
    const details = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = item.title || '';
    const description = document.createElement('p');
    description.textContent = item.description || '';
    details.append(title, description);
    row.append(time, details);
    agendaItems.append(row);
  });
  if (agendaSection) agendaSection.hidden = !(event.agenda || []).length;

  const dressColors = byId('dressColors');
  if (dressColors) (birthday.dressCode?.reservedColors || []).forEach((entry) => {
    const item = document.createElement('li');
    const swatch = document.createElement('span');
    swatch.className = 'dress-color-swatch';
    swatch.style.backgroundColor = entry.color;
    swatch.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.textContent = entry.name;
    item.append(swatch, label);
    dressColors.append(item);
  });
  const dressSection = document.querySelector('[data-section="dressCode"]');
  if (dressSection) dressSection.hidden = !(birthday.dressCode?.description || '').trim() && !(birthday.dressCode?.reservedColors || []).length;

  const bank = birthday.gifts?.bank;
  const giftValues = {
    bank: isPlainObject(bank) ? bank.name : '',
    accountHolder: isPlainObject(bank) ? bank.accountHolder : '',
    account: isPlainObject(bank) ? [bank.accountType, bank.account].filter(Boolean).join(' · ') : ''
  };
  document.querySelectorAll('[data-gift-value]').forEach((node) => {
    const field = node.dataset.giftValue;
    const value = giftValues[field] || '';
    setElement(node, value);
    const row = node.closest('.bank-row');
    if (row) row.hidden = !value;
  });
  const giftsSection = document.querySelector('[data-section="gifts"]');
  const hasBankData = Object.values(giftValues).some(Boolean);
  const giftMethods = byId('giftMethods');
  if (giftMethods) (birthday.gifts?.methods || []).forEach((method) => {
    const article = document.createElement('article');
    article.className = 'gift-method';
    const heading = document.createElement('h3');
    heading.textContent = method.title;
    const description = document.createElement('p');
    description.textContent = method.description;
    article.append(heading, description);
    giftMethods.append(article);
  });
  if (giftsSection) giftsSection.hidden = !(birthday.gifts?.message || '').trim() && !(birthday.gifts?.methods || []).length && !hasBankData;
  const bankDisclosure = document.querySelector('.bank-disclosure');
  if (bankDisclosure) bankDisclosure.hidden = !sections.bank || !sections.gifts || !hasBankData || birthday.runtime?.isDemo;

  const closingImageSection = document.querySelector('[data-section="closingImage"]');
  const closingImage = closingImageSection?.querySelector('img');
  if (closingImage) {
    if (media.closing) {
      closingImage.src = media.closing;
      closingImage.alt = media.closingAlt || `Cierre de la invitación de ${name}`;
      closingImage.addEventListener('error', () => { closingImageSection.hidden = true; }, { once: true });
    } else closingImageSection.hidden = true;
  }
  const brand = document.querySelector('.template-brand img');
  if (brand && media.brand) {
    brand.src = media.brand;
    brand.addEventListener('error', () => { brand.hidden = true; }, { once: true });
  } else if (brand) brand.hidden = true;

  const audio = byId('birthdayAudio');
  const audioSource = audio?.querySelector('source');
  const musicButton = byId('musicButton');
  if (audio && audioSource && media.music) {
    audioSource.src = media.music;
    audioSource.type = media.music.toLowerCase().endsWith('.wav') ? 'audio/wav' : 'audio/mpeg';
  }
  else if (audio && audioSource) {
    audioSource.removeAttribute('src');
    audio.load();
    if (musicButton) musicButton.hidden = true;
  }
  if (musicButton) musicButton.setAttribute('aria-label', labels.musicPlay || 'Reproducir música');

  const mapButton = byId('openMapModal');
  const validCoordinates = Number.isFinite(birthday.map?.latitude) && Number.isFinite(birthday.map?.longitude);
  if (mapButton) {
    mapButton.hidden = !validCoordinates && !birthday.map?.mapsUrl && !birthday.map?.addressText;
    mapButton.textContent = birthday.map?.addressText ? `${labels.map || 'Ver ubicación'} · ${birthday.map.addressText}` : (labels.map || 'Ver ubicación');
  }
  set('#openGoogleMaps', labels.mapsOpen || 'Abrir en Google Maps');
  set('#calendarLink', labels.calendar || 'Agregar fecha al calendario');
  set('#whatsappLink', labels.whatsapp || 'Confirmar por WhatsApp');
  const mapsOpenLink = byId('openGoogleMaps');
  if (mapsOpenLink && birthday.map?.mapsUrl) mapsOpenLink.href = birthday.map.mapsUrl;

  document.querySelectorAll('[data-section]').forEach((section) => {
    if (sections[section.dataset.section] === false) section.hidden = true;
  });
  document.querySelectorAll('.section-divider').forEach((divider) => {
    if (divider.previousElementSibling?.hidden || divider.nextElementSibling?.hidden) divider.hidden = true;
  });
  document.getElementById('openingScreen')?.classList.add('is-ready');
  document.documentElement.classList.remove('opening-pending');
  if (window.openingReadyFallback) window.clearTimeout(window.openingReadyFallback);

  function isPlainObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }
})();
