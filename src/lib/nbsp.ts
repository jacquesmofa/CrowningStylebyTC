/** French typography: spaces that never break before ? ! : ; », after «, and inside numbers and sizes (28 000, 500 ml). */
export const nbsp = <T,>(v: T): T =>
  (typeof v === 'string'
    ? v
        .replace(/ ([?!:;»%])/g, '\u00a0$1')
        .replace(/« /g, '«\u00a0')
        .replace(/(\d) (\d{2,3})\b/g, '$1\u00a0$2')
        .replace(/(\d) ml\b/g, '$1\u00a0ml')
    : Array.isArray(v)
      ? v.map(nbsp)
      : v && typeof v === 'object'
        ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, nbsp(x)]))
        : v) as T;

/** Keeps "T-Flawless" and "roll-on" on one line (an invisible joiner after the hyphen). */
export const glue = <T,>(v: T): T => JSON.parse(JSON.stringify(v).replace(/(\bT-|[Rr]oll-)(?=\w)/g, '$1\u2060')) as T;
