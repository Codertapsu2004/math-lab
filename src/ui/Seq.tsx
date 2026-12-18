import { Plane, Dot, Seg, type View } from './Plane';
import { num } from '../lib/fmt';

/** Số dạng TeX với dấu phẩy thập phân, làm tròn d chữ số. */
export const tx = (v: number, d = 3) => {
  if (!isFinite(v)) return '?';
  const r = Math.round(v * 10 ** d) / 10 ** d;
  return (Object.is(r, -0) ? 0 : r).toString().replace('.', '{,}');
};
/** Phân số tối giản dạng TeX. */
export function frac(p: number, q: number): string {
  if (q < 0) { p = -p; q = -q; }
  const g = gcd(Math.abs(p), q) || 1;
  p /= g; q /= g;
  if (q === 1) return String(p);
  return `${p < 0 ? '-' : ''}\\tfrac{${Math.abs(p)}}{${q}}`;
}
export const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);

/** Biểu diễn dãy số: điểm (n; u_n) với đường gióng xuống trục hoành. */
export function SeqPlot({ us, v, cls = 'dt dt-c', hi, extra, H, step, label, ystep, ylabel }: { us: number[]; v: View; cls?: string; hi?: number; extra?: React.ReactNode; H?: number; step?: number; label?: number; ystep?: number; ylabel?: number }) {
  return (
    <Plane v={v} H={H} step={step} label={label} ystep={ystep} ylabel={ylabel}>
      {us.map((u, i) => <Seg key={'s' + i} x1={i + 1} y1={0} x2={i + 1} y2={u} cls="sg-dash" />)}
      {extra}
      {us.map((u, i) => <Dot key={'d' + i} x={i + 1} y={u} r={hi === i + 1 ? 8 : 5.5} cls={hi === i + 1 ? 'dt dt-v' : cls} />)}
    </Plane>
  );
}

/** Bảng vài số hạng đầu. */
export function TermTable({ us, name = 'u', hi, d = 3 }: { us: number[]; name?: string; hi?: number; d?: number }) {
  return (
    <div className="vt-w"><table className="vt"><tbody>
      <tr><th>n</th>{us.map((_, i) => <td key={i} className={hi === i + 1 ? 'on' : ''}>{i + 1}</td>)}</tr>
      <tr><th>{name}<sub>n</sub></th>{us.map((u, i) => <td key={i} className={hi === i + 1 ? 'on' : ''}>{num(Math.round(u * 10 ** d) / 10 ** d, d)}</td>)}</tr>
    </tbody></table></div>
  );
}

/** Khung nhìn vừa với các số hạng. */
export function fitView(us: number[], pad = 0.15): View {
  let lo = Math.min(0, ...us), hi = Math.max(0, ...us);
  if (hi - lo < 1e-9) hi = lo + 1;
  const d = (hi - lo) * pad;
  return { x0: -0.6, x1: us.length + 0.8, y0: lo - d, y1: hi + d };
}
