import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Space, Pt3, Vec3, Axes3, Line3, Patch, add, sub, mul, dot, cross, len, type P3 } from '../../ui/Space';
import { nf, nt } from '../../ui/Fn';

const T = (p: P3) => `(${p.map(v => nt(v, 2)).join(';\\ ')})`;
/** Viết x0 + a t gọn: bỏ số 0 và hệ số 1. */
export const lin = (x0: number, a: number) => {
  const k = (v: number) => (v === 1 ? '' : nt(v, 2));
  if (a === 0) return nt(x0, 2);
  if (x0 === 0) return a === -1 ? '-t' : `${k(a)}t`;
  return `${nt(x0, 2)} ${a < 0 ? '-' : '+'} ${k(Math.abs(a))}t`;
};
const par = (A: P3, u: P3) => `\\begin{cases} x = ${lin(A[0], u[0])} \\\\ y = ${lin(A[1], u[1])} \\\\ z = ${lin(A[2], u[2])} \\end{cases}`;
/** Đoạn đường thẳng qua A theo u, từ t0 đến t1. */
const Ln = ({ A, u, t0 = -3, t1 = 3, cls = 'e3 a3' }: { A: P3; u: P3; t0?: number; t1?: number; cls?: string }) => <Line3 a={add(A, mul(u, t0))} b={add(A, mul(u, t1))} cls={cls} />;

/** Khởi động: đường bay của máy bay. */
export function FlightLab() {
  const [t, setT] = useState(1);
  const A: P3 = [0, 0, 0.5], u: P3 = [1, 0.8, 0.4], P = add(A, mul(u, t));
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Một máy bay cất cánh từ <M t="A" /> và bay thẳng. Mỗi phút nó dịch chuyển đúng một vectơ <M t="\vec u" />. Sau <M t="t" /> phút, máy bay ở đâu?</p>
    <Space c={[1.6, 1.2, 1]} k={48} H={320} aria="Đường bay thẳng của máy bay">
      <Axes3 n={3.5} ticks={false} neg={0} />
      <Ln A={A} u={u} t0={0} t1={3.2} cls="e3 a3 hid" />
      <Vec3 a={A} b={add(A, u)} cls="p3" label="u" />
      <Line3 a={P} b={[P[0], P[1], 0]} cls="e3 hid" />
      <Pt3 p={A} label="A" cls="pt3 br" dx={-10} anchor="end" />
      <Pt3 p={P} label="M" cls="pt3 on" dx={10} />
    </Space>
    <div className="fig-ctl"><Slider label={<>Thời gian <M t="t" /></>} v={t} set={setT} min={0} max={3} step={0.1} show={nf(t, 1) + ' phút'} /></div>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Sau {nf(t, 1)} phút máy bay ở đâu? Có một công thức nào cho vị trí ở mọi thời điểm, để biết cả đường bay không?</p></Unsol>
    <Sol><p className="fig-eq ok"><span><M t={`\\overrightarrow{AM} = t\\vec u`} />, nên <M t={`M = A + t\\vec u = ${T(P)}`} />. Khi <M t="t" /> chạy khắp <M t="\mathbb R" />, <M t="M" /> vẽ nên cả đường thẳng.</span></p></Sol>
  </div>;
}

/** Thao tác: viết phương trình tham số và chính tắc. */
export function LineLab() {
  const [a, setA] = useState(2), [b, setB] = useState(1), [c, setC] = useState(-1);
  const A: P3 = [1, 0, 2], u: P3 = [a, b, c], ok = len(u) > 0, canon = a && b && c;
  return <div className="fig nw">
    <Space c={[1, 0.6, 1]} k={44} H={320} aria="Đường thẳng qua một điểm với vectơ chỉ phương">
      <Axes3 n={3} />
      {ok && <Ln A={A} u={mul(u, 1 / len(u))} t0={-3} t1={3} />}
      {ok && <Vec3 a={A} b={add(A, mul(u, 1.4 / len(u)))} cls="p3" label="u" />}
      <Pt3 p={A} label="A" cls="pt3 on" dx={-10} anchor="end" />
    </Space>
    <div className="fig-ctl">
      <Slider label={<M t="a" />} v={a} set={setA} min={-3} max={3} step={1} show={nf(a)} />
      <Slider label={<M t="b" />} v={b} set={setB} min={-3} max={3} step={1} show={nf(b)} />
      <Slider label={<M t="c" />} v={c} set={setC} min={-3} max={3} step={1} show={nf(c)} />
    </div>
    {ok ? <p className="fig-eq ok"><span>Qua <M t="A(1;\ 0;\ 2)" />, chỉ phương <M t={`\\vec u = ${T(u)}`} />: <M t={par(A, u)} />{canon ? <>, hay chính tắc <M t={`\\dfrac{x - 1}{${a}} = \\dfrac{y}{${b}} = \\dfrac{z - 2}{${c}}`} /></> : <>. Có một tọa độ của <M t="\vec u" /> bằng 0 nên không viết được dạng chính tắc</>}.</span></p>
      : <p className="fig-eq"><span>Vectơ chỉ phương phải khác <M t="\vec 0" />.</span></p>}
  </div>;
}

