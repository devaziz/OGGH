const EMAIL_RE = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
const PHONE_RE = /(?:\+?\d[\s\-().]?){9,}\d/g;
const URL_RE = /\bhttps?:\/\/\S+/gi;

export function sanitizeFreeText(input: string): string {
  if (!input) return input;
  return input
    .replace(EMAIL_RE, '[gizlendi]')
    .replace(PHONE_RE, '[gizlendi]')
    .replace(URL_RE, '[gizlendi]')
    .trim()
    .slice(0, 1000);
}

export function sanitizeAnswers<T extends Record<string, unknown>>(answers: T): T {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(answers)) {
    if (typeof value === 'string') {
      out[key] = sanitizeFreeText(value);
    } else if (Array.isArray(value)) {
      out[key] = value.map((v) => (typeof v === 'string' ? sanitizeFreeText(v) : v));
    } else {
      out[key] = value;
    }
  }
  return out as T;
}
