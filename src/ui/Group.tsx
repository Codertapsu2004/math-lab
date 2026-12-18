import { Plane, useSc, Seg, Tag } from './Plane';
import { num } from '../lib/fmt';

/** Mẫu số liệu ghép nhóm: nhóm thứ i là [a + i·h; a + (i+1)·h), tần số c[i]. */
export type G = { a: number; h: number; c: number[] };
export const gN = (g: G) => g.c.reduce((s, x) => s + x, 0);
export const gMid = (g: G, i: number) => g.a + (i + 0.5) * g.h;
export const gEdge = (g: G, i: number) => g.a + i * g.h;
export const gMean = (g: G) => g.c.reduce((s, x, i) => s + x * gMid(g, i), 0) / gN(g);
/** Phân vị: p = 1/4, 1/2, 3/4. Trả về giá trị, chỉ số nhóm chứa và tần số tích lũy trước nhóm đó. */
export function gQ(g: G, p: number) {
  const target = p * gN(g);
  let C = 0;
  for (let i = 0; i < g.c.length; i++) {
    if (C + g.c[i] >= target && g.c[i] > 0) return { v: gEdge(g, i) + ((target - C) / g.c[i]) * g.h, m: i, C, t: target };
    C += g.c[i];
  }
  return { v: gEdge(g, g.c.length), m: g.c.length - 1, C, t: target };
}
/** Mốt: nhóm có tần số lớn nhất (nhóm đầu tiên nếu trùng). */
export function gMode(g: G) {
  let m = 0;
  g.c.forEach((x, i) => { if (x > g.c[m]) m = i; });
  const a = g.c[m] - (g.c[m - 1] ?? 0), b = g.c[m] - (g.c[m + 1] ?? 0);
  return { v: gEdge(g, m) + (a + b === 0 ? 0.5 : a / (a + b)) * g.h, m, a, b };
}
export const gVar = (g: G) => { const x = gMean(g); return g.c.reduce((s, k, i) => s + k * (gMid(g, i) - x) ** 2, 0) / gN(g); };
export const tex = (v: number, d = 2) => { const r = Math.round(v * 10 ** d) / 10 ** d; return String(Object.is(r, -0) ? 0 : r).replace('.', '{,}'); };
export const ivl = (g: G, i: number) => `[${num(gEdge(g, i))};\\ ${num(gEdge(g, i + 1))})`.replace(/,(\d)/g, '{,}$1');

function Bars({ g, hi, pick, lo }: { g: G; hi?: number[]; pick?: (i: number) => void; lo?: boolean }) {
  const s = useSc();
  return <>{g.c.map((k, i) => {
    const x0 = s.X(gEdge(g, i)), x1 = s.X(gEdge(g, i + 1)), y0 = s.Y(0), y1 = s.Y(k);
    return <g key={i} onClick={pick ? () => pick(i) : undefined} style={pick ? { cursor: 'pointer' } : undefined}>
      <rect x={x0} y={Math.min(y0, y1)} width={x1 - x0} height={Math.abs(y0 - y1)} className={hi?.includes(i) ? 'bar-on' : lo ? 'bar-b' : 'bar-a'} />
      {pick && <rect x={x0} y={0} width={x1 - x0} height={y0} fill="transparent" />}
      <text x={(x0 + x1) / 2} y={y1 - 6} textAnchor="middle" className="pl-n">{k}</text>
    </g>;
  })}</>;
}

/** Biểu đồ tần số dạng cột liền nhau (tổ chức đồ). */
export function Hist({ g, hi, pick, marks = [], ymax, H = 280, ystep, children }: { g: G; hi?: number[]; pick?: (i: number) => void; marks?: { x: number; label: string; cls?: string }[]; ymax?: number; H?: number; ystep?: number; children?: React.ReactNode }) {
  const top = ymax ?? Math.max(...g.c) * 1.25 + 1;
  const ys = ystep ?? (top > 30 ? 10 : top > 12 ? 2 : 1);
  const v = { x0: g.a - g.h * 0.8, x1: gEdge(g, g.c.length) + g.h * 0.6, y0: -top * 0.1, y1: top };
  return (
    <Plane v={v} H={H} step={g.h} label={g.h} ystep={ys} ylabel={1e6}>
      <Bars g={g} hi={hi} pick={pick} />
      {children}
      {marks.map((m, k) => <g key={m.label}>
        <Seg x1={m.x} y1={0} x2={m.x} y2={top * (0.92 - 0.12 * k)} cls={'mk ' + (m.cls ?? 'mk-a')} />
        <Tag x={m.x} y={top * (0.94 - 0.12 * k)} anchor="middle" cls={m.cls === 'mk-b' ? 'ok' : m.cls === 'mk-c' ? 'bad' : 'br'}>{m.label}</Tag>
      </g>)}
    </Plane>
  );
}

/** Bảng tần số ghép nhóm. */
export function GTable({ g, hi, cum, mid }: { g: G; hi?: number[]; cum?: boolean; mid?: boolean }) {
  let C = 0;
  const cs = g.c.map(k => (C += k));
  const cl = (i: number) => (hi?.includes(i) ? 'on' : '');
  return (
    <div className="vt-w"><table className="vt"><tbody>
      <tr><th>Nhóm</th>{g.c.map((_, i) => <td key={i} className={cl(i)}>{`[${num(gEdge(g, i))}; ${num(gEdge(g, i + 1))})`}</td>)}</tr>
      {mid && <tr><th>Giá trị đại diện</th>{g.c.map((_, i) => <td key={i} className={cl(i)}>{num(gMid(g, i))}</td>)}</tr>}
      <tr><th>Tần số</th>{g.c.map((k, i) => <td key={i} className={cl(i)}>{k}</td>)}</tr>
      {cum && <tr><th>Tần số tích lũy</th>{cs.map((k, i) => <td key={i} className={cl(i)}>{k}</td>)}</tr>}
    </tbody></table></div>
  );
}
