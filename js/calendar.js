(function () {
  const link = document.getElementById('calendarLink');
  if (!link) return;
  const birthday = window.BIRTHDAY || {};
  const startDate = new Date(birthday.event?.start || Number.NaN);
  if (!Number.isFinite(startDate.getTime())) {
    link.hidden = true;
    return;
  }
  const configuredEnd = birthday.event?.end ? new Date(birthday.event.end) : null;
  const endDate = configuredEnd && Number.isFinite(configuredEnd.getTime())
    ? configuredEnd
    : new Date(startDate.getTime() + 4 * 60 * 60 * 1000);
  const format = (date) => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const location = birthday.event?.locations?.[0] || {};
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${birthday.copy?.eventTitle || 'Cumpleaños'} · ${birthday.celebrant?.name || 'Nombre'}`,
    dates: `${format(startDate)}/${format(endDate)}`,
    location: [location.name, location.address].filter(Boolean).join(', ')
  });
  link.href = `https://calendar.google.com/calendar/render?${params.toString()}`;
})();
