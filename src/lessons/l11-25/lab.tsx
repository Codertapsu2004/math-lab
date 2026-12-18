import { useState } from 'react';
import { Sol, Unsol, useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Space, Solid, Line3, Pt3, Poly3, Names, Arc3, Right3, angVec, add, sub, mul, mid, type P3 } from '../../ui/Space';

const dg = (x: number) => String(Math.round(x * 10) / 10).replace('.', ',') + '°';

/** Khởi động: mở cánh cửa. */
export function DoorLab() {
  const [al, setAl] = useState(70);
  const solved = useSolved();
  const a = (al * Math.PI) / 180, w = 1.7, hgt = 2.4;
  const wall: P3[] = [[0, 0, 0], [-2.2, 0, 0], [-2.2, 0, hgt], [0, 0, hgt]];
  const d: P3 = [-w * Math.cos(a), w * Math.sin(a), 0];
  const door: P3[] = [[0, 0, 0], d, add(d, [0, 0, hgt]), [0, 0, hgt]];
  const O: P3 = [0, 0, 1.1], X: P3 = [-1.3, 0, 1.1], Y: P3 = add(O, mul(d, 0.75));
  return <div className="fig nw">
    <Space c={[-0.7, 0.6, 1.2]} k={80} H={350} yaw={150} pitch={40} aria="Cánh cửa quay quanh bản lề">
      <Poly3 pts={wall} cls="pp3" />
      <Poly3 pts={door} cls="pl3" />
      <Line3 a={[0, 0, -0.1]} b={[0, 0, hgt + 0.2]} cls="e3" />
      {solved && <><Line3 a={O} b={X} cls="e3 r3" />
      <Line3 a={O} b={Y} cls="e3 g3" />
      {al > 0 && <Arc3 o={O} a={X} b={Y} r={0.5} label={al + '°'} />}
      <Right3 o={O} a={[0, 0, hgt]} b={X} s={0.18} />
      <Right3 o={O} a={[0, 0, hgt]} b={Y} s={0.18} /></>}
      <Pt3 p={[0, 0, hgt + 0.2]} label="bản lề" r={0.1} dx={8} dy={0} />
    </Space>
    <div className="fig-ctl"><Slider label="Góc mở cửa" v={al} set={setAl} min={0} max={180} step={5} show={al + '°'} /></div>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Cửa đang mở một góc bao nhiêu? Nếu cầm thước đo góc, em đặt thước ở đâu, theo hướng nào để đo cho đúng?</p></Unsol>
    <Sol><p className="fig-eq ok"><span>Từ một điểm trên bản lề, kẻ hai tia vuông góc với bản lề, một tia trên tường, một tia trên cánh cửa. Góc giữa hai tia là {al}°: đó là số đo của góc nhị diện tạo bởi tường và cánh cửa.</span></p></Sol>
  </div>;
}

