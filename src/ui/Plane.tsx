import { createContext, useContext, useId, useMemo, useRef } from 'react';
import { num } from '../lib/fmt';
import { useNe } from '../ve/ne';

export type View = { x0: number; x1: number; y0: number; y1: number };
export type Sc = { X: (x: number) => number; Y: (y: number) => number; v: View; W: number; H: number };
const Ctx = createContext<{ s: Sc; svg: React.RefObject<SVGSVGElement | null> } | null>(null);
export const useSc = () => useContext(Ctx)!.s;

/** Mặt phẳng tọa độ: lưới giấy kẻ ô, trục Ox, Oy, số trên trục. */
export function Plane(p: { v: View; W?: number; step?: number; label?: number; children?: React.ReactNode; className?: string; aria?: string; noNums?: boolean; bare?: boolean; noAxes?: boolean; H?: number; ystep?: number; ylabel?: number }) {
  const { v } = p;
  const W = p.W ?? 600;
  const H = p.H ?? Math.round((W * (v.y1 - v.y0)) / (v.x1 - v.x0));
  const svg = useRef<SVGSVGElement | null>(null); useNe(true, svg);
  const clip = useId().replace(/:/g, '');
  const s = useMemo<Sc>(() => ({
    X: x => ((x - v.x0) / (v.x1 - v.x0)) * W,
    Y: y => ((v.y1 - y) / (v.y1 - v.y0)) * H,
    v, W, H,
  }), [v.x0, v.x1, v.y0, v.y1, W, H]);
  const st = p.step ?? 1, lb = p.label ?? 1, sty = p.ystep ?? st, lby = p.ylabel ?? (p.ystep ?? lb);
  const xs: number[] = [], ys: number[] = [];
  for (let x = Math.ceil(v.x0 / st) * st; x <= v.x1; x += st) xs.push(+x.toFixed(6));
  for (let y = Math.ceil(v.y0 / sty) * sty; y <= v.y1; y += sty) ys.push(+y.toFixed(6));
  const ox = s.X(0), oy = s.Y(0);
  const isL = (t: number, l: number) => Math.abs(t / l - Math.round(t / l)) < 1e-6 && t !== 0;
  const isLb = (t: number) => isL(t, lb), isLy = (t: number) => isL(t, lby);
  return (
    <svg ref={svg} className={'pl ' + (p.className || '')} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={p.aria || 'Mặt phẳng tọa độ'}>
      <defs><clipPath id={clip}><rect width={W} height={H} rx="10" /></clipPath>
        <marker id={clip + 'a'} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" className="pl-ah" /></marker></defs>
      <rect width={W} height={H} rx="10" className="pl-bg" />
      <g clipPath={`url(#${clip})`}>
        {!p.bare && <>
        {xs.map(x => <line key={'gx' + x} x1={s.X(x)} x2={s.X(x)} y1={0} y2={H} className={isLb(x) ? 'pl-g2' : 'pl-g'} />)}
        {ys.map(y => <line key={'gy' + y} y1={s.Y(y)} y2={s.Y(y)} x1={0} x2={W} className={isLy(y) ? 'pl-g2' : 'pl-g'} />)}
        {!p.noAxes && <>
        <line x1={0} x2={W - 2} y1={oy} y2={oy} className="pl-ax" markerEnd={`url(#${clip}a)`} />
        <line x1={ox} x2={ox} y1={H} y2={2} className="pl-ax" markerEnd={`url(#${clip}a)`} />
        <text x={W - 10} y={oy - 8} className="pl-axl" textAnchor="end">x</text>
        <text x={ox + 9} y={16} className="pl-axl">y</text>
        <text x={ox - 6} y={oy + 16} className="pl-n" textAnchor="end">O</text>
        {!p.noNums && xs.filter(x => isLb(x) && s.X(x) > 14 && s.X(x) < W - 14).map(x => <text key={'nx' + x} x={s.X(x)} y={Math.min(H - 4, Math.max(14, oy + 17))} className="pl-n" textAnchor="middle">{num(x)}</text>)}
        {!p.noNums && ys.filter(y => isLy(y) && s.Y(y) > 14 && s.Y(y) < H - 8).map(y => <text key={'ny' + y} x={Math.min(W - 4, Math.max(18, ox - 7))} y={s.Y(y) + 4} className="pl-n" textAnchor="end">{num(y)}</text>)}
        </>}
        </>}
        <Ctx.Provider value={{ s, svg }}>{p.children}</Ctx.Provider>
      </g>
      <rect width={W} height={H} rx="10" className="pl-fr" />
    </svg>
  );
}

/** Đồ thị hàm số y = f(x). */
export function Curve({ f, cls = 'cv', from, to, n = 240, dash }: { f: (x: number) => number; cls?: string; from?: number; to?: number; n?: number; dash?: string }) {
  const s = useSc();
  const a = from ?? s.v.x0, b = to ?? s.v.x1;
  const lim = (s.v.y1 - s.v.y0) * 3;
  let d = '', pen = false, py = 0;
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n, y = f(x);
    if (!isFinite(y) || y > s.v.y1 + lim || y < s.v.y0 - lim) { pen = false; continue; }
    if (pen && Math.abs(y - py) > (s.v.y1 - s.v.y0) * 0.8) pen = false;
    py = y;
    d += (pen ? 'L' : 'M') + s.X(x).toFixed(1) + ' ' + s.Y(y).toFixed(1);
    pen = true;
  }
  return <path d={d} className={cls} strokeDasharray={dash} />;
}

