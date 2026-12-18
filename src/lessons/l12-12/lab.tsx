import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Plane, Curve, Dot, Path, VLine } from '../../ui/Plane';
import { nf, nt } from '../../ui/Fn';

type F = (x: number) => number;
/** Vùng giữa đồ thị và trục hoành trên [a; b], tách phần dương và phần âm. */
export function Area({ f, a, b, pos = 'ar-p', neg = 'ar-n', n = 120 }: { f: F; a: number; b: number; pos?: string; neg?: string; n?: number }) {
  const lo = Math.min(a, b), hi = Math.max(a, b), xs = Array.from({ length: n + 1 }, (_, i) => lo + ((hi - lo) * i) / n);
  const up: [number, number][] = [[lo, 0], ...xs.map(x => [x, Math.max(0, f(x))] as [number, number]), [hi, 0]];
  const dn: [number, number][] = [[lo, 0], ...xs.map(x => [x, Math.min(0, f(x))] as [number, number]), [hi, 0]];
  return <><Path pts={up} cls={pos} close /><Path pts={dn} cls={neg} close /></>;
}

/** Khởi động: xấp xỉ diện tích bằng các hình chữ nhật. */
export function RiemannLab() {
  const [n, setN] = useState(4);
  const f = (x: number) => x * x, a = 0, b = 2, h = (b - a) / n;
  const sum = Array.from({ length: n }, (_, i) => f(a + (i + 0.5) * h) * h).reduce((s, x) => s + x, 0);
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Một mảnh vườn có một cạnh cong theo đường <M t="y = x^2" />, nằm giữa <M t="x = 0" /> và <M t="x = 2" />. Diện tích bao nhiêu? Ta cắt thành các dải chữ nhật hẹp.</p>
    <Plane v={{ x0: -0.4, x1: 2.6, y0: -0.6, y1: 4.6 }} H={280} step={0.5} label={1} ystep={1} aria="Xấp xỉ diện tích bằng hình chữ nhật">
      {Array.from({ length: n }, (_, i) => { const x0 = a + i * h, y = f(x0 + h / 2); return <Path key={i} cls="ar-r" close pts={[[x0, 0], [x0 + h, 0], [x0 + h, y], [x0, y]]} />; })}
      <Curve f={f} from={0} to={2.2} />
    </Plane>
    <div className="fig-ctl"><Slider label="Số dải" v={n} set={setN} min={1} max={40} step={1} show={String(n)} /></div>
    <p className="fig-eq ok"><span>Tổng diện tích các dải <M t={`\\approx ${nt(sum, 4)}`} />.<Unsol> Càng nhiều dải, tổng càng gần một con số. Con số ấy là bao nhiêu, và có tính đúng được nó không, không cần cộng hàng nghìn dải?</Unsol><Sol> Càng nhiều dải, tổng càng gần <M t="\tfrac83 \approx 2{,}6667" />. Giới hạn đó là tích phân <M t="\int_0^2 x^2\,dx" />.</Sol></span></p>
  </div>;
}

const FS: { t: string; f: F; F: F; Ft: string; v: { x0: number; x1: number; y0: number; y1: number } }[] = [
  { t: 'x^2 - 1', f: x => x * x - 1, F: x => x ** 3 / 3 - x, Ft: '\\tfrac{x^3}{3} - x', v: { x0: -2.6, x1: 2.6, y0: -2, y1: 5 } },
  { t: '\\sin x', f: Math.sin, F: x => -Math.cos(x), Ft: '-\\cos x', v: { x0: -0.6, x1: 6.8, y0: -1.8, y1: 1.8 } },
  { t: 'e^x', f: Math.exp, F: Math.exp, Ft: 'e^x', v: { x0: -2.6, x1: 2.2, y0: -0.8, y1: 7 } },
];
/** Thao tác: Newton – Leibniz. */
export function NLLab() {
  const [k, setK] = useState(0), [a, setA] = useState(-1), [b, setB] = useState(2);
  const o = FS[k], I = o.F(b) - o.F(a);
  const pick = (i: number) => { setK(i); setA(i === 1 ? 0 : -1); setB(i === 1 ? 3 : 1.5); };
  return <div className="fig nw">
    <Tabs items={FS.map(x => <M t={`f(x) = ${x.t}`} />)} k={k} set={pick} />
    <Plane v={o.v} H={280} step={1} aria="Tích phân là diện tích có dấu">
      <Area f={o.f} a={a} b={b} />
      <Curve f={o.f} />
      <VLine x={a} label="a" /><VLine x={b} label="b" />
    </Plane>
    <div className="fig-ctl">
      <Slider label={<>Cận dưới <M t="a" /></>} v={a} set={setA} min={o.v.x0 + 0.4} max={o.v.x1 - 0.4} step={0.1} show={nf(a, 1)} />
      <Slider label={<>Cận trên <M t="b" /></>} v={b} set={setB} min={o.v.x0 + 0.4} max={o.v.x1 - 0.4} step={0.1} show={nf(b, 1)} />
    </div>
    <p className="fig-eq ok"><span><M t={`\\int_{${nt(a, 1)}}^{${nt(b, 1)}} (${o.t})\\,dx = \\Big[${o.Ft}\\Big]_{${nt(a, 1)}}^{${nt(b, 1)}} \\approx ${nt(I, 3)}`} />. Phần xanh (trên trục) mang dấu cộng, phần đỏ (dưới trục) mang dấu trừ{b < a ? '; cận trên nhỏ hơn cận dưới thì đổi dấu cả tích phân' : ''}.</span></p>
  </div>;
}

