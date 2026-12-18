import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Plane, Curve, Dot } from '../../ui/Plane';
import { tx } from '../../ui/Seq';

const c2 = (x: number) => x.toFixed(2).replace('.', ',');

/** Khởi động: hình chữ nhật lớn dần và quy tắc tích. */
export function ProductLab() {
  const [u, setU] = useState(3), [v, setV] = useState(3), [du, setDu] = useState(0.6), [dv, setDv] = useState(0.5);
  const K = 56, x0 = 24, y0 = 304;
  const X = (a: number) => x0 + a * K, Y = (b: number) => y0 - b * K;
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Hình chữ nhật cạnh <M t="u" /> và <M t="v" />. Hai cạnh cùng dài thêm <M t="\Delta u" />, <M t="\Delta v" />. Diện tích tăng thêm bao nhiêu?</p>
    <svg className="sc" viewBox="0 10 420 310" role="img" aria-label="Hình chữ nhật tăng kích thước">
      <rect width={420} height={320} rx="10" className="pl-bg" />
      <rect x={X(0)} y={Y(v)} width={u * K} height={v * K} className="vn-u" />
      <rect x={X(u)} y={Y(v)} width={du * K} height={v * K} fill="color-mix(in oklab,var(--brand) 35%,transparent)" stroke="var(--ink)" />
      <rect x={X(0)} y={Y(v + dv)} width={u * K} height={dv * K} fill="color-mix(in oklab,var(--accent) 35%,transparent)" stroke="var(--ink)" />
      <rect x={X(u)} y={Y(v + dv)} width={du * K} height={dv * K} fill="var(--sun)" stroke="var(--ink)" />
      <text x={X(u / 2)} y={Y(v / 2) + 6} textAnchor="middle" className="vn-t">uv</text>
      <text x={X(u + du) + 6} y={Y(v / 2) + 6} className="vn-t a">vΔu</text>
      <text x={X(u / 2)} y={Y(v + dv) - 8} textAnchor="middle" className="vn-t b">uΔv</text>
    </svg>
    <div className="fig-ctl">
      <Slider label={<M t="u" />} v={u} set={setU} min={1} max={4.5} step={0.5} show={c2(u)} />
      <Slider label={<M t="v" />} v={v} set={setV} min={1} max={3.5} step={0.5} show={c2(v)} />
      <Slider label={<M t="\Delta u" />} v={du} set={setDu} min={0.05} max={1.5} step={0.05} show={c2(du)} />
      <Slider label={<M t="\Delta v" />} v={dv} set={setDv} min={0.05} max={1} step={0.05} show={c2(dv)} />
    </div>
    <p className="fig-eq ok"><span>Phần tăng: <M t={`v\\Delta u + u\\Delta v + \\Delta u\\Delta v = ${tx(v * du, 3)} + ${tx(u * dv, 3)} + ${tx(du * dv, 3)}`} />.<Sol> Mảnh vàng ở góc rất nhỏ khi <M t="\Delta u, \Delta v" /> nhỏ, nên bỏ đi được: <M t="(uv)' = u'v + uv'" />.</Sol></span></p>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Phần tăng gồm ba mảnh. Khi <M t="\Delta u, \Delta v" /> rất nhỏ, mảnh nào đáng kể, mảnh nào bỏ qua được? Điều đó cho ta biết gì về đạo hàm của một tích?</p></Unsol>
  </div>;
}

