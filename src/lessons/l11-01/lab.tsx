import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Plane, Drag, Dot, Seg, Tag } from '../../ui/Plane';
import { Circ } from '../../ui/Conic';
import { DEG, radTex, trigTex, quad, Spiral, Ticks } from '../../ui/Trig';

const U = { x0: -1.5, x1: 1.5, y0: -1.3, y1: 1.3 };
const snap = (x: number, y: number, st = 15) => { let d = Math.round(Math.atan2(y, x) / DEG / st) * st; if (d < 0) d += 360; return d % 360; };
const fmtDeg = (d: number) => `${d < 0 ? '-' : ''}${Math.abs(d)}^\\circ`;

/* ---------- Khởi động: van bánh xe ---------- */
export function Wheel() {
  const [d, setD] = useState(390);
  const x = Math.cos(d * DEG), y = Math.sin(d * DEG), base = ((d % 360) + 360) % 360, k = (d - base) / 360;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Một chiếc bánh xe quay quanh trục <M t="O" />, van xe bắt đầu ở <M t="A" />. Quay ngược chiều kim đồng hồ là chiều dương. Kéo thanh trượt và để ý: nhiều góc quay khác nhau đưa van về cùng một chỗ.</p>
      <Plane v={U} noNums>
        <Circ x={0} y={0} r={1} />
        <Ticks />
        <Spiral deg={d} r={0.22} gap={0.12} />
        <Seg x1={0} y1={0} x2={x} y2={y} cls="sg-r" />
        <Dot x={1} y={0} r={5} label="A" dx={8} dy={16} />
        <Dot x={x} y={y} r={8} cls="dt dt-v" label="van" dx={x < 0 ? -12 : 12} anchor={x < 0 ? 'end' : 'start'} />
      </Plane>
      <div className="fig-ctl"><Slider label={<>Góc quay <M t={fmtDeg(d)} /></>} v={d} set={setD} min={-720} max={720} step={15} /></div>
      <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Có bao nhiêu góc quay đưa van về đúng chỗ này? Các góc đó liên hệ với nhau thế nào, và góc âm có nghĩa gì?</p></Unsol>
      <Sol><p className="fig-eq"><M t={`${fmtDeg(d)} = ${base}^\\circ ${k < 0 ? '-' : '+'} ${Math.abs(k)}\\cdot 360^\\circ`} /></p>
      <p className="muted" style={{ margin: 0 }}>Van về đúng chỗ cũ mỗi khi góc quay thay đổi một bội của <M t="360^\circ" />. Góc quay âm nghĩa là quay theo chiều kim đồng hồ.</p></Sol>
    </div>
  );
}

/* ---------- Phòng thực hành: đường tròn lượng giác ---------- */
export function UnitLab() {
  const [b, setB] = useState(150), [k, setK] = useState(0), [rad, setRad] = useState(true), [tl, setTl] = useState(false);
  const d = b + 360 * k, x = Math.cos(b * DEG), y = Math.sin(b * DEG), q = quad(b);
  const sgn = (v: number) => Math.abs(v) < 1e-9 ? '0' : v > 0 ? '+' : '−';
  const tn = Math.abs(x) < 1e-9 ? null : y / x;
  return (
    <div className="fig nw">
      <Plane v={U} step={0.5} label={0.5}>
        <Circ x={0} y={0} r={1} />
        <Ticks every={15} len={0.03} />
        <Tag x={1.12} y={1.12} anchor="middle" cls={q === 1 ? 'br' : ''}>I</Tag>
        <Tag x={-1.12} y={1.12} anchor="middle" cls={q === 2 ? 'br' : ''}>II</Tag>
        <Tag x={-1.12} y={-1.2} anchor="middle" cls={q === 3 ? 'br' : ''}>III</Tag>
        <Tag x={1.12} y={-1.2} anchor="middle" cls={q === 4 ? 'br' : ''}>IV</Tag>
        {tl && tn !== null && Math.abs(tn) < 2.6 && <><Seg x1={1} y1={-1.3} x2={1} y2={1.3} cls="sg-dash" /><Seg x1={0} y1={0} x2={1} y2={tn} cls="sg-d" /><Dot x={1} y={tn} r={5} cls="dt dt-y" label="T" dx={8} dy={4} /></>}
        <Spiral deg={d} r={0.2} gap={0.08} />
        <Seg x1={x} y1={y} x2={x} y2={0} cls="sg-d" />
        <Seg x1={x} y1={y} x2={0} y2={y} cls="sg-d" />
        <Seg x1={0} y1={0} x2={x} y2={y} cls="sg-r" />
        <Dot x={x} y={0} cls="dt dt-c" /><Dot x={0} y={y} cls="dt dt-s" />
        <Tag x={x} y={y >= 0 ? -0.12 : 0.06} anchor="middle" cls="br">cos</Tag>
        <Tag x={x >= 0 ? -0.05 : 0.05} y={y + 0.03} anchor={x >= 0 ? 'end' : 'start'} cls="ok">sin</Tag>
        <Drag x={x} y={y} on={(px, py) => setB(snap(px, py))} label="M" dx={x < 0 ? -16 : 14} />
      </Plane>
      <div className="fig-btns">
        <button className="tg" onClick={() => setK(k - 1)}>Bớt một vòng</button>
        <button className="tg" onClick={() => setK(k + 1)}>Thêm một vòng</button>
        <Toggle on={rad} set={setRad}>Hiện số đo radian</Toggle>
        <Toggle on={tl} set={setTl}>Hiện trục tang</Toggle>
      </div>
      <p className="fig-eq"><M t={`\\alpha = ${fmtDeg(d)}${rad ? ` = ${radTex(d)}` : ''}${k !== 0 ? `\\quad(\\text{cùng điểm cuối với } ${b}^\\circ)` : ''}`} /></p>
      <p className="fig-eq"><M t={`\\sin\\alpha = ${trigTex('sin', d)},\\quad \\cos\\alpha = ${trigTex('cos', d)}`} /></p>
      <p className="fig-eq"><M t={`\\tan\\alpha = ${trigTex('tan', d)},\\quad \\cot\\alpha = ${trigTex('cot', d)}`} /></p>
      <p className="muted" style={{ margin: 0 }}>{q ? <>Điểm cuối ở góc phần tư {['', 'I', 'II', 'III', 'IV'][q]}: dấu của sin là {sgn(y)}, của cos là {sgn(x)}, của tan và cot là {sgn(x * y)}.</> : <>Điểm cuối nằm trên một trục tọa độ, nên một trong các giá trị bằng 0 hoặc không xác định.</>}</p>
    </div>
  );
}