/** Quan sát: tính chất cộng cận. */
export function SplitLab() {
  const [c, setC] = useState(1.2), [flip, setFlip] = useState(false);
  const f = (x: number) => 0.4 * x * x - x + 2, F = (x: number) => (0.4 * x ** 3) / 3 - (x * x) / 2 + 2 * x;
  const a = 0, b = 3, I1 = F(c) - F(a), I2 = F(b) - F(c);
  return <div className="fig nw">
    <Plane v={{ x0: -0.5, x1: 3.6, y0: -0.4, y1: 3.4 }} H={260} step={0.5} label={1} aria="Tách tích phân tại một điểm ở giữa">
      <Area f={f} a={a} b={c} pos="ar-a" />
      <Area f={f} a={c} b={b} pos="ar-b" />
      <Curve f={f} />
      <VLine x={c} label="c" />
    </Plane>
    <div className="fig-ctl">
      <Slider label={<>Điểm chia <M t="c" /></>} v={c} set={setC} min={0.2} max={2.8} step={0.1} show={nf(c, 1)} />
      <Toggle on={flip} set={setFlip}>Đổi chỗ hai cận</Toggle>
    </div>
    <p className="fig-eq ok"><span>{flip
      ? <><M t={`\\int_3^0 f\\,dx = -\\int_0^3 f\\,dx \\approx ${nt(-(I1 + I2), 3)}`} />: đổi cận thì đổi dấu.</>
      : <><M t={`\\int_0^{${nt(c, 1)}} f + \\int_{${nt(c, 1)}}^3 f \\approx ${nt(I1, 3)} + ${nt(I2, 3)} = ${nt(I1 + I2, 3)} = \\int_0^3 f`} />, dù đặt <M t="c" /> ở đâu.</>}</span></p>
  </div>;
}

/** Ứng dụng: quãng đường và độ dời. */
export function TripLab() {
  const [T, setT] = useState(6);
  const v = (t: number) => 4 - t, s = (t: number) => 4 * t - (t * t) / 2;
  const disp = s(T), dist = T <= 4 ? s(T) : s(4) + (s(4) - s(T));
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Một thang máy chạy lên rồi xuống, vận tốc <M t="v(t) = 4 - t" /> (m/s), dương là đi lên.</p>
    <Plane v={{ x0: -0.6, x1: 8.6, y0: -4.6, y1: 4.6 }} H={260} step={1} ystep={1} aria="Vận tốc thang máy">
      <Area f={v} a={0} b={T} />
      <Curve f={v} from={0} to={8} cls="cv-2" />
      <Dot x={T} y={v(T)} cls="dt dt-c" />
    </Plane>
    <div className="fig-ctl"><Slider label={<>Thời gian <M t="T" /></>} v={T} set={setT} min={1} max={8} step={0.5} show={nf(T, 1) + ' s'} /></div>
    <p className="fig-eq ok"><span>Độ dời <M t={`\\int_0^{${nt(T, 1)}} v\\,dt = ${nt(disp, 2)}`} /> m (vị trí so với lúc đầu). Quãng đường thực đi <M t={`\\int_0^{${nt(T, 1)}} |v|\\,dt = ${nt(dist, 2)}`} /> m. {T > 4 ? 'Sau giây thứ 4 thang đi xuống, hai số khác nhau.' : 'Thang vẫn đang đi lên, hai số bằng nhau.'}</span></p>
  </div>;
}
