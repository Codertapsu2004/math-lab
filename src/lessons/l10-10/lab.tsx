import { useState } from 'react';
import { Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Plane, Drag, Dot, Seg, Path } from '../../ui/Plane';
import { Arrow, add, sub, mul, type V } from '../../ui/Vec';
import { num } from '../../lib/fmt';

const n = (v: number) => num(Math.round(v * 100) / 100);
/** Số âm đặt trong ngoặc khi đứng sau phép toán. */
const pn = (v: number) => (v < 0 ? `(${n(v)})` : n(v));
const pt = (p: V) => `(${n(p[0])};\\,${n(p[1])})`;
const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const on = (set: (p: V) => void, lo = -6, hi = 6, ly = -4, hy = 4) => (x: number, y: number) => set([cl(Math.round(x), lo, hi), cl(Math.round(y), ly, hy)]);

/* ---------- Khởi động: tàu trên hải đồ ---------- */
export function Chart() {
  const [S, setS] = useState<V>([3, 2]);
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Trạm điều khiển ở gốc <M t="O" />, mỗi ô là 1 hải lí, trục Ox hướng Đông, Oy hướng Bắc. Kéo con tàu: vị trí của nó là một cặp số, và mũi tên từ trạm đến tàu cũng vậy.</p>
      <Plane v={{ x0: -6.5, x1: 6.5, y0: -4.5, y1: 4.5 }} H={330}>
        <Arrow a={[0, 0]} b={S} cls="v1" />
        <Drag x={S[0]} y={S[1]} on={on(setS)} label="Tàu" />
      </Plane>
      <p className="fig-eq"><span>Tàu ở <M t={`${pt(S)}`} />: cách trạm {n(Math.abs(S[0]))} hải lí về phía {S[0] >= 0 ? 'Đông' : 'Tây'} và {n(Math.abs(S[1]))} hải lí về phía {S[1] >= 0 ? 'Bắc' : 'Nam'}.</span></p>
      <Unsol><p className="muted" style={{ margin: 0 }}>Vị trí con tàu ghi được bằng hai con số. Vậy mũi tên từ trạm đến tàu có ghi được bằng hai con số không? Còn những mũi tên không xuất phát từ trạm thì sao?</p></Unsol>
    </div>
  );
}

/* ---------- Tọa độ vectơ: thành phần i, j và vectơ AB ---------- */
export function CoordLab() {
  const [m, setM] = useState<'u' | 'ab'>('u');
  const [u, setU] = useState<V>([3, 2]);
  const [A, setA] = useState<V>([-4, -2]), [B, setB] = useState<V>([1, 3]);
  const d = sub(B, A);
  return (
    <div className="fig nw">
      <div className="fig-btns"><Toggle on={m === 'u'} set={() => setM('u')}>Vectơ từ gốc O</Toggle><Toggle on={m === 'ab'} set={() => setM('ab')}>Vectơ AB bất kì</Toggle></div>
      <Plane v={{ x0: -6.5, x1: 6.5, y0: -4.5, y1: 4.5 }} H={330}>
        {m === 'u' ? <>
          <Arrow a={[0, 0]} b={[u[0], 0]} cls="v2" label={`${n(u[0])}i`} ly={-0.4} />
          <Arrow a={[u[0], 0]} b={u} cls="v3" label={`${n(u[1])}j`} lx={0.55} />
          <Arrow a={[0, 0]} b={u} cls="v1" />
          <Arrow a={[0, 0]} b={[1, 0]} cls="vs" /><Arrow a={[0, 0]} b={[0, 1]} cls="vs" />
          <Drag x={u[0]} y={u[1]} on={on(setU)} label="u" />
        </> : <>
          <Seg x1={A[0]} y1={A[1]} x2={B[0]} y2={A[1]} cls="sg-d" /><Seg x1={B[0]} y1={A[1]} x2={B[0]} y2={B[1]} cls="sg-d" />
          <Arrow a={A} b={B} cls="v1" />
          <Drag x={A[0]} y={A[1]} on={on(setA)} label="A" dx={-18} />
          <Drag x={B[0]} y={B[1]} on={on(setB)} label="B" />
        </>}
      </Plane>
      {m === 'u'
        ? <p className="fig-eq"><M t={`\\vec u = ${n(u[0])}\\vec i ${u[1] < 0 ? '-' : '+'} ${n(Math.abs(u[1]))}\\vec j \\iff \\vec u = ${pt(u)}`} /></p>
        : <p className="fig-eq"><M t={`A${pt(A)},\\ B${pt(B)}\\ \\Rightarrow\\ \\overrightarrow{AB} = (x_B - x_A;\\,y_B - y_A) = ${pt(d)}`} /></p>}
    </div>
  );
}

