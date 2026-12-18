import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Plane, Dot, Seg, VLine } from '../../ui/Plane';
import { Circ, Param } from '../../ui/Conic';
import { Slider } from '../../ui/Slider';
import { num } from '../../lib/fmt';

export const k2 = (v: number) => num(v).replace(',', '{,}').replace('−', '-');
const rt = (v: number) => { const s = Math.sqrt(v); return Number.isInteger(s) ? `${s}` : `\\sqrt{${v}}`; };
const V8 = { x0: -8, x1: 8, y0: -5, y1: 5 };

/* ---------- Khởi động: vẽ vườn hoa hình elip bằng sợi dây ---------- */
export function Gardener() {
  const [th, setTh] = useState(60);
  const a = 5, b = 3, c = 4, t = th * Math.PI / 180, x = a * Math.cos(t), y = b * Math.sin(t);
  const d1 = Math.hypot(x + c, y), d2 = Math.hypot(x - c, y);
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Người làm vườn đóng hai cọc <M t="F_1, F_2" /> cách nhau 8 m, buộc một sợi dây dài 10 m vào hai cọc, kéo căng dây bằng một que và đi một vòng. Que vạch ra đường gì?</p>
      <Plane v={V8} noNums>
        <Param f={s => [a * Math.cos(s), b * Math.sin(s)]} t0={0} t1={t} cls="cv" />
        <Param f={s => [a * Math.cos(s), b * Math.sin(s)]} t0={t} t1={2 * Math.PI} cls="cv-ghost" />
        <Seg x1={-c} y1={0} x2={x} y2={y} cls="sg-r" /><Seg x1={c} y1={0} x2={x} y2={y} cls="sg-r2" />
        <Dot x={-c} y={0} r={6} label="F₁" dx={-22} dy={-12} cls="dt foc" /><Dot x={c} y={0} r={6} label="F₂" dx={8} dy={-12} cls="dt foc" />
        <Dot x={x} y={y} r={7} label="M" cls="dt dt-v" />
      </Plane>
      <div className="fig-ctl"><Slider label="Đi vòng quanh vườn" v={th} set={setTh} min={0} max={360} step={1} /></div>
      <p className="fig-eq"><M t={`MF_1 + MF_2 \\approx ${k2(d1)} + ${k2(d2)} = ${k2(d1 + d2)}`} /></p>
      <Unsol><p className="muted" style={{ margin: 0 }}>Khi que đi vòng, tổng hai đoạn dây có thay đổi không? Đường cong khép kín vẽ ra tên là gì, và viết phương trình của nó thế nào?</p></Unsol>
      <Sol><p className="muted" style={{ margin: 0 }}>Tổng hai đoạn dây luôn bằng 10, độ dài sợi dây. Đường cong khép kín đó là một <b>elip</b>.</p></Sol>
    </div>
  );
}

