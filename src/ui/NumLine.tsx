/** Trục số dùng chung: vẽ các tập con của R dưới dạng hợp các khoảng, đoạn, nửa khoảng. */
export type Iv = { a: number; b: number; ca: boolean; cb: boolean };
const fmt = (x: number) => (Number.isInteger(x) ? String(x) : String(Math.round(x * 100) / 100).replace('.', ',')).replace('-', '−');
const tex = (x: number) => x === -Infinity ? '-\\infty' : x === Infinity ? '+\\infty' : (Number.isInteger(x) ? String(x) : String(Math.round(x * 100) / 100).replace('.', '{,}'));

/** Từ hàm thuộc mem(x) và các điểm mút, dựng danh sách khoảng (gộp các khoảng liền nhau). */
export function toIvs(mem: (x: number) => boolean, pts: number[]): Iv[] {
  const p = [...new Set(pts.filter(Number.isFinite))].sort((u, v) => u - v);
  const xs = [-Infinity, ...p, Infinity];
  const out: Iv[] = [];
  let prevIn = false;
  const add = (a: number, b: number, point: boolean) => {
    const L = out[out.length - 1];
    if (prevIn && L) { L.b = b; L.cb = point; } else out.push({ a, b, ca: point, cb: point });
  };
  for (let i = 0; i + 1 < xs.length; i++) {
    const a = xs[i], b = xs[i + 1];
    if (i > 0) { const m = mem(a); if (m) add(a, a, true); prevIn = m; }
    const mid = a === -Infinity ? (b === Infinity ? 0 : b - 1) : b === Infinity ? a + 1 : (a + b) / 2;
    const m = mem(mid); if (m) { add(a, b, false); out[out.length - 1].cb = false; } prevIn = m;
  }
  return out;
}
export const inIvs = (ivs: Iv[], x: number) => ivs.some(v => (x > v.a || (v.ca && x === v.a)) && (x < v.b || (v.cb && x === v.b)));

/** Viết tập dưới dạng TeX: ∅, {a}, (a; b], hợp các khoảng. */
export function ivTex(ivs: Iv[]): string {
  if (!ivs.length) return '\\varnothing';
  return ivs.map(v => v.a === v.b ? `\\{${tex(v.a)}\\}` : `${v.ca ? '[' : '('}${tex(v.a)};\\,${tex(v.b)}${v.cb ? ']' : ')'}`).join(' \\cup ');
}

export type Row = { ivs: Iv[]; label?: string; cls?: string };
/** Vẽ nhiều hàng trên cùng một trục. Phần được chọn tô đậm, mút đặc là thuộc, mút rỗng là không thuộc. */
export function NumLine({ lo, hi, rows, ticks, H = 0 }: { lo: number; hi: number; rows: Row[]; ticks?: number[]; H?: number }) {
  const W = 640, pad = 34, rh = 34, top = 14;
  const h = H || top + rows.length * rh + 30;
  const X = (x: number) => pad + (Math.max(lo, Math.min(hi, x)) - lo) / (hi - lo) * (W - 2 * pad);
  const tk = ticks ?? Array.from({ length: Math.floor(hi) - Math.ceil(lo) + 1 }, (_, i) => Math.ceil(lo) + i);
  const ends = new Set<number>(); rows.forEach(r => r.ivs.forEach(v => { if (Number.isFinite(v.a)) ends.add(v.a); if (Number.isFinite(v.b)) ends.add(v.b); }));
  const yAx = top + rows.length * rh + 2;
  return (
    <svg className="nl" viewBox={`0 0 ${W} ${h}`} role="img" aria-label="Trục số">
      {[...ends].map(e => <line key={'g' + e} x1={X(e)} x2={X(e)} y1={top - 6} y2={yAx} className="nl-g" />)}
      {rows.map((r, i) => {
        const y = top + i * rh + rh / 2;
        return <g key={i} className={'nl-r ' + (r.cls ?? 'c1')}>
          <line x1={pad - 10} x2={W - pad + 10} y1={y} y2={y} className="nl-base" />
          {r.label && <text x={4} y={y + 5} className="nl-l">{r.label}</text>}
          {r.ivs.map((v, j) => <g key={j}>
            {v.a !== v.b && <line x1={X(v.a)} x2={X(v.b)} y1={y} y2={y} className="nl-on" />}
            {v.a === -Infinity && <path d={`M${pad - 12} ${y} l10 -6 v12z`} className="nl-ar" />}
            {v.b === Infinity && <path d={`M${W - pad + 12} ${y} l-10 -6 v12z`} className="nl-ar" />}
            {Number.isFinite(v.a) && <circle cx={X(v.a)} cy={y} r={6} className={v.ca ? 'nl-c' : 'nl-o'} />}
            {Number.isFinite(v.b) && v.b !== v.a && <circle cx={X(v.b)} cy={y} r={6} className={v.cb ? 'nl-c' : 'nl-o'} />}
          </g>)}
        </g>;
      })}
      <line x1={pad - 14} x2={W - pad + 14} y1={yAx} y2={yAx} className="nl-ax" markerEnd="" />
      <path d={`M${W - pad + 16} ${yAx} l-9 -5 v10z`} className="nl-axh" />
      {tk.map(t => <g key={t}><line x1={X(t)} x2={X(t)} y1={yAx - 4} y2={yAx + 4} className="nl-ax" /><text x={X(t)} y={yAx + 20} className={'nl-t' + (ends.has(t) ? ' on' : '')}>{fmt(t)}</text></g>)}
    </svg>
  );
}
