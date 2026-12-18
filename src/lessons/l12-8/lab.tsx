import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Space, Pt3, Vec3, Axes3, Arc3, Poly3, Line3, add, mul, dot, cross, len, angVec, type P3 } from '../../ui/Space';
import { nf, nt } from '../../ui/Fn';

const T = (p: P3, k = 2) => `(${p.map(v => nt(v, k)).join(';\\ ')})`;
const O: P3 = [0, 0, 0];

/** Khởi động: hai sợi dây kéo một kiện hàng. */
export function PullLab() {
  const [bx, setBx] = useState(-1), [bz, setBz] = useState(2);
  const a: P3 = [3, 1, 1], b: P3 = [bx, 2, bz], s = add(a, b);
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Hai cần cẩu kéo một kiện hàng bằng hai lực <M t="\vec a" /> và <M t="\vec b" />. Hợp lực tính thế nào khi chỉ biết tọa độ của từng lực?</p>
    <Space c={[1, 1.4, 1.4]} k={46} H={330} aria="Hợp lực của hai lực trong không gian">
      <Axes3 n={4} ticks={false} neg={0} />
      <Line3 a={a} b={s} cls="e3 hid" /><Line3 a={b} b={s} cls="e3 hid" />
      <Vec3 a={O} b={a} cls="r3" label="a" />
      <Vec3 a={O} b={b} cls="g3" label="b" />
      <Vec3 a={O} b={s} cls="a3" label="a + b" />
      <Pt3 p={O} cls="pt3 on" />
    </Space>
    <div className="fig-ctl">
      <Slider label={<>hoành độ của <M t="\vec b" /></>} v={bx} set={setBx} min={-3} max={3} step={1} show={nf(bx)} />
      <Slider label={<>cao độ của <M t="\vec b" /></>} v={bz} set={setBz} min={-1} max={3} step={1} show={nf(bz)} />
    </div>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Vectơ cam là hợp lực. Biết <M t={`\\vec a = ${T(a)}`} /> và <M t={`\\vec b = ${T(b)}`} />, tọa độ của hợp lực là gì?</p></Unsol>
    <Sol><p className="fig-eq ok"><span><M t={`\\vec a + \\vec b = ${T(a)} + ${T(b)} = ${T(s)}`} />. Cộng từng tọa độ một.</span></p></Sol>
  </div>;
}

/** Thao tác: tích vô hướng và góc. */
export function DotLab() {
  const [x, setX] = useState(1), [y, setY] = useState(2), [z, setZ] = useState(1);
  const a: P3 = [2, 0, 1], b: P3 = [x, y, z], d = dot(a, b), L = len(b), ang = L ? angVec(a, b) : 0, perp = Math.abs(d) < 1e-9;
  return <div className="fig nw">
    <Space c={[0.8, 0.8, 1]} k={58} H={330} aria="Tích vô hướng và góc giữa hai vectơ">
      <Axes3 n={3} ticks={false} neg={0} />
      <Vec3 a={O} b={a} cls="r3" label="a" />
      {L > 0 && <Vec3 a={O} b={b} cls="g3" label="b" />}
      {L > 0 && <Arc3 o={O} a={a} b={b} r={0.6} label={<>{Math.round(ang)}°</>} />}
    </Space>
    <div className="fig-ctl">
      <Slider label={<M t="x" />} v={x} set={setX} min={-3} max={3} step={1} show={nf(x)} />
      <Slider label={<M t="y" />} v={y} set={setY} min={-3} max={3} step={1} show={nf(y)} />
      <Slider label={<M t="z" />} v={z} set={setZ} min={-3} max={3} step={1} show={nf(z)} />
    </div>
    <p className={'fig-eq ' + (perp ? 'ok' : '')}><span><M t={`\\vec a = (2;\\ 0;\\ 1),\\ \\vec b = ${T(b)}`} />. <M t={`\\vec a\\cdot\\vec b = 2\\cdot${nt(x)} + 0\\cdot${nt(y)} + 1\\cdot${nt(z)} = ${nt(d)}`} />{L > 0 && <>, <M t={`\\cos(\\vec a, \\vec b) = \\dfrac{${nt(d)}}{\\sqrt5\\cdot${nt(L, 2)}} \\approx ${nt(d / (Math.sqrt(5) * L), 2)}`} /></>}.{perp && <> Tích bằng 0: hai vectơ vuông góc.</>}</span></p>
  </div>;
}

