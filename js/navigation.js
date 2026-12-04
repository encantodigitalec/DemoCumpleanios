(function () {
  const opening = document.getElementById('openingScreen');
  const button = document.getElementById('openInvitation');
  const invitation = document.getElementById('invitationWrapper');
  const content = document.querySelector('.content');
  const motion = window.BirthdayMotion;
  if (!opening || !button || !invitation) {
    motion?.start();
    return;
  }

  function resetScroll() {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    content?.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }

  function showInvitation() {
    resetScroll();
    opening.classList.add('hide');
    opening.inert = true;
    invitation.classList.replace('awaiting-opening', 'show');
    invitation.inert = false;
    invitation.removeAttribute('aria-hidden');
    motion?.start();
    invitation.querySelector('.hero h1')?.focus({ preventScroll: true });
  }

  button.addEventListener('click', () => {
    if (button.disabled) return;
    button.disabled = true;
    window.BirthdayMusic?.play();
    const duration = motion?.openingDuration() ?? (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 790);
    if (duration === 0) {
      opening.hidden = true;
      showInvitation();
      return;
    }
    opening.classList.add('open-envelope');
    window.setTimeout(showInvitation, duration);
  });

  const scrollCue = content?.querySelector('.scroll-cue');
  content?.addEventListener('scroll', () => {
    scrollCue?.classList.toggle('is-hidden', content.scrollTop > 48);
  }, { passive: true });

  invitation.inert = true;
  invitation.setAttribute('aria-hidden', 'true');
  invitation.classList.add('awaiting-opening');
  opening.hidden = false;
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted && invitation.inert) resetScroll();
  });
})();
