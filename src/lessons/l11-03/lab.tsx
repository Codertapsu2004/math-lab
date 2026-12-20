import { useState } from 'react';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Plane, Dot, Seg, Curve, VLine, Tag } from '../../ui/Plane';
import { Circ } from '../../ui/Conic';
import { PiTicks } from '../../ui/Trig';
import { gcd } from '../../ui/Line';

const PI = Math.PI;
const n2 = (v: number) => (Math.abs(v) < 5e-4 ? 0 : v).toFixed(2).replace('.', '{,}');
function YLab({ v = [1, -1], x = -0.12 }: { v?: number[]; x?: number }) {
  return <>{v.map(k => <Tag key={k} x={x} y={k - 0.08} anchor="end">{k < 0 ? '−' + Math.abs(k) : String(k)}</Tag>)}</>;
}

/* ---------- Khởi động: trải đường tròn thành đồ thị ---------- */
export function Unwrap() {
  const [t, setT] = useState(2.3), [cos, setCos] = useState(false);
  const C = -2.3, px = C + Math.cos(t), py = Math.sin(t), gy = cos ? Math.cos(t) : py;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Điểm <M t="M" /> chạy trên đường tròn lượng giác. Mỗi góc <M t="t" /> cho một giá trị {cos ? 'cos' : 'sin'}; đặt các giá trị đó theo <M t="t" /> ta được một đường lượn sóng.</p>
      <Plane v={{ x0: -3.6, x1: 7, y0: -1.6, y1: 1.6 }} H={300} noNums>
        <Circ x={C} y={0} r={1} cls="ccn ccn-g" />
        <PiTicks />
        <YLab />
        <Curve f={cos ? Math.cos : Math.sin} from={0} to={2 * PI} cls="cv-ghost" />
        <Curve f={cos ? Math.cos : Math.sin} from={0} to={t} />
        <Seg x1={C} y1={0} x2={px} y2={py} cls="sg-r" />
        {cos ? <><Seg x1={px} y1={py} x2={px} y2={0} cls="sg-d" /><Seg x1={C} y1={0} x2={px} y2={0} cls="sg-r2" /><Seg x1={t} y1={0} x2={t} y2={gy} cls="sg-r2" /></>
          : <Seg x1={px} y1={py} x2={t} y2={py} cls="sg-d" />}
        <Dot x={px} y={py} r={7} cls="dt dt-c" label="M" dx={px < C ? -12 : 10} anchor={px < C ? 'end' : 'start'} />
        <Dot x={t} y={gy} r={7} cls="dt dt-s" />
      </Plane>
      <div className="fig-ctl"><Slider label={<>Góc <M t={`t \\approx ${n2(t)}`} /> rad</>} v={t} set={setT} min={0} max={6.28} step={0.02} /></div>
      <div className="fig-btns"><Toggle on={cos} set={setCos}>Vẽ hàm cos thay cho sin</Toggle></div>
      <p className="fig-eq"><M t={`${cos ? '\\cos' : '\\sin'} t \\approx ${n2(gy)}`} /></p>
    </div>
  );
}

