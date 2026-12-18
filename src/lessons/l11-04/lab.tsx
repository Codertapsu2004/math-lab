import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Plane, Dot, Seg, Curve, Tag } from '../../ui/Plane';
import { Circ } from '../../ui/Conic';
import { num } from '../../lib/fmt';
import { DEG, PiTicks, exactTex, solSin, solCos, solTan, radTex } from '../../ui/Trig';

const PI = Math.PI;
const n2 = (v: number) => (Math.abs(v) < 5e-4 ? 0 : v).toFixed(2).replace('.', '{,}');
const mTex = (v: number) => exactTex(v) ?? n2(v);

/* ---------- Khởi động: đường ngang cắt sóng ---------- */
export function Waves() {
  const [m, setM] = useState(0.5);
  const xs: number[] = [];
  if (Math.abs(m) <= 1) { const a = Math.asin(m); for (let k = -3; k <= 3; k++) for (const x of [a + 2 * k * PI, PI - a + 2 * k * PI]) if (x > -6.5 && x < 9.6 && !xs.some(y => Math.abs(y - x) < 1e-9)) xs.push(x); }
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Kéo đường ngang <M t="y = m" /> lên xuống. Nó cắt sóng <M t="y = \sin x" /> ở bao nhiêu điểm? Mỗi giao điểm là một nghiệm của <M t="\sin x = m" />.</p>
      <Plane v={{ x0: -6.6, x1: 9.7, y0: -1.7, y1: 1.7 }} H={260} noNums>
        <PiTicks />
        <Curve f={Math.sin} n={600} />
        <Seg x1={-6.6} y1={m} x2={9.7} y2={m} cls="ln l2" />
        {xs.map(x => <Dot key={x} x={x} y={m} r={6} cls="dt dt-s" />)}
      </Plane>
      <div className="fig-ctl"><Slider label={<><M t={`m = ${n2(m)}`} /></>} v={m} set={setM} min={-1.5} max={1.5} step={0.05} /></div>
      <p className={'fig-eq ' + (Math.abs(m) <= 1 ? 'ok' : 'no')} style={{ margin: 0 }}>{Math.abs(m) <= 1 ? <>Trong khung hình có {xs.length} giao điểm.<Unsol> Nhưng sóng còn kéo dài mãi về hai phía. Vậy phương trình có bao nhiêu nghiệm, và viết hết chúng ra bằng cách nào?</Unsol><Sol> Sóng còn kéo dài mãi về hai phía: phương trình có vô số nghiệm.</Sol></> : <>Đường ngang không cắt sóng<Sol> vì nằm ngoài dải <M t="[-1;\,1]" />: phương trình vô nghiệm</Sol>.</>}</p>
    </div>
  );
}

