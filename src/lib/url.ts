// Prefix an internal path with the configured base (GitHub Pages project sites live under /<repo>/).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const u = (path = '/') => `${base}${path.startsWith('/') ? path : `/${path}`}`;
