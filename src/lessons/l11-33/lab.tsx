import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Plane, Curve, Dot, VLine } from '../../ui/Plane';
import { tx } from '../../ui/Seq';

const c2 = (x: number) => x.toFixed(2).replace('.', ',');

/** Khởi động: xe phanh gấp. */
export function BrakeLab() {
  const [t, setT] = useState(1), v0 = 20, a = 5, T = v0 / a;
  const s = (x: number) => v0 * x - (a * x * x) / 2, v = (x: number) => v0 - a * x;
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Ô tô đang chạy 20 m/s thì phanh. Quãng đường sau <M t="t" /> giây là <M t="s(t) = 20t - 2{,}5t^2" /> cho tới khi dừng.</p>
    <div className="duo">
      <Plane v={{ x0: -0.3, x1: 4.4, y0: -6, y1: 46 }} H={240} W={300} step={1} ystep={10} label={1} ylabel={10} aria="Đồ thị quãng đường">
        <Curve f={s} from={0} to={T} />
        <Curve f={x => s(t) + v(t) * (x - t)} from={t - 0.8} to={t + 0.8} cls="cv-2" />
        <Dot x={t} y={s(t)} cls="dt dt-v" label="s" />
      </Plane>
      <Plane v={{ x0: -0.3, x1: 4.4, y0: -3, y1: 23 }} H={240} W={300} step={1} ystep={5} label={1} ylabel={5} aria="Đồ thị vận tốc">
        <Curve f={v} from={0} to={T} cls="cv-2" />
        <Curve f={x => v(t) - a * (x - t)} from={t - 0.8} to={t + 0.8} cls="cv-3" />
        <Dot x={t} y={v(t)} cls="dt dt-c" label="v" />
      </Plane>
    </div>
    <div className="fig-ctl"><Slider label={<>Thời điểm <M t="t" /></>} v={t} set={setT} min={0} max={T} step={0.1} show={c2(t) + ' s'} /></div>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Kéo thời điểm t. Đường thẳng chạm đồ thị bên trái cho biết điều gì về chiếc xe? Còn đường bên phải, vì sao nó luôn nghiêng như nhau?</p></Unsol>
    <Sol><p className="fig-eq ok"><span>Bên trái: hệ số góc tiếp tuyến của <M t="s(t)" /> là vận tốc <M t={`v = s' = ${tx(v(t), 2)}`} /> m/s. Bên phải: hệ số góc tiếp tuyến của <M t="v(t)" /> luôn là <M t="-5" />: đó là gia tốc <M t="a = v' = s'' = -5" /> m/s².</span></p></Sol>
  </div>;
}

const FS: { t: string; f: (x: number) => number; d: (x: number) => number; dd: (x: number) => number; d2: string }[] = [
  { t: 'x^3 - 3x', f: x => x ** 3 - 3 * x, d: x => 3 * x * x - 3, dd: x => 6 * x, d2: '6x' },
  { t: '\\sin x', f: Math.sin, d: Math.cos, dd: x => -Math.sin(x), d2: '-\\sin x' },
  { t: 'x^4 - 2x^2', f: x => x ** 4 - 2 * x * x, d: x => 4 * x ** 3 - 4 * x, dd: x => 12 * x * x - 4, d2: '12x^2 - 4' },
];
/** Thao tác: đạo hàm của đạo hàm. */
export function SecondLab() {
  const [k, setK] = useState(0), [x0, setX0] = useState(1), [d1, setD1] = useState(true);
  const F = FS[k], m = F.d(x0), n = F.dd(x0);
  return <div className="fig nw">
    <Tabs items={FS.map(f => <M t={`f(x) = ${f.t}`} />)} k={k} set={setK} />
    <Plane v={{ x0: -2.6, x1: 2.6, y0: -4, y1: 5 }} H={360} W={420} step={1} label={1}>
      <Curve f={F.f} />
      {d1 && <Curve f={F.d} cls="cv-3" />}
      <Curve f={x => F.f(x0) + m * (x - x0)} from={x0 - 0.9} to={x0 + 0.9} cls="cv-2" />
      {d1 && <Curve f={x => m + n * (x - x0)} from={x0 - 0.6} to={x0 + 0.6} cls="cv-ghost" />}
      <VLine x={x0} />
      <Dot x={x0} y={F.f(x0)} cls="dt dt-v" />
      {d1 && <Dot x={x0} y={m} cls="dt dt-c" />}
    </Plane>
    <div className="fig-btns"><Toggle on={d1} set={setD1}>Hiện đồ thị <M t="f'" /> (tím)</Toggle></div>
    <div className="fig-ctl"><Slider label={<M t="x_0" />} v={x0} set={setX0} min={-2.2} max={2.2} step={0.05} show={c2(x0)} /></div>
    <p className="fig-eq ok"><span><M t={`f'(${tx(x0, 2)}) = ${tx(m, 3)}`} /> là độ dốc của đồ thị <M t="f" /> (đường xanh). <M t={`f''(x) = ${F.d2}`} />, <M t={`f''(${tx(x0, 2)}) = ${tx(n, 3)}`} /> là độ dốc của đồ thị <M t="f'" /> (đoạn nét đứt){n > 0.01 ? ': độ dốc của f đang tăng.' : n < -0.01 ? ': độ dốc của f đang giảm.' : '.'}</span></p>
  </div>;
}

/** Quan sát: dao động điều hòa, gia tốc ngược chiều li độ. */
export function OscLab() {
  const [w, setW] = useState(2), [t, setT] = useState(0.5), A = 2;
  const x = (s: number) => A * Math.cos(w * s), a = (s: number) => -w * w * A * Math.cos(w * s);
  return <div className="fig nw">
    <Plane v={{ x0: -0.2, x1: 6.4, y0: -9, y1: 9 }} H={320} W={440} step={1} ystep={2} label={1} ylabel={2}>
      <Curve f={x} n={500} />
      <Curve f={a} n={500} cls="cv-3" />
      <VLine x={t} />
      <Dot x={t} y={x(t)} cls="dt dt-v" label="x" />
      <Dot x={t} y={a(t)} cls="dt dt-c" label="a" />
    </Plane>
    <div className="fig-ctl">
      <Slider label={<>Tần số góc <M t="\omega" /></>} v={w} set={setW} min={1} max={2} step={0.25} show={c2(w)} />
      <Slider label={<>Thời điểm <M t="t" /></>} v={t} set={setT} min={0} max={6.2} step={0.05} show={c2(t)} />
    </div>
    <p className="fig-eq ok"><span>Li độ <M t={`x = 2\\cos(${tx(w, 2)}t)`} /> (cam) và gia tốc <M t={`a = x'' = -${tx(w * w, 4)}\\cdot 2\\cos(${tx(w, 2)}t)`} /> (tím). Tại mọi thời điểm <M t={`a = -\\omega^2 x`} />: <M t={`${tx(a(t), 2)} = -${tx(w * w, 4)}\\cdot(${tx(x(t), 2)})`} />. Vật càng xa vị trí cân bằng, gia tốc kéo về càng lớn.</span></p>
  </div>;
}
