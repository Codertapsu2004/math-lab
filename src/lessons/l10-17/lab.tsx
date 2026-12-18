import { useState } from 'react';
import { Plane, Curve, Dot, Drag, Seg, Band, VLine, type View } from '../../ui/Plane';
import { Slider, Toggle } from '../../ui/Slider';
import { M } from '../../ui/M';
import { Ask } from '../../ui/Ask';
import { knum, num, poly, clamp, snap } from '../../lib/fmt';
import { roots } from '../l10-16/lab';

const I = Infinity;
export type Tri = [number, number, number];
export const val = ([a, b, c]: Tri, x: number) => a * x * x + b * x + c;

/** Các khoảng dấu của tam thức: [từ, đến, dấu]. */
export function signParts(t: Tri): [number, number, number][] {
  const rs = roots(...t), s = Math.sign(t[0]);
  if (rs.length === 2) return [[-I, rs[0], s], [rs[0], rs[1], -s], [rs[1], I, s]];
  if (rs.length === 1) return [[-I, rs[0], s], [rs[0], I, s]];
  return [[-I, I, s]];
}

/** Parabol tô màu theo dấu: phần trên Ox xanh, phần dưới Ox đỏ, kèm dải dấu trên trục Ox. */
export function SignedCurve({ t, strip = true }: { t: Tri; strip?: boolean }) {
  const f = (x: number) => val(t, x);
  const rs = roots(...t);
  return <>
    {strip && signParts(t).map(([a, b, s], i) => <Band key={i} from={a} to={b} openL openR cls={s > 0 ? 'bd' : 'bd bd-bad'} />)}
    <Curve f={x => f(x) >= -1e-9 ? f(x) : NaN} cls="cv-pos" n={480} />
    <Curve f={x => f(x) <= 1e-9 ? f(x) : NaN} cls="cv-neg" n={480} />
    {rs.map((r, i) => <Dot key={i} x={r} y={0} cls="dt dt-x" r={6} label={num(r)} dx={0} dy={26} anchor="middle" />)}
  </>;
}

/** Bảng xét dấu của tam thức. hi: chỉ số ô cần tô sáng. */
export function SignTable({ t, name = 'f(x)', hi = -1 }: { t: Tri; name?: string; hi?: number }) {
  const rs = roots(...t), s = t[0] > 0 ? '+' : '−';
  const o = s === '+' ? '−' : '+';
  const head: string[] = ['−∞'], row: string[] = [''];
  if (rs.length === 2) { head.push('', num(rs[0]), '', num(rs[1]), ''); row.push(s, '0', o, '0', s); }
  else if (rs.length === 1) { head.push('', num(rs[0]), ''); row.push(s, '0', s); }
  else { head.push(''); row.push(s); }
  head.push('+∞'); row.push('');
  return (
    <div className="vt-w"><table className="vt st"><tbody>
      <tr><th>x</th>{head.map((h, i) => <td key={i} className={i === hi ? 'on' : ''}>{h}</td>)}</tr>
      <tr><th><M t={name} /></th>{row.map((h, i) => <td key={i} className={(i === hi ? 'on ' : '') + (h === '+' ? 'sp' : h === '−' ? 'sn' : '')}>{h}</td>)}</tr>
    </tbody></table></div>
  );
}
/** Vị trí ô của x trong bảng xét dấu. */
export function cellOf(t: Tri, x: number) {
  const rs = roots(...t);
  let k = 1;
  for (const r of rs) { if (Math.abs(x - r) < 1e-6) return k + 1; if (x > r) k += 2; }
  return k;
}