type Fn = { t: string; f: (x: number) => number; d: (x: number) => number; dt: string };
const U: Fn[] = [
  { t: 'x^2', f: x => x * x, d: x => 2 * x, dt: '2x' },
  { t: 'x^3', f: x => x ** 3, d: x => 3 * x * x, dt: '3x^2' },
  { t: '\\sin x', f: Math.sin, d: Math.cos, dt: '\\cos x' },
];
const V: Fn[] = [
  { t: 'x + 1', f: x => x + 1, d: () => 1, dt: '1' },
  { t: 'e^x', f: Math.exp, d: Math.exp, dt: 'e^x' },
  { t: '\\cos x', f: Math.cos, d: x => -Math.sin(x), dt: '-\\sin x' },
];
/** Thao tác: kiểm tra quy tắc tổng, tích, thương. */
export function RuleLab() {
  const [op, setOp] = useState(1), [i, setI] = useState(0), [j, setJ] = useState(0), [x0, setX0] = useState(0.8);
  const u = U[i], v = V[j];
  const F = [(x: number) => u.f(x) + v.f(x), (x: number) => u.f(x) * v.f(x), (x: number) => u.f(x) / v.f(x)][op];
  const D = [(x: number) => u.d(x) + v.d(x), (x: number) => u.d(x) * v.f(x) + u.f(x) * v.d(x), (x: number) => (u.d(x) * v.f(x) - u.f(x) * v.d(x)) / v.f(x) ** 2][op];
  const h = 1e-5, num = (F(x0 + h) - F(x0 - h)) / (2 * h), fm = D(x0);
  const rule = [`(u + v)' = u' + v' = ${u.dt} + ${v.dt}`, `(uv)' = u'v + uv' = ${u.dt}\\cdot(${v.t}) + ${u.t}\\cdot(${v.dt})`, `\\left(\\tfrac uv\\right)' = \\tfrac{u'v - uv'}{v^2}`][op];
  const bad = op === 2 && Math.abs(v.f(x0)) < 0.15;
  return <div className="fig nw">
    <Tabs items={[<M t="u + v" />, <M t="u\cdot v" />, <M t="\tfrac uv" />]} k={op} set={setOp} />
    <div className="fig-btns"><b style={{ alignSelf: 'center' }}>u:</b>{U.map((f, k) => <button key={k} type="button" className={'tg' + (i === k ? ' on' : '')} onClick={() => setI(k)}><M t={f.t} /></button>)}</div>
    <div className="fig-btns"><b style={{ alignSelf: 'center' }}>v:</b>{V.map((f, k) => <button key={k} type="button" className={'tg' + (j === k ? ' on' : '')} onClick={() => setJ(k)}><M t={f.t} /></button>)}</div>
    <Plane v={{ x0: -2, x1: 2.5, y0: -4, y1: 6 }} H={340} W={420} step={1} label={1}>
      <Curve f={F} n={500} />
      {!bad && <Curve f={x => F(x0) + fm * (x - x0)} from={x0 - 1.2} to={x0 + 1.2} cls="cv-2" />}
      {!bad && <Dot x={x0} y={F(x0)} cls="dt dt-v" />}
    </Plane>
    <div className="fig-ctl"><Slider label={<M t="x_0" />} v={x0} set={setX0} min={-1.8} max={2.2} step={0.05} show={c2(x0)} /></div>
    <p className="fig-eq ok"><span><M t={rule} />. {bad ? <>Tại đây <M t="v" /> gần bằng 0, hàm thương không xác định.</> : <>Tại <M t={`x_0 = ${tx(x0, 2)}`} />: theo công thức <M t={tx(fm, 4)} />; tính số bằng <M t="\tfrac{f(x_0 + h) - f(x_0 - h)}{2h}" /> được <M t={tx(num, 4)} />. Tiếp tuyến vẽ theo công thức áp sát đồ thị.</>}</span></p>
  </div>;
}

/** Quan sát: hàm hợp sin(kx). */
export function ChainLab() {
  const [k, setK] = useState(2), [x0, setX0] = useState(0);
  const f = (x: number) => Math.sin(k * x), m = k * Math.cos(k * x0);
  return <div className="fig nw">
    <Plane v={{ x0: -3.2, x1: 3.2, y0: -2.2, y1: 2.2 }} H={300} W={440} step={1} label={1}>
      <Curve f={Math.sin} cls="cv-ghost" />
      <Curve f={f} n={600} />
      <Curve f={x => f(x0) + m * (x - x0)} from={x0 - 0.8} to={x0 + 0.8} cls="cv-2" />
      <Dot x={x0} y={f(x0)} cls="dt dt-v" />
    </Plane>
    <div className="fig-ctl">
      <Slider label={<>Hệ số <M t="k" /></>} v={k} set={setK} min={0.5} max={4} step={0.5} show={c2(k)} />
      <Slider label={<M t="x_0" />} v={x0} set={setX0} min={-3} max={3} step={0.05} show={c2(x0)} />
    </div>
    <p className="fig-eq ok"><span>Đồ thị <M t={`y = \\sin(${tx(k, 1)}x)`} /> là đồ thị <M t="\sin x" /> (nét đứt) bị nén {tx(k, 1)} lần theo chiều ngang, nên dốc hơn {tx(k, 1)} lần. Hệ số góc: <M t={`${tx(k, 1)}\\cos(${tx(k, 1)}\\cdot ${tx(x0, 2)}) = ${tx(m, 3)}`} />. Đó là quy tắc hàm hợp: <M t="(\sin u)' = u'\cos u" />.</span></p>
  </div>;
}
