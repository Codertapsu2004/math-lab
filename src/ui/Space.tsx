import { createContext, useContext, useRef, useState } from 'react';
import { useNe } from '../ve/ne';

/** Hình học không gian: chiếu vuông góc lên màn hình, kéo để xoay. Trục z hướng lên. */
export type P3 = [number, number, number];
export const add = (a: P3, b: P3): P3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mul = (a: P3, k: number): P3 => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a: P3, b: P3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: P3, b: P3): P3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = (a: P3) => Math.hypot(a[0], a[1], a[2]);
export const lerp = (a: P3, b: P3, t: number): P3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const mid = (a: P3, b: P3) => lerp(a, b, 0.5);

type Ctx = { pr: (p: P3) => [number, number]; e: P3 };
const C = createContext<Ctx | null>(null);
export const useSpace = () => useContext(C)!;

export function Space({ W = 600, H = 380, k = 60, c = [0, 0, 0], yaw = -66, pitch = 22, rotate = true, children, aria }: { W?: number; H?: number; k?: number; c?: P3; yaw?: number; pitch?: number; rotate?: boolean; children?: React.ReactNode; aria?: string }) {
  const [ang, setAng] = useState<[number, number]>([yaw, pitch]);
  const drag = useRef<{ x: number; y: number; a: [number, number] } | null>(null);
  const svg = useRef<SVGSVGElement | null>(null); useNe(true, svg);
  const t = (ang[0] * Math.PI) / 180, f = (ang[1] * Math.PI) / 180;
  const e: P3 = [Math.cos(f) * Math.cos(t), Math.cos(f) * Math.sin(t), Math.sin(f)];
  const r: P3 = [-Math.sin(t), Math.cos(t), 0];
  const u: P3 = [-Math.sin(f) * Math.cos(t), -Math.sin(f) * Math.sin(t), Math.cos(f)];
  const pr = (p: P3): [number, number] => { const q = sub(p, c); return [W / 2 + k * dot(q, r), H / 2 - k * dot(q, u)]; };
  const sc = () => (svg.current ? W / svg.current.getBoundingClientRect().width : 1);
  return (
    <div className="sp-w">
      <svg ref={svg} className={'sp' + (rotate ? ' rot' : '')} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={aria || 'Hình không gian'}
        onPointerDown={rotate ? ev => { drag.current = { x: ev.clientX, y: ev.clientY, a: ang }; (ev.target as Element).setPointerCapture?.(ev.pointerId); } : undefined}
        onPointerMove={rotate ? ev => { const d = drag.current; if (!d) return; const s = sc(); setAng([d.a[0] - (ev.clientX - d.x) * 0.5 * s, Math.max(-5, Math.min(75, d.a[1] + (ev.clientY - d.y) * 0.4 * s))]); } : undefined}
        onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}>
        <rect width={W} height={H} rx="10" className="pl-bg" />
        <C.Provider value={{ pr, e }}>{children}</C.Provider>
        <rect width={W} height={H} rx="10" className="pl-fr" />
      </svg>
      {rotate && <div className="sp-hint"><span>Kéo hình để xoay</span>{(ang[0] !== yaw || ang[1] !== pitch) && <button type="button" className="tg" onClick={() => setAng([yaw, pitch])}>Góc nhìn ban đầu</button>}</div>}
    </div>
  );
}