/* ---------- Thao tác: giải trên đường tròn lượng giác ---------- */
type F = 'sin' | 'cos' | 'tan';
const SC = [-1, -Math.sqrt(3) / 2, -Math.SQRT2 / 2, -0.5, 0, 0.5, Math.SQRT2 / 2, Math.sqrt(3) / 2, 1];
const TN = [-Math.sqrt(3), -1, -Math.sqrt(3) / 3, 0, Math.sqrt(3) / 3, 1, Math.sqrt(3)];
export function SolveLab() {
  const [f, setF] = useState<F>('sin'), [i, setI] = useState(6);
  const list = f === 'tan' ? TN : [-1.3, ...SC, 1.3];
  const idx = Math.min(i, list.length - 1), m = list[idx], none = f !== 'tan' && Math.abs(m) > 1;
  let a = 0, sol = '', pts: [number, number][] = [];
  if (!none) {
    if (f === 'sin') { a = Math.round(Math.asin(m) / DEG); sol = solSin(a); pts = [[Math.cos(a * DEG), m], [-Math.cos(a * DEG), m]]; }
    if (f === 'cos') { a = Math.round(Math.acos(m) / DEG); sol = solCos(a); pts = [[m, Math.sin(a * DEG)], [m, -Math.sin(a * DEG)]]; }
    if (f === 'tan') { a = Math.round(Math.atan(m) / DEG); sol = solTan(a); pts = [[Math.cos(a * DEG), Math.sin(a * DEG)], [-Math.cos(a * DEG), -Math.sin(a * DEG)]]; }
  }
  const g = f === 'sin' ? Math.sin : f === 'cos' ? Math.cos : Math.tan;
  const roots: number[] = [];
  if (!none) for (let k = -3; k <= 3; k++) {
    const c = f === 'tan' ? [a * DEG + k * PI] : f === 'sin' ? [a * DEG + 2 * k * PI, PI - a * DEG + 2 * k * PI] : [a * DEG + 2 * k * PI, -a * DEG + 2 * k * PI];
    for (const x of c) if (Math.abs(x) <= 2 * PI + 1e-9 && !roots.some(y => Math.abs(y - x) < 1e-9)) roots.push(x);
  }
  return (
    <div className="fig nw">
      <div className="fig-btns">{(['sin', 'cos', 'tan'] as F[]).map(z => <button key={z} className={'tg' + (z === f ? ' on' : '')} onClick={() => { setF(z); setI(z === 'tan' ? 5 : 6); }}>{z} x = m</button>)}</div>
      <div className="two">
        <Plane v={{ x0: -1.6, x1: 1.9, y0: -1.75, y1: 1.75 }} W={360} step={0.5} label={1}>
          <Circ x={0} y={0} r={1} />
          {f === 'sin' && <Seg x1={-1.6} y1={m} x2={1.9} y2={m} cls="ln l2" />}
          {f === 'cos' && <Seg x1={m} y1={-1.9} x2={m} y2={1.9} cls="ln l2" />}
          {f === 'tan' && <><Seg x1={1} y1={-1.9} x2={1} y2={1.9} cls="sg-dash" /><Seg x1={pts[1][0]} y1={pts[1][1]} x2={1} y2={m} cls="ln l2" /><Dot x={1} y={m} r={5} cls="dt dt-y" label="T" dx={8} dy={4} /></>}
          {pts.map(([x, y], j) => <g key={j}><Seg x1={0} y1={0} x2={x} y2={y} cls={j ? 'sg-r2' : 'sg-r'} /><Dot x={x} y={y} r={7} cls={j ? 'dt dt-s' : 'dt dt-c'} /></g>)}
        </Plane>
        <Plane v={{ x0: -6.8, x1: 6.8, y0: -2, y1: 2 }} W={600} H={240} noNums>
          <PiTicks y={-0.3} />
          <Curve f={g} n={800} />
          <Seg x1={-6.8} y1={m} x2={6.8} y2={m} cls="ln l2" />
          {roots.map(x => <Dot key={x} x={x} y={m} r={6} cls="dt dt-s" />)}
          <Tag x={6.6} y={m + 0.12} anchor="end" cls="br">y = m</Tag>
        </Plane>
      </div>
      <div className="fig-ctl"><Slider label={<>Giá trị <M t={`m = ${mTex(m)}`} /></>} v={idx} set={setI} min={0} max={list.length - 1} step={1} show={num(m)} /></div>
      <p className={'fig-eq ' + (none ? 'no' : 'ok')}><span>{none ? <>Vì <M t={`-1 \\le \\${f} x \\le 1`} /> nên phương trình vô nghiệm.</> : <M t={`\\${f} x = ${mTex(m)} = \\${f}\\left(${radTex(a)}\\right) \\iff ${sol}\\quad(k\\in\\mathbb Z)`} />}</span></p>
      {!none && <p className="muted" style={{ margin: 0 }}>Trên đoạn <M t="[-2\pi;\,2\pi]" /> có {roots.length} nghiệm (các chấm trên đồ thị).</p>}
    </div>
  );
}

/* ---------- Quan sát: nghiệm trong một khoảng ---------- */
export function CountLab() {
  const [b, setB] = useState(2 * PI);
  const a0 = PI / 6, roots: number[] = [];
  for (let k = 0; k <= 3; k++) for (const x of [a0 + 2 * k * PI, PI - a0 + 2 * k * PI]) if (x <= b + 1e-9) roots.push(x);
  roots.sort((p, q) => p - q);
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Phương trình <M t="\sin x = \tfrac12" />. Kéo đầu mút phải <M t="b" /> và đếm số nghiệm thuộc <M t="[0;\,b]" />.</p>
      <Plane v={{ x0: -0.6, x1: 13, y0: -1.5, y1: 1.5 }} H={240} noNums>
        <PiTicks y={-0.28} />
        <Seg x1={0} y1={-1.3} x2={b} y2={-1.3} cls="sg-r2" />
        <Curve f={Math.sin} n={600} cls="cv-ghost" />
        <Curve f={Math.sin} from={0} to={b} n={600} />
        <Seg x1={-0.6} y1={0.5} x2={13} y2={0.5} cls="ln l2" />
        {roots.map(x => <Dot key={x} x={x} y={0.5} r={6} cls="dt dt-s" />)}
      </Plane>
      <div className="fig-ctl"><Slider label={<>Đầu mút <M t={`b \\approx ${n2(b)}`} /></>} v={b} set={setB} min={0.3} max={12.6} step={0.05} /></div>
      <p className="fig-eq"><span>Có {roots.length} nghiệm: {roots.length ? <M t={roots.map(x => radTex(Math.round(x / DEG))).join(',\\ ')} /> : 'chưa có'}.</span></p>
    </div>
  );
}
