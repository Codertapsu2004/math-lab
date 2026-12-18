import { useState } from 'react';
import { Sol, Unsol, useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Space, Solid, Line3, Pt3, Plane3, Poly3, Names, Right3, add, sub, mul, len, lerp, type P3 } from '../../ui/Space';
import { CUBE, CN, CC, cv } from '../../ui/Cube';

const n2 = (x: number) => x.toFixed(2).replace('.', ',');
const tn = (x: number) => n2(x).replace(',', '{,}');

/** Khởi động: đoạn ngắn nhất từ một điểm tới mặt phẳng. */
export function ShortLab() {
  const [x, setX] = useState(1.2), [y, setY] = useState(0.6);
  const solved = useSolved();
  const S: P3 = [-0.4, -0.2, 1.8], H: P3 = [-0.4, -0.2, 0], Mp: P3 = [x, y, 0];
  const d = len(sub(S, Mp)), at = len(sub(Mp, H)) < 0.05;
  return <div className="fig nw">
    <Space c={[0, 0, 0.6]} k={74} H={340} aria="Khoảng cách từ điểm tới mặt phẳng">
      <Plane3 o={[0, 0, 0]} u={[2.6, 0, 0]} v={[0, 2, 0]} label="(P)" />
      {solved && <Line3 a={S} b={H} cls="e3 g3" />}
      {!at && <Line3 a={S} b={Mp} cls="e3 a3" />}
      {solved && !at && <Line3 a={H} b={Mp} cls="e3 x3" dash />}
      {(solved || at) && <Right3 o={H} a={S} b={at ? [1, 0, 0] : Mp} s={0.18} />}
      <Pt3 p={S} label="S" dx={-8} dy={-6} anchor="end" />
      {solved && <Pt3 p={H} label="H" cls="pt3 ok" dx={-10} dy={16} anchor="end" />}
      {!at && <Pt3 p={Mp} label="M" cls="pt3 on" dx={8} dy={18} />}
    </Space>
    <div className="fig-ctl">
      <Slider label={<>Hoành độ của <M t="M" /></>} v={x} set={setX} min={-2} max={2} step={0.2} show={n2(x)} />
      <Slider label={<>Tung độ của <M t="M" /></>} v={y} set={setY} min={-1.6} max={1.6} step={0.2} show={n2(y)} />
    </div>
    <Unsol><p className={'fig-eq' + (at ? ' ok' : ' no')} style={{ margin: 0 }}><span><M t={`SM \\approx ${tn(d)}`} />. {at ? 'Ngắn nhất rồi! Vì sao lại đúng là chỗ này?' : 'Kéo M đi khắp mặt sân: đặt M ở đâu thì đoạn SM ngắn nhất?'}</span></p></Unsol>
    <Sol><p className={'fig-eq' + (at ? ' ok' : '')}><span><M t={`SM \\approx ${tn(d)}`} />, còn <M t="SH = 1{,}80" />. {at ? 'M trùng H: đoạn ngắn nhất, đó là khoảng cách từ S tới (P).' : 'Đường xiên luôn dài hơn đường vuông góc. Đưa M về H.'}</span></p></Sol>
  </div>;
}

