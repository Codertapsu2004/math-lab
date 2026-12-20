import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Plane, Curve, Dot, Seg, VLine, Drag } from '../../ui/Plane';
import { nf, nt } from '../../ui/Fn';

/** Khởi động: cốc cà phê nguội dần. */
export function CoffeeLab() {
  const [t, setT] = useState(10), T = (x: number) => 25 + 65 * Math.exp(-0.08 * x);
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Cà phê vừa pha 90 °C để trong phòng 25 °C. Nhiệt độ sau <M t="t" /> phút là <M t="T(t) = 25 + 65e^{-0{,}08t}" />. Nó có xuống dưới 25 °C không?</p>
    <Plane v={{ x0: -6, x1: 100, y0: -8, y1: 100 }} H={300} W={480} step={10} label={20} ystep={10} ylabel={20} aria="Nhiệt độ cà phê">
      <Seg x1={0} y1={25} x2={100} y2={25} cls="sg-d" />
      <Curve f={T} from={0} to={100} />
      <Seg x1={t} y1={25} x2={t} y2={T(t)} cls="sg-r" />
      <Dot x={t} y={T(t)} cls="dt dt-c" />
    </Plane>
    <div className="fig-ctl"><Slider label={<>Thời gian <M t="t" /></>} v={t} set={setT} min={0} max={100} step={1} show={t + ' phút'} /></div>
    <p className={'fig-eq ' + (t > 60 ? 'ok' : '')}><span>Nhiệt độ <M t={`${nt(T(t), 1)}`} /> °C, chỉ còn hơn nhiệt độ phòng <b>{nf(T(t) - 25, 1)} °C</b>.<Unsol> Nhiệt độ cứ giảm mãi. Có lúc nào nó xuống dưới 25 °C không? Đường nét đứt kia cho biết điều gì?</Unsol><Sol> Khi <M t="t \to +\infty" />, <M t="T(t) \to 25" /> mà không bao giờ chạm tới: đường nét đứt <M t="T = 25" /> là <b>tiệm cận ngang</b>.</Sol></span></p>
  </div>;
}

/** Thao tác: hàm phân thức bậc nhất. */
export function RatLab() {
  const [a, setA] = useState(2), [b, setB] = useState(1), [d, setD] = useState(-1), [x, setX] = useState(3);
  const ok = Math.abs(a * d - b) > 1e-9, f = (t: number) => (a * t + b) / (t + d);
  const xa = -d, ya = a;
  const px = Math.abs(x - xa) < 0.08 ? xa + 0.08 : x;
  return <div className="fig nw">
    <Plane v={{ x0: -6, x1: 6, y0: -6, y1: 6 }} H={360} W={420} step={1} label={2} aria="Đồ thị hàm phân thức">
      {ok && <><VLine x={xa} /><Seg x1={-6} y1={ya} x2={6} y2={ya} cls="sg-d" /></>}
      {ok ? <><Curve f={f} from={-6} to={xa - 0.01} n={400} /><Curve f={f} from={xa + 0.01} to={6} n={400} /></> : <Curve f={() => a} />}
      {ok && Math.abs(f(px)) < 6 && <><Seg x1={px} y1={ya} x2={px} y2={f(px)} cls="sg-r" /><Drag x={px} y={f(px)} on={vx => setX(Math.max(-5.9, Math.min(5.9, vx)))} label="M" /></>}
    </Plane>
    <div className="fig-ctl">
      <Slider label={<M t="a" />} v={a} set={setA} min={-3} max={3} step={0.5} show={nf(a)} />
      <Slider label={<M t="b" />} v={b} set={setB} min={-4} max={4} step={0.5} show={nf(b)} />
      <Slider label={<M t="d" />} v={d} set={setD} min={-3} max={3} step={0.5} show={nf(d)} />
    </div>
    <p className={'fig-eq ' + (ok ? 'ok' : 'no')}><span><M t={`y = \\dfrac{${a === 1 ? '' : a === -1 ? '-' : nt(a)}x${b === 0 ? '' : ` ${b < 0 ? '-' : '+'} ${nt(Math.abs(b))}`}}{x${d === 0 ? '' : ` ${d < 0 ? '-' : '+'} ${nt(Math.abs(d))}`}}`} />. {ok ? <>Tiệm cận đứng <M t={`x = ${nt(xa)}`} />, tiệm cận ngang <M t={`y = ${nt(ya)}`} />. Kéo <M t="M" /> ra xa hoặc lại gần đường đứng: đoạn xanh là khoảng cách tới tiệm cận ngang.</> : <>Khi <M t="ad = b" />, tử và mẫu rút gọn được, đồ thị là đường thẳng (bỏ một điểm) và không có tiệm cận.</>}</span></p>
  </div>;
}

/** Quan sát: tiệm cận xiên. */
export function ObliqueLab() {
  const [x, setX] = useState(4), f = (t: number) => (t * t + 1) / (t - 1), g = (t: number) => t + 1;
  return <div className="fig nw">
    <Plane v={{ x0: -6, x1: 8, y0: -8, y1: 10 }} H={360} W={420} step={1} label={2} ystep={2} ylabel={2} aria="Tiệm cận xiên">
      <VLine x={1} />
      <Curve f={g} cls="cv-ghost" />
      <Curve f={f} from={-6} to={0.98} n={400} /><Curve f={f} from={1.02} to={8} n={400} />
      <Seg x1={x} y1={g(x)} x2={x} y2={f(x)} cls="sg-r" />
      <Dot x={x} y={f(x)} cls="dt dt-c" />
    </Plane>
    <div className="fig-ctl"><Slider label={<M t="x" />} v={x} set={setX} min={1.3} max={7.8} step={0.1} show={nf(x, 1)} /></div>
    <p className="fig-eq ok"><span><M t="y = \dfrac{x^2 + 1}{x - 1} = x + 1 + \dfrac{2}{x - 1}" />. Khoảng cách tới đường <M t="y = x + 1" />: <M t={`\\tfrac{2}{x - 1} = ${nt(2 / (x - 1), 3)}`} />, dần về 0. Đường thẳng đó là <b>tiệm cận xiên</b>.</span></p>
  </div>;
}