/* ---------- Khởi động: lãi hay lỗ ---------- */
export function Profit() {
  const [x, setX] = useState(4);
  const t: Tri = [-1, 12, -20];
  const P = val(t, x);
  const V: View = { x0: -1, x1: 14, y0: -26, y1: 20 };
  return (
    <div className="step">
      <div className="step-txt">
        <p>Một cơ sở làm bánh ước tính: nếu bán mỗi hộp với giá <M t="x" /> (chục nghìn đồng) thì lợi nhuận mỗi ngày là</p>
        <p className="center"><M t="P(x) = -x^2 + 12x - 20\ \ (\text{trăm nghìn đồng})." /></p>
        <p>Kéo điểm trên đồ thị. Phần xanh là có lãi, phần đỏ là bị lỗ.</p>
        <div className={'verdict ' + (P > 1e-9 ? 'ok' : P < -1e-9 ? 'no' : '')}>Giá {num(x)} chục nghìn: <M t={`P = ${knum(P)}`} />. {P > 1e-9 ? 'Có lãi.' : P < -1e-9 ? 'Bị lỗ.' : 'Hòa vốn.'}</div>
        <Ask q={<>Giá bán thấp nhất để cơ sở không bị lỗ là bao nhiêu chục nghìn đồng?</>} ans={2} tol={0.01} unit="chục nghìn"
          after={<p className="fb">Không lỗ khi <M t="P(x) \ge 0" />, tức <M t="2 \le x \le 10" />. Để trả lời nhanh mà không cần vẽ, ta cần biết khi nào một <b>tam thức bậc hai</b> mang dấu dương, dấu âm. Đó là nội dung bài này.</p>} />
      </div>
      <div className="step-fig fig">
        <Plane v={V} step={1} label={2} ystep={2} ylabel={10} H={440} aria="Lợi nhuận theo giá bán">
          <SignedCurve t={t} />
          <Seg x1={x} y1={0} x2={x} y2={P} cls="sg-dash" />
          <Drag x={x} y={P} label="M" on={v => setX(clamp(snap(v, 0.5), 0, 13))} />
        </Plane>
        <div className="fig-ctl"><Slider label="Giá x" v={x} set={setX} min={0} max={13} step={0.5} /></div>
      </div>
    </div>
  );
}

/* ---------- Phòng thực hành dấu tam thức ---------- */
export function SignLab({ init, lockA }: { init: Tri; lockA?: boolean }) {
  const [a, setA] = useState(init[0]);
  const [b, setB] = useState(init[1]);
  const [c, setC] = useState(init[2]);
  const [x, setX] = useState(-3);
  const [tab, setTab] = useState(true);
  const t: Tri = [a, b, c];
  const D = b * b - 4 * a * c, fx = val(t, x);
  const st = D > 1e-9 ? ['pos', 'Δ > 0: hai nghiệm'] : D < -1e-9 ? ['neg', 'Δ < 0: vô nghiệm'] : ['zero', 'Δ = 0: nghiệm kép'];
  const V: View = { x0: -6, x1: 6, y0: -5, y1: 7 };
  return (
    <div className="fig">
      <div className="fig-eq"><M t={poly(a, b, c, 'f(x) = ')} /><span className={'d-chip ' + st[0]}>{st[1]}</span></div>
      <Plane v={V} step={1} label={2}>
        <SignedCurve t={t} />
        <Seg x1={x} y1={0} x2={x} y2={fx} cls="sg-dash" />
        <Dot x={x} y={fx} cls={'dt ' + (fx > 1e-9 ? 'dt-ok' : fx < -1e-9 ? 'dt-bad' : 'dt-v')} r={6} />
        <Drag x={x} y={0} label={`x = ${num(x)}`} dy={-16} on={v => setX(clamp(snap(v, 0.25), -5.75, 5.75))} />
      </Plane>
      <div className="fig-ctl">
        {!lockA && <Slider label={<M t="a" />} v={a} set={v => setA(v === 0 ? (a > 0 ? -0.5 : 0.5) : v)} min={-2} max={2} step={0.5} />}
        <Slider label={<M t="b" />} v={b} set={setB} min={-6} max={6} step={0.5} color="var(--brand)" />
        <Slider label={<M t="c" />} v={c} set={setC} min={-6} max={6} step={0.5} color="var(--ok)" />
        <p className="live"><M t={`f(${knum(x)}) = ${knum(fx)}`} />: {fx > 1e-9 ? <b className="up">dương</b> : fx < -1e-9 ? <b className="down">âm</b> : <b>bằng 0</b>}, {a > 0 ? 'a dương' : 'a âm'}, nên <b>{Math.abs(fx) < 1e-9 ? 'f(x) = 0' : Math.sign(fx) === Math.sign(a) ? 'cùng dấu với a' : 'trái dấu với a'}</b>.</p>
        <div className="fig-btns"><Toggle on={tab} set={setTab}>Bảng xét dấu</Toggle><button type="button" className="tg" onClick={() => { setA(init[0]); setB(init[1]); setC(init[2]); }}>Đặt lại</button></div>
        {tab && <SignTable t={t} hi={cellOf(t, x)} />}
      </div>
    </div>
  );
}

