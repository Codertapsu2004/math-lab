import { useId } from 'react';

/** Một giá trị ở dòng f(x): t là chữ, up = nằm ở trên. */
export type Yv = { t: string; up: boolean };
/** Tại một mốc: một giá trị, hoặc hai giá trị trái/phải khi hàm không xác định (tiệm cận đứng). */
export type Ycell = Yv | { L: Yv; R: Yv };

/**
 * Bảng biến thiên tổng quát.
 * xs: nhãn các mốc của x (kể cả −∞, +∞).
 * d: dấu đạo hàm trên từng khoảng (dài xs.length − 1).
 * dz: ở mốc trong, '0' (đạo hàm bằng 0), '||' (không xác định) hoặc '' .
 * ys: giá trị f tại từng mốc.
 * on: chỉ số khoảng đang sáng (−1 là không).
 */
export function Bbt({ xs, d, dz, ys, on = -1, fn = 'f', aria = 'Bảng biến thiên' }: { xs: string[]; d: ('+' | '-')[]; dz?: string[]; ys: Ycell[]; on?: number; fn?: string; aria?: string }) {
  const id = useId().replace(/:/g, '');
  const n = xs.length, L = 70, step = Math.max(84, Math.min(130, 360 / (n - 1)));
  const W = L + 30 + step * (n - 1) + 30, H = 200;
  const cx = (i: number) => L + 30 + i * step;
  const top = 102, bot = 186;
  const parts = (c: Ycell) => ('L' in c ? [c.L, c.R] : [c, c]) as [Yv, Yv];
  const ty = (v: Yv) => (v.up ? top : bot);
  const anc = (i: number) => (i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle');
  const ax = (i: number) => (i === 0 ? cx(0) - 22 : i === n - 1 ? cx(i) + 22 : cx(i));
  return <svg className="bbt" viewBox={`0 0 ${W} ${H}`} style={{ maxWidth: W + 40 }} role="img" aria-label={aria}>
    <defs><marker id={'a' + id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor" /></marker></defs>
    <rect x="1" y="1" width={W - 2} height={H - 2} rx="10" className="bbt-bg" />
    <line x1={L} y1="1" x2={L} y2={H - 1} /><line x1="1" y1="40" x2={W - 1} y2="40" /><line x1="1" y1="76" x2={W - 1} y2="76" />
    <text x={L / 2} y="27" textAnchor="middle" className="bbt-h">x</text>
    <text x={L / 2} y="64" textAnchor="middle" className="bbt-h">{fn}'(x)</text>
    <text x={L / 2} y="144" textAnchor="middle" className="bbt-h">{fn}(x)</text>
    {xs.map((t, i) => <text key={'x' + i} x={ax(i)} y="27" textAnchor={anc(i)}>{t}</text>)}
    {d.map((s, i) => <text key={'d' + i} x={(cx(i) + cx(i + 1)) / 2} y="64" textAnchor="middle" className={'bbt-s ' + (s === '+' ? 'p' : 'm')}>{s}</text>)}
    {(dz || []).map((z, i) => z === '||'
      ? <g key={'z' + i}><line x1={cx(i) - 3} y1="40" x2={cx(i) - 3} y2={H - 1} /><line x1={cx(i) + 3} y1="40" x2={cx(i) + 3} y2={H - 1} /></g>
      : z ? <text key={'z' + i} x={cx(i)} y="64" textAnchor="middle">{z}</text> : null)}
    {ys.map((c, i) => {
      const [l, r] = parts(c), two = 'L' in c;
      return two
        ? <g key={'y' + i}><text x={cx(i) - 8} y={ty(l)} textAnchor="end">{l.t}</text><text x={cx(i) + 8} y={ty(r)} textAnchor="start">{r.t}</text></g>
        : <text key={'y' + i} x={ax(i)} y={ty(l)} textAnchor={anc(i)}>{l.t}</text>;
    })}
    {d.map((_, i) => {
      const a = parts(ys[i])[1], b = parts(ys[i + 1])[0];
      const x1 = cx(i) + (i === 0 ? 14 : 22), x2 = cx(i + 1) - (i + 1 === n - 1 ? 14 : 22);
      const y1 = ty(a) + (a.up ? 8 : -20), y2 = ty(b) + (b.up ? 8 : -20);
      return <line key={'a' + i} x1={x1} y1={y1} x2={x2} y2={y2} className={'bbt-ar' + (on === i ? ' on' : '')} markerEnd={`url(#a${id})`} />;
    })}
  </svg>;
}
