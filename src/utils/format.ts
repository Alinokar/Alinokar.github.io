export const withBase = (p: string) => {
  if (/^(https?:|mailto:|#)/.test(p)) return p;
  const b = import.meta.env.BASE_URL.replace(/\/$/, '');
  return b + (p.startsWith('/') ? p : '/' + p);
};
export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
export const readingTime = (text = '') => Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200));
