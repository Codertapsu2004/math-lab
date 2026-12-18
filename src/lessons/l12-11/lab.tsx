import { useState } from 'react';
import { Sol, Unsol, useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Plane, Curve, Dot, Seg, Path } from '../../ui/Plane';
import { nf, nt } from '../../ui/Fn';

/** Khởi động: biết vận tốc, tìm quãng đường. */
export function DriveLab() {
  const [t, setT] = useState(3);
  const solved = useSolved();
  const v = (x: number) => 2 * x, s = (x: number) => x * x;
  const pts: [number, number][] = [[0, 0], ...Array.from({ length: 41 }, (_, i) => [(t * i) / 40, v((t * i) / 40)] as [number, number]), [t, 0]];
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Một xe điện tăng tốc đều, vận tốc <M t="v(t) = 2t" /> (m/s). Đồng hồ tốc độ cho ta <M t="v" />. Làm sao biết xe đã đi được bao xa?</p>
    <div className="duo">
      <Plane v={{ x0: -0.6, x1: 5.5, y0: -1, y1: 11 }} H={260} W={300} step={1} ystep={2} aria="Vận tốc theo thời gian">
        <Path pts={pts} cls="ar-p" close />
        <Curve f={v} from={0} to={5} cls="cv-2" />
        <Dot x={t} y={v(t)} cls="dt dt-c" label={`v = ${nf(v(t), 1)}`} />
      </Plane>
      {solved && <Plane v={{ x0: -0.6, x1: 5.5, y0: -2, y1: 27 }} H={260} W={300} step={1} ystep={5} aria="Quãng đường theo thời gian">
        <Curve f={s} from={0} to={5} />
        <Dot x={t} y={s(t)} cls="dt dt-v" label={`s = ${nf(s(t), 1)}`} dx={-12} anchor="end" />
      </Plane>}
    </div>
    <div className="fig-ctl"><Slider label={<>Thời điểm <M t="t" /></>} v={t} set={setT} min={0.5} max={5} step={0.1} show={nf(t, 1) + ' s'} /></div>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Đồng hồ chỉ <M t={`v = ${nf(v(t), 1)}`} /> m/s. Sau {nf(t, 1)} giây xe đã đi được bao xa? Phần tô màu dưới đồ thị vận tốc có liên quan gì không?</p></Unsol>
    <Sol><p className="fig-eq ok"><span>Quãng đường <M t={`s(t) = t^2 = ${nt(s(t), 2)}`} /> m, đúng bằng diện tích tam giác xanh. Và <M t="s'(t) = 2t = v(t)" />: ta cần một hàm có đạo hàm là <M t="v" />. Hàm như thế gọi là nguyên hàm.</span></p></Sol>
  </div>;
}

const FAM: { f: string; F: string; Fn: (x: number) => number; fn: (x: number) => number; v: { x0: number; x1: number; y0: number; y1: number } }[] = [
  { f: '2x', F: 'x^2', Fn: x => x * x, fn: x => 2 * x, v: { x0: -3, x1: 3, y0: -4, y1: 9 } },
  { f: '\\cos x', F: '\\sin x', Fn: Math.sin, fn: Math.cos, v: { x0: -4, x1: 4, y0: -4, y1: 5 } },
  { f: 'e^x', F: 'e^x', Fn: Math.exp, fn: Math.exp, v: { x0: -3, x1: 2, y0: -4, y1: 9 } },
  { f: '3x^2 - 2', F: 'x^3 - 2x', Fn: x => x ** 3 - 2 * x, fn: x => 3 * x * x - 2, v: { x0: -2.4, x1: 2.4, y0: -5, y1: 7 } },
];
/** Thao tác: họ nguyên hàm. */
export function FamilyLab() {
  const [k, setK] = useState(0), [C, setC] = useState(1), [x0, setX0] = useState(1);
  const F = FAM[k], g = (x: number) => F.Fn(x) + C, m = F.fn(x0), d = 0.8;
  return <div className="fig nw">
    <Tabs items={FAM.map(o => <M t={`f(x) = ${o.f}`} />)} k={k} set={setK} />
    <Plane v={F.v} H={300} step={1} aria="Các đường cong trong cùng một họ nguyên hàm">
      {[-3, -2, -1, 0, 1, 2, 3].map(c => <Curve key={c} f={x => F.Fn(x) + c} cls="cv-ghost" />)}
      {[-3, -2, -1, 0, 1, 2, 3].map(c => <Seg key={'t' + c} x1={x0 - d} y1={F.Fn(x0) + c - m * d} x2={x0 + d} y2={F.Fn(x0) + c + m * d} cls="sg-d" />)}
      <Curve f={g} />
      <Seg x1={x0 - d} y1={g(x0) - m * d} x2={x0 + d} y2={g(x0) + m * d} cls="sg-r" />
      <Dot x={x0} y={g(x0)} cls="dt dt-c" />
    </Plane>
    <div className="fig-ctl">
      <Slider label={<>Hằng số <M t="C" /></>} v={C} set={setC} min={-3} max={3} step={1} show={nf(C)} />
      <Slider label={<>Hoành độ tiếp điểm</>} v={x0} set={setX0} min={F.v.x0 + 1} max={F.v.x1 - 1} step={0.1} show={nf(x0, 1)} />
    </div>
    <p className="fig-eq ok"><span>Mọi đường <M t={`y = ${F.F} + C`} /> chỉ là một đường dịch lên xuống. Tại cùng hoành độ, các tiếp tuyến song song, cùng hệ số góc <M t={`${nt(m, 2)} = f(${nt(x0, 1)})`} />. Vậy <M t={`\\int ${F.f}\\,dx = ${F.F} + C`} />.</span></p>
  </div>;
}

