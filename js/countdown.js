(function () {
  const birthday = window.BIRTHDAY || {};
  const copy = birthday.copy || {};
  const timestamp = birthday.event?.start ? new Date(birthday.event.start).getTime() : Number.NaN;
  const section = document.querySelector('.countdown-section');
  const heading = section?.querySelector('h2');
  const message = section?.querySelector('p');
  const countdown = document.getElementById('countdown');
  if (!Number.isFinite(timestamp)) {
    if (countdown) countdown.hidden = true;
    if (message) message.textContent = 'La fecha de la celebración aún no está configurada.';
    return;
  }
  const fields = {
    days: document.getElementById('days'), hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'), seconds: document.getElementById('seconds')
  };
  if (!fields.days || !fields.hours || !fields.minutes || !fields.seconds) return;
  if (message && copy.countdownOngoing) message.textContent = copy.countdownOngoing;
  let intervalId = 0;
  function showState(now) {
    if (countdown) countdown.hidden = true;
    if (heading) heading.textContent = now >= (birthday.event?.end ? new Date(birthday.event.end).getTime() : Number.POSITIVE_INFINITY)
      ? (copy.countdownFinishedTitle || 'La celebración terminó')
      : (copy.countdownStarted || 'La celebración ya comenzó');
    if (message) message.textContent = now >= (birthday.event?.end ? new Date(birthday.event.end).getTime() : Number.POSITIVE_INFINITY)
      ? (copy.countdownFinished || 'Gracias por ser parte de este recuerdo.')
      : (copy.countdownOngoing || 'El mejor momento es compartirlo contigo.');
    if (intervalId) window.clearInterval(intervalId);
  }
  function update() {
    const now = Date.now();
    if (now >= timestamp) {
      showState(now);
      return;
    }
    const distance = timestamp - now;
    fields.days.textContent = String(Math.floor(distance / 86400000)).padStart(2, '0');
    fields.hours.textContent = String(Math.floor((distance % 86400000) / 3600000)).padStart(2, '0');
    fields.minutes.textContent = String(Math.floor((distance % 3600000) / 60000)).padStart(2, '0');
    fields.seconds.textContent = String(Math.floor((distance % 60000) / 1000)).padStart(2, '0');
  }
  update();
  intervalId = window.setInterval(update, 1000);
})();