export function Line3({ a, b, cls = 'e3', dash }: { a: P3; b: P3; cls?: string; dash?: boolean }) {
  const { pr } = useSpace(); const [x1, y1] = pr(a), [x2, y2] = pr(b);
  return <line x1={x1} y1={y1} x2={x2} y2={y2} className={cls + (dash ? ' hid' : '')} />;
}
export function Poly3({ pts, cls = 'pl3' }: { pts: P3[]; cls?: string }) {
  const { pr } = useSpace();
  return <polygon points={pts.map(p => pr(p).join(',')).join(' ')} className={cls} />;
}
export function Pt3({ p, label, cls = 'pt3', dx, dy, anchor, r = 4.5, from }: { p: P3; label?: React.ReactNode; cls?: string; dx?: number; dy?: number; anchor?: 'start' | 'middle' | 'end'; r?: number; from?: P3 }) {
  const { pr } = useSpace(); const [x, y] = pr(p);
  let ox = dx ?? 8, oy = dy ?? -8, an = anchor ?? 'start';
  if (from && dx === undefined) {
    const [fx, fy] = pr(from); let vx = x - fx, vy = y - fy; const l = Math.hypot(vx, vy);
    if (l < 1e-6) { vx = 0; vy = -1; } else { vx /= l; vy /= l; }
    ox = vx * 17; oy = vy * 17 + 6; an = 'middle';
  }
  return <g className={cls}><circle cx={x} cy={y} r={r} />{label && <text x={x + ox} y={y + oy} textAnchor={an} className="lb3">{label}</text>}</g>;
}
/** Nhãn cho nhiều đỉnh, đặt tránh xa tâm c. */
export function Names({ pts, c, cls }: { pts: [P3, string][]; c: P3; cls?: string }) {
  return <>{pts.map(([p, n]) => <Pt3 key={n} p={p} label={n} from={c} cls={cls} r={3.2} />)}</>;
}
/** Giao điểm hai đường thẳng AB và CD trong không gian (nếu cắt nhau). */
export function meet(A: P3, B: P3, Cc: P3, D: P3): P3 | null {
  const u = sub(B, A), v = sub(D, Cc), w = sub(Cc, A), n = cross(u, v), nn = dot(n, n);
  if (nn < 1e-12) return null;
  const t = dot(cross(w, v), n) / nn;
  return add(A, mul(u, t));
}
export function Label3({ p, children, dx = 0, dy = 0, anchor = 'middle', cls = 'lb3' }: { p: P3; children: React.ReactNode; dx?: number; dy?: number; anchor?: 'start' | 'middle' | 'end'; cls?: string }) {
  const { pr } = useSpace(); const [x, y] = pr(p);
  return <text x={x + dx} y={y + dy} textAnchor={anchor} className={cls}>{children}</text>;
}
/** Mặt phẳng vẽ dạng hình bình hành tâm o, hai cạnh nửa u, v. */
export function Plane3({ o, u, v, label, cls = 'pp3' }: { o: P3; u: P3; v: P3; label?: string; cls?: string }) {
  const pts: P3[] = [add(add(o, u), v), add(sub(o, u), v), sub(sub(o, u), v), sub(add(o, u), v)];
  const { pr } = useSpace(); const [lx, ly] = pr(add(add(o, mul(u, 0.82)), mul(v, -0.72)));
  return <g><polygon points={pts.map(p => pr(p).join(',')).join(' ')} className={cls} />{label && <text x={lx} y={ly} className="lb3 pp-l">{label}</text>}</g>;
}

