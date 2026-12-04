(function () {
  const config = window.BIRTHDAY?.map || {};
  const openButton = document.getElementById('openMapModal');
  const closeButton = document.getElementById('closeMapModal');
  const modal = document.getElementById('mapModal');
  const iframe = document.getElementById('mapIframe');
  const mapsLink = document.getElementById('openGoogleMaps');
  const validCoordinates = Number.isFinite(config.latitude) && Number.isFinite(config.longitude);
  const addressText = typeof config.addressText === 'string' ? config.addressText.trim() : '';
  const query = validCoordinates ? `${config.latitude},${config.longitude}` : addressText;
  const mapsUrl = config.mapsUrl || (query ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}` : '');
  if (!openButton || !mapsUrl) return;
  openButton.href = mapsUrl;
  if (mapsLink) mapsLink.href = mapsUrl;
  if (!query || !modal || !iframe) return;
  openButton.setAttribute('aria-haspopup', 'dialog');
  let previousFocus;
  function show(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    previousFocus = document.activeElement;
    iframe.src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${config.zoom}&output=embed`;
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeButton?.focus();
  }
  function hide() {
    if (!modal.classList.contains('show')) return;
    const focusTarget = previousFocus && previousFocus !== document.body ? previousFocus : openButton;
    closeButton?.blur();
    modal.classList.remove('show');
    document.body.style.overflow = '';
    focusTarget?.focus();
    modal.setAttribute('aria-hidden', 'true');
  }
  openButton.addEventListener('click', show);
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
