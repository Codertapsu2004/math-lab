import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Plane, Curve, Dot, Seg } from '../../ui/Plane';
import { tx } from '../../ui/Seq';

const HS = [1, 0.5, 0.2, 0.1, 0.01, 0.001];
const hs = (h: number) => String(h).replace('.', ',');

/* ---------- Khởi động: hàm số có một lỗ thủng ---------- */
export function Hole() {
  const [k, setK] = useState(1);
  const h = HS[k], f = (x: number) => (x * x - 1) / (x - 1);
  const v = { x0: -1.5, x1: 3.5, y0: -0.8, y1: 4.2 };
  const L = 1 - h, R = 1 + h;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Hàm số <M t="f(x) = \dfrac{x^2 - 1}{x - 1}" /> không xác định tại <M t="x = 1" /> (mẫu bằng 0). Vậy khi <M t="x" /> tới gần 1 thì <M t="f(x)" /> tới gần số nào?</p>
      <Plane v={v} H={300} step={0.5} label={1} ystep={0.5} ylabel={1}>
        <Curve f={x => x + 1} />
        <Seg x1={1} y1={0} x2={1} y2={2} cls="sg-dash" /><Seg x1={0} y1={2} x2={1} y2={2} cls="sg-dash" />
        <Dot x={1} y={2} r={7} cls="dt dt-o" />
        <Dot x={L} y={f(L)} r={6} cls="dt dt-c" /><Dot x={R} y={f(R)} r={6} cls="dt dt-v" />
      </Plane>
      <div className="fig-ctl"><Slider label={<>Khoảng cách tới 1: <M t={`h = ${tx(h, 3)}`} /></>} v={k} set={setK} min={0} max={HS.length - 1} step={1} show={hs(h)} /></div>
      <p className="fig-eq ok" style={{ margin: 0 }}><span><M t={`f(${tx(L, 3)}) = ${tx(f(L), 3)}`} />, <M t={`f(${tx(R, 3)}) = ${tx(f(R), 3)}`} />.<Sol> Cả hai phía đều dồn về 2, dù <M t="f(1)" /> không tồn tại.</Sol></span></p>
      <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Kéo h nhỏ dần. Hai giá trị đang dồn về đâu? <M t="f(1)" /> không tồn tại, vậy con số ấy có ý nghĩa gì?</p></Unsol>
    </div>
  );
}

