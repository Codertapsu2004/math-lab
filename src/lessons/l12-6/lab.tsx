import { useState } from 'react';
import { useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Space, Solid, Line3, Pt3, Names, Vec3, Arc3, Plane3, add, sub, len, dot, angVec, type P3 } from '../../ui/Space';
import { nf, nt } from '../../ui/Fn';

/** Khởi động: chiếc flycam bay ba chặng. */
export function FlyLab() {
  const [a, setA] = useState(3), [b, setB] = useState(2), [c, setC] = useState(1.5), [k, setK] = useState(3);
  const O: P3 = [0, 0, 0], P1: P3 = [a, 0, 0], P2: P3 = [a, b, 0], P3p: P3 = [a, b, c];
  const d = Math.hypot(a, b, c);
  const solved = useSolved();
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Flycam cất cánh từ <M t="O" />: bay về phía đông <M t="a" /> m, rồi về phía bắc <M t="b" /> m, rồi bay thẳng lên <M t="c" /> m. Nếu bay thẳng một mạch thì đi theo vectơ nào?</p>
    <Space c={[2, 1.5, 1]} k={50} H={330} aria="Ba chặng bay">
      <Plane3 o={[-0.4, -0.4, 0]} u={[4.8, 0, 0]} v={[0, 3.6, 0]} />
      {k >= 0 && <Vec3 a={O} b={P1} cls="r3" label="đông" dy={18} />}
      {k >= 1 && <Vec3 a={P1} b={P2} cls="g3" label="bắc" />}
      {k >= 2 && <Vec3 a={P2} b={P3p} cls="p3" label="lên" />}
      {k >= 3 && <Vec3 a={O} b={P3p} cls="a3" label="thẳng" dx={-10} anchor="end" />}
      {k >= 3 && <><Line3 a={O} b={P2} cls="e3 hid" /></>}
      <Pt3 p={O} label="O" dx={-10} dy={16} anchor="end" />
    </Space>
    <Tabs items={['Chặng 1', '+ Chặng 2', '+ Chặng 3', 'Tổng']} k={k} set={setK} />
    <div className="fig-ctl">
      <Slider label={<M t="a" />} v={a} set={setA} min={1} max={4} step={0.5} show={nf(a) + ' m'} />
      <Slider label={<M t="b" />} v={b} set={setB} min={1} max={3} step={0.5} show={nf(b) + ' m'} />
      <Slider label={<M t="c" />} v={c} set={setC} min={0.5} max={2.5} step={0.5} show={nf(c) + ' m'} />
    </div>
    <p className={'fig-eq ' + (k === 3 ? 'ok' : '')}><span>{k === 3 && !solved ? 'Vectơ cam là đường bay thẳng một mạch. Nó dài bao nhiêu mét? Có tính được nó từ a, b, c không?' : k === 3 ? <>Vectơ cam là tổng ba vectơ di chuyển, dài <M t={`\\sqrt{a^2 + b^2 + c^2} \\approx ${nt(d)}`} /> m. Cộng vectơ trong không gian giống hệt trong mặt phẳng: nối đuôi nhau.</> : 'Bấm từng chặng để thêm vectơ.'}</span></p>
  </div>;
}

