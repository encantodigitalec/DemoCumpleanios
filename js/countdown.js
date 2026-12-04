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
  const fields = ['days', 'hours', 'minutes', 'seconds'].map((id) => document.getElementById(id));
  if (fields.some((field) => !field)) return;
  const [days, hours, minutes, seconds] = fields.map((field) => {
    const display = document.createElement('span');
    display.className = 'countdown-digits';
    display.setAttribute('aria-hidden', 'true');
    const value = document.createElement('span');
    value.className = 'countdown-value';
    field.replaceChildren(display, value);
    return { display, value };
  });
  if (countdown && !section?.hidden) countdown.hidden = false;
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

  function updateDigits(field, number) {
    const text = String(number).padStart(2, '0');
    if (field.value.textContent === text) return;
    const previous = Array.from(field.display.children);
    const hadDigits = previous.length > 0;
    // Conserva los dígitos desde las unidades cuando cambia la longitud (100 → 99).
    const offset = previous.length - text.length;
    const digits = Array.from(text, (character, index) => {
      const digit = previous[index + offset] || document.createElement('span');
      if (digit.textContent !== character) {
        digit.textContent = character;
        if (hadDigits) window.BirthdayMotion?.animateDigit(digit, section);
      }
      return digit;
    });
    if (offset !== 0) field.display.replaceChildren(...digits);
    field.value.textContent = text;
  }

  function update() {
    const now = Date.now();
    if (now >= timestamp) {
      showState(now);
      return false;
    }
    const distance = timestamp - now;
    updateDigits(days, Math.floor(distance / 86400000));
    updateDigits(hours, Math.floor((distance % 86400000) / 3600000));
    updateDigits(minutes, Math.floor((distance % 3600000) / 60000));
    updateDigits(seconds, Math.floor((distance % 60000) / 1000));
    return true;
  }
  if (!section?.hidden && update()) intervalId = window.setInterval(update, 1000);
})();
