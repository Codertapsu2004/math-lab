import { useSc } from './Plane';
/** Bất phương trình bậc nhất hai ẩn dạng a·x + b·y ≤ c (s = 'le') hoặc các dấu khác. */
export type Sign = '<' | '<=' | '>' | '>=';
export type Ineq = { a: number; b: number; c: number; s: Sign };
export const holds = (q: Ineq, x: number, y: number) => {
  const v = q.a * x + q.b * y, e = 1e-9;
  return q.s === '<' ? v < q.c - e : q.s === '<=' ? v <= q.c + e : q.s === '>' ? v > q.c + e : v >= q.c - e;
};
export const flip = (s: Sign): Sign => ({ '<': '>=', '<=': '>', '>': '<=', '>=': '<' } as const)[s];
export const signTex = (s: Sign) => ({ '<': '<', '<=': '\\le', '>': '>', '>=': '\\ge' })[s];
const n = (v: number) => Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100).replace('.', '{,}');
/** Viết vế trái a x + b y gọn: bỏ hệ số 1, bỏ số hạng 0. */
export function lhs(a: number, b: number, X = 'x', Y = 'y') {
  const t = (k: number, v: string, first: boolean) => k === 0 ? '' : `${k < 0 ? (first ? '-' : ' - ') : first ? '' : ' + '}${Math.abs(k) === 1 ? '' : n(Math.abs(k))}${v}`;
  const s = t(a, X, true) + t(b, Y, a === 0);
  return s || '0';
}
export const ineqTex = (q: Ineq, X = 'x', Y = 'y') => `${lhs(q.a, q.b, X, Y)} ${signTex(q.s)} ${n(q.c)}`;

type P = [number, number];
/** Cắt đa giác bởi nửa mặt phẳng a x + b y ≤ c (Sutherland–Hodgman). */
export function clip(poly: P[], a: number, b: number, c: number): P[] {
  const out: P[] = [];
  const f = (p: P) => a * p[0] + b * p[1] - c;
  for (let i = 0; i < poly.length; i++) {
    const P1 = poly[i], P2 = poly[(i + 1) % poly.length];
    const f1 = f(P1), f2 = f(P2);
    if (f1 <= 1e-9) out.push(P1);
    if ((f1 < -1e-9 && f2 > 1e-9) || (f1 > 1e-9 && f2 < -1e-9)) {
      const t = f1 / (f1 - f2);
      out.push([P1[0] + t * (P2[0] - P1[0]), P1[1] + t * (P2[1] - P1[1])]);
    }
  }
  return out;
}
/** Phần chung của các nửa mặt phẳng (bờ tính là thuộc), cắt trong hình chữ nhật box. */
export function region(qs: Ineq[], box: [number, number, number, number]): P[] {
  const [x0, x1, y0, y1] = box;
  let poly: P[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  for (const q of qs) {
    const le = q.s === '<' || q.s === '<=';
    poly = le ? clip(poly, q.a, q.b, q.c) : clip(poly, -q.a, -q.b, -q.c);
    if (!poly.length) break;
  }
  return poly;
}
/** Tô phần bị loại của một bất phương trình (theo cách vẽ của SGK: miền nghiệm là phần không tô). */
export function Out({ q, cls = 'hp-out' }: { q: Ineq; cls?: string }) {
  const s = useSc();
  const poly = region([{ ...q, s: flip(q.s) }], [s.v.x0 - 1, s.v.x1 + 1, s.v.y0 - 1, s.v.y1 + 1]);
  if (!poly.length) return null;
  return <path d={poly.map(([x, y], i) => (i ? 'L' : 'M') + s.X(x).toFixed(1) + ' ' + s.Y(y).toFixed(1)).join('') + 'Z'} className={cls} />;
}
/** Tô một đa giác (ví dụ miền nghiệm của hệ). */
export function Poly({ pts, cls = 'hp-in' }: { pts: P[]; cls?: string }) {
  const s = useSc();
  if (!pts.length) return null;
  return <path d={pts.map(([x, y], i) => (i ? 'L' : 'M') + s.X(x).toFixed(1) + ' ' + s.Y(y).toFixed(1)).join('') + 'Z'} className={cls} />;
}
/** Đường thẳng a x + b y = c kéo dài hết khung; nét đứt khi bất phương trình ngặt (bờ không thuộc miền nghiệm). */
export function Line({ a, b, c, dash, cls = 'hp-l', label }: { a: number; b: number; c: number; dash?: boolean; cls?: string; label?: string }) {
  const s = useSc();
  const { x0, x1, y0, y1 } = s.v;
  let p: P[];
  if (Math.abs(b) > 1e-9) p = [[x0 - 1, (c - a * (x0 - 1)) / b], [x1 + 1, (c - a * (x1 + 1)) / b]];
  else if (Math.abs(a) > 1e-9) p = [[c / a, y0 - 1], [c / a, y1 + 1]];
  else return null;
  // vị trí nhãn: điểm trên đường gần mép phải trên
  const lp = Math.abs(b) > 1e-9 ? (() => { const xs = x1 - (x1 - x0) * 0.08; const ys = (c - a * xs) / b; return ys > y1 - 0.4 || ys < y0 + 0.4 ? null : [xs, ys] as P; })() : [c / a, y1 - (y1 - y0) * 0.08] as P;
  return <g className={cls}>
    <line x1={s.X(p[0][0])} y1={s.Y(p[0][1])} x2={s.X(p[1][0])} y2={s.Y(p[1][1])} strokeDasharray={dash ? '9 7' : undefined} />
    {label && lp && <text x={s.X(lp[0]) - 6} y={s.Y(lp[1]) - 10} textAnchor="end">{label}</text>}
  </g>;
}
