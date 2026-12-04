(function () {
  const artwork = {
    cake: `<path d="M20 80h60M25 80V57h50v23M33 57V39h34v18M25 66c9 8 17-4 25 0s17 8 25 0M33 46c7 6 12-3 17 0s11 6 17 0M42 39v-9m16 9v-9"/>
      <g class="cake-flame"><path d="M42 28c-7-3-3-8 0-12 3 4 7 9 0 12Z"/></g>
      <g class="cake-flame"><path d="M58 28c-7-3-3-8 0-12 3 4 7 9 0 12Z"/></g>`,
    calendar: `<rect x="12" y="22" width="76" height="62" rx="6"/>
      <path d="M25 54h9m12 0h9m12 0h8M25 68h9m12 0h9"/>
      <g class="calendar-page"><path d="M12 36h76v29L73 81H18a6 6 0 0 1-6-6Z"/>
        <path d="M25 54h9m12 0h9m12 0h8M25 68h9m12 0h9M73 81V65h15"/></g>
      <path d="M31 15v14m38-14v14"/>`,
    clock: `<circle cx="50" cy="50" r="34"/>
      <path d="M50 24v5m0 42v5M24 50h5m42 0h5M50 50l-11 8"/>
      <g class="clock-hand"><path d="M50 34v16"/></g><circle cx="50" cy="50" r="2"/>`,
    location: `<ellipse class="pin-shadow" cx="50" cy="89" rx="20" ry="4"/>
      <g class="location-pin"><path d="M79 44c0 19-29 40-29 40S21 63 21 44a29 29 0 0 1 58 0Z"/><circle cx="50" cy="44" r="10"/></g>`,
    camera: `<path d="M14 37h18l6-10h24l6 10h18v39H14zM21 37v-5h9m44 14h6"/>
      <circle cx="50" cy="56" r="15"/>
      <g class="camera-lens"><circle cx="50" cy="56" r="9"/><path d="m44 51 8 2 2 8m-8-1 2-7 7-1"/></g>`,
    music: `<path d="M41 69V32l31-7v36m-31 8c0 5-5 9-11 9s-11-3-11-7 5-8 11-8c6-1 11 1 11 6zm31-8c0 5-5 9-11 9s-11-3-11-7 5-8 11-8c6-1 11 1 11 6zM41 42l31-7"/>
      <g class="music-note"><path d="M24 49V21l9 3m-9 25c0 3-3 5-7 5s-6-2-6-4 3-5 7-5 6 1 6 4zM85 45V16l7 4m-7 25c0 3-3 5-7 5s-6-2-6-4 3-5 7-5 6 1 6 4z"/></g>`,
    gift: `<path d="M19 45v37h62V45M44 45v37m12-37v37"/>
      <g class="gift-lid"><path d="M14 34h72v12H14zM44 34v12m12-12v12"/>
        <path d="M50 34c-14 0-28-3-28-11 0-9 15-7 28 11zm0 0c14 0 28-3 28-11 0-9-15-7-28 11Z"/></g>`,
    envelope: `<path d="M15 40h70v40H15zM15 80l22-20m48 20L63 60"/>
      <path d="M33 40V23h34v17M41 30h18M41 35h12"/>
      <g class="rsvp-flap"><path d="M15 40 50 64l35-24"/></g>`,
    confetti: `<path d="m39 40-21 42 45-19Z M33 52l14 18m-20-7 8 12"/>
      <g class="party-confetti"><path d="M61 40q13-12 12-26M71 53q7-7 17-6M50 32l1-9m32 10 4-7m-3 33 5 4m-31-44-4-4m18 50 4 3"/></g>`,
    dinner: `<circle cx="50" cy="50" r="18"/><circle cx="50" cy="50" r="12"/>
      <g class="dinner-fork"><path d="M13 29v15a7 7 0 0 0 14 0V29m-7 0v41"/></g>
      <path d="M81 71V29c-6 3-9 9-9 18v7h9"/>`
  };

  function mount(host, icon) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'birthday-icon');
    svg.setAttribute('viewBox', host.classList.contains('hero-celebration-icon') ? '15 9 70 78' : '0 0 100 100');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    // Solo se inserta el dibujo del catálogo local.
    svg.innerHTML = artwork[Object.hasOwn(artwork, icon) ? icon : 'confetti'];
    host.setAttribute('data-icon-loop', '');
    host.append(svg);
  }

  const activityIcons = [
    [/\b(pastel|torta|velas?)\b/i, 'cake'],
    [/\b(fotos?|fotograf[ií]as?|retratos?)\b/i, 'camera'],
    [/\b(baile|vals|m[uú]sica)\b/i, 'music'],
    [/\b(regalos?|obsequios?)\b/i, 'gift'],
    [/\b(cena|comida|almuerzo)\b/i, 'dinner']
  ];

  function forActivity(host, item) {
    const matchingIcon = activityIcons.find(([pattern]) => pattern.test(item.title))?.[1];
    mount(host, Object.hasOwn(artwork, item.icon) ? item.icon : matchingIcon);
  }

  document.querySelectorAll('[data-birthday-icon]').forEach((host) => mount(host, host.dataset.birthdayIcon));
  window.BirthdayIllustrations = { forActivity };
})();