const PAIRS: [P3, P3][] = [[[2, 0, 0], [0, 2, 0]], [[2, 0, 0], [1, 2, 0]], [[2, 1, 0], [0, 1, 2]], [[1, 2, 2], [2, 1, -2]]];
/** Quan sát: tích có hướng. */
export function CrossLab() {
  const [k, setK] = useState(0), [a, b] = PAIRS[k], n = cross(a, b), area = len(n);
  const nn = mul(n, Math.min(1, 2.6 / (area || 1)));
  return <div className="fig nw">
    <Tabs items={['Cặp 1', 'Cặp 2', 'Cặp 3', 'Cặp 4']} k={k} set={setK} />
    <Space c={[0.8, 0.8, 0.8]} k={52} H={340} aria="Tích có hướng vuông góc với cả hai vectơ">
      <Axes3 n={3} ticks={false} neg={0} />
      <Poly3 pts={[O, a, add(a, b), b]} cls="pp3" />
      <Vec3 a={O} b={a} cls="r3" label="a" />
      <Vec3 a={O} b={b} cls="g3" label="b" />
      <Vec3 a={O} b={nn} cls="p3" label="[a, b]" />
    </Space>
    <p className="fig-eq ok"><span><M t={`[\\vec a, \\vec b] = ${T(n)}`} />. Vectơ tím vuông góc với cả <M t="\vec a" /> và <M t="\vec b" /> (tích vô hướng bằng <M t={`${nt(dot(n, a))}`} /> và <M t={`${nt(dot(n, b))}`} />), độ dài <M t={`${nt(area, 2)}`} /> bằng diện tích hình bình hành tô màu.</span></p>
  </div>;
}

/** Ứng dụng: công của lực kéo vali. */
export function WorkLab() {
  const [deg, setDeg] = useState(30), [F, setF] = useState(40);
  const r = (deg * Math.PI) / 180, f: P3 = [F * Math.cos(r), 0, F * Math.sin(r)], d: P3 = [20, 0, 0], W = dot(f, d);
  const s = 1 / 18;
  return <div className="fig nw">
    <Space c={[1.2, 0, 0.8]} k={60} H={260} yaw={-90} pitch={4} rotate={false} aria="Lực kéo vali và quãng đường">
      <Line3 a={[-0.4, 0, 0]} b={[3.4, 0, 0]} cls="e3" />
      <Poly3 pts={[[-0.2, -0.2, 0], [0.4, -0.2, 0], [0.4, -0.2, 0.8], [-0.2, -0.2, 0.8]]} cls="pp3b" />
      <Vec3 a={[0.1, 0, 0.8]} b={add([0.1, 0, 0.8], mul(f, s))} cls="r3" label="F" />
      <Vec3 a={[0.1, 0, -0.15]} b={[3.1, 0, -0.15]} cls="g3" label="d" dy={18} />
    </Space>
    <div className="fig-ctl">
      <Slider label="Góc kéo" v={deg} set={setDeg} min={0} max={80} step={5} show={deg + '°'} />
      <Slider label="Lực" v={F} set={setF} min={10} max={60} step={5} show={F + ' N'} />
    </div>
    <p className="fig-eq ok"><span>Kéo vali đi 20 m: <M t={`A = \\vec F\\cdot\\vec d = ${nt(f[0], 1)}\\cdot 20 + ${nt(f[2], 1)}\\cdot 0 \\approx ${nt(W, 0)}\\ \\text{J}`} />. Phần lực hướng lên không sinh công.</span></p>
  </div>;
}