/* ---------- Phòng thực hành: ba đường conic ---------- */
type K = 'e' | 'h' | 'p';
export function ConicLab() {
  const [k, setK] = useState<K>('e'), [a, setA] = useState(5), [b, setB] = useState(3), [p, setP] = useState(2), [th, setTh] = useState(40);
  const A = k === 'e' ? Math.max(a, b + 1) : a, B = b; // với elip luôn giữ a > b
  const c2 = k === 'e' ? A * A - B * B : A * A + B * B, c = Math.sqrt(c2);
  const t = th * Math.PI / 180;
  let mx = 0, my = 0;
  if (k === 'e') { mx = A * Math.cos(t); my = B * Math.sin(t); }
  else if (k === 'h') { const u = (th - 180) / 60; mx = A * Math.cosh(u); my = B * Math.sinh(u); }
  else { const yy = (th - 180) / 30; mx = yy * yy / (2 * p); my = yy; }
  const d1 = Math.hypot(mx + c, my), d2 = Math.hypot(mx - c, my);
  const tab = (id: K, t: string) => <button key={id} type="button" className={'tg' + (k === id ? ' on' : '')} onClick={() => setK(id)}>{t}</button>;
  return (
    <div className="fig nw">
      <div className="fig-btns">{tab('e', 'Elip')}{tab('h', 'Hypebol')}{tab('p', 'Parabol')}</div>
      <Plane v={V8}>
        {k === 'e' && <Circ x={0} y={0} r={A} ry={B} />}
        {k === 'h' && <>
          <Param f={u => [A * Math.cosh(u), B * Math.sinh(u)]} t0={-3} t1={3} />
          <Param f={u => [-A * Math.cosh(u), B * Math.sinh(u)]} t0={-3} t1={3} />
          <Param f={u => [u, B / A * u]} t0={-8} t1={8} n={2} cls="cv-ghost" /><Param f={u => [u, -B / A * u]} t0={-8} t1={8} n={2} cls="cv-ghost" />
        </>}
        {k === 'p' && <><Param f={y => [y * y / (2 * p), y]} t0={-6} t1={6} /><VLine x={-p / 2} cls="vl" /></>}
        {k !== 'p' ? <>
          <Seg x1={-c} y1={0} x2={mx} y2={my} cls="sg-r" /><Seg x1={c} y1={0} x2={mx} y2={my} cls="sg-r2" />
          <Dot x={-c} y={0} r={6} label="F₁" dx={-22} dy={-12} cls="dt foc" /><Dot x={c} y={0} r={6} label="F₂" dx={8} dy={-12} cls="dt foc" />
        </> : <>
          <Seg x1={p / 2} y1={0} x2={mx} y2={my} cls="sg-r" /><Seg x1={-p / 2} y1={my} x2={mx} y2={my} cls="sg-r2" />
          <Dot x={p / 2} y={0} r={6} label="F" dx={8} dy={-12} cls="dt foc" />
        </>}
        <Dot x={mx} y={my} r={7} label="M" cls="dt dt-v" />
      </Plane>
      <div className="fig-ctl">
        {k !== 'p' ? <>
          <Slider label={<M t={`a = ${A}`} />} v={a} set={setA} min={1} max={6} step={1} />
          <Slider label={<M t={`b = ${B}`} />} v={b} set={setB} min={1} max={k === 'e' ? 5 : 4} step={1} />
        </> : <Slider label={<M t={`p = ${p}`} />} v={p} set={setP} min={1} max={5} step={1} />}
        <Slider label={<>Di chuyển điểm <M t="M" /></>} v={th} set={setTh} min={0} max={360} step={1} />
      </div>
      {k === 'e' && <>
        <p className="fig-eq"><M t={`\\frac{x^2}{${A * A}} + \\frac{y^2}{${B * B}} = 1,\\quad c = \\sqrt{a^2 - b^2} = ${rt(c2)},\\quad F_{1,2}(\\mp ${rt(c2)};\\,0)`} /></p>
        <p className="fig-eq"><M t={`MF_1 + MF_2 \\approx ${k2(d1)} + ${k2(d2)} = ${k2(d1 + d2)} = 2a`} /></p>
        {a <= b && <p className="muted" style={{ margin: 0 }}>Với elip ta luôn đặt <M t="a > b" />, nên thanh trượt tự giữ <M t={`a = ${A}`} />.</p>}
      </>}
      {k === 'h' && <>
        <p className="fig-eq"><M t={`\\frac{x^2}{${A * A}} - \\frac{y^2}{${B * B}} = 1,\\quad c = \\sqrt{a^2 + b^2} = ${rt(c2)},\\quad F_{1,2}(\\mp ${rt(c2)};\\,0)`} /></p>
        <p className="fig-eq"><M t={`|MF_1 - MF_2| \\approx |${k2(d1)} - ${k2(d2)}| = ${k2(Math.abs(d1 - d2))} = 2a`} /></p>
        <p className="muted" style={{ margin: 0 }}>Hai đường nét đứt <M t={`y = \\pm\\frac{${B}}{${A}}x`} /> là hai tiệm cận: hai nhánh tiến sát chúng mà không chạm.</p>
      </>}
      {k === 'p' && <>
        <p className="fig-eq"><M t={`y^2 = 2px = ${2 * p}x,\\quad F\\left(${k2(p / 2)};\\,0\\right),\\quad \\Delta: x = ${k2(-p / 2)}`} /></p>
        <p className="fig-eq"><M t={`MF \\approx ${k2(Math.hypot(mx - p / 2, my))},\\qquad d(M, \\Delta) \\approx ${k2(mx + p / 2)}`} /></p>
        <p className="muted" style={{ margin: 0 }}>Mỗi điểm của parabol cách đều tiêu điểm <M t="F" /> và đường chuẩn <M t="\Delta" /> (đường thẳng đứng nét đứt).</p>
      </>}
    </div>
  );
}