/* ---------- Phép toán bằng tọa độ ---------- */
export function OpsLab() {
  const [u, setU] = useState<V>([2, 1]), [v, setV] = useState<V>([-1, 2]), [k, setK] = useState(2);
  const [op, setOp] = useState<'+' | '-' | 'k'>('+');
  const r = op === '+' ? add(u, v) : op === '-' ? sub(u, v) : mul(k, u);
  return (
    <div className="fig nw">
      <div className="fig-btns"><Toggle on={op === '+'} set={() => setOp('+')}>u + v</Toggle><Toggle on={op === '-'} set={() => setOp('-')}>u − v</Toggle><Toggle on={op === 'k'} set={() => setOp('k')}>k·u</Toggle></div>
      {op === 'k' && <Slider label={<M t="k" />} v={k} min={-2} max={3} step={0.5} set={setK} />}
      <Plane v={{ x0: -6.5, x1: 6.5, y0: -4.5, y1: 4.5 }} H={330}>
        {op === '+' && <Path pts={[[0, 0], u, r, v]} cls="pgram" close />}
        {op !== 'k' && <Arrow a={[0, 0]} b={v} cls="v2" label="v" lx={-0.35} />}
        <Arrow a={[0, 0]} b={r} cls="vs" />
        <Arrow a={[0, 0]} b={u} cls="v1" label="u" ly={-0.4} />
        <Drag x={u[0]} y={u[1]} on={on(setU, -3, 3, -2, 2)} />
        {op !== 'k' && <Drag x={v[0]} y={v[1]} on={on(setV, -3, 3, -2, 2)} />}
        <Dot x={r[0]} y={r[1]} r={4} cls="dt c2" />
      </Plane>
      <p className="fig-eq"><M t={op === 'k'
        ? `${n(k)}\\cdot${pt(u)} = (${n(k)}\\cdot ${pn(u[0])};\\,${n(k)}\\cdot ${pn(u[1])}) = ${pt(r)}`
        : `${pt(u)} ${op} ${pt(v)} = (${n(u[0])} ${op} ${pn(v[0])};\\,${n(u[1])} ${op} ${pn(v[1])}) = ${pt(r)}`} /></p>
    </div>
  );
}

/* ---------- Trung điểm, trọng tâm ---------- */
export function MidLab() {
  const [A, setA] = useState<V>([-4, -2]), [B, setB] = useState<V>([4, -3]), [C, setC] = useState<V>([1, 3]);
  const I = mul(0.5, add(A, B)), G = mul(1 / 3, add(add(A, B), C));
  return (
    <div className="fig nw">
      <Plane v={{ x0: -6.5, x1: 6.5, y0: -4.5, y1: 4.5 }} H={330}>
        <Path pts={[A, B, C]} cls="tri" close />
        <Seg x1={C[0]} y1={C[1]} x2={I[0]} y2={I[1]} cls="sg-d" />
        <Dot x={I[0]} y={I[1]} label="I" dy={18} /><Dot x={G[0]} y={G[1]} label="G" cls="dt c2" />
        <Drag x={A[0]} y={A[1]} on={on(setA)} label="A" dx={-18} /><Drag x={B[0]} y={B[1]} on={on(setB)} label="B" /><Drag x={C[0]} y={C[1]} on={on(setC)} label="C" />
      </Plane>
      <p className="fig-eq"><M t={`A${pt(A)},\\ B${pt(B)},\\ C${pt(C)}`} /></p>
      <p className="fig-eq"><M t={`I = \\left(\\tfrac{x_A + x_B}{2};\\,\\tfrac{y_A + y_B}{2}\\right) = ${pt(I)},\\qquad G = \\left(\\tfrac{x_A + x_B + x_C}{3};\\,\\tfrac{y_A + y_B + y_C}{3}\\right) = ${pt(G)}`} /></p>
    </div>
  );
}