/* ---------- Thao tác: đồ thị y = a·f(bx) ---------- */
type F = 'sin' | 'cos' | 'tan' | 'cot';
const FN: Record<F, (x: number) => number> = { sin: Math.sin, cos: Math.cos, tan: Math.tan, cot: x => Math.cos(x) / Math.sin(x) };
export function GraphLab() {
  const [f, setF] = useState<F>('sin'), [a, setA] = useState(1), [b, setB] = useState(1);
  const per = f === 'sin' || f === 'cos' ? 2 : 1;
  const T = per * PI / b, bt = b === 1 ? '' : String(b), at = a === 1 ? '' : String(a).replace('.', '{,}');
  const pT = (() => { const g = gcd(per, b), n = per / g, d = b / g; return d === 1 ? (n === 1 ? '\\pi' : `${n}\\pi`) : `\\dfrac{${n === 1 ? '' : n}\\pi}{${d}}`; })();
  const asym: number[] = [];
  if (f === 'tan' || f === 'cot') for (let k = -8; k <= 8; k++) { const x = (f === 'tan' ? PI / 2 + k * PI : k * PI) / b; if (Math.abs(x) < 7) asym.push(x); }
  return (
    <div className="fig nw">
      <div className="fig-btns">{(['sin', 'cos', 'tan', 'cot'] as F[]).map(z => <button key={z} className={'tg' + (z === f ? ' on' : '')} onClick={() => setF(z)}>y = {z} x</button>)}</div>
      <Plane v={{ x0: -6.8, x1: 6.8, y0: -3.4, y1: 3.4 }} H={320} noNums>
        <PiTicks y={-0.45} />
        <YLab v={[1, 2, 3, -1, -2, -3]} />
        {asym.map(x => <VLine key={x} x={x} />)}
        {f !== 'tan' && f !== 'cot' && <Seg x1={0} y1={a} x2={T} y2={a} cls="hl-y" />}
        <Curve f={x => a * FN[f](b * x)} n={900} />
        <Seg x1={0} y1={-3.15} x2={T} y2={-3.15} cls="sg-r2" />
        <Tag x={T / 2} y={-2.95} anchor="middle" cls="ok">T</Tag>
      </Plane>
      <div className="fig-ctl">
        <Slider label={<>Hệ số <M t={`a = ${String(a).replace('.', '{,}')}`} /></>} v={a} set={setA} min={0.5} max={3} step={0.5} />
        <Slider label={<>Hệ số <M t={`b = ${b}`} /></>} v={b} set={setB} min={1} max={4} step={1} />
      </div>
      <p className="fig-eq"><M t={`y = ${at}\\${f} ${bt}x:\\quad T = \\dfrac{${per === 2 ? '2\\pi' : '\\pi'}}{${b}} = ${pT}${f === 'sin' || f === 'cos' ? `,\\quad \\text{tập giá trị } [-${String(a).replace('.', '{,}')};\\ ${String(a).replace('.', '{,}')}]` : ',\\quad \\text{tập giá trị } \\mathbb R'}`} /></p>
      <p className="muted" style={{ margin: 0 }}>{f === 'tan' ? <>Tập xác định: <M t={`x \\ne \\tfrac{\\pi}{2${b === 1 ? '' : '\\cdot' + b}} + k\\tfrac{\\pi}{${b}}`} />, chỗ có đường tiệm cận đứng.</> : f === 'cot' ? <>Tập xác định: <M t={`x \\ne k\\tfrac{\\pi}{${b}}`} />.</> : <>Hệ số <M t="a" /> kéo dãn theo chiều đứng (đỉnh cao <M t="|a|" />), hệ số <M t="b" /> nén theo chiều ngang (chu kì chia cho <M t="b" />).</>}</p>
    </div>
  );
}

/* ---------- Quan sát: chẵn, lẻ và tuần hoàn ---------- */
export function ParityLab() {
  const [f, setF] = useState<F>('cos'), [x0, setX] = useState(1), [per, setPer] = useState(false);
  const g = FN[f], T = f === 'sin' || f === 'cos' ? 2 * PI : PI, odd = f !== 'cos';
  const y1 = g(x0), y2 = g(-x0), y3 = g(x0 + T);
  return (
    <div className="fig nw">
      <div className="fig-btns">{(['sin', 'cos', 'tan'] as F[]).map(z => <button key={z} className={'tg' + (z === f ? ' on' : '')} onClick={() => setF(z)}>y = {z} x</button>)}</div>
      <Plane v={{ x0: -6.8, x1: 6.8, y0: -2.6, y1: 2.6 }} H={290} noNums>
        <PiTicks y={-0.4} />
        <YLab />
        <Curve f={g} n={700} />
        <Seg x1={x0} y1={0} x2={x0} y2={y1} cls="sg-r" />
        <Seg x1={-x0} y1={0} x2={-x0} y2={y2} cls="sg-r2" />
        <Dot x={x0} y={y1} r={7} cls="dt dt-c" label="x" dx={8} dy={y1 < 0 ? 18 : -10} />
        <Dot x={-x0} y={y2} r={7} cls="dt dt-s" label="−x" dx={-8} dy={y2 < 0 ? 18 : -10} anchor="end" />
        {per && x0 + T < 6.8 && <><Seg x1={x0} y1={y1} x2={x0 + T} y2={y3} cls="sg-d" /><Dot x={x0 + T} y={y3} r={7} cls="dt dt-y" label="x + T" dx={8} /></>}
      </Plane>
      <div className="fig-ctl"><Slider label={<>Chọn <M t={`x \\approx ${n2(x0)}`} /></>} v={x0} set={setX} min={0.1} max={3} step={0.05} /></div>
      <div className="fig-btns"><Toggle on={per} set={setPer}>Dịch thêm một chu kì</Toggle></div>
      <p className="fig-eq"><M t={`\\${f}(-x) \\approx ${n2(y2)},\\quad \\${f} x \\approx ${n2(y1)}${per ? `,\\quad \\${f}(x + T) \\approx ${n2(y3)}` : ''}`} /></p>
      <p className="muted" style={{ margin: 0 }}>{odd ? <>Hai giá trị đối nhau: <M t={`\\${f}(-x) = -\\${f} x`} />, đồ thị đối xứng qua gốc <M t="O" />. Hàm số lẻ.</> : <>Hai giá trị bằng nhau: <M t="\cos(-x) = \cos x" />, đồ thị đối xứng qua trục tung. Hàm số chẵn.</>}</p>
    </div>
  );
}
