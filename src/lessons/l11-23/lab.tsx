import { useState } from 'react';
import { useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Space, Solid, Line3, Pt3, Poly3, Plane3, Names, Right3, angLines, add, sub, mul, lerp, type P3 } from '../../ui/Space';

const r1 = (x: number) => Math.round(x * 10) / 10;
const dg = (x: number) => String(r1(x)).replace('.', ',') + '°';

/** Khởi động: cây cột và mặt sân. */
export function RodLab() {
  const [al, setAl] = useState(15), [be, setBe] = useState(-10);
  const solved = useSolved();
  const a = (al * Math.PI) / 180, b = (be * Math.PI) / 180;
  const dir: P3 = [Math.sin(a), Math.sin(b), Math.cos(a) * Math.cos(b)], top = mul(dir, 2.2);
  const O: P3 = [0, 0, 0], X: P3 = [2.2, 0, 0], Y: P3 = [0, 2, 0], c = 35 * Math.PI / 180, Z: P3 = [-1.9 * Math.cos(c), 1.9 * Math.sin(c), 0];
  const g = [angLines(dir, X), angLines(dir, Y), angLines(dir, Z)];
  const all = al === 0 && be === 0;
  return <div className="fig nw">
    <Space c={[0, 0, 0.8]} k={70} H={350} aria="Cây cột và mặt sân">
      <Plane3 o={[0, 0, 0]} u={[2.6, 0, 0]} v={[0, 2.3, 0]} label="(P)" />
      <Line3 a={mul(X, -1)} b={X} cls="e3 r3" />
      <Line3 a={mul(Y, -1)} b={Y} cls="e3 g3" />
      <Line3 a={mul(Z, -1)} b={Z} cls="e3 p3" />
      <Line3 a={O} b={top} cls="e3 a3" />
      {all && <><Right3 o={O} a={top} b={X} /><Right3 o={O} a={top} b={Y} /></>}
      <Pt3 p={O} label="O" dx={-14} dy={18} />
      <Pt3 p={top} label="d" r={0.1} dx={10} dy={0} />
      <Pt3 p={X} label="a" r={0.1} dx={8} dy={14} />
      <Pt3 p={Y} label="b" r={0.1} dx={8} dy={-4} />
      <Pt3 p={Z} label="c" r={0.1} dx={-14} dy={6} />
    </Space>
    <div className="fig-ctl">
      <Slider label="Nghiêng theo hướng a" v={al} set={setAl} min={-30} max={30} step={5} show={al + '°'} />
      <Slider label="Nghiêng theo hướng b" v={be} set={setBe} min={-30} max={30} step={5} show={be + '°'} />
    </div>
    <p className={'fig-eq' + (all ? ' ok' : '')}><span>Góc của cột <M t="d" /> với <M t="a" />, <M t="b" />, <M t="c" />: {dg(g[0])}, {dg(g[1])}, {dg(g[2])}.{all ? (solved ? ' Vuông góc với hai đường cắt nhau a, b thì cột vuông góc với cả c, và với mọi đường trong mặt sân.' : ' Cột đã vuông góc với cả ba đường. Muốn chắc cột đứng thẳng, có cần đo góc với mọi đường trên sân không? Đo mấy đường là đủ?') : ' Đưa cả hai độ nghiêng về 0°.'}</span></p>
  </div>;
}

const A: P3 = [-1, -1, 0], B: P3 = [1, -1, 0], C: P3 = [1, 1, 0], D: P3 = [-1, 1, 0], S: P3 = [-1, -1, 2.4];
const PV = [S, A, B, C, D], PF = [[1, 2, 3, 4], [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1]];
const O: P3 = [0, 0, 0];
const foot = (P: P3, U: P3, V: P3) => { const d = sub(V, U), t = ((P[0] - U[0]) * d[0] + (P[1] - U[1]) * d[1] + (P[2] - U[2]) * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2); return lerp(U, V, t); };
const H = foot(A, S, B);

