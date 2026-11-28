(function () {
  const config = window.BIRTHDAY?.map || {};
  const openButton = document.getElementById('openMapModal');
  const closeButton = document.getElementById('closeMapModal');
  const modal = document.getElementById('mapModal');
  const iframe = document.getElementById('mapIframe');
  const mapsLink = document.getElementById('openGoogleMaps');
  const validCoordinates = Number.isFinite(config.latitude) && Number.isFinite(config.longitude);
  const addressText = typeof config.addressText === 'string' ? config.addressText.trim() : '';
  if (!mapsLink) {
    if (openButton) openButton.hidden = true;
    return;
  }
  if (config.mapsUrl) mapsLink.href = config.mapsUrl;
  if (!validCoordinates && !addressText) {
    if (openButton && config.mapsUrl) openButton.addEventListener('click', () => window.open(config.mapsUrl, '_blank', 'noopener,noreferrer'));
    else if (openButton) openButton.hidden = true;
    return;
  }
  if (!modal || !iframe) {
    if (openButton) openButton.hidden = true;
    return;
  }
  let previousFocus;
  function show() {
    previousFocus = document.activeElement;
    const query = validCoordinates ? `${config.latitude},${config.longitude}` : addressText;
    iframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${config.zoom}&output=embed`;
    mapsLink.href = config.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeButton?.focus();
  }
  function hide() {
    const focusTarget = previousFocus && previousFocus !== document.body ? previousFocus : openButton;
    closeButton?.blur();
    modal.classList.remove('show');
    document.body.style.overflow = '';
    focusTarget?.focus();
    modal.setAttribute('aria-hidden', 'true');
  }
  if (openButton) openButton.addEventListener('click', show);
  if (closeButton) closeButton.addEventListener('click', hide);
  modal.addEventListener('click', (event) => { if (event.target === modal) hide(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') hide(); });
  modal.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const focusable = [...modal.querySelectorAll('button:not([disabled]), a[href], iframe, [tabindex]:not([tabindex="-1"])')];
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
})();