/* ---------- Quan sát: các góc có liên quan đặc biệt ---------- */
const REL: { id: string; lab: string; f: (a: number) => number; tex: string; note: string }[] = [
  { id: 'neg', lab: '−α', f: a => -a, tex: '-\\alpha', note: 'Đối xứng qua trục hoành: cos giữ nguyên, sin đổi dấu.' },
  { id: 'bu', lab: 'π − α', f: a => 180 - a, tex: '\\pi - \\alpha', note: 'Đối xứng qua trục tung: sin giữ nguyên, cos đổi dấu.' },
  { id: 'pi', lab: 'π + α', f: a => 180 + a, tex: '\\pi + \\alpha', note: 'Đối xứng qua gốc O: sin và cos cùng đổi dấu, tan và cot giữ nguyên.' },
  { id: 'phu', lab: 'π/2 − α', f: a => 90 - a, tex: '\\tfrac{\\pi}{2} - \\alpha', note: 'Đối xứng qua đường y = x: sin và cos đổi chỗ cho nhau.' },
];
export function RelLab() {
  const [a, setA] = useState(30), [r, setR] = useState('bu');
  const R0 = REL.find(z => z.id === r)!, b = R0.f(a);
  const x = Math.cos(a * DEG), y = Math.sin(a * DEG), x2 = Math.cos(b * DEG), y2 = Math.sin(b * DEG);
  return (
    <div className="fig nw">
      <div className="fig-btns">{REL.map(z => <button key={z.id} className={'tg' + (z.id === r ? ' on' : '')} onClick={() => setR(z.id)}>{z.lab}</button>)}</div>
      <Plane v={U} step={0.5} label={0.5}>
        <Circ x={0} y={0} r={1} />
        {r === 'phu' && <Seg x1={-1.25} y1={-1.25} x2={1.25} y2={1.25} cls="sg-dash" />}
        <Seg x1={x} y1={y} x2={x2} y2={y2} cls="sg-d" />
        <Seg x1={0} y1={0} x2={x} y2={y} cls="sg-r" />
        <Seg x1={0} y1={0} x2={x2} y2={y2} cls="sg-r2" />
        <Dot x={x} y={y} r={7} cls="dt dt-c" label="M" dx={10} dy={-8} />
        <Dot x={x2} y={y2} r={7} cls="dt dt-s" label="M'" dx={x2 < 0 ? -10 : 10} dy={y2 < 0 ? 18 : -8} anchor={x2 < 0 ? 'end' : 'start'} />
      </Plane>
      <div className="fig-ctl"><Slider label={<>Góc <M t={`\\alpha = ${a}^\\circ`} /></>} v={a} set={setA} min={0} max={90} step={5} /></div>
      <p className="fig-eq"><M t={`M:\\ (${trigTex('cos', a)};\\ ${trigTex('sin', a)})\\qquad M':\\ (${trigTex('cos', b)};\\ ${trigTex('sin', b)})`} /></p>
      <p className="muted" style={{ margin: 0 }}>Góc <M t={R0.tex} />: {R0.note}</p>
    </div>
  );
}
