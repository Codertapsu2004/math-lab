import { useState } from 'react';
import { Sol, Unsol, useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Space, Solid, Line3, Pt3, Plane3, Names, Arc3, Right3, angLines, add, sub, type P3 } from '../../ui/Space';
import { CUBE, CN, CC, cv } from '../../ui/Cube';

/** Khởi động: hai đường thẳng chéo nhau, dời b song song cho cắt a. */
export function ShiftLab() {
  const [phi, setPhi] = useState(60), [s, setS] = useState(0);
  const solved = useSolved();
  const t = (phi * Math.PI) / 180, d: P3 = [Math.cos(t), Math.sin(t), 0];
  const A1: P3 = [-2.4, 0, 0], A2: P3 = [2.4, 0, 0], O: P3 = [s, 0, 0];
  const B0: P3 = [0.3, 0.4, 1.8], b1 = sub(B0, [1.9 * d[0], 1.9 * d[1], 0]), b2 = add(B0, [1.9 * d[0], 1.9 * d[1], 0]);
  const c1 = sub(O, [1.5 * d[0], 1.5 * d[1], 0]), c2 = add(O, [1.5 * d[0], 1.5 * d[1], 0]);
  return <div className="fig nw">
    <Space c={[0, 0, 0.8]} k={70} H={340} aria="Hai đường thẳng chéo nhau">
      <Plane3 o={[0, 0.3, 0]} u={[2.7, 0, 0]} v={[0, 1.9, 0]} />
      <Line3 a={A1} b={A2} cls="e3 r3" />
      <Line3 a={b1} b={b2} cls="e3 g3" />
      {solved && <Line3 a={c1} b={c2} cls="e3 g3" dash />}
      <Line3 a={B0} b={[B0[0], B0[1], 0]} cls="e3 x3" dash />
      {solved && <><Arc3 o={O} a={A2} b={c2} label={phi + '°'} r={0.55} />
      <Pt3 p={O} label="O" cls="pt3 on" dx={-6} dy={20} anchor="end" /></>}
      <Pt3 p={A2} label="a" r={0.1} dx={10} dy={4} />
      <Pt3 p={b2} label="b" r={0.1} dx={10} dy={-4} />
      {solved && <Pt3 p={c2} label="b'" r={0.1} dx={10} dy={-4} />}
    </Space>
    <div className="fig-ctl">
      <Slider label={<>Hướng của <M t="b" /></>} v={phi} set={setPhi} min={0} max={90} step={5} show={phi + '°'} />
      {solved && <Slider label={<>Vị trí điểm <M t="O" /> trên <M t="a" /></>} v={s} set={setS} min={-1.6} max={1.6} step={0.2} show={s.toFixed(1).replace('.', ',')} />}
    </div>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Hai đường <M t="a" /> và <M t="b" /> không cắt nhau, chẳng có đỉnh chung nào để đặt thước đo góc. Vậy góc giữa chúng là góc nào, đo ra sao?</p></Unsol>
    <Sol><p className="fig-eq ok"><span><M t="a" /> và <M t="b" /> không cắt nhau, nên ta kẻ <M t="b'" /> qua <M t="O" /> song song với <M t="b" />. Góc giữa <M t="a" /> và <M t="b" /> là góc giữa <M t="a" /> và <M t="b'" />: bằng {phi}° dù <M t="O" /> ở đâu.{phi === 90 && <> Khi đó <M t="a\perp b" />.</>}</span></p></Sol>
  </div>;
}

