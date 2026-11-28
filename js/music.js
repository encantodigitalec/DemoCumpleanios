(function () {
  const config = window.BIRTHDAY?.media || {};
  const labels = window.BIRTHDAY?.labels || {};
  const audio = document.getElementById('birthdayAudio');
  const button = document.getElementById('musicButton');
  if (!audio || !config.music) {
    if (button) button.hidden = true;
    return;
  }
  const volume = Number(config.musicVolume);
  audio.volume = Number.isFinite(volume) ? Math.min(1, Math.max(0, volume)) : 0.4;
  audio.loop = typeof config.musicLoop === 'boolean' ? config.musicLoop : true;
  if (button) {
    button.classList.add('is-paused');
    button.setAttribute('aria-label', labels.musicPlay || 'Reproducir música');
  }
  function play() {
    if (audio.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) audio.load();
    audio.play().then(() => {
      if (button) {
        button.classList.remove('is-paused');
        button.setAttribute('aria-label', labels.musicPause || 'Pausar música');
      }
    }).catch(() => {
      if (button) {
        button.classList.add('is-paused');
        button.setAttribute('aria-label', labels.musicPlay || 'Reproducir música');
      }
    });
  }
  function toggle() {
    if (audio.paused) {
      play();
    } else {
      audio.pause();
      if (button) {
        button.classList.add('is-paused');
        button.setAttribute('aria-label', labels.musicPlay || 'Reproducir música');
      }
    }
  }
  audio.addEventListener('error', () => {
    if (!button) return;
    button.disabled = true;
    button.classList.add('is-paused');
    button.setAttribute('aria-label', 'Música no disponible');
    button.title = 'No se pudo cargar el archivo de música.';
  });
  if (button) button.addEventListener('click', toggle);
  window.BirthdayMusic = { play, toggle };
})();
