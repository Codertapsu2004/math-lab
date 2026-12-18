import { useState } from 'react';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Plane, Dot, Seg, Curve } from '../../ui/Plane';
import { Circ } from '../../ui/Conic';
import { DEG, trigTex, Spiral } from '../../ui/Trig';

const f3 = (v: number) => (Math.abs(v) < 5e-4 ? 0 : v).toFixed(3).replace('.', '{,}');
const U = { x0: -1.5, x1: 1.5, y0: -1.3, y1: 1.3 };

/* ---------- Khởi động: cos(a + b) có bằng cos a + cos b? ---------- */
export function Guess() {
  const [a, setA] = useState(45), [b, setB] = useState(30);
  const L = Math.cos((a + b) * DEG), R = Math.cos(a * DEG) + Math.cos(b * DEG), ok = Math.abs(L - R) < 1e-9;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Bảng giá trị chỉ có các góc <M t="30^\circ, 45^\circ, 60^\circ" />. Để tính <M t="\cos 75^\circ" />, liệu có thể cộng <M t="\cos 45^\circ + \cos 30^\circ" />? Thử với nhiều cặp góc.</p>
      <div className="fig-ctl">
        <Slider label={<><M t={`a = ${a}^\\circ`} /></>} v={a} set={setA} min={0} max={180} step={15} />
        <Slider label={<><M t={`b = ${b}^\\circ`} /></>} v={b} set={setB} min={0} max={180} step={15} />
      </div>
      <p className="fig-eq"><M t={`\\cos(a + b) = \\cos ${a + b}^\\circ \\approx ${f3(L)}`} /></p>
      <p className="fig-eq"><M t={`\\cos a + \\cos b \\approx ${f3(Math.cos(a * DEG))} + ${f3(Math.cos(b * DEG)).replace(/^-/, '(-') + (Math.cos(b * DEG) < -5e-4 ? ')' : '')} = ${f3(R)}`} /></p>
      <p className={ok ? 'fig-eq ok' : 'fig-eq no'} style={{ margin: 0 }}>{ok ? 'Trùng hợp hiếm hoi: hai vế bằng nhau với cặp góc này.' : 'Hai vế khác nhau. Cần một công thức khác.'}</p>
    </div>
  );
}

/* ---------- Thao tác: công thức cộng trên đường tròn ---------- */
export function AddLab() {
  const [a, setA] = useState(60), [b, setB] = useState(45), [minus, setMinus] = useState(false);
  const bb = minus ? -b : b, c = a + bb, op = minus ? '-' : '+', op2 = minus ? '+' : '-';
  const xa = Math.cos(a * DEG), ya = Math.sin(a * DEG), xc = Math.cos(c * DEG), yc = Math.sin(c * DEG);
  return (
    <div className="fig nw">
      <Plane v={U} step={0.5} label={0.5}>
        <Circ x={0} y={0} r={1} />
        <Spiral deg={a} r={0.22} gap={0} />
        <Spiral deg={c} from={a} r={0.34} gap={0} cls="ang ang2" />
        <Seg x1={0} y1={0} x2={xa} y2={ya} cls="sg-r" />
        <Seg x1={0} y1={0} x2={xc} y2={yc} cls="sg-r2" />
        <Seg x1={xc} y1={yc} x2={xc} y2={0} cls="sg-d" />
        <Seg x1={xc} y1={yc} x2={0} y2={yc} cls="sg-d" />
        <Dot x={xa} y={ya} r={7} cls="dt dt-c" label="A" dx={xa < 0 ? -10 : 10} anchor={xa < 0 ? 'end' : 'start'} />
        <Dot x={xc} y={yc} r={7} cls="dt dt-s" label="C" dx={xc < 0 ? -10 : 10} dy={yc < 0 ? 18 : -10} anchor={xc < 0 ? 'end' : 'start'} />
      </Plane>
      <div className="fig-ctl">
        <Slider label={<><M t={`a = ${a}^\\circ`} /> (tia đến <M t="A" />)</>} v={a} set={setA} min={0} max={180} step={15} />
        <Slider label={<><M t={`b = ${b}^\\circ`} /> (quay tiếp từ <M t="A" /> đến <M t="C" />)</>} v={b} set={setB} min={0} max={180} step={15} />
      </div>
      <div className="fig-btns"><Toggle on={minus} set={setMinus}>Quay ngược lại (tính <M t="a - b" />)</Toggle></div>
      <p className="fig-eq"><M t={`\\cos(a ${op} b) = \\cos a\\cos b ${op2} \\sin a\\sin b = ${trigTex('cos', a)}\\cdot ${trigTex('cos', b)} ${op2} ${trigTex('sin', a)}\\cdot ${trigTex('sin', b)}`} /></p>
      <p className="fig-eq"><M t={`\\sin(a ${op} b) = \\sin a\\cos b ${op} \\cos a\\sin b = ${trigTex('sin', a)}\\cdot ${trigTex('cos', b)} ${op} ${trigTex('cos', a)}\\cdot ${trigTex('sin', b)}`} /></p>
      <p className="fig-eq ok"><M t={`C(\\cos ${c}^\\circ;\\ \\sin ${c}^\\circ) = (${trigTex('cos', c)};\\ ${trigTex('sin', c)})`} /></p>
      <p className="muted" style={{ margin: 0 }}>Tọa độ của <M t="C" /> đọc trên hình luôn khớp với hai công thức. Dấu trong công thức cos ngược với dấu giữa <M t="a" /> và <M t="b" />.</p>
    </div>
  );
}

