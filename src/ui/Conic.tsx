import { useSc } from './Plane';
/** Đường tròn hoặc elip trục song song với trục tọa độ (cần mặt phẳng tỉ lệ đều). */
export function Circ({ x, y, r, ry, cls = 'ccn' }: { x: number; y: number; r: number; ry?: number; cls?: string }) {
  const s = useSc();
  return <ellipse cx={s.X(x)} cy={s.Y(y)} rx={Math.abs(s.X(x + r) - s.X(x))} ry={Math.abs(s.Y(y) - s.Y(y + (ry ?? r)))} className={cls} />;
}
/** Đường cong cho bởi tham số t ∈ [t0, t1]. */
export function Param({ f, t0, t1, n = 240, cls = 'cv' }: { f: (t: number) => [number, number]; t0: number; t1: number; n?: number; cls?: string }) {
  const s = useSc();
  let d = '';
  for (let i = 0; i <= n; i++) { const [x, y] = f(t0 + (t1 - t0) * i / n); d += (i ? 'L' : 'M') + s.X(x).toFixed(1) + ' ' + s.Y(y).toFixed(1); }
  return <path d={d} className={cls} />;
}
