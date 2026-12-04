(function () {
  const source = window.BIRTHDAY_CONFIG;
  if (!source || !source.base || typeof source.base !== 'object') {
    throw new Error('Falta config/birthday.js o su configuración base.');
  }

  const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
  function clone(value) {
    if (Array.isArray(value)) return value.map(clone);
    if (!isObject(value)) return value;
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, clone(item)]));
  }
  function merge(base, override) {
    if (!isObject(base) || !isObject(override)) return clone(override);
    const result = clone(base);
    Object.entries(override).forEach(([key, value]) => {
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') return;
      result[key] = isObject(value) && isObject(result[key]) ? merge(result[key], value) : clone(value);
    });
    return result;
  }
  function safeAsset(value) {
    if (typeof value !== 'string' || !value.trim()) return '';
    const path = value.trim().replace(/^\.\//, '');
    if (!path.startsWith('assets/') || path.includes('\\') || path.split('/').some((part) => !part || part === '.' || part === '..')) return '';
    if (!/^[A-Za-z0-9._/-]+$/.test(path)) return '';
    return path;
  }
  function safeObjectPosition(value) {
    const position = typeof value === 'string' ? value.trim() : '';
    return /^(?:(?:left|center|right|top|bottom)|(?:(?:100|\d{1,2})%))(?:\s+(?:left|center|right|top|bottom|(?:(?:100|\d{1,2})%)))?$/.test(position) ? position : 'center center';
  }
  function hasExplicitZone(value) {
    return typeof value === 'string' && /T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})$/i.test(value) && Number.isFinite(Date.parse(value));
  }
  function safeMapsUrl(value) {
    if (typeof value !== 'string' || !value.trim()) return '';
    try {
      const url = new URL(value, window.location.href);
      const allowedHosts = new Set(['maps.google.com', 'www.google.com', 'google.com', 'maps.app.goo.gl']);
      return url.protocol === 'https:' && allowedHosts.has(url.hostname) ? url.href : '';
    } catch (_) {
      return '';
    }
  }
  function hexColor(value, fallback) {
    return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value) ? value.toUpperCase() : fallback;
  }
  function rgb(hex) {
    return hex.slice(1).match(/.{2}/g).map((part) => parseInt(part, 16));
  }
  function luminance(hex) {
    return rgb(hex).map((channel) => channel / 255).map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
      .reduce((total, channel, index) => total + channel * [0.2126, 0.7152, 0.0722][index], 0);
  }
  function contrast(first, second) {
    const values = [luminance(first), luminance(second)].sort((a, b) => b - a);
    return (values[0] + 0.05) / (values[1] + 0.05);
  }
  function rgba(hex, alpha) {
    return `rgba(${rgb(hex).join(', ')}, ${alpha})`;
  }
  function mix(first, second, amount) {
    const a = rgb(first);
    const b = rgb(second);
    return `#${a.map((channel, index) => Math.round(channel * (1 - amount) + b[index] * amount).toString(16).padStart(2, '0')).join('')}`.toUpperCase();
  }
  function setTheme(theme) {
    const root = document.documentElement;
    const primary = hexColor(theme.primary, '#16756F');
    const secondary = hexColor(theme.secondary, '#F2D47C');
    const background = hexColor(theme.background, '#F7F5F2');
    const surface = hexColor(theme.surface, '#FFFFFF');
    const text = hexColor(theme.text, '#292929');
    let textSecondary = hexColor(theme.textSecondary, '#6F6B67');
    if (contrast(textSecondary, background) < 4.5) textSecondary = '#625D58';
    let buttonText = hexColor(theme.buttonText, '#FFFFFF');
    if (contrast(buttonText, primary) < 4.5) buttonText = contrast('#FFFFFF', primary) >= contrast('#292929', primary) ? '#FFFFFF' : '#292929';
    const [pr, pg, pb] = rgb(primary);
    const [sr, sg, sb] = rgb(secondary);
    const [br, bg, bb] = rgb(background);
    const [tr, tg, tb] = rgb(text);
    const headingFont = ['DM Sans', 'Montserrat', 'Cormorant Garamond'].includes(theme.fontHeading) ? theme.fontHeading : 'DM Sans';
    const bodyFont = ['DM Sans', 'Montserrat'].includes(theme.fontBody) ? theme.fontBody : 'DM Sans';
    const radius = { soft: '1.25rem', rounded: '1.75rem', editorial: '0.5rem' }[theme.radiusStyle] || '1.25rem';
    const variables = {
      '--color-fondo': background,
      '--color-fondo-rgb': `${br}, ${bg}, ${bb}`,
      '--color-fondo-2': mix(background, secondary, 0.14),
      '--color-fondo-2-rgb': `${br}, ${bg}, ${bb}`,
      '--color-tarjeta-solida': surface,
      '--color-tarjeta-solida-rgb': rgb(surface).join(', '),
      '--color-tarjeta': rgba(surface, 0.9),
      '--color-texto-suave': textSecondary,
      '--color-borde': rgba(primary, 0.18),
      '--color-borde-rgb': `${pr}, ${pg}, ${pb}`,
      '--color-principal': primary,
      '--color-principal-rgb': `${pr}, ${pg}, ${pb}`,
      '--color-secundario': secondary,
      '--color-secundario-rgb': `${sr}, ${sg}, ${sb}`,
      '--color-acento': secondary,
      '--color-acento-rgb': `${sr}, ${sg}, ${sb}`,
      '--color-texto': text,
      '--color-texto-rgb': `${tr}, ${tg}, ${tb}`,
      '--color-blanco': '#FFFFFF',
      '--boton-sobre-fondo': primary,
      '--boton-sobre-fondo-2': secondary,
      '--boton-sobre-sombra': `0 14px 26px ${rgba(primary, 0.28)}`,
      '--boton-general-fondo': primary,
      '--boton-general-fondo-2': primary,
      '--boton-general-hover': mix(primary, '#000000', 0.18),
      '--boton-general-texto': buttonText,
      '--boton-general-sombra': `0 14px 28px ${rgba(primary, 0.22)}`,
      '--boton-secundario-fondo': rgba(surface, 0.86),
      '--boton-secundario-texto': primary,
      '--boton-secundario-borde': rgba(primary, 0.24),
      '--sobre-carta': surface,
      '--sobre-cuerpo': mix(surface, secondary, 0.22),
      '--sobre-cuerpo-oscuro': mix(surface, secondary, 0.44),
      '--sobre-solapa': mix(surface, secondary, 0.58),
      '--sobre-solapa-oscura': mix(secondary, primary, 0.7),
      '--sobre-sello': primary,
      '--font-heading': `"${headingFont}"`,
      '--font-body': `"${bodyFont}"`,
      '--font-script': `"${headingFont}"`,
      '--radius': radius
    };
    Object.entries(variables).forEach(([key, value]) => root.style.setProperty(key, value));
    root.dataset.mode = String(theme.mode || 'modern');
    root.dataset.decoration = ['geometry', 'florals', 'balloons', 'stars', 'sparkles', 'confetti'].includes(theme.decoration) ? theme.decoration : 'confetti';
  }

  const presets = isObject(source.presets) ? source.presets : {};
  const requestedDemos = new URLSearchParams(window.location.search).getAll('demo')
    .map((value) => value === '15anios' ? '15anos' : value);
  const validDemo = source.demoEnabled === true
    ? requestedDemos.find((value) => Object.prototype.hasOwnProperty.call(presets, value)) || ''
    : '';
  const selectedPreset = validDemo ? presets[validDemo] : null;
  const resolved = merge(source.base, isObject(selectedPreset) ? selectedPreset : {});

  if (!isObject(resolved.celebrant)) resolved.celebrant = {};
  resolved.celebrant.name = typeof resolved.celebrant.name === 'string' && resolved.celebrant.name.trim() ? resolved.celebrant.name.trim().slice(0, 80) : 'Nombre';
  resolved.celebrant.age = Number.isInteger(resolved.celebrant.age) && resolved.celebrant.age >= 0 && resolved.celebrant.age <= 125 ? resolved.celebrant.age : null;
  resolved.celebrant.showAge = resolved.celebrant.showAge === true;
  ['copy', 'labels', 'event', 'map', 'media', 'theme', 'sections', 'dressCode', 'gifts', 'rsvp'].forEach((key) => {
    if (!isObject(resolved[key])) resolved[key] = {};
  });
  const stringFields = (object, fields, limit = 500) => fields.forEach((key) => {
    object[key] = typeof object[key] === 'string' ? object[key].slice(0, limit) : '';
  });
  stringFields(resolved.copy, ['hostVoice', 'openingTitle', 'invitationTitle', 'eventTitle', 'invitationMessage', 'messageTitle', 'message', 'eventDetails', 'countdownTitle', 'countdownStarted', 'countdownOngoing', 'countdownFinished', 'countdownFinishedTitle', 'celebrationTitle', 'agendaTitle', 'closingTitle', 'closing', 'finalHighlight', 'dressCodeTitle', 'rsvpTitle', 'giftsTitle', 'galleryTitle']);
  resolved.copy.hostVoice = ['celebrant', 'family'].includes(resolved.copy.hostVoice) ? resolved.copy.hostVoice : 'celebrant';
  stringFields(resolved.labels, ['invitationTitle', 'date', 'location', 'openInvitation', 'openingHelp', 'mapsOpen', 'calendar', 'whatsapp', 'musicPlay', 'musicPause', 'map']);
  stringFields(resolved.event, ['weekday', 'display', 'shortDisplay']);
  stringFields(resolved.map, ['addressText']);
  stringFields(resolved.dressCode, ['title', 'description']);
  stringFields(resolved.gifts, ['message']);
  stringFields(resolved.rsvp, ['deadline', 'message']);
  resolved.media.hero = safeAsset(resolved.media.hero);
  resolved.media.closing = safeAsset(resolved.media.closing);
  resolved.media.music = safeAsset(resolved.media.music);
  resolved.media.brand = safeAsset(resolved.media.brand);
  stringFields(resolved.media, ['heroAlt', 'closingAlt']);
  resolved.media.heroPosition = safeObjectPosition(resolved.media.heroPosition);
  resolved.media.musicVolume = Number.isFinite(resolved.media.musicVolume) ? Math.min(1, Math.max(0, resolved.media.musicVolume)) : 0.4;
  resolved.media.musicLoop = typeof resolved.media.musicLoop === 'boolean' ? resolved.media.musicLoop : true;
  resolved.media.gallery = Array.isArray(resolved.media.gallery) ? resolved.media.gallery.slice(0, 4).map((item) => {
    const photo = typeof item === 'string' ? { src: item, alt: '' } : isObject(item) ? item : {};
    return { src: safeAsset(photo.src), alt: typeof photo.alt === 'string' ? photo.alt.slice(0, 180) : '', position: safeObjectPosition(photo.position) };
  }).filter((item) => item.src) : [];
  resolved.event.start = hasExplicitZone(resolved.event.start) ? resolved.event.start : '';
  resolved.event.end = hasExplicitZone(resolved.event.end) && Date.parse(resolved.event.end) > Date.parse(resolved.event.start) ? resolved.event.end : null;
  resolved.event.timezone = typeof resolved.event.timezone === 'string' ? resolved.event.timezone : 'America/Guayaquil';
  try { new Intl.DateTimeFormat('es', { timeZone: resolved.event.timezone }); } catch (_) { resolved.event.timezone = 'America/Guayaquil'; }
  resolved.event.locations = Array.isArray(resolved.event.locations) ? resolved.event.locations.slice(0, 2).filter(isObject).map((location) => ({
    label: typeof location.label === 'string' ? location.label.slice(0, 60) : '',
    name: typeof location.name === 'string' ? location.name.slice(0, 120) : '',
    time: typeof location.time === 'string' ? location.time.slice(0, 30) : '',
    address: typeof location.address === 'string' ? location.address.slice(0, 240) : ''
  })) : [];
  resolved.event.agenda = Array.isArray(resolved.event.agenda) ? resolved.event.agenda.slice(0, 12).filter(isObject).map((item) => ({
    time: typeof item.time === 'string' ? item.time.slice(0, 30) : '',
    title: typeof item.title === 'string' ? item.title.slice(0, 100) : '',
    description: typeof item.description === 'string' ? item.description.slice(0, 240) : '',
    icon: typeof item.icon === 'string' ? item.icon.slice(0, 24) : ''
  })) : [];
  resolved.map.latitude = Number.isFinite(resolved.map.latitude) && Math.abs(resolved.map.latitude) <= 90 ? resolved.map.latitude : null;
  resolved.map.longitude = Number.isFinite(resolved.map.longitude) && Math.abs(resolved.map.longitude) <= 180 ? resolved.map.longitude : null;
  resolved.map.zoom = Number.isFinite(resolved.map.zoom) ? Math.min(20, Math.max(1, resolved.map.zoom)) : 15;
  resolved.map.mapsUrl = safeMapsUrl(resolved.map.mapsUrl);
  if (!resolved.map.addressText.trim()) {
    const mappedLocation = resolved.event.locations.find((location) => location.address.trim());
    if (mappedLocation) resolved.map.addressText = mappedLocation.address.trim();
  }
  const phone = String(resolved.rsvp.phone || '').replace(/\D/g, '');
  resolved.rsvp.phone = /^\d{8,15}$/.test(phone) ? phone : '';
  resolved.rsvp.demoMode = Boolean(source.demoEnabled === true && (resolved.rsvp.demoMode || validDemo));
  if (!Array.isArray(resolved.dressCode.reservedColors)) resolved.dressCode.reservedColors = [];
  resolved.dressCode.reservedColors = resolved.dressCode.reservedColors.slice(0, 6).map((entry) => {
    const color = typeof entry === 'string' ? entry : isObject(entry) ? entry.color : '';
    const name = typeof entry === 'string' ? entry : isObject(entry) && typeof entry.name === 'string' ? entry.name.slice(0, 60) : '';
    return typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color) ? { color: color.toUpperCase(), name: name || color.toUpperCase() } : null;
  }).filter(Boolean);
  if (!Array.isArray(resolved.gifts.methods)) resolved.gifts.methods = [];
  resolved.gifts.methods = resolved.gifts.methods.slice(0, 6).filter(isObject).map((method) => ({
    type: ['envelope', 'transfer', 'other'].includes(method.type) ? method.type : 'other',
    title: typeof method.title === 'string' ? method.title.slice(0, 80) : '',
    description: typeof method.description === 'string' ? method.description.slice(0, 240) : ''
  }));
  if (!isObject(resolved.gifts.bank)) resolved.gifts.bank = null;
  else {
    stringFields(resolved.gifts.bank, ['name', 'accountHolder', 'accountType', 'account'], 120);
    if (!Object.values(resolved.gifts.bank).some(Boolean)) resolved.gifts.bank = null;
  }
  if (source.demoEnabled === true) {
    resolved.gifts.bank = null;
    resolved.gifts.message = '';
    resolved.gifts.methods = [];
  }
  Object.entries(resolved.sections).forEach(([key, value]) => {
    if (typeof value !== 'boolean') resolved.sections[key] = source.base.sections?.[key] === true;
  });
  if (!isObject(resolved.theme)) resolved.theme = {};
  setTheme(resolved.theme);
  resolved.runtime = { demoEnabled: source.demoEnabled === true, isDemo: source.demoEnabled === true, demoId: validDemo || null };
  window.BIRTHDAY = resolved;
})();
