import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Plane, Drag, Dot } from '../../ui/Plane';
import { Out, Line, Poly, holds, ineqTex, region, lhs, type Ineq } from '../../ui/Half';
import { num } from '../../lib/fmt';

export type Pt = [number, number];
/** Đỉnh của miền nghiệm (bỏ các đỉnh trùng nhau). */
export function verts(qs: Ineq[], box: [number, number, number, number] = [-50, 50, -50, 50]): Pt[] {
  const out: Pt[] = [];
  for (const p of region(qs, box)) {
    const r: Pt = [Math.round(p[0] * 1e6) / 1e6, Math.round(p[1] * 1e6) / 1e6];
    if (!out.some(o => Math.abs(o[0] - r[0]) < 1e-6 && Math.abs(o[1] - r[1]) < 1e-6)) out.push(r);
  }
  return out;
}
const CL = ['', 'c2', 'c3', 'c4'];

/* ---------- Khởi động: xưởng bàn ghế ---------- */
// x bàn, y ghế. Gỗ: 2x + y <= 10 (m³), Công: x + 2y <= 8 (ngày công), x, y >= 0
const SHOP: [Ineq, string][] = [
  [{ a: 2, b: 1, c: 10, s: '<=' }, 'Gỗ: mỗi bàn 2 m³, mỗi ghế 1 m³, có 10 m³'],
  [{ a: 1, b: 2, c: 8, s: '<=' }, 'Công: mỗi bàn 1 ngày, mỗi ghế 2 ngày, có 8 ngày'],
  [{ a: 1, b: 0, c: 0, s: '>=' }, 'Số bàn không âm'],
  [{ a: 0, b: 1, c: 0, s: '>=' }, 'Số ghế không âm'],
];
export function Shop() {
  const [p, setP] = useState<Pt>([3, 2]);
  const [show, setShow] = useState(false);
  const all = SHOP.every(([q]) => holds(q, p[0], p[1]));
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Một xưởng làm <M t="x" /> cái bàn và <M t="y" /> cái ghế. Kéo điểm vàng để thử một kế hoạch.</p>
      <Plane v={{ x0: -1, x1: 9, y0: -1, y1: 7 }} H={360}>
        {show && SHOP.map(([q], i) => <Out key={i} q={q} />)}
        {SHOP.slice(0, 2).map(([q], i) => <Line key={i} a={q.a} b={q.b} c={q.c} cls={'hp-l ' + CL[i]} label={i ? 'công' : 'gỗ'} />)}
        <Drag x={p[0]} y={p[1]} on={(x, y) => setP([Math.round(x), Math.round(y)])} cls={all ? 'dg' : 'dg dg-bad'} label={`(${p[0]}; ${p[1]})`} />
      </Plane>
      <ul className="chk">{SHOP.map(([q, t], i) => { const ok = holds(q, p[0], p[1]); return <li key={i} className={ok ? 'ok' : 'no'}><b>{ok ? '✓' : '✗'}</b> {t}: <M t={ineqTex(q)} /></li>; })}</ul>
      <p className={'fb ' + (all ? 'ok' : 'no')}>{all ? 'Kế hoạch làm được: thỏa cả bốn điều kiện cùng lúc.' : 'Kế hoạch không làm được: có điều kiện bị vi phạm.'}</p>
      <Unsol><p className="fig-eq"><span>Thử thật nhiều kế hoạch. Những kế hoạch làm được nằm ở đâu, tạo thành hình gì? Làm sao tìm ra tất cả chúng mà không phải thử từng điểm?</span></p></Unsol>
      <Sol><div className="fig-btns"><Toggle on={show} set={setShow}>Hiện vùng kế hoạch làm được</Toggle></div></Sol>
    </div>
  );
}