/** Khối đa diện lồi: cạnh khuất tự vẽ nét đứt theo góc nhìn. extra là các đoạn phụ (đường chéo, giao tuyến…). */
export function Solid({ V, F, extra = [], shade = true, faceCls }: { V: P3[]; F: number[][]; extra?: { a: P3; b: P3; cls?: string }[]; shade?: boolean; faceCls?: (i: number) => string | undefined }) {
  const { pr, e } = useSpace();
  const ctr = mul(V.reduce((s, p) => add(s, p), [0, 0, 0] as P3), 1 / V.length);
  const planes = F.map(f => {
    let n = cross(sub(V[f[1]], V[f[0]]), sub(V[f[2]], V[f[0]]));
    if (dot(n, sub(V[f[0]], ctr)) < 0) n = mul(n, -1);
    const l = len(n); n = mul(n, 1 / l);
    return { n, d: dot(n, V[f[0]]), front: dot(n, e) > 1e-9 };
  });
  const span = Math.max(...V.map(p => len(sub(p, ctr))));
  const eps = 1e-6 * Math.max(1, span);
  /** Một điểm khuất nếu nằm trong khối, hoặc chỉ nằm trên các mặt quay ra sau. */
  const hidden = (p: P3) => {
    const ds = planes.map(pl => dot(pl.n, p) - pl.d);
    if (ds.some(d => d > eps)) return false; // ở ngoài khối
    const on = planes.filter((_, i) => Math.abs(ds[i]) <= eps);
    if (!on.length) return true; // ở trong khối
    return !on.some(pl => pl.front);
  };
  const edges = new Map<string, [number, number]>();
  F.forEach(f => f.forEach((a, i) => { const b = f[(i + 1) % f.length]; const key = a < b ? `${a}-${b}` : `${b}-${a}`; if (!edges.has(key)) edges.set(key, [a, b]); }));
  const seg = (a: P3, b: P3, cls: string, key: string) => {
    const [x1, y1] = pr(a), [x2, y2] = pr(b);
    const hid = [0.25, 0.5, 0.75].some(t => hidden(lerp(a, b, t)));
    return <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} className={cls + (hid ? ' hid' : '')} />;
  };
  return <g>
    {shade && F.map((f, i) => planes[i].front ? <polygon key={'f' + i} points={f.map(j => pr(V[j]).join(',')).join(' ')} className={faceCls?.(i) ?? 'fc3'} /> : null)}
    {[...edges.values()].map(([a, b]) => seg(V[a], V[b], 'e3', 'e' + a + '-' + b))}
    {extra.map((x, i) => seg(x.a, x.b, x.cls ?? 'e3 x3', 'x' + i))}
  </g>;
}

/** Giao điểm đường thẳng AB với mặt phẳng qua P có pháp tuyến n (t theo tham số A + t(B − A)). */
export function hitPlane(A: P3, B: P3, P: P3, n: P3) {
  const d = sub(B, A), den = dot(n, d);
  if (Math.abs(den) < 1e-12) return null;
  const t = dot(n, sub(P, A)) / den;
  return { t, p: lerp(A, B, t) };
}
/** Thiết diện của khối lồi (cho bằng cạnh) với mặt phẳng: trả về đa giác đã sắp thứ tự. */
export function section(V: P3[], E: [number, number][], P: P3, n: P3): P3[] {
  const pts: P3[] = [];
  E.forEach(([a, b]) => { const h = hitPlane(V[a], V[b], P, n); if (h && h.t >= -1e-9 && h.t <= 1 + 1e-9 && !pts.some(q => len(sub(q, h.p)) < 1e-7)) pts.push(h.p); });
  if (pts.length < 3) return pts;
  const c = mul(pts.reduce((s, p) => add(s, p), [0, 0, 0] as P3), 1 / pts.length);
  const ux = sub(pts[0], c), uy = cross(n, ux);
  return pts.sort((p, q) => Math.atan2(dot(sub(p, c), uy), dot(sub(p, c), ux)) - Math.atan2(dot(sub(q, c), uy), dot(sub(q, c), ux)));
}
export const edgesOf = (F: number[][]) => { const m = new Map<string, [number, number]>(); F.forEach(f => f.forEach((a, i) => { const b = f[(i + 1) % f.length]; m.set(a < b ? `${a}-${b}` : `${b}-${a}`, [a, b]); })); return [...m.values()]; };

