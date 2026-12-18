import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { Plane, Curve, Dot, Drag, Seg, Band, Path, Tag, type View } from '../../ui/Plane';
import { Slider, Toggle } from '../../ui/Slider';
import { M } from '../../ui/M';
import { Ask } from '../../ui/Ask';
import { knum, num, clamp, snap } from '../../lib/fmt';

/* ---------- Khởi động: nhiệt độ trong ngày ---------- */
const HRS = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24];
const TMP = [24, 23, 22, 22, 24, 28, 31, 33, 32, 30, 27, 25, 24];
const temp = (t: number) => {
  const i = clamp(Math.floor(t / 2), 0, 11), u = (t - HRS[i]) / 2;
  return TMP[i] + (TMP[i + 1] - TMP[i]) * u;
};
export function TempDay() {
  const [t, setT] = useState(9);
  const [tab, setTab] = useState(false);
  const V: View = { x0: -2, x1: 25, y0: -2, y1: 38 };
  return (
    <div className="step">
      <div className="step-txt">
        <p>Một trạm đo ghi nhiệt độ không khí 2 giờ một lần trong một ngày. Đồ thị bên nối các số đo lại với nhau.</p>
        <p>Kéo điểm <b>M</b> (hoặc thanh trượt) để đọc nhiệt độ ở từng thời điểm.</p>
        <button type="button" className={'tg' + (tab ? ' on' : '')} onClick={() => setTab(!tab)}>{tab ? 'Ẩn bảng số đo' : 'Xem bảng số đo'}</button>
        {tab && <div className="vt-w"><table className="vt"><tbody>
          <tr><th>t (giờ)</th>{HRS.map(h => <td key={h} className={Math.abs(h - t) < 0.01 ? 'on' : ''}>{h}</td>)}</tr>
          <tr><th>T (°C)</th>{TMP.map((v, i) => <td key={i} className={Math.abs(HRS[i] - t) < 0.01 ? 'on' : ''}>{v}</td>)}</tr>
        </tbody></table></div>}
        <Ask q={<>Nhiệt độ cao nhất trong ngày là bao nhiêu độ C?</>} ans={33} tol={0.05} unit="°C"
          after={<p className="fb">Đúng, 33 °C lúc 14 giờ. Mỗi thời điểm <M t="t" /> ứng với <b>đúng một</b> nhiệt độ <M t="T" />, nên ta nói <M t="T" /> là một <b>hàm số</b> của <M t="t" />.</p>} />
      </div>
      <div className="step-fig fig">
        <Plane v={V} step={1} label={2} ystep={2} ylabel={10} H={420} aria="Nhiệt độ theo giờ trong ngày">
          <Path pts={HRS.map((h, i) => [h, TMP[i]])} cls="cv" />
          {HRS.map((h, i) => <Dot key={h} x={h} y={TMP[i]} r={3.5} />)}
          <Seg x1={t} y1={0} x2={t} y2={temp(t)} cls="sg-dash" />
          <Drag x={t} y={temp(t)} label="M" on={x => setT(clamp(snap(x, 0.5), 0, 24))} />
          <Tag x={24.6} y={1.6} anchor="end">t (giờ)</Tag>
          <Tag x={0.5} y={36.5}>T (°C)</Tag>
        </Plane>
        <div className="fig-ctl">
          <Slider label="t (giờ)" v={t} set={setT} min={0} max={24} step={0.5} />
          <div className="readout"><span>Lúc {num(t)} giờ: <b className="num">{num(temp(t), 1)} °C</b></span></div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Phép thử đường thẳng đứng ---------- */
type Shape = { name: string; tex: string; ys: (t: number) => number[]; draw: [number, number][][] };
const circ = (r: number) => Array.from({ length: 121 }, (_, i) => [r * Math.cos((i * Math.PI) / 60), r * Math.sin((i * Math.PI) / 60)] as [number, number]);
const SHAPES: Shape[] = [
  { name: 'Parabol', tex: 'y = x^2 - 2', ys: t => [t * t - 2], draw: [Array.from({ length: 81 }, (_, i) => { const x = -4 + i * 0.1; return [x, x * x - 2]; })] },
  { name: 'Chữ V', tex: 'y = |x| - 1', ys: t => [Math.abs(t) - 1], draw: [[[-6, 5], [0, -1], [6, 5]]] },
  { name: 'Đường tròn', tex: 'x^2 + y^2 = 9', ys: t => Math.abs(t) > 3 ? [] : Math.abs(t) === 3 ? [0] : [Math.sqrt(9 - t * t), -Math.sqrt(9 - t * t)], draw: [circ(3)] },
  { name: 'Parabol nằm ngang', tex: 'x = y^2', ys: t => t < 0 ? [] : t === 0 ? [0] : [Math.sqrt(t), -Math.sqrt(t)], draw: [Array.from({ length: 81 }, (_, i) => { const y = -4 + i * 0.1; return [y * y, y]; })] },
];
export function VLineTest() {
  const [k, setK] = useState(0);
  const [t, setT] = useState(1);
  const [seen, setSeen] = useState(false);
  const sh = SHAPES[k];
  const ys = sh.ys(t);
  const many = ys.length >= 2;
  const isFn = k < 2;
  const V: View = { x0: -6, x1: 6, y0: -5, y1: 5 };
  if (many && !seen) setSeen(true);
  return (
    <div className="step">
      <div className="step-txt">
        <p>Một đường trong mặt phẳng là đồ thị của một hàm số khi mỗi <M t="x" /> chỉ ứng với <b>một</b> giá trị <M t="y" />. Cách kiểm tra nhanh: kéo một đường thẳng đứng đi qua và đếm số giao điểm.</p>
        <div className="seg-tabs">{SHAPES.map((s, i) => <button key={i} type="button" className={i === k ? 'on' : ''} onClick={() => { setK(i); setSeen(false); }}><M t={s.tex} /></button>)}</div>
        <p className="live">Đường thẳng <M t={`x = ${knum(t)}`} /> cắt đường này tại <b>{ys.length}</b> điểm.{many && <> Cùng một <M t="x" /> mà có hai giá trị <M t="y" />.</>}</p>
        <div className={'verdict ' + (isFn ? 'ok' : seen ? 'no' : '')}>{isFn ? 'Mọi đường thẳng đứng cắt đường này nhiều nhất tại 1 điểm: đây là đồ thị của một hàm số.' : seen ? 'Có đường thẳng đứng cắt tại 2 điểm: đây không phải đồ thị của hàm số y theo x.' : 'Kéo đường thẳng đứng đi khắp hình để tìm câu trả lời.'}</div>
      </div>
      <div className="step-fig fig">
        <Plane v={V} step={1} label={2} aria="Phép thử đường thẳng đứng">
          {sh.draw.map((p, i) => <Path key={i} pts={p} />)}
          <Seg x1={t} y1={V.y0} x2={t} y2={V.y1} cls="sg-2" />
          {ys.map((y, i) => <Dot key={i} x={t} y={y} cls={'dt ' + (many ? 'dt-bad' : 'dt-ok')} r={7} />)}
          <Drag x={t} y={-4.3} label={`x = ${num(t)}`} dy={-14} on={x => setT(clamp(snap(x, 0.25), -5.75, 5.75))} />
        </Plane>
        <div className="fig-ctl"><Slider label={<M t="x" />} v={t} set={setT} min={-5.75} max={5.75} step={0.25} color="var(--brand)" /></div>
      </div>
    </div>
  );
}

/* ---------- Tập xác định và tập giá trị ---------- */
type Iv = { from: number; to: number; openL?: boolean; openR?: boolean; holes?: number[] };
type Fn = { tex: string; f: (x: number) => number; inD: (x: number) => boolean; Dt: string; D: Iv; Tt: string; T: Iv; inT: (y: number) => boolean; why: string };
const I = Infinity;
export const FNS: Fn[] = [
  { tex: 'y = 2x - 3', f: x => 2 * x - 3, inD: () => true, Dt: 'D = \\mathbb{R}', D: { from: -I, to: I }, Tt: 'T = \\mathbb{R}', T: { from: -I, to: I }, inT: () => true, why: 'Biểu thức 2x − 3 tính được với mọi số thực x.' },
  { tex: 'y = \\sqrt{x - 1}', f: x => Math.sqrt(x - 1), inD: x => x >= 1, Dt: 'D = [1;\\,+\\infty)', D: { from: 1, to: I }, Tt: 'T = [0;\\,+\\infty)', T: { from: 0, to: I }, inT: y => y >= 0, why: 'Căn bậc hai chỉ có nghĩa khi biểu thức dưới căn không âm: x − 1 ≥ 0.' },
  { tex: 'y = \\dfrac{1}{x - 2}', f: x => 1 / (x - 2), inD: x => x !== 2, Dt: 'D = \\mathbb{R}\\setminus\\{2\\}', D: { from: -I, to: I, holes: [2] }, Tt: 'T = \\mathbb{R}\\setminus\\{0\\}', T: { from: -I, to: I, holes: [0] }, inT: y => y !== 0, why: 'Phân thức chỉ có nghĩa khi mẫu khác 0: x − 2 ≠ 0.' },
  { tex: 'y = x^2 - 2x - 1', f: x => x * x - 2 * x - 1, inD: () => true, Dt: 'D = \\mathbb{R}', D: { from: -I, to: I }, Tt: 'T = [-2;\\,+\\infty)', T: { from: -2, to: I }, inT: y => y >= -2, why: 'Đa thức tính được với mọi x. Đỉnh parabol là (1; −2) nên y nhỏ nhất bằng −2.' },
  { tex: 'y = \\sqrt{4 - x}', f: x => Math.sqrt(4 - x), inD: x => x <= 4, Dt: 'D = (-\\infty;\\,4]', D: { from: -I, to: 4 }, Tt: 'T = [0;\\,+\\infty)', T: { from: 0, to: I }, inT: y => y >= 0, why: 'Cần 4 − x ≥ 0, tức x ≤ 4.' },
];
const VF: View = { x0: -5, x1: 7, y0: -4, y1: 6 };
/** Tìm các x để f(x) = y bằng cách quét đồ thị. */
function solveFor(fn: Fn, y: number): number[] {
  const out: number[] = [];
  const N = 1200, a = VF.x0, b = VF.x1;
  let px = a, pv = fn.inD(a) ? fn.f(a) - y : NaN;
  for (let i = 1; i <= N; i++) {
    const x = a + ((b - a) * i) / N, v = fn.inD(x) ? fn.f(x) - y : NaN;
    if (isFinite(v) && Math.abs(v) < 1e-9) out.push(x);
    else if (isFinite(v) && isFinite(pv) && v * pv < 0 && Math.abs(fn.f(x) - fn.f(px)) < 3) out.push(px - pv * (x - px) / (v - pv));
    px = x; pv = v;
  }
  return out;
}
export function FnLab({ mode, start = 1 }: { mode: 'D' | 'T'; start?: number }) {
  const [k, setK] = useState(start);
  const [x, setX] = useState(2.5);
  const [y, setY] = useState(1);
  const [show, setShow] = useState(false);
  const fn = FNS[k];
  const ok = fn.inD(x) && isFinite(fn.f(x));
  const xs = mode === 'T' ? solveFor(fn, y) : [];
  const yOk = fn.inT(y);
  return (
    <div className="fig">
      <div className="seg-tabs">{FNS.map((s, i) => <button key={i} type="button" className={i === k ? 'on' : ''} onClick={() => { setK(i); setShow(false); }}><M t={s.tex} /></button>)}</div>
      <Plane v={VF} step={1} label={2} aria={'Đồ thị ' + fn.tex}>
        {show && mode === 'D' && <Band {...fn.D} />}
        {show && mode === 'T' && <Band axis="y" cls="bd bd-y" {...fn.T} />}
        <Curve f={t => fn.inD(t) ? fn.f(t) : NaN} n={480} />
        {mode === 'D' && <>
          {ok && <Seg x1={x} y1={0} x2={x} y2={fn.f(x)} cls="sg-dash" />}
          {ok && <Dot x={x} y={fn.f(x)} cls="dt dt-y" r={6} />}
          <Drag x={x} y={0} label={`x = ${num(x)}`} dy={30} cls={'dg' + (ok ? '' : ' dg-bad')} on={t => setX(clamp(snap(t, 0.25), -4.75, 6.75))} />
        </>}
        {mode === 'T' && <>
          <Seg x1={VF.x0} y1={y} x2={VF.x1} y2={y} cls={yOk ? 'sg-2' : 'sg-bad'} />
          {xs.map((t, i) => <Dot key={i} x={t} y={y} cls="dt dt-x" r={6} />)}
          <Drag x={0} y={y} label={`y = ${num(y)}`} on={(_, t) => setY(clamp(snap(t, 0.25), -3.75, 5.75))} />
        </>}
      </Plane>
      <div className="fig-ctl">
        {mode === 'D'
          ? <><Slider label={<M t="x" />} v={x} set={setX} min={-4.75} max={6.75} step={0.25} color="var(--brand)" />
            <p className="live">{ok ? <>Tính được <M t={`f(${knum(x)}) = ${knum(fn.f(x))}`} />: <M t="x" /> thuộc tập xác định.</> : <>Không tính được <M t={`f(${knum(x)})`} />: <M t="x" /> không thuộc tập xác định.</>}</p></>
          : <><Slider label={<M t="y" />} v={y} set={setY} min={-3.75} max={5.75} step={0.25} color="var(--brand)" />
            <p className="live">{yOk ? <>Có <M t="x" /> để <M t={`f(x) = ${knum(y)}`} />: giá trị này thuộc tập giá trị.</> : <>Không có <M t="x" /> nào để <M t={`f(x) = ${knum(y)}`} />: giá trị này không thuộc tập giá trị.</>}</p></>}
        <div className="fig-btns"><Toggle on={show} set={setShow}>{mode === 'D' ? 'Tô tập xác định trên Ox' : 'Tô tập giá trị trên Oy'}</Toggle></div>
        {show && <div className="calc"><M t={mode === 'D' ? fn.Dt : fn.Tt} />{mode === 'D' && <span>{fn.why}</span>}</div>}
      </div>
    </div>
  );
}

/* ---------- Điểm thuộc đồ thị ---------- */
export function OnGraph() {
  const [p, setP] = useState<[number, number]>([1, 2]);
  const f = (x: number) => x * x - 1;
  const on = Math.abs(f(p[0]) - p[1]) < 1e-9;
  const [found, setFound] = useState<string[]>([]);
  const key = `${p[0]};${p[1]}`;
  if (on && !found.includes(key)) setFound([...found, key]);
  const V: View = { x0: -5, x1: 5, y0: -3, y1: 9 };
  return (
    <div className="fig">
      <div className="fig-eq"><M t="y = f(x) = x^2 - 1" /></div>
      <Plane v={V} step={1} label={2} H={480}>
        <Curve f={f} />
        {found.map(s => { const [a, b] = s.split(';').map(Number); return <Dot key={s} x={a} y={b} cls="dt dt-ok" r={5} />; })}
        <Seg x1={p[0]} y1={0} x2={p[0]} y2={p[1]} cls="sg-dash" />
        <Drag x={p[0]} y={p[1]} label={`M(${num(p[0])}; ${num(p[1])})`} on={(x, y) => setP([clamp(snap(x, 0.5), -4.5, 4.5), clamp(snap(y, 0.5), -2.5, 8.5)])} />
      </Plane>
      <div className="fig-ctl">
        <div className="calc"><M t={`f(${knum(p[0])}) = ${knum(f(p[0]))}${on ? ' = y_M' : ' \\ne y_M = ' + knum(p[1])}`} /></div>
        <div className={'verdict ' + (on ? 'ok' : 'no')}>{on ? 'M thuộc đồ thị.' : 'M không thuộc đồ thị.'}</div>
        <p className="muted">Số điểm thuộc đồ thị bạn đã tìm: <b>{found.length}</b></p>
      </div>
    </div>
  );
}

/* ---------- Đồng biến, nghịch biến ---------- */
const g = (x: number) => (x * x * x - 3 * x) / 2;
export function MonoLab() {
  const [x1, setX1] = useState(-2.2);
  const [x2, setX2] = useState(-1.4);
  const [col, setCol] = useState(false);
  const a = Math.min(x1, x2), b = Math.max(x1, x2);
  const ya = g(a), yb = g(b);
  const V: View = { x0: -3.5, x1: 3.5, y0: -4, y1: 4 };
  const cmp = Math.abs(ya - yb) < 1e-9 ? '=' : ya < yb ? '<' : '>';
  return (
    <div className="fig">
      <Plane v={V} step={0.5} label={1} H={480} aria="Đồ thị hàm số đồng biến và nghịch biến">
        {col ? <>
          <Curve f={g} from={-3.5} to={-1} cls="cv-pos" /><Curve f={g} from={-1} to={1} cls="cv-neg" /><Curve f={g} from={1} to={3.5} cls="cv-pos" />
          <Band from={-I} to={-1} openR /><Band from={-1} to={1} cls="bd bd-bad" openL openR /><Band from={1} to={I} openL />
        </> : <Curve f={g} />}
        <Seg x1={a} y1={0} x2={a} y2={ya} cls="sg-dash" /><Seg x1={b} y1={0} x2={b} y2={yb} cls="sg-dash" />
        <Drag x={x1} y={g(x1)} label="A" on={t => setX1(clamp(snap(t, 0.1), -2.4, 2.4))} />
        <Drag x={x2} y={g(x2)} label="B" on={t => setX2(clamp(snap(t, 0.1), -2.4, 2.4))} />
      </Plane>
      <div className="fig-ctl">
        <div className="calc"><M t={`x_1 = ${knum(a)} < x_2 = ${knum(b)}`} /><M t={`f(x_1) = ${knum(ya)}\\ ${cmp}\\ f(x_2) = ${knum(yb)}`} /></div>
        <div className="fig-btns"><Toggle on={col} set={setCol}>Tô màu các khoảng</Toggle></div>
      </div>
    </div>
  );
}

export function LinearMono() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(1);
  const V: View = { x0: -5, x1: 5, y0: -5, y1: 5 };
  const st = a > 0 ? 'Đồng biến trên ℝ: x tăng thì y tăng.' : a < 0 ? 'Nghịch biến trên ℝ: x tăng thì y giảm.' : 'Hàm hằng: y không đổi.';
  return (
    <div className="fig">
      <div className="fig-eq"><M t={`y = ${a === 0 ? knum(b) : (a === 1 ? '' : a === -1 ? '-' : knum(a)) + 'x' + (b === 0 ? '' : (b > 0 ? ' + ' : ' - ') + knum(Math.abs(b)))}`} /></div>
      <Plane v={V} step={1} label={2} H={440}>
        <Curve f={x => a * x + b} cls={a > 0 ? 'cv-pos' : a < 0 ? 'cv-neg' : 'cv'} />
        <Seg x1={0} y1={b} x2={1} y2={b} cls="sg-2" /><Seg x1={1} y1={b} x2={1} y2={a + b} cls="sg-2" />
        <Tag x={0.5} y={b - 0.55} anchor="middle" cls="br">+1</Tag>
        <Tag x={1.2} y={b + a / 2} cls="br">{(a >= 0 ? '+' : '') + num(a)}</Tag>
      </Plane>
      <div className="fig-ctl">
        <Slider label={<M t="a" />} v={a} set={setA} min={-3} max={3} step={0.5} />
        <Slider label={<M t="b" />} v={b} set={setB} min={-3} max={3} step={0.5} color="var(--ok)" />
        <div className={'verdict ' + (a > 0 ? 'ok' : a < 0 ? 'no' : '')}>{st}</div>
      </div>
    </div>
  );
}