const A = cv('A'), A1 = cv("A'"), B = cv('B'), D = cv('D'), C = cv('C'), C1 = cv("C'"), O: P3 = [0, 0, 0];
type Cs = { t: React.ReactNode; seg: [P3, P3]; plane?: P3[]; lines?: [P3, P3][]; val: string; why: React.ReactNode };
const CASES: Cs[] = [
  { t: <M t="d(A', (ABCD))" />, seg: [A1, A], plane: [A, B, C, D], val: '2', why: <><M t="A'A\perp(ABCD)" />, khoảng cách bằng cạnh <M t="AA' = 2" />.</> },
  { t: <M t="d(A, (BDD'B'))" />, seg: [A, O], plane: [B, D, cv("D'"), cv("B'")], val: '\\sqrt2 \\approx 1{,}41', why: <><M t="AO\perp BD" /> và <M t="AO\perp BB'" />, nên <M t="AO\perp(BDD'B')" />. Khoảng cách là <M t="AO = \tfrac{AC}{2} = \sqrt2" />.</> },
  { t: <M t="d(AB, CC')" />, seg: [B, C], lines: [[A, B], [C, C1]], val: '2', why: <><M t="BC" /> vuông góc với cả <M t="AB" /> và <M t="CC'" />: đó là đoạn vuông góc chung.</> },
  { t: <M t="d(BD, CC')" />, seg: [O, C], lines: [[B, D], [C, C1]], val: '\\sqrt2 \\approx 1{,}41', why: <><M t="OC\perp BD" /> và <M t="OC\perp CC'" />. Đoạn vuông góc chung là <M t="OC = \sqrt2" />.</> },
  { t: <M t="d(A, (A'BD))" />, seg: [A, lerp(A, C1, 1 / 3)], plane: [A1, B, D], val: '\\tfrac{2}{\\sqrt3} \\approx 1{,}15', why: <>Tứ diện <M t="AA'BD" /> có ba cạnh tại <M t="A" /> đôi một vuông góc: <M t="\tfrac{1}{h^2} = \tfrac14 + \tfrac14 + \tfrac14" />, <M t="h = \tfrac{2}{\sqrt3}" />. Chân đường vuông góc nằm trên <M t="AC'" />.</> },
];
/** Thao tác: các loại khoảng cách trên hình lập phương cạnh 2. */
export function DistLab() {
  const [k, setK] = useState(0), c = CASES[k];
  return <div className="fig nw">
    <Tabs items={CASES.map(x => x.t)} k={k} set={setK} />
    <Space c={CC} k={80} H={360} aria="Khoảng cách trên hình lập phương">
      {c.plane && <Poly3 pts={c.plane} cls="pl3" />}
      <Solid V={CUBE.V} F={CUBE.F} shade={false} extra={[...(c.lines ?? []).map(([a, b]) => ({ a, b, cls: 'e3 r3' })), { a: c.seg[0], b: c.seg[1], cls: 'e3 g3' }, ...(k === 1 ? [{ a: A, b: C, cls: 'e3 x3' }] : []), ...(k === 3 ? [{ a: A, b: C, cls: 'e3 x3' }] : []), ...(k === 4 ? [{ a: A, b: C1, cls: 'e3 x3' }] : [])]} />
      <Names pts={CN.map((n, i) => [CUBE.V[i], n] as [P3, string])} c={CC} />
      {(k === 1 || k === 3) && <Pt3 p={O} label="O" cls="pt3 ok" r={3.5} dx={8} dy={16} />}
      {k === 4 && <Pt3 p={c.seg[1]} label="H" cls="pt3 ok" r={3.5} dx={8} dy={-6} />}
    </Space>
    <p className="fig-eq ok"><span>{c.why} Kết quả: <M t={c.val} /> (cạnh bằng 2).</span></p>
  </div>;
}

/** Quan sát: đoạn vuông góc chung của hai đường chéo nhau. */
export function SkewLab() {
  const [p, setP] = useState(1), [q, setQ] = useState(-0.8), [phi, setPhi] = useState(60);
  const t = (phi * Math.PI) / 180, h = 1.5, u: P3 = [1, 0, 0], v: P3 = [Math.cos(t), Math.sin(t), 0];
  const P = mul(u, p), Q = add([0, 0, h], mul(v, q)), d = len(sub(P, Q));
  const ok = Math.abs(p) < 0.05 && Math.abs(q) < 0.05;
  return <div className="fig nw">
    <Space c={[0, 0, 0.75]} k={70} H={340} aria="Hai đường thẳng chéo nhau">
      <Line3 a={mul(u, -2.4)} b={mul(u, 2.4)} cls="e3 r3" />
      <Line3 a={add([0, 0, h], mul(v, -2))} b={add([0, 0, h], mul(v, 2))} cls="e3 g3" />
      <Line3 a={[0, 0, 0]} b={[0, 0, h]} cls="e3 x3" dash />
      <Right3 o={[0, 0, 0]} a={[0, 0, 1]} b={u} s={0.18} />
      <Right3 o={[0, 0, h]} a={[0, 0, 0]} b={add([0, 0, h], v)} s={0.18} />
      <Line3 a={P} b={Q} cls="e3 a3" />
      <Pt3 p={P} label="P" cls="pt3 on" dx={6} dy={18} />
      <Pt3 p={Q} label="Q" cls="pt3 on" dx={8} dy={-8} />
      <Pt3 p={mul(u, 2.4)} label="a" r={0.1} dx={8} dy={4} />
      <Pt3 p={add([0, 0, h], mul(v, 2))} label="b" r={0.1} dx={8} dy={-4} />
    </Space>
    <div className="fig-ctl">
      <Slider label={<>Điểm <M t="P" /> trên <M t="a" /></>} v={p} set={setP} min={-2} max={2} step={0.2} show={n2(p)} />
      <Slider label={<>Điểm <M t="Q" /> trên <M t="b" /></>} v={q} set={setQ} min={-1.8} max={1.8} step={0.2} show={n2(q)} />
      <Slider label={<>Góc giữa <M t="a" /> và <M t="b" /></>} v={phi} set={setPhi} min={15} max={90} step={5} show={phi + '°'} />
    </div>
    <p className={'fig-eq' + (ok ? ' ok' : '')}><span><M t={`PQ \\approx ${tn(d)}`} />. {ok ? 'PQ vuông góc với cả a và b: đó là đoạn vuông góc chung, ngắn nhất, dài 1,50.' : 'Tìm vị trí làm PQ ngắn nhất (đường nét đứt gợi ý).'}</span></p>
  </div>;
}