/* ---------- Các khối hay dùng ---------- */
/** Hình chóp S.ABCD đáy hình bình hành (mặc định hình vuông cạnh 2 tâm O, cao h). */
export function pyramid4(h = 2.6, skew = 0): { V: P3[]; F: number[][]; S: P3; A: P3; B: P3; C: P3; D: P3; O: P3 } {
  const A: P3 = [-1, -1, 0], B: P3 = [1, -1, 0], Cc: P3 = [1, 1, 0], D: P3 = [-1, 1, 0], S: P3 = [skew, 0, h];
  return { V: [S, A, B, Cc, D], F: [[1, 2, 3, 4], [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1]], S, A, B, C: Cc, D, O: [0, 0, 0] };
}
/** Hình chóp tam giác S.ABC. */
export function pyramid3(h = 2.4): { V: P3[]; F: number[][]; S: P3; A: P3; B: P3; C: P3 } {
  const A: P3 = [-1.2, -0.9, 0], B: P3 = [1.4, -0.7, 0], Cc: P3 = [0.1, 1.3, 0], S: P3 = [0, -0.1, h];
  return { V: [S, A, B, Cc], F: [[1, 2, 3], [0, 1, 2], [0, 2, 3], [0, 3, 1]], S, A, B, C: Cc };
}
/** Hình hộp ABCD.A'B'C'D' (mặc định hình lập phương cạnh 2). */
export function box(a = 2, b = 2, c = 2): { V: P3[]; F: number[][] } {
  const x = a / 2, y = b / 2;
  const V: P3[] = [[-x, -y, 0], [x, -y, 0], [x, y, 0], [-x, y, 0], [-x, -y, c], [x, -y, c], [x, y, c], [-x, y, c]];
  return { V, F: [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]] };
}
/** Lăng trụ tam giác ABC.A'B'C'. */
export function prism3(h = 2.2): { V: P3[]; F: number[][] } {
  const A: P3 = [-1.2, -0.8, 0], B: P3 = [1.3, -0.8, 0], Cc: P3 = [0, 1.2, 0];
  const V: P3[] = [A, B, Cc, add(A, [0, 0, h]), add(B, [0, 0, h]), add(Cc, [0, 0, h])];
  return { V, F: [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]] };
}

const unit = (a: P3) => mul(a, 1 / (len(a) || 1));
/** Dấu góc vuông tại o giữa hai hướng tới a và b. */
export function Right3({ o, a, b, s = 0.22, cls = 'mk3' }: { o: P3; a: P3; b: P3; s?: number; cls?: string }) {
  const { pr } = useSpace(); const u = mul(unit(sub(a, o)), s), v = mul(unit(sub(b, o)), s);
  const pts = [add(o, u), add(add(o, u), v), add(o, v)].map(p => pr(p).join(',')).join(' ');
  return <polyline points={pts} className={cls} />;
}
/** Cung góc tại o giữa hai hướng tới a và b, kèm nhãn. */
export function Arc3({ o, a, b, r = 0.42, cls = 'mk3', label, lr = 1.45 }: { o: P3; a: P3; b: P3; r?: number; cls?: string; label?: React.ReactNode; lr?: number }) {
  const { pr } = useSpace(); const u = unit(sub(a, o)), v0 = unit(sub(b, o));
  const c = Math.max(-1, Math.min(1, dot(u, v0))), th = Math.acos(c);
  const w = unit(sub(v0, mul(u, c)));
  const P = (t: number, rr = r) => pr(add(o, add(mul(u, rr * Math.cos(t)), mul(w, rr * Math.sin(t)))));
  const pts = Array.from({ length: 17 }, (_, i) => P((th * i) / 16).join(',')).join(' ');
  const [lx, ly] = P(th / 2, r * lr);
  return <g><polyline points={pts} className={cls} />{label && <text x={lx} y={ly + 5} textAnchor="middle" className="lb3 mk3-l">{label}</text>}</g>;
}
/** Góc (độ) giữa hai đường thẳng có vectơ chỉ phương u, v. */
export const angLines = (u: P3, v: P3) => (Math.acos(Math.min(1, Math.abs(dot(u, v)) / (len(u) * len(v)))) * 180) / Math.PI;
export const angVec = (u: P3, v: P3) => (Math.acos(Math.max(-1, Math.min(1, dot(u, v) / (len(u) * len(v))))) * 180) / Math.PI;