const CASES: { t: string; A: P3; u: P3; B: P3; v: P3; why: string }[] = [
  { t: 'Song song', A: [0, 0, 0], u: [1, 1, 0], B: [0, 0, 2], v: [2, 2, 0], why: 'chỉ phương cùng phương, điểm A không thuộc đường thứ hai' },
  { t: 'Cắt nhau', A: [0, 0, 0], u: [1, 1, 1], B: [2, 0, 0], v: [-1, 1, 1], why: 'chỉ phương không cùng phương và tích hỗn tạp bằng 0: hai đường cùng nằm trên một mặt phẳng' },
  { t: 'Chéo nhau', A: [0, 0, 0], u: [1, 0, 0], B: [0, 0, 2], v: [0, 1, 0], why: 'chỉ phương không cùng phương và tích hỗn tạp khác 0: không có mặt phẳng nào chứa cả hai' },
  { t: 'Trùng nhau', A: [0, 0, 0], u: [1, 1, 1], B: [1, 1, 1], v: [-1, -1, -1], why: 'chỉ phương cùng phương và B nằm trên đường thứ nhất' },
];
/** Quan sát: vị trí tương đối hai đường thẳng. */
export function RelLab() {
  const [k, setK] = useState(0), C = CASES[k];
  const w = cross(C.u, C.v), mix = dot(w, sub(C.B, C.A));
  return <div className="fig nw">
    <Tabs items={CASES.map(c => c.t)} k={k} set={setK} />
    <Space c={[0.6, 0.6, 1]} k={54} H={320} aria="Hai đường thẳng trong không gian">
      <Axes3 n={2.5} ticks={false} neg={0} />
      <Ln A={C.A} u={mul(C.u, 1 / len(C.u))} t0={-1.2} t1={3.2} cls="e3 r3" />
      <Ln A={C.B} u={mul(C.v, 1 / len(C.v))} t0={-1.8} t1={2.6} cls={'e3 g3' + (k === 3 ? ' hid' : '')} />
      <Pt3 p={C.A} label="A" cls="pt3 br" dx={-10} anchor="end" /><Pt3 p={C.B} label="B" cls="pt3 ok" dx={10} />
    </Space>
    <p className="fig-eq ok"><span><M t={`[\\vec u, \\vec v] = ${T(w)}`} />, <M t={`[\\vec u, \\vec v]\\cdot\\overrightarrow{AB} = ${nt(mix)}`} />. {C.t}: {C.why}.</span></p>
  </div>;
}

/** Ứng dụng: tia laser của máy bay không người lái chạm đất. */
export function LaserLab() {
  const [p, setP] = useState(1), [q, setQ] = useState(0.5);
  const A: P3 = [0, 0, 3], u: P3 = [p, q, -1], t = 3, H = add(A, mul(u, t));
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Máy bay không người lái bay ở độ cao 3 m, chiếu tia laser theo hướng <M t={`\\vec u = (p;\\ q;\\ -1)`} /> để đo khoảng cách. Tia chạm mặt đất <M t="z = 0" /> ở đâu?</p>
    <Space c={[1.2, 0.6, 1.2]} k={46} H={320} aria="Giao điểm của tia laser với mặt đất">
      <Patch p={[1.4, 0.8, 0]} n={[0, 0, 1]} s={2.6} cls="pp3b" />
      <Axes3 n={3.5} ticks={false} neg={0} />
      <Line3 a={A} b={H} cls="e3 a3" />
      <Pt3 p={A} label="A" cls="pt3 br" dx={10} />
      <Pt3 p={H} label="H" cls="pt3 on" dx={10} dy={16} />
    </Space>
    <div className="fig-ctl">
      <Slider label={<M t="p" />} v={p} set={setP} min={-0.5} max={1.5} step={0.1} show={nf(p, 1)} />
      <Slider label={<M t="q" />} v={q} set={setQ} min={-0.5} max={1.5} step={0.1} show={nf(q, 1)} />
    </div>
    <p className="fig-eq ok"><span>Tia: <M t={`(x;\\ y;\\ z) = (${lin(0, p)};\\ ${lin(0, q)};\\ 3 - t)`} />. Cho <M t="z = 0" /> được <M t="t = 3" />, điểm chạm <M t={`H${T(H)}`} />, cách máy bay <M t={`AH = 3|\\vec u| \\approx ${nt(3 * len(u), 2)}`} /> m.</span></p>
  </div>;
}
