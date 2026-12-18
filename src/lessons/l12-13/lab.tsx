import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Plane, Curve, Dot, Path, Seg } from '../../ui/Plane';
import { nf, nt } from '../../ui/Fn';

type F = (x: number) => number;
const xs = (a: number, b: number, n = 120) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
/** Vùng giữa hai đồ thị trên [a; b]. */
export function Between({ f, g, a, b, cls = 'ar-a' }: { f: F; g: F; a: number; b: number; cls?: string }) {
  const X = xs(a, b);
  return <Path cls={cls} close pts={[...X.map(x => [x, f(x)] as [number, number]), ...[...X].reverse().map(x => [x, g(x)] as [number, number])]} />;
}

/** Khởi động: diện tích chiếc lá. */
export function LeafLab() {
  const [x, setX] = useState(0.5);
  const f = (t: number) => Math.sqrt(Math.max(0, t)), g = (t: number) => t * t;
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Một logo hình chiếc lá được giới hạn bởi hai đường <M t="y = \sqrt x" /> và <M t="y = x^2" />. Cần bao nhiêu sơn để tô nó? Hãy cắt chiếc lá thành các dải đứng.</p>
    <Plane v={{ x0: -0.3, x1: 1.5, y0: -0.3, y1: 1.4 }} H={280} step={0.5} label={1} ystep={0.5} aria="Hình chiếc lá giữa hai đường cong">
      <Between f={f} g={g} a={0} b={1} cls="ar-p" />
      <Curve f={f} from={0} to={1.4} /><Curve f={g} from={-0.2} to={1.18} cls="cv-2" />
      <Seg x1={x} y1={g(x)} x2={x} y2={f(x)} cls="sg-r" />
      <Dot x={x} y={f(x)} cls="dt dt-c" /><Dot x={x} y={g(x)} cls="dt dt-c" />
    </Plane>
    <div className="fig-ctl"><Slider label="Vị trí dải" v={x} set={setX} min={0.02} max={0.98} step={0.02} show={nf(x)} /></div>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Dải tại <M t={`x = ${nt(x)}`} /> cao khoảng <M t={nt(f(x) - g(x), 3)} />. Cộng vô số dải mỏng như thế, làm sao ra được diện tích chiếc lá?</p></Unsol>
    <Sol><p className="fig-eq ok"><span>Dải tại <M t={`x = ${nt(x)}`} /> cao <M t={`\\sqrt x - x^2 \\approx ${nt(f(x) - g(x), 3)}`} />. Cộng tất cả các dải: <M t="S = \int_0^1 (\sqrt x - x^2)\,dx = \tfrac23 - \tfrac13 = \tfrac13" />.</span></p></Sol>
  </div>;
}

const PAIRS: { t: string; f: F; g: F; a: number; b: number; ex: string; S: number; v: { x0: number; x1: number; y0: number; y1: number } }[] = [
  { t: 'y = x^2 - 2x,\\ y = 0', f: () => 0, g: x => x * x - 2 * x, a: 0, b: 2, ex: '\\int_0^2 |x^2 - 2x|\\,dx = \\tfrac43', S: 4 / 3, v: { x0: -1, x1: 3, y0: -1.6, y1: 3 } },
  { t: 'y = x,\\ y = x^2', f: x => x, g: x => x * x, a: 0, b: 1, ex: '\\int_0^1 (x - x^2)\\,dx = \\tfrac16', S: 1 / 6, v: { x0: -0.5, x1: 1.6, y0: -0.4, y1: 1.7 } },
  { t: 'y = 4 - x^2,\\ y = x + 2', f: x => 4 - x * x, g: x => x + 2, a: -2, b: 1, ex: '\\int_{-2}^{1} (2 - x - x^2)\\,dx = \\tfrac92', S: 4.5, v: { x0: -3, x1: 2.4, y0: -1, y1: 5 } },
  { t: 'y = \\sin x,\\ y = \\cos x', f: Math.sin, g: Math.cos, a: Math.PI / 4, b: (5 * Math.PI) / 4, ex: '\\int_{\\pi/4}^{5\\pi/4} (\\sin x - \\cos x)\\,dx = 2\\sqrt2', S: 2 * Math.SQRT2, v: { x0: -0.5, x1: 4.6, y0: -1.6, y1: 1.6 } },
];
/** Thao tác: diện tích giữa hai đường. */
export function BetweenLab() {
  const [k, setK] = useState(0), P = PAIRS[k];
  return <div className="fig nw">
    <Tabs items={PAIRS.map(p => <M t={p.t} />)} k={k} set={setK} />
    <Plane v={P.v} H={280} step={1} aria="Diện tích hình phẳng giữa hai đồ thị">
      <Between f={P.f} g={P.g} a={P.a} b={P.b} />
      <Curve f={P.f} /><Curve f={P.g} cls="cv-2" />
      <Dot x={P.a} y={P.f(P.a)} cls="dt dt-v" /><Dot x={P.b} y={P.f(P.b)} cls="dt dt-v" />
    </Plane>
    <p className="fig-eq ok"><span>Hai đường cắt nhau tại <M t={`x = ${nt(P.a, 2)}`} /> và <M t={`x = ${nt(P.b, 2)}`} />. <M t={`S = ${P.ex} \\approx ${nt(P.S, 3)}`} />.</span></p>
  </div>;
}