/* ---------- Các bước giải bất phương trình ---------- */
type IQ = { t: Tri; op: '>' | '\\ge' | '<' | '\\le'; ans: string; parts: [number, number, boolean, boolean][]; pts?: number[] };
const IQS: IQ[] = [
  { t: [1, -1, -6], op: '>', ans: 'S = (-\\infty;\\,-2) \\cup (3;\\,+\\infty)', parts: [[-I, -2, true, true], [3, I, true, true]] },
  { t: [-1, 4, -3], op: '\\ge', ans: 'S = [1;\\,3]', parts: [[1, 3, false, false]] },
  { t: [1, -4, 4], op: '\\le', ans: 'S = \\{2\\}', parts: [], pts: [2] },
  { t: [1, 1, 1], op: '<', ans: 'S = \\varnothing', parts: [] },
];
export function IneqSteps() {
  const [e, setE] = useState(0);
  const [s, setS] = useState(0);
  const q = IQS[e];
  const [a, b, c] = q.t;
  const D = b * b - 4 * a * c, rs = roots(...q.t);
  const want = q.op === '>' || q.op === '\\ge' ? 'dương' : 'âm';
  const steps: [string, React.ReactNode][] = [
    ['Xác định hệ số', <M t={`a = ${knum(a)},\\ b = ${knum(b)},\\ c = ${knum(c)}`} />],
    ['Tính Δ và tìm nghiệm', <M t={`\\Delta = ${knum(D)}\\ \\Rightarrow\\ ${rs.length === 2 ? `x_1 = ${knum(rs[0])},\\ x_2 = ${knum(rs[1])}` : rs.length === 1 ? `\\text{nghiệm kép } x = ${knum(rs[0])}` : '\\text{vô nghiệm}'}`} />],
    ['Lập bảng xét dấu', <SignTable t={q.t} />],
    ['Kết luận', <><span>Chọn các khoảng mà <M t="f(x)" /> mang dấu {want}{q.op.includes('ge') || q.op.includes('le') ? ', lấy cả nghiệm' : ''}: </span><M t={q.ans} /></>],
  ];
  const V: View = { x0: -5, x1: 6, y0: -5, y1: 6 };
  return (
    <div className="draw">
      <div className="seg-tabs">{IQS.map((x, i) => <button key={i} type="button" className={i === e ? 'on' : ''} onClick={() => { setE(i); setS(0); }}><M t={poly(...x.t, '') + ' ' + x.op + ' 0'} /></button>)}</div>
      <div className="step">
        <div className="step-txt">
          <ol className="draw-ol">
            {steps.map(([t, m], i) => (
              <li key={i} className={i < s ? 'done' : i === s ? 'on' : ''}>
                <button type="button" onClick={() => setS(i)}><b>{i + 1}</b>{t}</button>
                {i <= s && <div className="draw-m">{m}</div>}
              </li>
            ))}
          </ol>
          <div className="fig-btns"><button type="button" className="tg" disabled={s === 0} onClick={() => setS(s - 1)}>← Bước trước</button><button type="button" className="tg on" disabled={s === steps.length - 1} onClick={() => setS(s + 1)}>Bước tiếp →</button></div>
        </div>
        <div className="step-fig fig">
          <div className="fig-eq"><M t={poly(a, b, c, 'f(x) = ')} /></div>
          <Plane v={V} step={1} label={1}>
            {s >= 2 ? <SignedCurve t={q.t} strip={false} /> : <Curve f={x => val(q.t, x)} cls="cv-3" />}
            {s === 1 && rs.map((r, i) => <Dot key={i} x={r} y={0} cls="dt dt-x" r={6} label={num(r)} dx={0} dy={26} anchor="middle" />)}
            {s >= 3 && q.parts.map(([l, r, ol, or], i) => <Band key={i} from={l} to={r} openL={ol} openR={or} />)}
            {s >= 3 && q.pts?.map(p => <Dot key={p} x={p} y={0} cls="dt dt-ok" r={8} />)}
          </Plane>
        </div>
      </div>
    </div>
  );
}

