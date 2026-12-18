/** Phương trình đường thẳng trong mặt phẳng tọa độ: chuẩn hóa hệ số nguyên, viết TeX. */
export const gcd = (a: number, b: number): number => { a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b)); while (b) [a, b] = [b, a % b]; return a; };
export type L3 = [number, number, number];
/** Đường thẳng qua (x0; y0) nhận (a; b) làm vectơ pháp tuyến, rút gọn và đổi dấu cho a > 0 (hoặc a = 0, b > 0). */
export function byNormal(x0: number, y0: number, a: number, b: number): L3 {
  let c = -a * x0 - b * y0;
  const isInt = [a, b, c].every(v => Math.abs(v - Math.round(v)) < 1e-9);
  if (isInt) { const g = gcd(gcd(a, b), c) || 1; a /= g; b /= g; c /= g; }
  if (a < 0 || (a === 0 && b < 0)) { a = -a; b = -b; c = -c; }
  return [a + 0, b + 0, c + 0];
}
export const byTwo = (x1: number, y1: number, x2: number, y2: number) => byNormal(x1, y1, -(y2 - y1), x2 - x1);
const nm = (v: number) => (Math.round(v * 100) / 100).toString().replace('.', '{,}');
/** Viết ax + by + c = 0. */
export function eqTex([a, b, c]: L3, rhs = '= 0') {
  const t: string[] = [];
  const term = (k: number, v: string) => {
    if (k === 0) return;
    const s = k < 0 ? '-' : '+', m = Math.abs(k), body = v ? (m === 1 ? v : nm(m) + v) : nm(m);
    t.push(t.length ? ` ${s} ${body}` : (k < 0 ? '-' : '') + body);
  };
  term(a, 'x'); term(b, 'y'); term(c, '');
  return (t.join('') || '0') + ' ' + rhs;
}
/** Phương trình tham số qua (x0; y0), vectơ chỉ phương (u1; u2). */
export function paramTex(x0: number, y0: number, u1: number, u2: number) {
  const one = (p: number, u: number) => {
    if (u === 0) return nm(p);
    const ut = Math.abs(u) === 1 ? 't' : nm(Math.abs(u)) + 't';
    return p === 0 ? (u < 0 ? '-' : '') + ut : `${nm(p)} ${u < 0 ? '-' : '+'} ${ut}`;
  };
  return `\\begin{cases} x = ${one(x0, u1)} \\\\ y = ${one(y0, u2)} \\end{cases}`;
}
export const P = (x: number, y: number) => `(${nm(x)};\\,${nm(y)})`;
export const val = ([a, b, c]: L3, x: number, y: number) => a * x + b * y + c;
/** Khoảng cách từ điểm tới đường thẳng. */
export const dist = (l: L3, x: number, y: number) => Math.abs(val(l, x, y)) / Math.hypot(l[0], l[1]);
/** Hàm y(x) để vẽ, hoặc null nếu đường thẳng đứng. */
export const yOf = ([a, b, c]: L3) => b === 0 ? null : (x: number) => (-a * x - c) / b;