/** Vẽ một khối tròn xoay bằng các đĩa elip. */
function Discs({ f, a, b, n }: { f: F; a: number; b: number; n: number }) {
  const h = (b - a) / n;
  return <>{Array.from({ length: n }, (_, i) => {
    const x = a + (i + 0.5) * h, r = f(x), w = Math.min(0.18, 0.3 * r);
    const E = (c: number): [number, number][] => xs(0, 2 * Math.PI, 40).map(t => [c + w * Math.cos(t), r * Math.sin(t)]);
    return <g key={i}><Path cls="ar-r" close pts={[[x - h / 2, -r], [x + h / 2, -r], [x + h / 2, r], [x - h / 2, r]]} /><Path cls="ar-b" close pts={E(x + h / 2)} /></g>;
  })}</>;
}
/** Quan sát: thể tích khối tròn xoay. */
export function SpinLab() {
  const [n, setN] = useState(6);
  const f = (x: number) => Math.sqrt(x), a = 0, b = 4, h = (b - a) / n;
  const sum = Array.from({ length: n }, (_, i) => Math.PI * f(a + (i + 0.5) * h) ** 2 * h).reduce((s, x) => s + x, 0);
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Quay miền dưới đường <M t="y = \sqrt x" /> (<M t="0 \le x \le 4" />) quanh trục <M t="Ox" />, ta được một chiếc chén. Cắt chén thành các đĩa mỏng.</p>
    <Plane v={{ x0: -0.5, x1: 4.8, y0: -2.6, y1: 2.6 }} H={280} step={1} aria="Khối tròn xoay chia thành các đĩa">
      <Discs f={f} a={a} b={b} n={n} />
      <Curve f={f} from={0} to={4} /><Curve f={x => -f(x)} from={0} to={4} />
    </Plane>
    <div className="fig-ctl"><Slider label="Số đĩa" v={n} set={setN} min={2} max={30} step={1} show={String(n)} /></div>
    <p className="fig-eq ok"><span>Mỗi đĩa là một hình trụ thể tích <M t="\pi f(x)^2\Delta x" />. Tổng <M t={`\\approx ${nt(sum, 3)}`} />, tiến tới <M t="V = \pi\int_0^4 x\,dx = 8\pi \approx 25{,}133" />.</span></p>
  </div>;
}

/** Ứng dụng: dung tích bình hoa. */
export function VaseLab() {
  const [w, setW] = useState(0.6);
  const f = (x: number) => 1.2 + w * Math.sin((Math.PI * x) / 2.5), H = 2.5;
  const V = Math.PI * xs(0, H, 400).slice(1).reduce((s, x) => s + f(x - H / 800) ** 2 * (H / 400), 0);
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Thợ gốm xoay một bình có mặt cắt dọc theo đường <M t="y = 1{,}2 + k\sin\tfrac{\pi x}{2{,}5}" /> (đơn vị dm), cao 2,5 dm. Bình chứa được bao nhiêu nước?</p>
    <Plane v={{ x0: -0.4, x1: 3, y0: -2.2, y1: 2.2 }} H={260} step={0.5} label={1} ystep={1} aria="Mặt cắt bình gốm">
      <Between f={f} g={x => -f(x)} a={0} b={H} cls="ar-b" />
      <Curve f={f} from={0} to={H} /><Curve f={x => -f(x)} from={0} to={H} />
    </Plane>
    <div className="fig-ctl"><Slider label={<>Độ phình <M t="k" /></>} v={w} set={setW} min={0} max={0.8} step={0.1} show={nf(w, 1)} /></div>
    <p className="fig-eq ok"><span><M t={`V = \\pi\\int_0^{2{,}5} f(x)^2\\,dx \\approx ${nt(V, 2)}`} /> dm³, tức khoảng <M t={nt(V, 1)} /> lít.</span></p>
  </div>;
}
