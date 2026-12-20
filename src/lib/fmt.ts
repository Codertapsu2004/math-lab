/** Số kiểu Việt Nam: dấu phẩy thập phân, bỏ số 0 thừa. */
export function num(x: number, d = 2): string {
  if (!isFinite(x)) return '—';
  const r = Math.round(x * 10 ** d) / 10 ** d;
  const f = (Object.is(r, -0) ? 0 : r).toFixed(d), s = f.includes('.') ? f.replace(/\.?0+$/, '') : f;
  return s.replace('.', ',').replace('-', '−');
}
/** Số trong KaTeX (dấu phẩy không bị giãn). */
export function knum(x: number, d = 2): string {
  return num(x, d).replace(',', '{,}').replace('−', '-');
}
/** Hệ số đứng trước biến: 1 -> "", -1 -> "-". */
function coef(v: number, first: boolean, varPart: string): string {
  if (v === 0) return '';
  const sign = v < 0 ? '-' : first ? '' : '+';
  const a = Math.abs(v);
  const body = varPart ? (a === 1 ? '' : knum(a)) + varPart : knum(a);
  return (first ? sign : ` ${sign} `) + body;
}
/** Biểu thức ax^2+bx+c dạng KaTeX. */
export function poly(a: number, b: number, c: number, lhs = 'y = '): string {
  let s = '';
  for (const [v, p] of [[a, 'x^2'], [b, 'x'], [c, '']] as [number, string][]) {
    if (v === 0) continue;
    s += coef(v, s === '', p);
  }
  return lhs + (s || '0');
}
export const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
export const snap = (x: number, st: number) => Math.round(x / st) * st;
/** Biểu thức từ các hạng tử [hệ số, phần biến]: bỏ hạng tử 0, bỏ hệ số 1 trước biến, dấu đúng. */
export function terms(ts: [number, string][], zero = '0'): string {
  let s = '';
  for (const [v, vp] of ts) {
    if (v === 0) continue;
    const a = Math.abs(v), body = (vp && a === 1 ? '' : knum(a)) + vp;
    s += s === '' ? (v < 0 ? '-' : '') + body : (v < 0 ? ' - ' : ' + ') + body;
  }
  return s || zero;
}