export function Dot({ x, y, cls = 'dt', r = 6, label, dx = 10, dy = -10, anchor = 'start' }: { x: number; y: number; cls?: string; r?: number; label?: string; dx?: number; dy?: number; anchor?: 'start' | 'middle' | 'end' }) {
  const s = useSc();
  return (
    <g className={cls}>
      <circle cx={s.X(x)} cy={s.Y(y)} r={r} />
      {label && <text x={s.X(x) + dx} y={s.Y(y) + dy} textAnchor={anchor} className="dt-l">{label}</text>}
    </g>
  );
}
export function VLine({ x, cls = 'vl', label }: { x: number; cls?: string; label?: string }) {
  const s = useSc();
  return <g className={cls}><line x1={s.X(x)} x2={s.X(x)} y1={0} y2={s.H} />{label && <text x={s.X(x) + 8} y={22}>{label}</text>}</g>;
}
export function Seg({ x1, y1, x2, y2, cls = 'sg' }: { x1: number; y1: number; x2: number; y2: number; cls?: string }) {
  const s = useSc();
  return <line x1={s.X(x1)} y1={s.Y(y1)} x2={s.X(x2)} y2={s.Y(y2)} className={cls} />;
}

/** Điểm kéo được bằng chuột hoặc ngón tay. */
export function Drag({ x, y, on, label, cls = 'dg', dx = 12, dy = -12 }: { x: number; y: number; on: (x: number, y: number) => void; label?: string; cls?: string; dx?: number; dy?: number }) {
  const c = useContext(Ctx)!;
  const { s } = c;
  const move = (e: React.PointerEvent) => {
    const el = c.svg.current; if (!el) return;
    const m = el.getScreenCTM(); if (!m) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    const vx = s.v.x0 + (pt.x / s.W) * (s.v.x1 - s.v.x0);
    const vy = s.v.y1 - (pt.y / s.H) * (s.v.y1 - s.v.y0);
    on(vx, vy);
  };
  return (
    <g className={cls} tabIndex={0} role="slider" aria-label={label || 'Điểm kéo được'}
      onPointerDown={e => { (e.currentTarget as Element).setPointerCapture(e.pointerId); move(e); }}
      onPointerMove={e => { if ((e.currentTarget as Element).hasPointerCapture(e.pointerId)) move(e); }}>
      <circle cx={s.X(x)} cy={s.Y(y)} r={20} className="dg-hit" />
      <circle cx={s.X(x)} cy={s.Y(y)} r={11} className="dg-ring" />
      <circle cx={s.X(x)} cy={s.Y(y)} r={6} className="dg-in" />
      {label && <text x={s.X(x) + dx} y={s.Y(y) + dy} className="dt-l">{label}</text>}
    </g>
  );
}

/** Khoảng tô đậm trên trục Ox hoặc Oy (tập xác định, tập giá trị, tập nghiệm). Đầu mút mở vẽ chấm rỗng. */
export function Band({ axis = 'x', from, to, cls = 'bd', openL, openR, holes = [] }: { axis?: 'x' | 'y'; from: number; to: number; cls?: string; openL?: boolean; openR?: boolean; holes?: number[] }) {
  const s = useSc();
  const lo = axis === 'x' ? s.v.x0 - 1 : s.v.y0 - 1, hi = axis === 'x' ? s.v.x1 + 1 : s.v.y1 + 1;
  const a = Math.max(from, lo), b = Math.min(to, hi);
  if (b < a) return null;
  const P = (t: number) => axis === 'x' ? [s.X(t), s.Y(0)] : [s.X(0), s.Y(t)];
  const [x1, y1] = P(a), [x2, y2] = P(b);
  const end = (t: number, open: boolean | undefined, k: string) => isFinite(t) && t >= lo && t <= hi
    ? <circle key={k} cx={P(t)[0]} cy={P(t)[1]} r={6.5} className={open ? 'bd-o' : 'bd-c'} /> : null;
  return (
    <g className={cls}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      {end(from, openL, 'l')}{end(to, openR, 'r')}
      {holes.map((h, i) => end(h, true, 'h' + i))}
    </g>
  );
}

/** Đường gấp khúc hoặc đường cong cho bởi danh sách điểm. */
export function Path({ pts, cls = 'cv', close }: { pts: [number, number][]; cls?: string; close?: boolean }) {
  const s = useSc();
  const d = pts.map(([x, y], i) => (i ? 'L' : 'M') + s.X(x).toFixed(1) + ' ' + s.Y(y).toFixed(1)).join('') + (close ? 'Z' : '');
  return <path d={d} className={cls} />;
}
/** Chữ đặt theo tọa độ trong hình. */
export function Tag({ x, y, children, cls = '', anchor = 'start' }: { x: number; y: number; children: React.ReactNode; cls?: string; anchor?: 'start' | 'middle' | 'end' }) {
  const s = useSc();
  return <text x={s.X(x)} y={s.Y(y)} className={'pl-tag ' + cls} textAnchor={anchor}>{children}</text>;
}
