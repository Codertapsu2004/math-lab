import { useSc } from './Plane';
import { gcd } from './Line';
import { M } from './M';
import { mix } from './kit';

export const DEG = Math.PI / 180;
/** Số đo độ sang radian dạng TeX gọn: 135 → 3π/4. */
export function radTex(deg: number) {
  if (deg === 0) return '0';
  const g = gcd(Math.abs(deg), 180), p = deg / g, q = 180 / g;
  const sg = p < 0 ? '-' : '', a = Math.abs(p);
  const top = a === 1 ? '\\pi' : `${a}\\pi`;
  return q === 1 ? `${sg}${top}` : `${sg}\\dfrac{${top}}{${q}}`;
}
/** Giá trị đúng dạng TeX nếu là giá trị đặc biệt, không thì null. */
export function exactTex(v: number): string | null {
  const T: [number, string][] = [[0, '0'], [0.5, '\\dfrac12'], [Math.SQRT2 / 2, '\\dfrac{\\sqrt2}{2}'], [Math.sqrt(3) / 2, '\\dfrac{\\sqrt3}{2}'], [1, '1'], [Math.sqrt(3) / 3, '\\dfrac{\\sqrt3}{3}'], [Math.sqrt(3), '\\sqrt3']];
  for (const [x, t] of T) {
    if (Math.abs(v - x) < 1e-9) return t;
    if (Math.abs(v + x) < 1e-9) return '-' + t;
  }
  return null;
}
export const sinD = (d: number) => Math.sin(d * DEG);
export const cosD = (d: number) => Math.cos(d * DEG);
/** Giá trị của sin, cos, tan, cot tại góc d (độ); null khi không xác định. */
export function trig(f: 'sin' | 'cos' | 'tan' | 'cot', d: number): number | null {
  const s = sinD(d), c = cosD(d);
  const S = Math.abs(s) < 1e-12 ? 0 : s, C = Math.abs(c) < 1e-12 ? 0 : c;
  if (f === 'sin') return S;
  if (f === 'cos') return C;
  if (f === 'tan') return C === 0 ? null : S / C;
  return S === 0 ? null : C / S;
}
/** Giá trị lượng giác ra TeX: đúng nếu đặc biệt, gần đúng nếu không. */
export function trigTex(f: 'sin' | 'cos' | 'tan' | 'cot', d: number) {
  const v = trig(f, d);
  if (v === null) return '\\text{không xác định}';
  const e = exactTex(v);
  return e ?? `\\approx ${v.toFixed(3).replace('.', '{,}')}`;
}
/** Góc phần tư của điểm cuối (1..4), 0 nếu nằm trên trục. */
export function quad(d: number) {
  const m = ((d % 360) + 360) % 360;
  if (m % 90 === 0) return 0;
  return Math.floor(m / 90) + 1;
}