const GUESS: { f: string; fn: (x: number) => number; opts: { F: string; d: (x: number) => number; ok: boolean; why: string }[] }[] = [
  { f: 'x^2', fn: x => x * x, opts: [
    { F: '2x', d: () => 2, ok: false, why: 'đó là đạo hàm, không phải nguyên hàm' },
    { F: 'x^3', d: x => 3 * x * x, ok: false, why: 'đạo hàm ra 3x², thừa hệ số 3' },
    { F: '\\tfrac{x^3}{3}', d: x => x * x, ok: true, why: 'đạo hàm đúng bằng x²' },
  ] },
  { f: '\\sin x', fn: Math.sin, opts: [
    { F: '\\cos x', d: x => -Math.sin(x), ok: false, why: 'đạo hàm ra −sin x, sai dấu' },
    { F: '-\\cos x', d: Math.sin, ok: true, why: 'đạo hàm đúng bằng sin x' },
    { F: '\\sin x', d: Math.cos, ok: false, why: 'đạo hàm ra cos x' },
  ] },
  { f: '\\tfrac1x', fn: x => 1 / x, opts: [
    { F: '\\ln|x|', d: x => 1 / x, ok: true, why: 'đạo hàm bằng 1/x trên từng khoảng' },
    { F: '-\\tfrac{1}{x^2}', d: x => 2 / x ** 3, ok: false, why: 'công thức xᵅ không dùng được khi α = −1' },
    { F: '\\tfrac{x^0}{0}', d: () => NaN, ok: false, why: 'chia cho 0, vô nghĩa' },
  ] },
];
/** Quan sát: đoán nguyên hàm, kiểm tra bằng đạo hàm. */
export function CheckLab() {
  const [k, setK] = useState(0), [j, setJ] = useState(0), G = GUESS[k], o = G.opts[j];
  const pick = (i: number) => { setK(i); setJ(0); };
  return <div className="fig nw">
    <Tabs items={GUESS.map(g => <M t={`f = ${g.f}`} />)} k={k} set={pick} />
    <Tabs items={G.opts.map(g => <M t={`F = ${g.F}`} />)} k={j} set={setJ} />
    <Plane v={{ x0: -3.2, x1: 3.2, y0: -4, y1: 5 }} H={270} step={1} aria="So sánh đạo hàm của F với f">
      <Curve f={G.fn} cls="cv-2" />
      <Curve f={o.d} cls={o.ok ? 'cv-ghost' : 'cv'} />
    </Plane>
    <p className={'fig-eq ' + (o.ok ? 'ok' : '')}><span>Đường xanh: <M t={`f = ${G.f}`} />. Đường {o.ok ? 'nét đứt' : 'cam'}: đạo hàm của <M t={`F = ${o.F}`} />. {o.ok ? 'Hai đường trùng nhau: đúng là nguyên hàm' : 'Hai đường không trùng: sai'}, vì {o.why}.</span></p>
  </div>;
}

/** Ứng dụng: bể nước. */
export function TankLab() {
  const [t, setT] = useState(4);
  const r = (x: number) => 20 - 2 * x, V = (x: number) => 100 + 20 * x - x * x;
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Vòi bơm vào bể với lưu lượng giảm dần <M t="r(t) = 20 - 2t" /> (lít/phút). Ban đầu bể có 100 lít.</p>
    <Plane v={{ x0: -0.8, x1: 11, y0: -20, y1: 230 }} H={260} step={1} label={2} ystep={50} aria="Thể tích nước theo thời gian">
      <Curve f={V} from={0} to={10} />
      <Curve f={r} from={0} to={10} cls="cv-2" />
      <Dot x={t} y={V(t)} cls="dt dt-v" label={`${nf(V(t), 0)} lít`} />
      <Dot x={t} y={r(t)} cls="dt dt-c" />
    </Plane>
    <div className="fig-ctl"><Slider label={<>Thời gian <M t="t" /></>} v={t} set={setT} min={0} max={10} step={0.5} show={nf(t, 1) + ' phút'} /></div>
    <p className="fig-eq ok"><span><M t="V(t) = \int (20 - 2t)\,dt = 20t - t^2 + C" />, với <M t="V(0) = 100" /> nên <M t="C = 100" />. Sau <M t={nt(t, 1)} /> phút bể có <M t={`${nt(V(t), 1)}`} /> lít.</span></p>
  </div>;
}
