import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Space, Solid, Line3, Pt3, Plane3, Poly3, Names, Arc3, Right3, angLines, add, sub, mul, type P3 } from '../../ui/Space';

const dg = (x: number) => String(Math.round(x * 10) / 10).replace('.', ',') + '°';
const n2 = (x: number) => x.toFixed(2).replace('.', ',');

/** Khởi động: bóng của cây gậy lúc giữa trưa. */
export function SunLab() {
  const [al, setAl] = useState(50);
  const a = (al * Math.PI) / 180, O: P3 = [-1, -0.3, 0], T: P3 = add(O, [2.4 * Math.cos(a), 0.6 * Math.cos(a), 2.4 * Math.sin(a)]), T0: P3 = [T[0], T[1], 0];
  const rays = [0.35, 0.7, 1].map(t => add(O, mul(sub(T, O), t)));
  return <div className="fig nw">
    <Space c={[0, 0, 0.8]} k={72} H={340} aria="Bóng của cây gậy">
      <Plane3 o={[0.2, 0, 0]} u={[2.6, 0, 0]} v={[0, 1.8, 0]} label="(P)" />
      {rays.map((p, i) => <Line3 key={i} a={add(p, [0, 0, 0.9])} b={[p[0], p[1], 0]} cls="e3 x3" dash />)}
      <Line3 a={O} b={T0} cls="e3 g3" />
      <Line3 a={O} b={T} cls="e3 a3" />
      {al > 0 && al < 90 && <Arc3 o={O} a={T0} b={T} label={al + '°'} r={0.6} />}
      {al < 90 && <Right3 o={T0} a={T} b={O} s={0.18} />}
      <Pt3 p={O} label="O" dx={-12} dy={16} anchor="end" />
      <Pt3 p={T} label="A" dx={8} dy={-8} />
      <Pt3 p={T0} label="A'" cls="pt3 ok" dx={8} dy={18} />
    </Space>
    <div className="fig-ctl"><Slider label="Góc nghiêng của gậy với mặt đất" v={al} set={setAl} min={0} max={90} step={5} show={al + '°'} /></div>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Gậy dài 2,4 m. Nghiêng gậy đi thì bóng dài bao nhiêu? Có cách nào tính độ dài bóng từ góc nghiêng không?</p></Unsol>
    <Sol><p className="fig-eq ok"><span>Nắng chiếu thẳng đứng: bóng <M t="OA'" /> là hình chiếu vuông góc của gậy <M t="OA" />. Gậy dài 2,4 m thì bóng dài <M t={`2{,}4\\cos ${al}^\\circ \\approx ${n2(2.4 * Math.cos(a)).replace(',', '{,}')}`} /> m.{al === 90 ? ' Gậy dựng đứng: bóng chỉ còn một điểm.' : ''}</span></p></Sol>
  </div>;
}