/** Cung chỉ góc lượng giác (có thể nhiều vòng): bán kính tăng dần theo mỗi vòng để thấy số vòng. */
export function Spiral({ deg, r = 0.25, gap = 0.07, cls = 'ang', from = 0 }: { deg: number; r?: number; gap?: number; cls?: string; from?: number }) {
  const s = useSc();
  const n = Math.max(12, Math.ceil(Math.abs(deg - from) / 4)), pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = from + (deg - from) * i / n, rr = r + gap * Math.abs(t - from) / 360;
    pts.push((i ? 'L' : 'M') + s.X(rr * Math.cos(t * DEG)).toFixed(1) + ' ' + s.Y(rr * Math.sin(t * DEG)).toFixed(1));
  }
  const t = deg, rr = r + gap * Math.abs(deg - from) / 360, dir = deg >= from ? 1 : -1;
  const hx = rr * Math.cos(t * DEG), hy = rr * Math.sin(t * DEG);
  const tx = -Math.sin(t * DEG) * dir, ty = Math.cos(t * DEG) * dir, k = 0.06;
  const a1: [number, number] = [hx - tx * k + Math.cos(t * DEG) * k * 0.6, hy - ty * k + Math.sin(t * DEG) * k * 0.6];
  const a2: [number, number] = [hx - tx * k - Math.cos(t * DEG) * k * 0.6, hy - ty * k - Math.sin(t * DEG) * k * 0.6];
  return <g>
    <path d={pts.join('')} className={cls} />
    {Math.abs(deg - from) > 8 && <path d={`M${s.X(a1[0]).toFixed(1)} ${s.Y(a1[1]).toFixed(1)}L${s.X(hx).toFixed(1)} ${s.Y(hy).toFixed(1)}L${s.X(a2[0]).toFixed(1)} ${s.Y(a2[1]).toFixed(1)}`} className={cls} />}
  </g>;
}
/** Vạch chia độ trên đường tròn đơn vị tại các góc đặc biệt. */
export function Ticks({ every = 30, len = 0.05 }: { every?: number; len?: number }) {
  const s = useSc(), out = [];
  for (let d = 0; d < 360; d += every) {
    const c = Math.cos(d * DEG), si = Math.sin(d * DEG);
    out.push(<line key={d} x1={s.X(c * (1 - len))} y1={s.Y(si * (1 - len))} x2={s.X(c * (1 + len))} y2={s.Y(si * (1 + len))} className="tk" />);
  }
  return <g>{out}</g>;
}

/** Bốn phương án TeX khác nhau, đáp án đúng đứng đầu trước khi trộn. */
export function opts4(right: string, wrong: string[]) {
  const out = [right];
  for (const w of wrong) { if (!out.includes(w)) out.push(w); if (out.length === 4) break; }
  return mix(out.map(t => <M t={t} />));
}

/** Nhãn bội của π/2 trên trục hoành (dùng với Plane noNums). */
export function PiTicks({ step = 2, y = -0.28 }: { step?: number; y?: number }) {
  const s = useSc(), out = [];
  const lab = (n: number) => { // n là bội của π/step
    if (n === 0) return 'O';
    const g = gcd(Math.abs(n), step), p = n / g, q = step / g, a = Math.abs(p);
    const top = (a === 1 ? '' : a) + 'π';
    return (p < 0 ? '−' : '') + (q === 1 ? top : `${top}/${q}`);
  };
  for (let n = Math.ceil(s.v.x0 * step / Math.PI); n * Math.PI / step <= s.v.x1; n++) {
    const x = n * Math.PI / step;
    out.push(<g key={n}><line x1={s.X(x)} x2={s.X(x)} y1={s.Y(0) - 5} y2={s.Y(0) + 5} className="tk" />
      <text x={s.X(x) + (n === 0 ? -8 : 0)} y={s.Y(y)} textAnchor={n === 0 ? 'end' : 'middle'} className="pl-tag pi-t">{lab(n)}</text></g>);
  }
  return <g>{out}</g>;
}

/** Nghiệm của sin x = sin α (α tính bằng độ, trong [−90; 90]). */
export function solSin(a: number) {
  if (a === 90) return 'x = \\dfrac{\\pi}{2} + k2\\pi';
  if (a === -90) return 'x = -\\dfrac{\\pi}{2} + k2\\pi';
  if (a === 0) return 'x = k\\pi';
  return `x = ${radTex(a)} + k2\\pi,\\ \\ x = ${radTex(180 - a)} + k2\\pi`;
}
/** Nghiệm của cos x = cos α (α trong [0; 180]). */
export function solCos(a: number) {
  if (a === 0) return 'x = k2\\pi';
  if (a === 180) return 'x = \\pi + k2\\pi';
  if (a === 90) return 'x = \\dfrac{\\pi}{2} + k\\pi';
  return `x = \\pm ${radTex(a)} + k2\\pi`;
}
/** Nghiệm của tan x = tan α. */
export const solTan = (a: number) => a === 0 ? 'x = k\\pi' : `x = ${radTex(a)} + k\\pi`;
