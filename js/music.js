(function () {
  const config = window.BIRTHDAY?.media || {};
  const labels = window.BIRTHDAY?.labels || {};
  const audio = document.getElementById('birthdayAudio');
  const button = document.getElementById('musicButton');
  if (!audio || !config.music) return;

  audio.volume = config.musicVolume;
  audio.loop = config.musicLoop;

  function syncButton() {
    if (!button) return;
    const paused = audio.paused || audio.ended || Boolean(audio.error);
    button.classList.toggle('is-paused', paused);
    button.setAttribute('aria-label', paused
      ? (labels.musicPlay || 'Reproducir música')
      : (labels.musicPause || 'Pausar música'));
  }

  function play() {
    if (audio.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) audio.load();
    audio.play().catch(syncButton);
  }

  function toggle() {
    if (audio.paused || audio.ended) play();
    else audio.pause();
  }

  ['playing', 'pause', 'ended', 'emptied'].forEach((event) => audio.addEventListener(event, syncButton));
  audio.addEventListener('error', () => {
    syncButton();
    if (!button) return;
    button.disabled = true;
    button.setAttribute('aria-label', 'Música no disponible');
    button.title = 'No se pudo cargar el archivo de música.';
  });
  if (button) {
    syncButton();
    button.addEventListener('click', toggle);
    button.hidden = false;
  }
  window.BirthdayMusic = { play, toggle };
})();