/* ---------- Thêm từng bất phương trình ---------- */
const SYS: Ineq[][] = [
  [{ a: 1, b: 1, c: 5, s: '<=' }, { a: 1, b: -1, c: 1, s: '<=' }, { a: 1, b: 0, c: 0, s: '>=' }, { a: 0, b: 1, c: 0, s: '>=' }],
  [{ a: 2, b: 1, c: 8, s: '<=' }, { a: 1, b: 2, c: 7, s: '<=' }, { a: 1, b: 0, c: 0, s: '>=' }, { a: 0, b: 1, c: 0, s: '>=' }],
  [{ a: 1, b: 1, c: 2, s: '>=' }, { a: 1, b: 0, c: 4, s: '<=' }, { a: 0, b: 1, c: 3, s: '<=' }, { a: 1, b: -2, c: 0, s: '<=' }],
];
export function SysLab() {
  const [k, setK] = useState(0);
  const [n, setN] = useState(1);
  const qs = SYS[k].slice(0, n);
  const vs = n === SYS[k].length ? verts(SYS[k]) : [];
  return (
    <div className="fig nw">
      <div className="fig-btns">{SYS.map((_, i) => <Toggle key={i} on={k === i} set={() => { setK(i); setN(1); }}>Hệ {i + 1}</Toggle>)}</div>
      <p className="fig-eq"><span><M t={`\\begin{cases} ${SYS[k].map((q, i) => i < n ? ineqTex(q) : `\\color{gray}{${ineqTex(q)}}`).join(' \\\\ ')} \\end{cases}`} /></span></p>
      <Plane v={{ x0: -2, x1: 7, y0: -2, y1: 6 }} H={380}>
        {qs.map((q, i) => <Out key={i} q={q} cls={'hp-out' + (i % 2 ? ' c2' : '')} />)}
        {n === SYS[k].length && <Poly pts={region(SYS[k], [-2, 7, -2, 6])} />}
        {qs.map((q, i) => <Line key={'l' + i} a={q.a} b={q.b} c={q.c} cls={'hp-l ' + CL[i]} label={`(${i + 1})`} />)}
        {vs.map((v, i) => <Dot key={i} x={v[0]} y={v[1]} cls="dt dt-v" label={`(${num(v[0])}; ${num(v[1])})`} dx={8} dy={-8} />)}
      </Plane>
      <div className="fig-btns">
        <button type="button" className="tg on" disabled={n >= SYS[k].length} onClick={() => setN(n + 1)}>Thêm bất phương trình ({Math.min(n + 1, SYS[k].length)})</button>
        <button type="button" className="tg" disabled={n <= 1} onClick={() => setN(n - 1)}>Bớt</button>
      </div>
      {n === SYS[k].length && <p className="fb ok">Phần còn trắng (viền xanh) là miền nghiệm của hệ, một đa giác có {vs.length} đỉnh.</p>}
    </div>
  );
}

/* ---------- Tìm giá trị lớn nhất, nhỏ nhất của F = ax + by ---------- */
export function OptLab({ qs = SYS[1], fa = 3, fb = 2 }: { qs?: Ineq[]; fa?: number; fb?: number }) {
  const [a, setA] = useState(fa), [b, setB] = useState(fb);
  const vs = verts(qs);
  const val = (p: Pt) => a * p[0] + b * p[1];
  const vals = vs.map(val);
  const mx = Math.max(...vals), mn = Math.min(...vals);
  const [k, setK] = useState(4);
  return (
    <div className="fig nw">
      <p className="fig-eq"><M t={`F = ${lhs(a, b)}`} /></p>
      <Slider label={<M t="a" />} v={a} min={-3} max={4} step={1} set={setA} />
      <Slider label={<M t="b" />} v={b} min={-3} max={4} step={1} set={setB} />
      <Slider label={<>Đường mức <M t="F = k" /></>} v={k} min={-15} max={25} step={0.5} set={setK} />
      <Plane v={{ x0: -2, x1: 7, y0: -2, y1: 6 }} H={380}>
        {qs.map((q, i) => <Out key={i} q={q} />)}
        <Poly pts={region(qs, [-2, 7, -2, 6])} />
        {(a !== 0 || b !== 0) && <Line a={a} b={b} c={k} cls="hp-l c4" dash label={`F = ${num(k)}`} />}
        {vs.map((v, i) => <Dot key={i} x={v[0]} y={v[1]} cls={'dt ' + (vals[i] === mx ? 'dt-y' : vals[i] === mn ? 'dt-v' : '')} label={`F=${num(vals[i])}`} dx={8} dy={-8} />)}
      </Plane>
      <div className="vt-w"><table className="vt"><tbody>
        <tr><th>Đỉnh</th>{vs.map((v, i) => <td key={i}>({num(v[0])}; {num(v[1])})</td>)}</tr>
        <tr><th>F</th>{vals.map((f, i) => <td key={i} className={f === mx ? 'on sp' : f === mn ? 'on sn' : ''}>{num(f)}</td>)}</tr>
      </tbody></table></div>
      <p className="muted" style={{ margin: 0 }}>Kéo <M t="k" />: đường mức trượt song song. Lần cuối nó còn chạm miền nghiệm là ở một đỉnh. Lớn nhất <b>{num(mx)}</b>, nhỏ nhất <b>{num(mn)}</b>.</p>
    </div>
  );
}
