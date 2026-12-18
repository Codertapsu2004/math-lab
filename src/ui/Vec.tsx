import { useId } from 'react';
import { useSc } from './Plane';

export type V = [number, number];
export const add = (u: V, v: V): V => [u[0] + v[0], u[1] + v[1]];
export const sub = (u: V, v: V): V => [u[0] - v[0], u[1] - v[1]];
export const mul = (k: number, u: V): V => [k * u[0], k * u[1]];
export const dot = (u: V, v: V) => u[0] * v[0] + u[1] * v[1];
export const len = (u: V) => Math.hypot(u[0], u[1]);
/** Góc giữa hai vectơ, độ. */
export const angle = (u: V, v: V) => { const l = len(u) * len(v); return l < 1e-9 ? NaN : Math.acos(Math.max(-1, Math.min(1, dot(u, v) / l))) * 180 / Math.PI; };

/** Mũi tên vectơ từ a đến b. cls: v1 v2 v3 v4 vs (tổng) vg (mờ). */
export function Arrow({ a, b, cls = 'v1', label, lx = 0, ly = 0.3, dash }: { a: V; b: V; cls?: string; label?: React.ReactNode; lx?: number; ly?: number; dash?: boolean }) {
  const s = useSc(); const id = useId().replace(/:/g, '');
  const x1 = s.X(a[0]), y1 = s.Y(a[1]), x2 = s.X(b[0]), y2 = s.Y(b[1]);
  const L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 2) return <circle cx={x1} cy={y1} r={4} className={'vec ' + cls} />;
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(14, L * 0.5);
  const bx = x2 - ux * h, by = y2 - uy * h;
  const m = [(a[0] + b[0]) / 2 + lx, (a[1] + b[1]) / 2 + ly];
  return (
    <g className={'vec ' + cls} data-k={id}>
      <line x1={x1} y1={y1} x2={bx} y2={by} strokeDasharray={dash ? '6 5' : undefined} />
      <path d={`M${x2} ${y2}L${bx - uy * h * 0.45} ${by + ux * h * 0.45}L${bx + uy * h * 0.45} ${by - ux * h * 0.45}Z`} />
      {label && <text x={s.X(m[0])} y={s.Y(m[1])} textAnchor="middle" className="vec-l">{label}</text>}
    </g>
  );
}
/** Tên vectơ kiểu "u→" trong SVG. */
export const vn = (t: string) => <>{t}<tspan className="vec-hat" dx="-0.9em" dy="-0.55em">→</tspan></>;

/** Đường thẳng ax + by + c = 0 vẽ hết khung hình (kể cả đường thẳng đứng). */
export function LineL({ l, cls = 'ln' }: { l: [number, number, number]; cls?: string }) {
  const s = useSc(); const [a, b, c] = l;
  if (Math.abs(a) < 1e-12 && Math.abs(b) < 1e-12) return null;
  const { x0, x1, y0, y1 } = s.v, R = 4 * Math.max(x1 - x0, y1 - y0);
  const px = Math.abs(b) > 1e-12 ? 0 : -c / a, py = Math.abs(b) > 1e-12 ? -c / b : 0;
  const n = Math.hypot(a, b), dx = -b / n, dy = a / n;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const t0 = (cx - px) * dx + (cy - py) * dy, mx = px + t0 * dx, my = py + t0 * dy;
  return <line x1={s.X(mx - R * dx)} y1={s.Y(my - R * dy)} x2={s.X(mx + R * dx)} y2={s.Y(my + R * dy)} className={cls} />;
}