/** Vectơ trong không gian: đoạn có đầu mũi tên. */
export function Vec3({ a, b, cls = 'a3', label, dx = 8, dy = -8, anchor = 'start' }: { a: P3; b: P3; cls?: string; label?: React.ReactNode; dx?: number; dy?: number; anchor?: 'start' | 'middle' | 'end' }) {
  const { pr } = useSpace();
  const [x1, y1] = pr(a), [x2, y2] = pr(b), L = Math.hypot(x2 - x1, y2 - y1);
  if (L < 1) return null;
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(14, L * 0.45), w = h * 0.45;
  const bx = x2 - ux * h, by = y2 - uy * h;
  const [mx, my] = pr(mid(a, b));
  return <g>
    <line x1={x1} y1={y1} x2={bx} y2={by} className={'e3 ' + cls} />
    <polygon points={`${x2},${y2} ${bx - uy * w},${by + ux * w} ${bx + uy * w},${by - ux * w}`} className={'hd3 ' + cls} />
    {label && <text x={mx + dx} y={my + dy} textAnchor={anchor} className={'lb3 ' + cls + '-t'}>{label}</text>}
  </g>;
}

/** Hệ trục Oxyz có vạch chia. */
export function Axes3({ n = 4, m = 1, ticks = true, neg = 0.6 }: { n?: number; m?: number; ticks?: boolean; neg?: number }) {
  const ax: [P3, string][] = [[[1, 0, 0], 'x'], [[0, 1, 0], 'y'], [[0, 0, 1], 'z']];
  return <g className="ax3">
    {ax.map(([d, t]) => <g key={t}>
      <Line3 a={mul(d, -neg)} b={[0, 0, 0]} cls="e3 ax3-l hid" />
      <Vec3 a={[0, 0, 0]} b={mul(d, n + 0.6)} cls="ax3-v" />
      <Label3 p={mul(d, n + 0.95)} cls="lb3 ax3-t">{t}</Label3>
      {ticks && Array.from({ length: Math.floor(n / m) }, (_, i) => (i + 1) * m).map(v => <Pt3 key={v} p={mul(d, v)} r={2.4} cls="pt3 tk3" />)}
    </g>)}
    <Label3 p={[0, 0, 0]} dx={-12} dy={16}>O</Label3>
  </g>;
}

/** Hai vectơ đơn vị vuông góc với nhau và với n. */
export function basis(n: P3): [P3, P3] {
  const L = len(n) || 1, w: P3 = [n[0] / L, n[1] / L, n[2] / L];
  const t: P3 = Math.abs(w[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
  let u = cross(w, t); u = mul(u, 1 / len(u));
  return [u, cross(w, u)];
}
/** Một mảnh mặt phẳng hình vuông tâm p, pháp tuyến n, nửa cạnh s. */
export function Patch({ p, n, s = 2, cls = 'pp3' }: { p: P3; n: P3; s?: number; cls?: string }) {
  const [u, v] = basis(n);
  const P = (a: number, b: number) => add(p, add(mul(u, a * s), mul(v, b * s)));
  return <Poly3 pts={[P(-1, -1), P(1, -1), P(1, 1), P(-1, 1)]} cls={cls} />;
}
/** Đường tròn trong không gian: tâm c, pháp tuyến n, bán kính r. */
export function Ring3({ c, n, r, cls = 'e3', dash }: { c: P3; n: P3; r: number; cls?: string; dash?: boolean }) {
  const { pr } = useSpace(); const [u, v] = basis(n);
  const pts = Array.from({ length: 73 }, (_, i) => { const t = (i * Math.PI) / 36; return pr(add(c, add(mul(u, r * Math.cos(t)), mul(v, r * Math.sin(t))))).join(','); });
  return <polyline points={pts.join(' ')} className={cls + (dash ? ' hid' : '')} fill="none" />;
}
/** Mặt cầu: đường viền và đường xích đạo. */
export function Ball({ c, R, cls = 'ball3' }: { c: P3; R: number; cls?: string }) {
  const { pr, e } = useSpace();
  const [x, y] = pr(c), [u] = basis(e), [x2, y2] = pr(add(c, mul(u, R)));
  return <g>
    <circle cx={x} cy={y} r={Math.hypot(x2 - x, y2 - y)} className={cls} />
    <Ring3 c={c} n={[0, 0, 1]} r={R} cls="e3 ring3" />
  </g>;
}
