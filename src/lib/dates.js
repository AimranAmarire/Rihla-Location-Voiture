// Dates are handled as 'YYYY-MM-DD' strings in local time (no time-zone surprises)
export const DAY = 86400000;
export const iso = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
export const todayIso = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return iso(d); };
export const toDate = s => new Date(s + 'T12:00');
export const addDays = (s, n) => { const d = toDate(s); d.setDate(d.getDate() + n); return iso(d); };
export const addMonths = (s, n) => { const d = toDate(s); d.setDate(1); d.setMonth(d.getMonth() + n); return iso(d); };
export const monthStart = s => s.slice(0, 7) + '-01';
export const daysBetween = (a, b) => Math.max(1, Math.round((toDate(b) - toDate(a)) / DAY));
// same day number n months away, clamped to the month's length (31 Jan → 28/29 Feb)
export const sameDayMonth = (s, n) => {
  const day = +s.slice(8), d = toDate(addMonths(s, n));
  d.setDate(Math.min(day, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate()));
  return iso(d);
};
export const formatDate = (s, locale) => toDate(s).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' });