/* ---------- Quan sát: hai vế có trùng đồ thị? ---------- */
const IDS: { lab: string; L: (x: number) => number; R: (x: number) => number; tl: string; tr: string; ok: boolean }[] = [
  { lab: 'sin 2x', L: x => Math.sin(2 * x), R: x => 2 * Math.sin(x) * Math.cos(x), tl: '\\sin 2x', tr: '2\\sin x\\cos x', ok: true },
  { lab: 'sin 2x và 2 sin x', L: x => Math.sin(2 * x), R: x => 2 * Math.sin(x), tl: '\\sin 2x', tr: '2\\sin x', ok: false },
  { lab: 'cos 2x', L: x => Math.cos(2 * x), R: x => 1 - 2 * Math.sin(x) ** 2, tl: '\\cos 2x', tr: '1 - 2\\sin^2 x', ok: true },
  { lab: 'Hạ bậc', L: x => Math.cos(x) ** 2, R: x => (1 + Math.cos(2 * x)) / 2, tl: '\\cos^2 x', tr: '\\dfrac{1 + \\cos 2x}{2}', ok: true },
  { lab: 'Tổng thành tích', L: x => Math.sin(x) + Math.sin(3 * x), R: x => 2 * Math.sin(2 * x) * Math.cos(x), tl: '\\sin x + \\sin 3x', tr: '2\\sin 2x\\cos x', ok: true },
];
export function IdLab() {
  const [i, setI] = useState(0), [show, setShow] = useState(true), I = IDS[i];
  return (
    <div className="fig nw">
      <div className="fig-btns">{IDS.map((z, j) => <button key={j} className={'tg' + (j === i ? ' on' : '')} onClick={() => setI(j)}>{z.lab}</button>)}</div>
      <Plane v={{ x0: -6.5, x1: 6.5, y0: -2.4, y1: 2.4 }} H={300} step={1} label={2}>
        <Curve f={I.L} />
        {show && <Curve f={I.R} cls="cv-target" />}
      </Plane>
      <div className="fig-btns"><Toggle on={show} set={setShow}>Vẽ vế phải (nét đứt)</Toggle></div>
      <p className={'fig-eq ' + (I.ok ? 'ok' : 'no')}><M t={`${I.tl}\\ ${I.ok ? '=' : '\\ne'}\\ ${I.tr}`} /></p>
      <p className="muted" style={{ margin: 0 }}>{I.ok ? 'Nét đứt nằm đè đúng lên nét liền ở mọi x: đây là một đẳng thức.' : 'Hai đồ thị tách nhau: nhân đôi góc không phải là nhân đôi giá trị.'}</p>
    </div>
  );
}
