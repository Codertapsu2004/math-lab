import { M } from './M';
import { mix } from './kit';
import { gcd } from './Line';

/** Phân số tối giản dạng TeX. */
export const fr = (a: number, b: number) => { if (a === 0) return '0'; const g = gcd(a, b); return b / g === 1 ? `${a / g}` : `\\frac{${a / g}}{${b / g}}`; };
/** Đáp án đúng đứng đầu, các phương án nhiễu khác nhau sau khi rút gọn. */
export function fopts(right: [number, number], wrong: [number, number][]) {
  const seen = new Set<string>(), out: string[] = [];
  for (const [a, b] of [right, ...wrong]) { const t = fr(a, b); if (!seen.has(t) && b > 0 && a >= 0 && a <= b) { seen.add(t); out.push(t); } if (out.length === 4) break; }
  let k = 1; while (out.length < 4) { const t = fr(k, right[1] + 1); if (!seen.has(t)) { seen.add(t); out.push(t); } k++; }
  return mix(out.map(t => <M t={t} />));
}
