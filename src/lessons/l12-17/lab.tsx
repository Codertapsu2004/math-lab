import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Space, Pt3, Axes3, Line3, Patch, Ring3, Ball, sub, len, type P3 } from '../../ui/Space';
import { nf, nt } from '../../ui/Fn';

const T = (p: P3) => `(${p.map(v => nt(v, 2)).join(';\\ ')})`;
const sq = (s: string, a: number) => (a === 0 ? `${s}^2` : `(${s} ${a < 0 ? '+' : '-'} ${nt(Math.abs(a), 2)})^2`);
/** Phương trình mặt cầu dạng (x - a)^2 + ... = R^2. */
export const eqS = (c: P3, R: number) => `${sq('x', c[0])} + ${sq('y', c[1])} + ${sq('z', c[2])} = ${nt(R * R, 2)}`;

/** Khởi động: quả bóng và những điểm cách tâm R. */
export function BallLab() {
  const [th, setTh] = useState(40), [ph, setPh] = useState(30);
  const R = 1.6, I: P3 = [0, 0, 0];
  const a = (th * Math.PI) / 180, b = (ph * Math.PI) / 180;
  const Mp: P3 = [R * Math.cos(b) * Math.cos(a), R * Math.cos(b) * Math.sin(a), R * Math.sin(b)];
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Bơm một quả bóng: mọi điểm trên vỏ bóng cách tâm <M t="I" /> cùng một khoảng <M t="R" />. Di chuyển điểm <M t="M" /> trên vỏ và xem <M t="IM" /> có đổi không.</p>
    <Space c={I} k={70} H={300} aria="Mặt cầu tâm I bán kính R">
      <Ball c={I} R={R} />
      <Line3 a={I} b={Mp} cls="e3 a3" />
      <Pt3 p={I} label="I" cls="pt3 br" dx={-10} anchor="end" />
      <Pt3 p={Mp} label="M" cls="pt3 on" dx={10} />
    </Space>
    <div className="fig-ctl">
      <Slider label="Kinh độ" v={th} set={setTh} min={0} max={355} step={5} show={th + '°'} />
      <Slider label="Vĩ độ" v={ph} set={setPh} min={-85} max={85} step={5} show={ph + '°'} />
    </div>
    <p className="fig-eq ok"><span><M t={`M${T(Mp)}`} />, <M t={`IM = ${nt(len(sub(Mp, I)), 2)} = R`} />.<Sol> Mặt cầu là tập hợp các điểm cách tâm một khoảng không đổi.</Sol></span></p>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Khoảng cách <M t="IM" /> không đổi. Vậy một điểm <M t="M(x;\ y;\ z)" /> phải thỏa điều kiện gì thì nằm trên vỏ bóng?</p></Unsol>
  </div>;
}

/** Thao tác: viết phương trình mặt cầu từ tâm và bán kính. */
export function EqLab() {
  const [a, setA] = useState(1), [b, setB] = useState(1), [c, setC] = useState(1), [R, setR] = useState(1.5);
  const I: P3 = [a, b, c], d = a * a + b * b + c * c - R * R;
  return <div className="fig nw">
    <Space c={[0.5, 0.5, 0.5]} k={50} H={320} aria="Mặt cầu trong hệ trục tọa độ">
      <Axes3 n={3} />
      <Ball c={I} R={R} />
      <Pt3 p={I} label="I" cls="pt3 br" dx={10} />
    </Space>
    <div className="fig-ctl">
      <Slider label={<M t="a" />} v={a} set={setA} min={-2} max={2} step={1} show={nf(a)} />
      <Slider label={<M t="b" />} v={b} set={setB} min={-2} max={2} step={1} show={nf(b)} />
      <Slider label={<M t="c" />} v={c} set={setC} min={-2} max={2} step={1} show={nf(c)} />
      <Slider label={<M t="R" />} v={R} set={setR} min={0.5} max={2.5} step={0.5} show={nf(R, 1)} />
    </div>
    <p className="fig-eq ok"><span>Tâm <M t={`I${T(I)}`} />, bán kính <M t={`R = ${nt(R, 1)}`} />: <M t={eqS(I, R)} />. Khai triển: <M t={`x^2 + y^2 + z^2 ${a ? `${a > 0 ? '-' : '+'} ${Math.abs(2 * a)}x` : ''} ${b ? `${b > 0 ? '-' : '+'} ${Math.abs(2 * b)}y` : ''} ${c ? `${c > 0 ? '-' : '+'} ${Math.abs(2 * c)}z` : ''} ${d === 0 ? '' : d > 0 ? `+ ${nt(d, 2)}` : `- ${nt(-d, 2)}`} = 0`} />.</span></p>
  </div>;
}