const A: P3 = [-1, -1, 0], B: P3 = [1, -1, 0], C: P3 = [1, 1, 0], D: P3 = [-1, 1, 0], O: P3 = [0, 0, 0];
/** Thao tác: góc giữa mặt bên và mặt đáy. */
export function DihLab() {
  const [h, setH] = useState(1.6), [k, setK] = useState(0);
  const S: P3 = k === 0 ? [0, 0, h] : [-1, -1, h];
  const V = [S, A, B, C, D], F = [[1, 2, 3, 4], [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1]];
  const Mc = mid(C, D);
  const cs = [
    { face: [S, C, D], edge: [C, D], foot: Mc, base: O, tex: '\\widehat{SMO}', why: <>Tam giác <M t="SCD" /> cân nên <M t="SM\perp CD" />; <M t="OM\perp CD" />. Góc phẳng nhị diện là <M t="\widehat{SMO}" />.</> },
    { face: [S, B, C], edge: [B, C], foot: B, base: A, tex: '\\widehat{SBA}', why: <><M t="BC\perp(SAB)" /> nên <M t="SB\perp BC" />, và <M t="AB\perp BC" />. Góc phẳng nhị diện là <M t="\widehat{SBA}" />.</> },
    { face: [S, B, D], edge: [B, D], foot: O, base: A, tex: '\\widehat{SOA}', why: <><M t="BD\perp(SAC)" /> nên <M t="SO\perp BD" />, và <M t="AO\perp BD" />. Góc phẳng nhị diện là <M t="\widehat{SOA}" />.</> },
  ][k];
  const ang = angVec(sub(S, cs.foot), sub(cs.base, cs.foot));
  return <div className="fig nw">
    <Tabs items={[<>Chóp đều: <M t="(SCD)" /> và đáy</>, <><M t="SA\perp" /> đáy: <M t="(SBC)" /> và đáy</>, <><M t="SA\perp" /> đáy: <M t="(SBD)" /> và đáy</>]} k={k} set={setK} />
    <Space c={[0, 0, 0.7]} k={78} H={360} yaw={-60} aria="Góc nhị diện">
      <Poly3 pts={cs.face} cls="pl3" />
      <Solid V={V} F={F} shade={false} extra={[{ a: S, b: cs.foot, cls: 'e3 r3' }, { a: cs.base, b: cs.foot, cls: 'e3 g3' }, { a: S, b: k === 0 ? O : A, cls: 'e3 x3' }, ...(k === 2 ? [{ a: B, b: D, cls: 'e3' }] : [])]} />
      <Arc3 o={cs.foot} a={cs.base} b={S} r={0.42} label={dg(ang)} />
      {k !== 1 && <Right3 o={cs.foot} a={cs.base} b={cs.edge[1]} s={0.16} />}
      <Names pts={[[S, 'S'], [A, 'A'], [B, 'B'], [C, 'C'], [D, 'D']]} c={[0, 0, 0.5]} />
      {k === 0 && <Pt3 p={Mc} label="M" r={3.2} dx={6} dy={18} />}
      {k !== 1 && <Pt3 p={O} label="O" r={3.2} dx={-10} dy={16} anchor="end" />}
    </Space>
    <div className="fig-ctl"><Slider label={<>Chiều cao (cạnh đáy bằng 2)</>} v={h} set={setH} min={0.4} max={3.4} step={0.2} show={h.toFixed(1).replace('.', ',')} /></div>
    <p className="fig-eq ok"><span>{cs.why} Số đo: <M t={`${cs.tex} \\approx ${dg(ang).replace(',', '{,}').replace('°', '^\\circ')}`} />.</span></p>
  </div>;
}

/** Quan sát: mặt phẳng chứa đường vuông góc thì vuông góc. */
export function PerpLab() {
  const [th, setTh] = useState(30);
  const t = (th * Math.PI) / 180, u: P3 = [Math.cos(t), Math.sin(t), 0];
  const P: P3[] = [[2.4, 1.8, 0], [-2.4, 1.8, 0], [-2.4, -1.8, 0], [2.4, -1.8, 0]];
  const Q: P3[] = [mul(u, 1.9), mul(u, -1.9), add(mul(u, -1.9), [0, 0, 2.2]), add(mul(u, 1.9), [0, 0, 2.2])];
  const w: P3 = [-Math.sin(t), Math.cos(t), 0];
  return <div className="fig nw">
    <Space c={[0, 0, 0.7]} k={68} H={340} aria="Hai mặt phẳng vuông góc">
      <Poly3 pts={P} cls="pp3" />
      <Poly3 pts={Q} cls="pl3" />
      <Line3 a={[0, 0, -0.2]} b={[0, 0, 2.5]} cls="e3 r3" />
      <Line3 a={mul(u, -1.9)} b={mul(u, 1.9)} cls="e3 g3" />
      <Line3 a={[0, 0, 0]} b={mul(w, 1.4)} cls="e3 x3" />
      <Right3 o={[0, 0, 0]} a={[0, 0, 1]} b={u} s={0.22} />
      <Right3 o={[0, 0, 0]} a={[0, 0, 1]} b={w} s={0.22} />
      <Pt3 p={[0, 0, 2.5]} label="d" r={0.1} dx={8} dy={0} />
      <Pt3 p={P[3]} label="(P)" r={0.1} dx={-30} dy={-8} />
      <Pt3 p={Q[3]} label="(Q)" r={0.1} dx={8} dy={0} />
    </Space>
    <div className="fig-ctl"><Slider label={<>Xoay <M t="(Q)" /> quanh <M t="d" /></>} v={th} set={setTh} min={0} max={180} step={5} show={th + '°'} /></div>
    <p className="fig-eq ok"><span><M t="d\perp(P)" />. Mọi mặt phẳng <M t="(Q)" /> chứa <M t="d" /> đều vuông góc với <M t="(P)" />: góc phẳng tạo bởi <M t="d" /> và đường vuông góc với giao tuyến trong <M t="(P)" /> luôn là 90°.</span></p>
  </div>;
}
