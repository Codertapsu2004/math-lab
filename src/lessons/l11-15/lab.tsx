import { useState } from 'react';
import { Unsol, useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Plane, Dot, Seg, useSc } from '../../ui/Plane';
import { tx } from '../../ui/Seq';

/* ---------- Khởi động: Achilles đuổi rùa ---------- */
export function Zeno() {
  const [n, setN] = useState(2);
  const solved = useSolved();
  const W = 600, x0 = 30, sc = 46; // 1 m = 46 px
  const P = (m: number) => x0 + m * sc;
  const ach = (10 * (1 - 0.1 ** n)) / 0.9, gap = 10 * 0.1 ** n, tor = ach + gap;
  const legs = Array.from({ length: n }, (_, i) => [(10 * (1 - 0.1 ** i)) / 0.9, (10 * (1 - 0.1 ** (i + 1))) / 0.9]);
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Achilles chạy nhanh gấp 10 lần con rùa, rùa xuất phát trước 10 m. Mỗi lần Achilles tới chỗ rùa vừa đứng thì rùa đã bò thêm được một đoạn. Achilles có đuổi kịp không?</p>
      <svg viewBox={`0 0 ${W} 150`} style={{ width: '100%', maxWidth: 600, display: 'block', margin: '0 auto' }} role="img" aria-label="Đường chạy của Achilles và con rùa">
        <line x1={x0} x2={P(12)} y1={100} y2={100} stroke="var(--edge)" strokeWidth={2.5} />
        {Array.from({ length: 13 }, (_, m) => <g key={m}><line x1={P(m)} x2={P(m)} y1={94} y2={106} stroke="var(--edge)" strokeWidth={1.5} /><text x={P(m)} y={126} textAnchor="middle" className="pl-n">{m}</text></g>)}
        <text x={P(12)} y={146} textAnchor="end" className="pl-n">mét</text>
        {solved && <><line x1={P(100 / 9)} x2={P(100 / 9)} y1={20} y2={100} className="lim-l" />
        <text x={P(100 / 9) - 6} y={18} textAnchor="end" className="pl-tag" style={{ fontSize: 14 }}>11,11… m</text></>}
        {legs.map(([a, b], i) => <path key={i} d={`M${P(a)} 88 Q${(P(a) + P(b)) / 2} ${88 - Math.max(6, 40 * 0.55 ** i)} ${P(b)} 88`} fill="none" stroke="var(--brand)" strokeWidth={2.2} />)}
        <circle cx={P(ach)} cy={100} r={9} fill="var(--brand)" stroke="var(--edge)" strokeWidth={2} />
        <text x={P(ach)} y={72} textAnchor="middle" className="pl-tag" style={{ fontSize: 13 }}>A</text>
        <rect x={P(tor) - 8} y={92} width={16} height={16} rx={4} fill="var(--ok)" stroke="var(--edge)" strokeWidth={2} />
      </svg>
      <div className="fig-ctl"><Slider label={<>Số lần đuổi <M t={`n = ${n}`} /></>} v={n} set={setN} min={0} max={8} step={1} /></div>
      <p className="fig-eq ok" style={{ margin: 0 }}><span>Sau {n} lần, Achilles đã chạy <M t={`${n ? Array.from({ length: Math.min(n, 4) }, (_, i) => tx(10 * 0.1 ** i, 4)).join(' + ') + (n > 4 ? ' + \\cdots' : '') : '0'} ${n <= 4 ? '=' : '\\approx'} ${tx(ach, 6)}\\ \\text{m}`} /> và còn cách rùa <M t={`${tx(gap, 8)}\\ \\text{m}`} />.</span></p>
      <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Khoảng cách cứ nhỏ dần nhưng chưa bao giờ bằng 0. Vậy cuối cùng Achilles có đuổi kịp rùa không? Nếu có thì ở mét thứ bao nhiêu?</p></Unsol>
    </div>
  );
}