/* ---------- Thao tác: giới hạn một bên ---------- */
type F = { t: string; x0: number; f: (x: number) => number; L: string; R: string; pieces: { f: (x: number) => number; from?: number; to?: number }[]; hole?: [number, number][]; fill?: [number, number][]; v: { x0: number; x1: number; y0: number; y1: number }; asym?: boolean };
const FS: F[] = [
  { t: 'f(x) = \\dfrac{x^2 - 4}{x - 2}', x0: 2, f: x => x + 2, L: '4', R: '4', pieces: [{ f: x => x + 2 }], hole: [[2, 4]], v: { x0: -1, x1: 4.5, y0: -0.6, y1: 6.4 } },
  { t: 'f(x) = \\begin{cases} x + 1 & x < 1\\\\ x & x \\ge 1\\end{cases}', x0: 1, f: x => (x < 1 ? x + 1 : x), L: '2', R: '1', pieces: [{ f: x => x + 1, to: 1 }, { f: x => x, from: 1 }], hole: [[1, 2]], fill: [[1, 1]], v: { x0: -1.5, x1: 3.5, y0: -0.8, y1: 3.8 } },
  { t: 'f(x) = \\dfrac{1}{x - 1}', x0: 1, f: x => 1 / (x - 1), L: '-\\infty', R: '+\\infty', pieces: [{ f: x => 1 / (x - 1), to: 0.999 }, { f: x => 1 / (x - 1), from: 1.001 }], v: { x0: -2, x1: 4, y0: -5, y1: 5 }, asym: true },
  { t: 'f(x) = \\dfrac{|x|}{x}', x0: 0, f: x => Math.sign(x), L: '-1', R: '1', pieces: [{ f: () => -1, to: 0 }, { f: () => 1, from: 0 }], hole: [[0, -1], [0, 1]], v: { x0: -3, x1: 3, y0: -2, y1: 2 } },
];
export function SideLab() {
  const [fi, setFi] = useState(1), [k, setK] = useState(1), [right, setRight] = useState(false);
  const F = FS[fi], h = HS[k], x = F.x0 + (right ? h : -h), y = F.f(x);
  const same = F.L === F.R;
  const yc = Math.max(F.v.y0, Math.min(F.v.y1, y));
  return (
    <div className="fig nw">
      <div className="seg-tabs">{FS.map((q, i) => <button key={i} type="button" className={i === fi ? 'on' : ''} onClick={() => setFi(i)}>Hàm {i + 1}</button>)}</div>
      <p className="fig-eq" style={{ margin: 0 }}><M t={F.t} /></p>
      <Plane v={F.v} H={300} step={F.asym ? 1 : 0.5} label={1} ystep={F.asym ? 1 : 0.5} ylabel={1}>
        {F.asym && <><Seg x1={1} y1={F.v.y0} x2={1} y2={F.v.y1} cls="lim-l" /></>}
        {F.pieces.map((p, i) => <Curve key={i} f={p.f} from={p.from} to={p.to} n={400} />)}
        <Seg x1={x} y1={0} x2={x} y2={yc} cls="sg-dash" /><Seg x1={0} y1={yc} x2={x} y2={yc} cls="sg-dash" />
        {F.hole?.map(([a, b], i) => <Dot key={'h' + i} x={a} y={b} r={6.5} cls="dt dt-o" />)}
        {F.fill?.map(([a, b], i) => <Dot key={'f' + i} x={a} y={b} r={6.5} cls="dt dt-c" />)}
        {Math.abs(y) < 50 && <Dot x={x} y={yc} r={7} cls={right ? 'dt dt-v' : 'dt dt-ok'} />}
      </Plane>
      <div className="fig-btns">
        <button type="button" className={'tg' + (!right ? ' on' : '')} onClick={() => setRight(false)}>Tới từ bên trái</button>
        <button type="button" className={'tg' + (right ? ' on' : '')} onClick={() => setRight(true)}>Tới từ bên phải</button>
      </div>
      <div className="fig-ctl"><Slider label={<>Khoảng cách tới <M t={`x_0 = ${F.x0}`} />: <M t={`h = ${tx(h, 3)}`} /></>} v={k} set={setK} min={0} max={HS.length - 1} step={1} show={hs(h)} /></div>
      <p className={'fig-eq' + (same ? ' ok' : '')} style={{ margin: 0 }}><span><M t={`f(${tx(x, 3)}) \\approx ${tx(y, 3)}`} />. <M t={`\\lim_{x \\to ${F.x0}^-} f(x) = ${F.L}`} />, <M t={`\\lim_{x \\to ${F.x0}^+} f(x) = ${F.R}`} />. {same ? <>Hai giới hạn một bên bằng nhau nên <M t={`\\lim_{x \\to ${F.x0}} f(x) = ${F.L}`} />.</> : <>Hai giới hạn một bên khác nhau nên không có <M t={`\\lim_{x \\to ${F.x0}} f(x)`} />.</>}</span></p>
    </div>
  );
}

/* ---------- Quan sát: thu nhỏ để thấy giới hạn tại vô cực ---------- */
export function ZoomLab() {
  const [k, setK] = useState(1), [neg, setNeg] = useState(false);
  const X = 10 ** k, f = (x: number) => (2 * x + 1) / (x - 1);
  const v = neg ? { x0: -X * 1.15, x1: X * 0.15, y0: -3, y1: 7 } : { x0: -X * 0.15, x1: X * 1.15, y0: -3, y1: 7 };
  const xs = neg ? -X : X;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Đồ thị <M t="f(x) = \dfrac{2x + 1}{x - 1}" />. Kéo thanh trượt để nhìn ra xa dần theo trục hoành.</p>
      <Plane v={v} H={300} step={X / 5} label={X / 5} ystep={1} ylabel={2} noNums>
        <Seg x1={v.x0} y1={2} x2={v.x1} y2={2} cls="lim-l" />
        <Curve f={f} n={1200} />
        <Dot x={xs} y={f(xs)} r={7} cls="dt dt-v" />
      </Plane>
      <div className="fig-btns">
        <button type="button" className={'tg' + (!neg ? ' on' : '')} onClick={() => setNeg(false)}>x → +∞</button>
        <button type="button" className={'tg' + (neg ? ' on' : '')} onClick={() => setNeg(true)}>x → −∞</button>
      </div>
      <div className="fig-ctl"><Slider label={<>Nhìn tới <M t={`x = ${neg ? '-' : ''}10^{${k}}`} /></>} v={k} set={setK} min={1} max={5} step={1} /></div>
      <p className="fig-eq ok" style={{ margin: 0 }}><span><M t={`f(${neg ? '-' : ''}${X.toLocaleString('vi-VN')}) \\approx ${tx(f(xs), 5)}`} />. Càng ra xa, đồ thị càng sát đường <M t="y = 2" />, nên <M t={`\\lim_{x \\to ${neg ? '-' : '+'}\\infty} f(x) = 2`} />.</span></p>
    </div>
  );
}