type Case = { t: React.ReactNode; line: [P3, P3]; plane: P3[]; perp: [P3, P3, P3][]; why: React.ReactNode };
const CASES: Case[] = [
  { t: <M t="BC\perp(SAB)" />, line: [B, C], plane: [S, A, B], perp: [[B, C, A], [B, C, S]], why: <><M t="BC\perp AB" /> (đáy vuông) và <M t="BC\perp SA" /> (vì <M t="SA\perp(ABCD)" />). Hai đường <M t="AB" />, <M t="SA" /> cắt nhau trong <M t="(SAB)" />.</> },
  { t: <M t="CD\perp(SAD)" />, line: [D, C], plane: [S, A, D], perp: [[D, C, A], [D, C, S]], why: <><M t="CD\perp AD" /> và <M t="CD\perp SA" />, mà <M t="AD" />, <M t="SA" /> cắt nhau trong <M t="(SAD)" />.</> },
  { t: <M t="BD\perp(SAC)" />, line: [B, D], plane: [S, A, C], perp: [[O, D, A], [O, D, add(O, sub(S, A))]], why: <><M t="BD\perp AC" /> (hai đường chéo hình vuông) và <M t="BD\perp SA" />, mà <M t="AC" />, <M t="SA" /> cắt nhau trong <M t="(SAC)" />.</> },
  { t: <M t="AH\perp(SBC)" />, line: [A, H], plane: [S, B, C], perp: [[H, A, S], [H, A, add(H, sub(C, B))]], why: <><M t="H" /> là chân đường cao từ <M t="A" /> của tam giác <M t="SAB" />: <M t="AH\perp SB" />. Lại có <M t="BC\perp(SAB)" /> nên <M t="BC\perp AH" />. Vậy <M t="AH\perp(SBC)" />.</> },
];
/** Thao tác: hình chóp có SA vuông góc với đáy. */
export function SALab() {
  const [k, setK] = useState(0), c = CASES[k];
  return <div className="fig nw">
    <Tabs items={CASES.map(x => x.t)} k={k} set={setK} />
    <Space c={[0, 0, 0.8]} k={78} H={360} yaw={-58} aria="Hình chóp S.ABCD có SA vuông góc với đáy">
      <Poly3 pts={c.plane} cls="pl3" />
      <Solid V={PV} F={PF} shade={false} extra={[{ a: S, b: A, cls: 'e3 x3' }, { a: c.line[0], b: c.line[1], cls: 'e3 r3' }, ...(k === 2 ? [{ a: A, b: C, cls: 'e3 x3' }] : []), ...(k === 3 ? [{ a: A, b: H, cls: 'e3 r3' }] : [])]} />
      {c.perp.map(([o, a, b], i) => <Right3 key={i} o={o} a={a} b={b} s={0.2} />)}
      <Right3 o={A} a={S} b={k === 1 ? D : B} s={0.2} />
      <Names pts={[[S, 'S'], [A, 'A'], [B, 'B'], [C, 'C'], [D, 'D']]} c={[0, 0, 0.6]} />
      {k === 2 && <Pt3 p={O} label="O" r={3} dx={8} dy={16} />}
      {k === 3 && <Pt3 p={H} label="H" r={3.5} cls="pt3 br" dx={10} dy={0} />}
    </Space>
    <p className="fig-eq ok"><span>{c.why}</span></p>
  </div>;
}

/** Quan sát: định lí ba đường vuông góc. */
export function ThreeLab() {
  const [th, setTh] = useState(40);
  const Sp: P3 = [-0.6, -0.4, 2], Hp: P3 = [-0.6, -0.4, 0], Mp: P3 = [0.9, 0.5, 0];
  const t = (th * Math.PI) / 180, d: P3 = [Math.cos(t), Math.sin(t), 0];
  const a1 = sub(Mp, mul(d, 1.5)), a2 = add(Mp, mul(d, 1.5));
  const g1 = angLines(d, sub(Mp, Hp)), g2 = angLines(d, sub(Mp, Sp));
  const ok = Math.abs(g1 - 90) < 0.6;
  return <div className="fig nw">
    <Space c={[0, 0, 0.7]} k={74} H={350} aria="Định lí ba đường vuông góc">
      <Plane3 o={[0, 0, 0]} u={[2.6, 0, 0]} v={[0, 2.1, 0]} label="(P)" />
      <Line3 a={Sp} b={Hp} cls="e3 x3" dash />
      <Line3 a={Hp} b={Mp} cls="e3 g3" />
      <Line3 a={Sp} b={Mp} cls="e3 r3" />
      <Line3 a={a1} b={a2} cls="e3 a3" />
      <Right3 o={Hp} a={Sp} b={Mp} s={0.18} />
      {ok && <><Right3 o={Mp} a={Hp} b={a2} s={0.2} /><Right3 o={Mp} a={Sp} b={a2} s={0.2} /></>}
      <Pt3 p={Sp} label="S" dx={-8} dy={-8} anchor="end" />
      <Pt3 p={Hp} label="H" dx={-10} dy={16} anchor="end" />
      <Pt3 p={Mp} label="M" cls="pt3 on" dx={10} dy={18} />
      <Pt3 p={a2} label="a" r={0.1} dx={10} dy={0} />
    </Space>
    <div className="fig-ctl"><Slider label={<>Xoay đường <M t="a" /> quanh <M t="M" /></>} v={th} set={setTh} min={0} max={180} step={1} show={th + '°'} /></div>
    <p className={'fig-eq' + (ok ? ' ok' : '')}><span>Góc giữa <M t="a" /> với hình chiếu <M t="HM" />: {dg(g1)}. Góc giữa <M t="a" /> với đường xiên <M t="SM" />: {dg(g2)}.{ok ? ' Cả hai cùng bằng 90° một lúc.' : ' Tìm vị trí làm một góc bằng 90°.'}</span></p>
  </div>;
}
