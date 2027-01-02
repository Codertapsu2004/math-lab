/** Công cụ thống kê dùng chung cho Chương V lớp 10 (và các bài thống kê sau): số đặc trưng, biểu đồ chấm, biểu đồ hộp. */
import { num } from '../lib/fmt';

export const sortN = (xs: number[]) => [...xs].sort((a, b) => a - b);
export const sum = (xs: number[]) => xs.reduce((s, x) => s + x, 0);
export const mean = (xs: number[]) => xs.length ? sum(xs) / xs.length : NaN;
export function median(xs: number[]) {
  const s = sortN(xs), n = s.length; if (!n) return NaN;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
}
/** Tứ phân vị theo SGK: Q2 là trung vị; Q1, Q3 là trung vị nửa dưới, nửa trên (n lẻ thì bỏ Q2 ra). */
export function quart(xs: number[]): [number, number, number] {
  const s = sortN(xs), n = s.length;
  if (n < 2) return [s[0] ?? NaN, s[0] ?? NaN, s[0] ?? NaN];
  const h = Math.floor(n / 2);
  return [median(s.slice(0, h)), median(s), median(s.slice(n - h))];
}
export function modes(xs: number[]) {
  const f = new Map<number, number>(); xs.forEach(x => f.set(x, (f.get(x) || 0) + 1));
  const mx = Math.max(...f.values());
  if (mx <= 1 && xs.length > 1) return [];
  return [...f.entries()].filter(([, c]) => c === mx).map(([v]) => v).sort((a, b) => a - b);
}
/** Phương sai theo SGK: chia cho n. */
export const vari = (xs: number[]) => { const m = mean(xs); return mean(xs.map(x => (x - m) ** 2)); };
export const sd = (xs: number[]) => Math.sqrt(vari(xs));
export function fences(xs: number[]) { const [q1, , q3] = quart(xs), d = q3 - q1; return { lo: q1 - 1.5 * d, hi: q3 + 1.5 * d, dq: d }; }
export const outliers = (xs: number[]) => { const f = fences(xs); return xs.filter(x => x < f.lo || x > f.hi); };
export const fromCounts = (lo: number, c: number[]) => c.flatMap((k, i) => Array(k).fill(lo + i) as number[]);
export const n2 = (v: number) => isNaN(v) ? '—' : num(Math.round(v * 100) / 100);
export const t2 = (v: number) => isNaN(v) ? '?' : n2(v).replace('−', '-').replace(',', '{,}');

export type Mark = { x: number; label: string; cls: string };
const W = 640;

/** Biểu đồ chấm: mỗi cột là một giá trị, mỗi chấm là một lần xuất hiện. Chạm chỗ trống trong cột để thêm, chạm chấm để bớt. */
export function DotCols({ lo, hi, counts, set, marks = [], maxH = 8, hot, unit, step = 1 }: { lo: number; hi: number; counts: number[]; set?: (c: number[]) => void; marks?: Mark[]; maxH?: number; hot?: (v: number) => boolean; unit?: string; step?: number }) {
  const pad = 30, cols = counts.length, cw = (W - 2 * pad) / cols, r = Math.min(13, cw * 0.36), gap = r * 2 + 4;
  const top = 12, base = top + maxH * gap + 6, H = base + 34 + (marks.length ? (marks.length > 2 ? 72 : 40) : 0);
  const X = (v: number) => pad + ((v - lo) / step + 0.5) * cw;
  const tap = (i: number, add: boolean) => {
    if (!set) return; const c = [...counts];
    if (add && c[i] < maxH) c[i]++; else if (!add && c[i] > 0) c[i]--;
    set(c);
  };
  const lane = (k: number) => base + 48 + (k >= 2 ? 32 : 0);
  const anc = (k: number) => k === 0 ? 'end' : k === 1 ? 'start' : 'middle';
  return (
    <svg className="sc" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Biểu đồ chấm">
      <rect width={W} height={H} rx="10" className="pl-bg" />
      {counts.map((k, i) => {
        const v = lo + i * step, x = pad + (i + 0.5) * cw;
        return <g key={i}>
          {set && <rect x={x - cw / 2} y={top} width={cw} height={base - top} className="sc-hit" onClick={() => tap(i, true)} />}
          {Array.from({ length: k }, (_, j) => <circle key={j} cx={x} cy={base - r - j * gap} r={r} className={'sc-dot' + (hot?.(v) ? ' hot' : '')} onClick={() => tap(i, false)} />)}
          <text x={x} y={base + 22} className="sc-n" textAnchor="middle">{num(v)}</text>
        </g>;
      })}
      <line x1={pad - 8} x2={W - pad + 8} y1={base} y2={base} className="sc-ax" />
      {unit && <text x={W - 8} y={top + 14} className="sc-u" textAnchor="end">{unit}</text>}
      {marks.filter(m => !isNaN(m.x)).map((m, k) => {
        const x = X(m.x), y = lane(k);
        return <g key={m.label} className={'sc-m ' + m.cls}>
          <line x1={x} x2={x} y1={top} y2={base} />{k >= 2 && <line x1={x} x2={x} y1={base + 30} y2={y - 20} />}
          <path d={`M${x} ${y - 14}l-7 -10h14z`} />
          <text x={anc(k) === 'end' ? x - 4 : anc(k) === 'start' ? x + 4 : Math.max(30, Math.min(W - 30, x))} y={y + 4} textAnchor={anc(k)}>{m.label}</text>
        </g>;
      })}
    </svg>
  );
}