/* ---------- Ví dụ: tham số m ---------- */
export function ParamM() {
  const [m, setM] = useState(3);
  const t: Tri = [1, -2 * m, 4];
  const D1 = m * m - 4;
  const ok = D1 < -1e-9;
  const V: View = { x0: -6, x1: 6, y0: -5, y1: 9 };
  return (
    <div className="fig">
      <div className="fig-eq"><M t={poly(...t, 'f(x) = ')} /></div>
      <Plane v={V} step={1} label={2} H={480}>
        <SignedCurve t={t} />
        <VLine x={m} />
      </Plane>
      <div className="fig-ctl">
        <Slider label={<M t="m" />} v={m} set={setM} min={-4} max={4} step={0.25} />
        <div className="calc"><M t={`\\Delta' = m^2 - 4 = ${knum(D1)}`} /></div>
        <div className={'verdict ' + (ok ? 'ok' : 'no')}>{ok ? 'Parabol nằm hoàn toàn phía trên Ox: f(x) > 0 với mọi x.' : 'Parabol chạm hoặc cắt Ox: có x để f(x) ≤ 0.'}</div>
      </div>
    </div>
  );
}

/* ---------- Ứng dụng: bóng bay trên một độ cao ---------- */
export function BallAbove() {
  const [H, setH] = useState(15);
  const h = (t: number) => -5 * t * t + 20 * t;
  const k = 4 - H / 5;
  const t1 = k >= 0 ? 2 - Math.sqrt(k) : NaN, t2 = k >= 0 ? 2 + Math.sqrt(k) : NaN;
  const V: View = { x0: -0.5, x1: 4.6, y0: -3, y1: 24 };
  return (
    <div className="step">
      <div className="step-txt">
        <p>Một quả bóng được ném thẳng đứng lên từ mặt đất. Độ cao của bóng sau <M t="t" /> giây là <M t="h(t) = -5t^2 + 20t" /> (mét).</p>
        <p>Bóng ở độ cao không dưới <M t="H" /> mét khi <M t="-5t^2 + 20t \ge H" />, tức <M t={`-5t^2 + 20t - ${knum(H)} \\ge 0`} />. Kéo thanh <M t="H" /> và xem khoảng thời gian được tô trên trục.</p>
        <div className={'verdict ' + (k >= 0 ? 'ok' : 'no')}>{k > 0 ? <>Bóng ở trên mức {num(H)} m từ giây {num(t1)} đến giây {num(t2)}, tổng cộng <b>{num(t2 - t1)} giây</b>.</> : k === 0 ? <>Bóng chỉ chạm mức {num(H)} m đúng lúc <M t="t = 2" />.</> : <>Bóng không bao giờ lên tới {num(H)} m: bất phương trình vô nghiệm.</>}</div>
        <Ask q={<>Bóng ở độ cao từ 15 m trở lên trong bao nhiêu giây?</>} ans={2} tol={0.01} unit="giây"
          after={<p className="fb"><M t="-5t^2 + 20t - 15 \ge 0 \Leftrightarrow t^2 - 4t + 3 \le 0 \Leftrightarrow 1 \le t \le 3" />, kéo dài 2 giây.</p>} />
      </div>
      <div className="step-fig fig">
        <Plane v={V} step={0.5} label={1} ystep={2} ylabel={10} H={440} aria="Độ cao quả bóng theo thời gian">
          {k > 0 && <Band from={t1} to={t2} />}
          <Curve f={h} from={0} to={4} />
          <Seg x1={-0.5} y1={H} x2={4.6} y2={H} cls="sg-2" />
          {k > 0 && <><Dot x={t1} y={H} cls="dt dt-ok" r={6} /><Dot x={t2} y={H} cls="dt dt-ok" r={6} /></>}
          <Drag x={3.7} y={H} label={`H = ${num(H)}`} on={(_, y) => setH(clamp(snap(y, 0.5), 0, 22))} />
        </Plane>
        <div className="fig-ctl"><Slider label={<M t="H" />} v={H} set={setH} min={0} max={22} step={0.5} color="var(--brand)" /></div>
      </div>
    </div>
  );
}
