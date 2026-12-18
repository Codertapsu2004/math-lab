import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Seg, Tag } from '../../ui/Plane';
import { SeqPlot, TermTable, fitView, tx } from '../../ui/Seq';

/* ---------- Khởi động: xếp que diêm ---------- */
export function Matches() {
  const [n, setN] = useState(3);
  const s = 52, x0 = 20, y0 = 24;
  const sticks: [number, number, number, number][] = [];
  for (let i = 0; i < n; i++) {
    const x = x0 + i * s;
    sticks.push([x, y0, x + s, y0], [x, y0 + s, x + s, y0 + s], [x + s, y0, x + s, y0 + s]);
  }
  sticks.push([x0, y0, x0, y0 + s]);
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Xếp một hàng ô vuông bằng que diêm. Hình thứ <M t="n" /> có <M t="n" /> ô. Hình thứ 20 cần bao nhiêu que?</p>
      <svg viewBox={`0 0 ${x0 * 2 + Math.max(n, 5) * s} ${y0 * 2 + s}`} style={{ width: '100%', maxWidth: 600, display: 'block', margin: '0 auto' }} role="img" aria-label="Hàng ô vuông que diêm">
        {sticks.map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} className="sg-r" strokeLinecap="round" />)}
        {sticks.map(([a, b], i) => <circle key={'h' + i} cx={a} cy={b} r={4} fill="var(--bad)" />)}
      </svg>
      <div className="fig-ctl"><Slider label={<>Hình thứ <M t={`n = ${n}`} /></>} v={n} set={setN} min={1} max={10} step={1} /></div>
      <TermTable us={Array.from({ length: 6 }, (_, i) => 3 * (i + 1) + 1)} hi={n <= 6 ? n : undefined} d={0} />
      <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Hình thứ {n} dùng {3 * n + 1} que. Không vẽ ra, làm sao biết hình thứ 20, hay hình thứ 100, cần bao nhiêu que?</p></Unsol>
      <Sol><p className="fig-eq ok" style={{ margin: 0 }}><span>Hình thứ {n} dùng <M t={`u_{${n}} = 3\\cdot ${n} + 1 = ${3 * n + 1}`} /> que. Hình thứ 20 cần <M t="u_{20} = 61" /> que.</span></p></Sol>
    </div>
  );
}

/* ---------- Thao tác: xem một dãy số ---------- */
type S = { t: string; u: (n: number, p: number) => number; mono: string; bound: [string, string?]; rec?: boolean };
const SEQS: S[] = [
  { t: 'u_n = 2n - 1', u: n => 2 * n - 1, mono: 'tăng', bound: ['bị chặn dưới bởi 1, không bị chặn trên'] },
  { t: 'u_n = \\dfrac{1}{n}', u: n => 1 / n, mono: 'giảm', bound: ['bị chặn', '0 < u_n \\le 1'] },
  { t: 'u_n = (-1)^n', u: n => (n % 2 ? -1 : 1), mono: 'không tăng, không giảm', bound: ['bị chặn', '-1 \\le u_n \\le 1'] },
  { t: 'u_n = \\dfrac{n}{n+1}', u: n => n / (n + 1), mono: 'tăng', bound: ['bị chặn', '\\tfrac12 \\le u_n < 1'] },
  { t: 'u_n = 10 - n^2', u: n => 10 - n * n, mono: 'giảm', bound: ['bị chặn trên bởi 9, không bị chặn dưới'] },
  { t: 'u_1 = 1,\\ u_{n+1} = \\tfrac12 u_n + 2', u: (n) => { let u = 1; for (let i = 1; i < n; i++) u = u / 2 + 2; return u; }, mono: 'tăng', bound: ['bị chặn', '1 \\le u_n < 4'], rec: true },
];
export function SeqLab() {
  const [e, setE] = useState(0), [N, setN] = useState(8), [k, setK] = useState(3);
  const s = SEQS[e];
  const us = Array.from({ length: N }, (_, i) => s.u(i + 1, 0));
  const kk = Math.min(k, N);
  const v = fitView(us);
  const span = v.y1 - v.y0, ys = span > 40 ? 10 : span > 12 ? 2 : span > 4 ? 1 : 0.5;
  return (
    <div className="fig nw">
      <div className="seg-tabs">{SEQS.map((x, i) => <button key={i} type="button" className={i === e ? 'on' : ''} onClick={() => setE(i)}><M t={x.t} /></button>)}</div>
      <SeqPlot us={us} v={v} H={300} ystep={ys} ylabel={ys} hi={kk} extra={s.rec ? <><Seg x1={-1} y1={4} x2={N + 1} y2={4} cls="sg-d" /><Tag x={N - 0.2} y={4.3} anchor="end">y = 4</Tag></> : undefined} />
      <div className="fig-ctl">
        <Slider label={<>Số số hạng <M t={`N = ${N}`} /></>} v={N} set={setN} min={3} max={12} step={1} />
        <Slider label={<>Số hạng thứ <M t={`k = ${kk}`} /></>} v={kk} set={setK} min={1} max={N} step={1} />
      </div>
      <TermTable us={us} hi={kk} />
      <p className="fig-eq" style={{ margin: 0 }}><span><M t={`u_{${kk}} = ${tx(us[kk - 1])}`} />. Dãy <M t={s.t} /> là dãy {s.mono}, {s.bound[0]}{s.bound[1] ? <>: <M t={s.bound[1]} /></> : null}.</span></p>
    </div>
  );
}

/* ---------- Quan sát: khi nào dãy tăng? ---------- */
export function MonoLab() {
  const [a, setA] = useState(2);
  const us = Array.from({ length: 10 }, (_, i) => (a * (i + 1) + 1) / (i + 3));
  const v = { x0: -0.6, x1: 10.8, y0: Math.min(-0.5, a - 0.5, ...us), y1: Math.max(1.5, a + 0.5, ...us) };
  const d = 2 * a - 1;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Dãy <M t="u_n = \dfrac{an + 1}{n + 2}" />. Đổi <M t="a" /> và xem các điểm đi lên hay đi xuống.</p>
      <SeqPlot us={us} v={v} H={280} ystep={0.5} ylabel={1} extra={<><Seg x1={-1} y1={a} x2={12} y2={a} cls="sg-d" /><Tag x={10.6} y={a + 0.12} anchor="end">{`y = ${tx(a, 1).replace('{,}', ',')}`}</Tag></>} />
      <div className="fig-ctl"><Slider label={<M t={`a = ${tx(a, 1)}`} />} v={a} set={setA} min={-2} max={4} step={0.5} /></div>
      <p className="fig-eq" style={{ margin: 0 }}><span><M t={`u_{n+1} - u_n = \\dfrac{2a - 1}{(n+2)(n+3)} = \\dfrac{${tx(d, 1)}}{(n+2)(n+3)}`} />, nên dãy {d > 0 ? 'tăng' : d < 0 ? 'giảm' : 'không đổi (dãy hằng)'}. Các số hạng luôn nằm giữa <M t={`u_1 = ${tx(us[0])}`} /> và đường <M t={`y = ${tx(a, 1)}`} />.</span></p>
    </div>
  );
}