const sk: P3 = [0.5, 0.35, 0];
const BV: P3[] = [[-1.3, -0.9, 0], [1.3, -0.9, 0], [1.3, 0.9, 0], [-1.3, 0.9, 0]].map(p => p as P3);
const V: P3[] = [...BV, ...BV.map(p => add(add(p, [0, 0, 1.9]), sk))];
const F = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
const N = ['A', 'B', 'C', 'D', "A'", "B'", "C'", "D'"];
const P = (n: string) => V[N.indexOf(n)];
const RULES: { t: string; v: [string, string, string][]; sum: [string, string]; tex: string; note: React.ReactNode }[] = [
  { t: 'Ba điểm', v: [['A', 'B', 'r3'], ['B', "C'", 'g3']], sum: ['A', "C'"], tex: "\\overrightarrow{AB} + \\overrightarrow{BC'} = \\overrightarrow{AC'}", note: 'Điểm cuối vectơ này là điểm đầu vectơ kia.' },
  { t: 'Hình bình hành', v: [['A', 'B', 'r3'], ['A', 'D', 'g3']], sum: ['A', 'C'], tex: '\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}', note: 'Hai vectơ chung gốc: tổng là đường chéo hình bình hành.' },
  { t: 'Hình hộp', v: [['A', 'B', 'r3'], ['A', 'D', 'g3'], ['A', "A'", 'p3']], sum: ['A', "C'"], tex: "\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}", note: 'Ba cạnh chung đỉnh của hình hộp: tổng là đường chéo của hình hộp.' },
  { t: 'Hiệu', v: [['A', 'B', 'r3'], ['A', 'D', 'g3']], sum: ['D', 'B'], tex: '\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB}', note: 'Hiệu hai vectơ chung gốc: vectơ nối hai điểm cuối, hướng về vectơ bị trừ.' },
];
/** Thao tác: các quy tắc trong hình hộp. */
export function BoxRule() {
  const [k, setK] = useState(2), R = RULES[k];
  return <div className="fig nw">
    <Tabs items={RULES.map(r => r.t)} k={k} set={setK} />
    <Space c={[0.25, 0.2, 0.95]} k={70} H={330} aria="Hình hộp ABCD.A'B'C'D'">
      <Solid V={V} F={F} />
      {R.v.map(([a, b, c], i) => <Vec3 key={i} a={P(a)} b={P(b)} cls={c} />)}
      <Vec3 a={P(R.sum[0])} b={P(R.sum[1])} cls="a3" />
      <Names pts={V.map((p, i) => [p, N[i]] as [P3, string])} c={[0.25, 0.17, 0.95]} />
    </Space>
    <p className="fig-eq ok"><span><M t={R.tex} />. {R.note}</span></p>
  </div>;
}

const CU: P3[] = [[0, 0, 0], [2, 0, 0], [2, 2, 0], [0, 2, 0], [0, 0, 2], [2, 0, 2], [2, 2, 2], [0, 2, 2]];
const CP = (n: string) => CU[N.indexOf(n)];
const PAIRS: [string, string, string, string][] = [['A', 'B', "A'", "C'"], ['A', 'B', 'C', "D'"], ['A', 'C', "B'", "D'"], ['A', "C'", 'A', 'B']];
/** Quan sát: góc và tích vô hướng trong hình lập phương. */
export function AngleCube() {
  const [k, setK] = useState(0), [p, q, r, s] = PAIRS[k];
  const u = sub(CP(q), CP(p)), v = sub(CP(s), CP(r)), A = CP(p), v2 = add(A, v);
  const ang = angVec(u, v), d = dot(u, v);
  return <div className="fig nw">
    <Tabs items={PAIRS.map(([a, b, c, e]) => <M t={`\\overrightarrow{${a}${b}},\\ \\overrightarrow{${c}${e}}`} />)} k={k} set={setK} />
    <Space c={[1, 1, 1]} k={80} H={340} aria="Góc giữa hai vectơ trong hình lập phương">
      <Solid V={CU} F={F} />
      <Vec3 a={CP(p)} b={CP(q)} cls="r3" />
      <Vec3 a={CP(r)} b={CP(s)} cls="g3" />
      {len(sub(CP(r), A)) > 1e-9 && <Vec3 a={A} b={v2} cls="g3 hid" />}
      <Arc3 o={A} a={CP(q)} b={v2} r={0.5} label={<>{Math.round(ang)}°</>} />
      <Names pts={CU.map((pt, i) => [pt, N[i]] as [P3, string])} c={[1, 1, 1]} />
    </Space>
    <p className="fig-eq ok"><span>Dời vectơ xanh lá về cùng gốc <M t={p} /> (nét đứt) để đo góc. Cạnh bằng 2: <M t={`\\overrightarrow{${p}${q}}\\cdot\\overrightarrow{${r}${s}} = |u||v|\\cos\\varphi = ${nt(d)}`} />, góc <M t={`\\varphi = ${Math.round(ang)}^\\circ`} />.</span></p>
  </div>;
}