const PAIRS: [string, string, string, string][] = [
  ['A', 'B', "C'", "D'"], ['A', 'B', "B'", "C'"], ['A', 'C', "B'", "D'"], ['A', "B'", 'B', "C'"], ['A', 'C', "A'", 'D'], ["A'", 'B', "C'", 'D'],
];
/** Thao tác: góc giữa hai đường thẳng trên hình lập phương. */
export function CubeAngle() {
  const [k, setK] = useState(3);
  const [p, q, r, s] = PAIRS[k], P = cv(p), Q = cv(q), u = sub(Q, P), v = sub(cv(s), cv(r));
  const ang = Math.round(angLines(u, v)), R = add(P, v);
  const same = Math.abs(ang) < 0.5;
  const fam = CN.map((n, i) => [CUBE.V[i], n] as [P3, string]);
  return <div className="fig nw">
    <Tabs items={PAIRS.map(([a, b, c, d]) => <M t={`${a}${b},\\ ${c}${d}`} />)} k={k} set={setK} />
    <Space c={CC} k={78} H={360} aria="Góc giữa hai đường thẳng trên hình lập phương">
      <Solid V={CUBE.V} F={CUBE.F} extra={[{ a: P, b: Q, cls: 'e3 r3' }, { a: cv(r), b: cv(s), cls: 'e3 g3' }, ...(same ? [] : [{ a: P, b: R, cls: 'e3 a3' }])]} />
      {!same && <Arc3 o={P} a={Q} b={ang > 90 ? sub(P, v) : R} label={ang + '°'} r={0.5} />}
      <Names pts={fam} c={CC} />
    </Space>
    <p className="fig-eq ok"><span>Dời <M t={`${r}${s}`} /> song song về đỉnh <M t={p} /> (đoạn màu cam). Góc giữa <M t={`${p}${q}`} /> và <M t={`${r}${s}`} /> bằng <M t={`${ang}^\\circ`} />.{ang === 90 && <> Hai đường thẳng vuông góc.</>}{ang === 0 && <> Hai đường thẳng song song.</>}</span></p>
  </div>;
}

/** Quan sát: hình chóp đều S.ABCD, góc giữa SA với CD và với BD. */
export function PyrLab() {
  const [l, setL] = useState(2.4), [k, setK] = useState(0);
  const h = Math.sqrt(l * l - 2);
  const A: P3 = [-1, -1, 0], B: P3 = [1, -1, 0], C: P3 = [1, 1, 0], D: P3 = [-1, 1, 0], S: P3 = [0, 0, h], O: P3 = [0, 0, 0];
  const V = [S, A, B, C, D], F = [[1, 2, 3, 4], [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1]];
  const a1 = Math.round(angLines(sub(S, A), sub(D, C)) * 10) / 10;
  return <div className="fig nw">
    <Tabs items={[<>Góc giữa <M t="SA" /> và <M t="CD" /></>, <>Góc giữa <M t="SA" /> và <M t="BD" /></>]} k={k} set={setK} />
    <Space c={[0, 0, 0.7]} k={80} H={350} yaw={-60} aria="Hình chóp tứ giác đều">
      <Solid V={V} F={F} extra={k === 0 ? [{ a: S, b: A, cls: 'e3 r3' }, { a: C, b: D, cls: 'e3 g3' }, { a: A, b: B, cls: 'e3 a3' }] : [{ a: S, b: A, cls: 'e3 r3' }, { a: B, b: D, cls: 'e3 g3' }, { a: A, b: C, cls: 'e3 x3' }, { a: S, b: O, cls: 'e3 x3' }]} />
      {k === 0 ? <Arc3 o={A} a={S} b={B} label={tx(a1)} r={0.45} /> : <><Right3 o={O} a={C} b={B} /><Right3 o={O} a={S} b={B} s={0.18} /></>}
      <Names pts={[[S, 'S'], [A, 'A'], [B, 'B'], [C, 'C'], [D, 'D']]} c={[0, 0, 0.5]} />
      {k === 1 && <Pt3 p={O} label="O" r={3} dx={6} dy={16} />}
    </Space>
    <div className="fig-ctl"><Slider label={<>Cạnh bên <M t="SA" /> (cạnh đáy bằng 2)</>} v={l} set={setL} min={1.6} max={3.6} step={0.1} show={l.toFixed(1).replace('.', ',')} /></div>
    <p className="fig-eq ok"><span>{k === 0
      ? <><M t="CD\parallel AB" /> nên góc giữa <M t="SA" /> và <M t="CD" /> là góc <M t="\widehat{SAB}" /> ≈ {tx(a1)}. Góc này đổi theo độ dài cạnh bên; bằng 60° khi mọi cạnh bằng nhau.</>
      : <><M t="BD\perp AC" /> và <M t="BD\perp SO" />, nên <M t="BD" /> vuông góc với mọi đường thẳng trong <M t="(SAC)" />, trong đó có <M t="SA" />. Góc luôn bằng 90°, dù chóp cao hay thấp.</>}</span></p>
  </div>;
}
const tx = (x: number) => String(x).replace('.', ',') + '°';
