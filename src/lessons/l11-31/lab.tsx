import { useState } from 'react';
import { useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Plane, Curve, Dot, Seg, Drag, VLine } from '../../ui/Plane';
import { tx } from '../../ui/Seq';

const HS = [1, 0.5, 0.2, 0.1, 0.01, 0.001];

/** Khởi động: vận tốc tức thời của hòn bi rơi. */
export function FallLab() {
  const [k, setK] = useState(0), t0 = 2, h = HS[k], solved = useSolved();
  const s = (t: number) => 4.9 * t * t, v = (s(t0 + h) - s(t0)) / h;
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Hòn bi rơi tự do, quãng đường sau <M t="t" /> giây là <M t="s = 4{,}9t^2" /> mét. Vận tốc đúng lúc <M t="t = 2" /> là bao nhiêu? Ta đo vận tốc trung bình trong khoảng <M t="[2;\ 2 + h]" /> với <M t="h" /> nhỏ dần.</p>
    <Plane v={{ x0: -0.3, x1: 3.4, y0: -4, y1: 52 }} H={340} W={480} step={1} ystep={10} label={1} ylabel={10}>
      <Curve f={s} from={0} to={3.3} />
      <Seg x1={t0} y1={s(t0)} x2={t0 + h} y2={s(t0 + h)} cls="sg-r" />
      <Curve f={x => s(t0) + v * (x - t0)} from={0.6} to={3.3} cls="cv-ghost" />
      <Dot x={t0} y={s(t0)} cls="dt dt-v" label="t = 2" dx={-58} dy={-8} />
      <Dot x={t0 + h} y={s(t0 + h)} cls="dt dt-c" />
    </Plane>
    <div className="fig-ctl"><Slider label={<>Khoảng thời gian <M t="h" /></>} v={k} set={setK} min={0} max={HS.length - 1} step={1} show={String(h).replace('.', ',') + ' s'} /></div>
    <p className={'fig-eq ' + (k >= 4 ? 'ok' : '')}><span>Vận tốc trung bình: <M t={`\\tfrac{s(2 + h) - s(2)}{h} = ${tx(v, 4)}`} /> m/s. {k >= 4 && !solved ? 'Con số đang tiến về đâu? Nó cho biết điều gì về hòn bi đúng lúc t = 2?' : k >= 4 ? <>Khi <M t="h\to 0" />, giá trị này dần tới <b>19,6 m/s</b>: đó là vận tốc tức thời, chính là đạo hàm <M t="s'(2)" />.</> : 'Thu nhỏ h để xem con số tiến về đâu.'}</span></p>
  </div>;
}

const FS: { t: string; f: (x: number) => number; d: (x: number) => number; v: [number, number, number, number] }[] = [
  { t: 'x^2', f: x => x * x, d: x => 2 * x, v: [-3, 3, -2, 8] },
  { t: '\\tfrac{x^3}{3} - x', f: x => x ** 3 / 3 - x, d: x => x * x - 1, v: [-3, 3, -4, 4] },
  { t: '\\sqrt x', f: x => Math.sqrt(Math.max(0, x)), d: x => 0.5 / Math.sqrt(x), v: [-0.5, 6, -1, 3.2] },
  { t: '\\sin x', f: Math.sin, d: Math.cos, v: [-3.5, 3.5, -2, 2] },
];
/** Thao tác: cát tuyến tiến tới tiếp tuyến. */
export function SecantLab() {
  const [k, setK] = useState(0), [x0, setX0] = useState(1), [h, setH] = useState(1.5), [tan, setTan] = useState(true);
  const F = FS[k], [a, b, c, d] = F.v;
  const lo = k === 2 ? 0.2 : a + 0.3, x = Math.min(b - 0.3, Math.max(lo, x0)), x1 = x + h;
  const ms = (F.f(x1) - F.f(x)) / h, mt = F.d(x);
  return <div className="fig nw">
    <Tabs items={FS.map(f => <M t={`y = ${f.t}`} />)} k={k} set={i => { setK(i); setX0(1); }} />
    <Plane v={{ x0: a, x1: b, y0: c, y1: d }} H={360} W={420} step={1} label={1}>
      <Curve f={F.f} from={k === 2 ? 0 : a} />
      <Curve f={t => F.f(x) + ms * (t - x)} cls="cv-3" />
      {tan && <Curve f={t => F.f(x) + mt * (t - x)} cls="cv-2" />}
      <Dot x={x1} y={F.f(x1)} cls="dt dt-c" label="N" />
      <Drag x={x} y={F.f(x)} on={vx => setX0(vx)} label="M" />
    </Plane>
    <div className="fig-btns"><Toggle on={tan} set={setTan}>Hiện tiếp tuyến tại <M t="M" /></Toggle></div>
    <div className="fig-ctl"><Slider label={<>Độ dài <M t="h" /></>} v={h} set={setH} min={0.01} max={2} step={0.01} show={h.toFixed(2).replace(".", ",")} /></div>
    <p className="fig-eq ok"><span>Kéo <M t="M" /> trên đồ thị. Hệ số góc cát tuyến <M t="MN" /> (tím): <M t={`\\tfrac{\\Delta y}{\\Delta x} = ${tx(ms, 3)}`} />. Hệ số góc tiếp tuyến (xanh): <M t={`f'(${tx(x, 2)}) = ${tx(mt, 3)}`} />. Kéo <M t="h" /> về gần 0, hai số gần nhau.</span></p>
  </div>;
}

/** Quan sát: vẽ đồ thị đạo hàm từ hệ số góc tiếp tuyến. */
export function SlopeTrace() {
  const [k, setK] = useState(1), [x0, setX0] = useState(-2), [all, setAll] = useState(false);
  const F = FS[k === 2 ? 0 : k], [a, b] = F.v, x = Math.min(b - 0.2, Math.max(a + 0.2, x0)), m = F.d(x);
  const pts = Array.from({ length: 41 }, (_, i) => a + 0.2 + (i * (b - a - 0.4)) / 40).filter(t => all || t <= x);
  return <div className="fig nw">
    <Tabs items={[<M t="y = x^2" />, <M t="y = \tfrac{x^3}{3} - x" />, <M t="y = \sin x" />]} k={k === 3 ? 2 : k} set={i => { setK(i === 2 ? 3 : i); setX0(-2); }} />
    <Plane v={{ x0: a, x1: b, y0: -4, y1: 6 }} H={380} W={420} step={1} label={1}>
      <Curve f={F.f} />
      <Curve f={t => F.f(x) + m * (t - x)} from={x - 1.2} to={x + 1.2} cls="cv-2" />
      <VLine x={x} />
      {pts.map((t, i) => <Dot key={i} x={t} y={F.d(t)} r={3} cls="dt dt-y" />)}
      <Dot x={x} y={m} r={6} cls="dt dt-y" label={`(x; f'(x))`} />
      <Drag x={x} y={F.f(x)} on={vx => setX0(vx)} label="M" />
    </Plane>
    <div className="fig-btns"><Toggle on={all} set={setAll}>Hiện hết đồ thị đạo hàm</Toggle></div>
    <p className="fig-eq ok"><span>Kéo <M t="M" /> từ trái sang phải. Mỗi chấm xanh lá có tung độ bằng hệ số góc tiếp tuyến tại hoành độ đó: <M t={`f'(${tx(x, 2)}) = ${tx(m, 2)}`} />. Các chấm tạo thành đồ thị của hàm đạo hàm <M t="f'" />.</span></p>
  </div>;
}