/** Quan sát: mặt cầu và mặt phẳng. */
export function CutLab() {
  const [h, setH] = useState(1), R = 1.6, I: P3 = [0, 0, 0];
  const r = h < R ? Math.sqrt(R * R - h * h) : 0;
  const st = h < R - 1e-9 ? 'cắt theo đường tròn' : h > R + 1e-9 ? 'không cắt' : 'tiếp xúc';
  return <div className="fig nw">
    <Space c={[0, 0, 0.3]} k={64} H={320} aria="Mặt phẳng cắt mặt cầu">
      <Ball c={I} R={R} />
      <Patch p={[0, 0, h]} n={[0, 0, 1]} s={2} cls="pp3b" />
      {r > 0 && <Ring3 c={[0, 0, h]} n={[0, 0, 1]} r={r} cls="e3 a3" />}
      <Line3 a={I} b={[0, 0, h]} cls="e3 hid" />
      {r > 0 && <Line3 a={[0, 0, h]} b={[r, 0, h]} cls="e3 g3" />}
      <Pt3 p={I} label="I" cls="pt3 br" dx={-10} anchor="end" />
      <Pt3 p={[0, 0, h]} label="H" cls="pt3 on" dx={-10} anchor="end" />
    </Space>
    <div className="fig-ctl"><Slider label={<>Khoảng cách <M t="d = IH" /></>} v={h} set={setH} min={0} max={2.2} step={0.1} show={nf(h, 1)} /></div>
    <p className={'fig-eq' + (st === 'tiếp xúc' ? ' ok' : '')}><span><M t={`R = 1{,}6`} />, <M t={`d = ${nt(h, 1)}`} />: mặt phẳng {st}{r > 0 && <>, bán kính đường tròn <M t={`r = \\sqrt{R^2 - d^2} \\approx ${nt(r, 2)}`} /></>}.</span></p>
  </div>;
}

const TOWERS: { t: string; I: P3; R: number; P: P3 }[] = [
  { t: 'Flycam 1', I: [0, 0, 0], R: 2, P: [1, 1, 1] },
  { t: 'Flycam 2', I: [0, 0, 0], R: 2, P: [1.5, 1, 1] },
  { t: 'Flycam 3', I: [0, 0, 0], R: 2, P: [1, 1, 1.4] },
];
/** Ứng dụng: vùng phủ sóng của bộ phát. */
export function SignalLab() {
  const [k, setK] = useState(0), C = TOWERS[k], d = len(sub(C.P, C.I)), ok = d <= C.R;
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Bộ phát đặt ở <M t="I(0;\ 0;\ 0)" /> phủ sóng trong bán kính 2 km. Vùng phủ sóng là khối cầu <M t="x^2 + y^2 + z^2 \le 4" />. Chiếc flycam nào còn bắt được sóng?</p>
    <Tabs items={TOWERS.map(x => x.t)} k={k} set={setK} />
    <Space c={[0, 0, 0]} k={62} H={300} aria="Vùng phủ sóng hình cầu">
      <Ball c={C.I} R={C.R} />
      <Line3 a={C.I} b={C.P} cls={'e3 ' + (ok ? 'g3' : 'r3')} />
      <Pt3 p={C.I} label="I" cls="pt3 br" dx={-10} anchor="end" />
      <Pt3 p={C.P} label="F" cls={'pt3 ' + (ok ? 'on' : 'br')} dx={10} />
    </Space>
    <p className={'fig-eq' + (ok ? ' ok' : '')}><span><M t={`F${T(C.P)}`} />, <M t={`IF^2 = ${nt(d * d, 2)}`} /> {ok ? <M t="\le 4" /> : <M t="> 4" />}: {ok ? 'trong vùng phủ sóng.' : 'ngoài vùng phủ sóng, mất tín hiệu.'}</span></p>
  </div>;
}

