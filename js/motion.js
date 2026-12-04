(function () {
  const content = document.querySelector('.content');
  if (!content) return;

  const root = document.documentElement;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const settings = window.BIRTHDAY?.motion || {};
  const globallyEnabled = settings.enabled !== false && settings.intensity !== 'off';
  const sections = [...content.querySelectorAll(':scope > .hero, :scope > .section, :scope > .quote, :scope > .section-divider')];
  const opening = document.getElementById('openingScreen');

  function configure(section, key) {
    const local = { ...settings, ...settings.sectionOverrides?.[key] };
    const speed = Number.isFinite(local.speed) ? Math.min(2, Math.max(0.5, local.speed)) : 1;
    const enabled = globallyEnabled && local.enabled !== false && local.intensity !== 'off';
    const intensity = local.intensity === 'subtle' ? 'subtle' : 'cinematic';
    const distance = intensity === 'subtle' ? 8 : 18;
    const time = (intensity === 'subtle' ? 0.8 : 1) / speed;
    section.dataset.motion = enabled ? intensity : 'off';
    section.dataset.photoEffect = ['zoom', 'none'].includes(local.photoEffect) ? local.photoEffect : 'reveal';
    section.toggleAttribute('data-icon-loops-off', local.iconLoops === false);
    section.style.setProperty('--motion-time', time);
    section.style.setProperty('--enter-distance', `${distance}px`);
    return time;
  }

  const openingTime = opening ? configure(opening, 'opening') : 1;
  sections.forEach((section) => {
    const key = section.dataset.section || (section.classList.contains('section-divider') ? 'divider' : section.classList[0]);
    configure(section, key);
  });

  const entered = new Set();
  const pending = new Set();
  const visibleTargets = new Set();
  let observer;
  let started = false;

  function finishEntry(target, animate) {
    pending.delete(target);
    target.dataset.reveal = animate ? 'entered' : 'static';
    if (animate) entered.add(target);
    if (!visibleTargets.has(target)) observer?.unobserve(target);
  }

  function syncPreferences() {
    root.classList.toggle('motion-paused', document.hidden);
    if (!preference.matches) return;
    pending.forEach((target) => finishEntry(target, false));
    entered.forEach((target) => { target.dataset.reveal = 'static'; });
    entered.clear();
  }

  function start() {
    if (started) return;
    started = true;
    if (!globallyEnabled) return;
    const hero = content.querySelector('.hero');
    if (hero && hero.dataset.motion !== 'off') finishEntry(hero, !preference.matches && !document.hidden);
    if (!('IntersectionObserver' in window)) return;

    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const target = entry.target;
        if (visibleTargets.has(target)) {
          target.toggleAttribute('data-in-view', entry.isIntersecting);
          if (entry.isIntersecting && target.hasAttribute('data-icon-loop')) target.setAttribute('data-loop-started', '');
        }
        if (entry.isIntersecting && pending.has(target)) {
          finishEntry(target, !preference.matches && !document.hidden);
        }
      });
    }, { root: content, threshold: 0 });

    const enabled = (target) => !target.closest('[hidden], [data-motion="off"]');
    content.querySelectorAll('[data-icon-loop], .countdown-section').forEach((target, index) => {
      if (!enabled(target) || (target.hasAttribute('data-icon-loop') && target.closest('[data-icon-loops-off]'))) return;
      visibleTargets.add(target);
      target.style.setProperty('--loop-delay', `${0.3 + (index % 5) * 0.26}s`);
      observer.observe(target);
    });
    if (!preference.matches) {
      const entryTargets = [...sections, ...content.querySelectorAll('.agenda-item, .gallery-card')];
      entryTargets.forEach((target) => {
        if (target === hero || !enabled(target)) return;
        if (target.classList.contains('gallery-card') && target.closest('[data-photo-effect="none"]')) return;
        pending.add(target);
        target.dataset.reveal = 'pending';
        observer.observe(target);
      });
    }
  }

  content.addEventListener('focusin', (event) => {
    let target = event.target;
    while (target && target !== content) {
      if (pending.has(target)) finishEntry(target, false);
      target = target.parentElement;
    }
  });
  preference.addEventListener('change', syncPreferences);
  document.addEventListener('visibilitychange', syncPreferences);
  syncPreferences();

  window.BirthdayMotion = {
    start,
    openingDuration: () => preference.matches || opening?.dataset.motion === 'off' ? 0 : 790 * openingTime,
    animateDigit(digit, section) {
      if (preference.matches || document.hidden || !section?.hasAttribute('data-in-view')) return;
      const time = Number(section.style.getPropertyValue('--motion-time')) || 1;
      digit.animate?.([
        { opacity: 0.45, transform: 'translateY(0.3em)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 250 * time, easing: 'ease-out' });
    }
  };
})();