const A: P3 = [-1, -1, 0], B: P3 = [1, -1, 0], C: P3 = [1, 1, 0], D: P3 = [-1, 1, 0];
/** Thao tác: góc giữa cạnh bên và đáy (SA vuông góc đáy). */
export function AngLab() {
  const [h, setH] = useState(2), [k, setK] = useState(1);
  const S: P3 = [-1, -1, h], V = [S, A, B, C, D], F = [[1, 2, 3, 4], [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1]];
  const cases: { t: React.ReactNode; X: P3; proj: P3; o: P3; base: React.ReactNode; tex: string }[] = [
    { t: <><M t="SB" /> và đáy</>, X: B, proj: A, o: B, base: <M t="AB" />, tex: '\\widehat{SBA}' },
    { t: <><M t="SC" /> và đáy</>, X: C, proj: A, o: C, base: <M t="AC" />, tex: '\\widehat{SCA}' },
    { t: <><M t="SC" /> và <M t="(SAB)" /></>, X: C, proj: B, o: S, base: <M t="SB" />, tex: '\\widehat{CSB}' },
  ];
  const c = cases[k];
  const ang = k === 2 ? angLines(sub(C, S), sub(B, S)) : angLines(sub(S, c.X), sub(A, c.X));
  return <div className="fig nw">
    <Tabs items={cases.map(x => x.t)} k={k} set={setK} />
    <Space c={[0, 0, 0.8]} k={76} H={360} yaw={-58} aria="Góc giữa đường thẳng và mặt phẳng">
      <Poly3 pts={k === 2 ? [S, A, B] : [A, B, C, D]} cls="pl3" />
      <Solid V={V} F={F} shade={false} extra={k === 2 ? [{ a: S, b: C, cls: 'e3 r3' }, { a: S, b: B, cls: 'e3 g3' }] : [{ a: S, b: c.X, cls: 'e3 r3' }, { a: A, b: c.X, cls: 'e3 g3' }]} />
      {k < 2 ? <><Arc3 o={c.X} a={A} b={S} label={dg(ang)} r={0.45} /><Right3 o={A} a={S} b={c.X} s={0.2} /></> : <><Arc3 o={S} a={B} b={C} label={dg(ang)} r={0.6} /><Right3 o={B} a={S} b={C} s={0.2} /></>}
      <Names pts={[[S, 'S'], [A, 'A'], [B, 'B'], [C, 'C'], [D, 'D']]} c={[0, 0, 0.6]} />
    </Space>
    <div className="fig-ctl"><Slider label={<><M t="SA" /> (cạnh đáy bằng 2)</>} v={h} set={setH} min={0.6} max={3.4} step={0.2} show={n2(h)} /></div>
    <p className="fig-eq ok"><span>Hình chiếu vuông góc của <M t={k === 0 ? 'SB' : 'SC'} /> lên mặt tô vàng là {c.base}, nên góc cần tìm là <M t={`${c.tex} \\approx ${dg(ang).replace(',', '{,}').replace('°', '^\\circ')}`} />.{k === 2 && <> Ở đây <M t="CB\perp(SAB)" /> nên <M t="B" /> là hình chiếu của <M t="C" />.</>}</span></p>
  </div>;
}

/** Quan sát: góc với mặt phẳng là góc nhỏ nhất. */
export function MinLab() {
  const [th, setTh] = useState(70);
  const S: P3 = [-0.8, -0.5, 1.7], H: P3 = [-0.8, -0.5, 0], Mp: P3 = [0.9, 0.4, 0];
  const t = (th * Math.PI) / 180, d: P3 = [Math.cos(t), Math.sin(t), 0];
  const hm = sub(Mp, H), base = Math.atan2(hm[1], hm[0]);
  const sm = sub(S, Mp), ang = angLines(sm, d);
  const lo = angLines(sub(S, Mp), hm), b2 = add(Mp, mul(d, 1.5)), b1 = sub(Mp, mul(d, 1.5));
  const on = Math.abs(t - base) < 0.03 || Math.abs(t - base - Math.PI) < 0.03;
  return <div className="fig nw">
    <Space c={[0, 0, 0.6]} k={74} H={340} aria="Góc nhỏ nhất">
      <Plane3 o={[0, 0, 0]} u={[2.6, 0, 0]} v={[0, 2, 0]} label="(P)" />
      <Line3 a={S} b={H} cls="e3 x3" dash />
      <Line3 a={H} b={Mp} cls="e3 g3" />
      <Line3 a={S} b={add(Mp, mul(sub(Mp, S), 0.3))} cls="e3 r3" />
      <Line3 a={b1} b={b2} cls="e3 a3" />
      <Arc3 o={Mp} a={sm[0] * d[0] + sm[1] * d[1] >= 0 ? b2 : b1} b={S} r={0.5} label={dg(ang)} />
      <Right3 o={H} a={S} b={Mp} s={0.18} />
      <Pt3 p={S} label="S" dx={-8} dy={-6} anchor="end" />
      <Pt3 p={H} label="H" dx={-10} dy={16} anchor="end" />
      <Pt3 p={Mp} label="M" cls="pt3 on" dx={8} dy={20} />
      <Pt3 p={b2} label="ℓ" r={0.1} dx={10} dy={0} />
    </Space>
    <div className="fig-ctl"><Slider label={<>Xoay đường <M t="\ell" /> quanh <M t="M" /></>} v={th} set={setTh} min={0} max={180} step={1} show={th + '°'} /></div>
    <p className={'fig-eq' + (on ? ' ok' : '')}><span>Góc giữa <M t="SM" /> và <M t="\ell" /> là {dg(ang)}. Góc giữa <M t="SM" /> và <M t="(P)" /> là {dg(lo)}, nhỏ nhất trong mọi góc như vậy, đạt khi <M t="\ell" /> trùng hình chiếu <M t="HM" />.</span></p>
  </div>;
}