/* ---------- Thao tác: dải epsilon ---------- */
type S = { t: string; a: number; f: (n: number) => number; lo: number; hi: number };
const SEQS: S[] = [
  { t: 'u_n = \\dfrac1n', a: 0, f: n => 1 / n, lo: -0.3, hi: 1.1 },
  { t: 'u_n = \\dfrac{(-1)^n}{n}', a: 0, f: n => (-1) ** n / n, lo: -1.1, hi: 0.7 },
  { t: 'u_n = \\dfrac{2n + 1}{n + 1}', a: 2, f: n => (2 * n + 1) / (n + 1), lo: 1.3, hi: 2.3 },
  { t: 'u_n = 2 + (-0{,}8)^n', a: 2, f: n => 2 + (-0.8) ** n, lo: 1.1, hi: 2.8 },
];
const EPS = [0.5, 0.2, 0.1, 0.05, 0.02];
function Strip({ a, e }: { a: number; e: number }) {
  const s = useSc();
  return <g><rect x={0} width={s.W} y={s.Y(a + e)} height={s.Y(a - e) - s.Y(a + e)} className="eps" />
    <line x1={0} x2={s.W} y1={s.Y(a + e)} y2={s.Y(a + e)} className="eps-l" /><line x1={0} x2={s.W} y1={s.Y(a - e)} y2={s.Y(a - e)} className="eps-l" />
    <line x1={0} x2={s.W} y1={s.Y(a)} y2={s.Y(a)} className="lim-l" /></g>;
}
export function EpsLab() {
  const [si, setSi] = useState(0), [ei, setEi] = useState(1);
  const s = SEQS[si], e = EPS[ei], K = 40;
  let N = 1;
  for (let n = 1; n <= 2000; n++) if (Math.abs(s.f(n) - s.a) >= e) N = n + 1;
  const v = { x0: -4.5, x1: K + 1.5, y0: s.lo, y1: s.hi };
  return (
    <div className="fig nw">
      <div className="seg-tabs">{SEQS.map((q, i) => <button key={i} type="button" className={i === si ? 'on' : ''} onClick={() => setSi(i)}><M t={q.t} /></button>)}</div>
      <Plane v={v} H={300} step={5} label={5} ystep={s.hi - s.lo > 1.5 ? 0.5 : 0.2} ylabel={s.hi - s.lo > 1.5 ? 0.5 : 0.2}>
        <Strip a={s.a} e={e} />
        {Array.from({ length: K }, (_, i) => i + 1).map(n => <Dot key={n} x={n} y={s.f(n)} r={4.5} cls={Math.abs(s.f(n) - s.a) < e ? 'dt dt-in' : 'dt dt-out'} />)}
        {N <= K && <Seg x1={N} y1={s.lo} x2={N} y2={s.hi} cls="sg-dash" />}
      </Plane>
      <div className="fig-ctl"><Slider label={<>Độ rộng dải <M t={`\\varepsilon = ${tx(e, 2)}`} /></>} v={ei} set={setEi} min={0} max={EPS.length - 1} step={1} show={String(e).replace('.', ',')} /></div>
      <p className="fig-eq ok" style={{ margin: 0 }}><span>Kể từ số hạng thứ <M t={`N = ${N}`} />, mọi số hạng đều nằm trong dải <M t={`(${tx(s.a - e, 2)};\\ ${tx(s.a + e, 2)})`} />. Thu hẹp dải bao nhiêu cũng vẫn tìm được N như thế, nên <M t={`\\lim u_n = ${s.a}`} />.</span></p>
    </div>
  );
}

/* ---------- Quan sát: tổng riêng của cấp số nhân ---------- */
const QS = [-0.8, -0.5, 0.3, 0.5, 0.8, 0.9, 1, 1.1];
export function SumLab() {
  const [qi, setQi] = useState(3);
  const q = QS[qi], K = 20;
  const S: number[] = []; let acc = 0;
  for (let n = 0; n < K; n++) { acc += q ** n; S.push(acc); }
  const conv = Math.abs(q) < 1, lim = 1 / (1 - q);
  const hi = conv ? Math.max(2.2, lim * 1.15) : 24;
  const v = { x0: -2.6, x1: K + 1.5, y0: -0.5, y1: hi };
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Cộng dồn cấp số nhân <M t="1 + q + q^2 + \cdots + q^{n-1}" />. Điểm thứ n là tổng riêng <M t="S_n" />.</p>
      <Plane v={v} H={300} step={2} label={4} ystep={hi > 12 ? 4 : hi > 5 ? 1 : 0.5} ylabel={hi > 12 ? 4 : hi > 5 ? 1 : 0.5}>
        {conv && <Seg x1={v.x0} y1={lim} x2={v.x1} y2={lim} cls="lim-l" />}
        {S.map((y, i) => y <= hi && <Dot key={i} x={i + 1} y={y} r={4.5} cls="dt dt-c" />)}
      </Plane>
      <div className="fig-ctl"><Slider label={<>Công bội <M t={`q = ${tx(q, 1)}`} /></>} v={qi} set={setQi} min={0} max={QS.length - 1} step={1} show={String(q).replace('.', ',')} /></div>
      <p className={'fig-eq' + (conv ? ' ok' : '')} style={{ margin: 0 }}><span>{conv
        ? <>Vì <M t={`|q| < 1`} />, <M t="q^n \to 0" /> nên <M t={`S_n = \\dfrac{1 - q^n}{1 - q} \\to \\dfrac{1}{1 - q} = ${tx(lim, 3)}`} />. Đường nét đứt là giá trị đó.</>
        : <>Với <M t={`q = ${tx(q, 1)}`} />, tổng riêng tăng mãi không dừng: <M t="S_n \to +\infty" />. Cấp số nhân chỉ có tổng khi <M t="|q| < 1" />.</>}</span></p>
    </div>
  );
}