/** Biểu đồ hộp: râu tới giá trị nhỏ nhất, lớn nhất không phải ngoại lệ; giá trị ngoại lệ vẽ chấm đỏ. */
export function BoxPlot({ rows, lo, hi, tick = 1 }: { rows: { xs: number[]; label?: string; cls?: string }[]; lo: number; hi: number; tick?: number }) {
  const pad = 30, rh = 64, H = rows.length * rh + 40;
  const X = (v: number) => pad + ((v - lo) / (hi - lo)) * (W - 2 * pad);
  const ticks: number[] = []; for (let t = Math.ceil(lo / tick) * tick; t <= hi + 1e-9; t += tick) ticks.push(+t.toFixed(6));
  const every = Math.ceil(ticks.length / 12);
  return (
    <svg className="sc" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Biểu đồ hộp">
      <rect width={W} height={H} rx="10" className="pl-bg" />
      {rows.map((r, i) => {
        if (!r.xs.length) return null;
        const [q1, q2, q3] = quart(r.xs), f = fences(r.xs), cy = 14 + i * rh + rh / 2 - 6;
        const inn = r.xs.filter(x => x >= f.lo && x <= f.hi), a = Math.min(...inn), b = Math.max(...inn);
        return <g key={i} className={'bx ' + (r.cls || '')}>
          {r.label && <text x={pad} y={cy - 22} className="bx-l">{r.label}</text>}
          <line x1={X(a)} x2={X(q1)} y1={cy} y2={cy} className="bx-w" /><line x1={X(q3)} x2={X(b)} y1={cy} y2={cy} className="bx-w" />
          <line x1={X(a)} x2={X(a)} y1={cy - 10} y2={cy + 10} className="bx-w" /><line x1={X(b)} x2={X(b)} y1={cy - 10} y2={cy + 10} className="bx-w" />
          <rect x={X(q1)} y={cy - 16} width={Math.max(2, X(q3) - X(q1))} height={32} className="bx-b" rx="4" />
          <line x1={X(q2)} x2={X(q2)} y1={cy - 16} y2={cy + 16} className="bx-m" />
          {r.xs.filter(x => x < f.lo || x > f.hi).map((x, j) => <circle key={j} cx={X(x)} cy={cy} r={7} className="bx-o" />)}
        </g>;
      })}
      <line x1={pad - 8} x2={W - pad + 8} y1={H - 28} y2={H - 28} className="sc-ax" />
      {ticks.map((t, k) => <g key={t}><line x1={X(t)} x2={X(t)} y1={H - 33} y2={H - 23} className="sc-ax" />{k % every === 0 && <text x={X(t)} y={H - 6} className="sc-n" textAnchor="middle">{num(t)}</text>}</g>)}
    </svg>
  );
}
