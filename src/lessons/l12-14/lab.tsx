import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Space, Pt3, Vec3, Axes3, Poly3, Line3, Patch, Right3, add, sub, mul, dot, cross, len, type P3 } from '../../ui/Space';
import { nf, nt } from '../../ui/Fn';

const O: P3 = [0, 0, 0];
const sg = (v: number, s: string) => (v === 0 ? '' : `${v < 0 ? ' - ' : ' + '}${Math.abs(v) === 1 ? '' : nt(Math.abs(v))}${s}`);
/** Viết ax + by + cz + d = 0 gọn. */
export const eqP = (n: P3, d: number) => {
  const s = (sg(n[0], 'x') + sg(n[1], 'y') + sg(n[2], 'z')).replace(/^ \+ /, '').replace(/^ - /, '-');
  return `${s}${d === 0 ? '' : d < 0 ? ` - ${nt(-d)}` : ` + ${nt(d)}`} = 0`;
};

/** Khởi động: cây bút dựng đứng trên mặt bàn. */
export function PenLab() {
  const [tilt, setTilt] = useState(20);
  const r = (tilt * Math.PI) / 180, n: P3 = [Math.sin(r), 0, Math.cos(r)], M0: P3 = [0, 0, 0.6];
  const X: P3 = add(M0, mul([Math.cos(r), 0, -Math.sin(r)], 1.6)), Y: P3 = add(M0, [0, 1.4, 0]);
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Dựng một cây bút vuông góc với mặt bàn tại điểm <M t="M_0" />. Nghiêng bút đi, mặt bàn phải nghiêng theo.<Sol> Chỉ cần một điểm và một hướng vuông góc là xác định được mặt phẳng.</Sol><Unsol> Vậy cần biết những gì để xác định đúng một mặt phẳng, và viết nó ra bằng tọa độ thế nào?</Unsol></p>
    <Space c={[0, 0.2, 1]} k={70} H={320} aria="Mặt phẳng và vectơ pháp tuyến">
      <Patch p={M0} n={n} s={1.8} />
      <Vec3 a={M0} b={add(M0, mul(n, 1.8))} cls="p3" label="n" />
      <Line3 a={M0} b={X} cls="e3 a3" /><Line3 a={M0} b={Y} cls="e3 g3" />
      <Right3 o={M0} a={add(M0, n)} b={X} />
      <Pt3 p={M0} label={<>M<tspan baselineShift="sub" fontSize="70%">0</tspan></>} cls="pt3 on" dx={-12} dy={18} anchor="end" />
    </Space>
    <div className="fig-ctl"><Slider label="Độ nghiêng của bút" v={tilt} set={setTilt} min={0} max={60} step={5} show={tilt + '°'} /></div>
    <Sol><p className="fig-eq ok"><span>Vectơ <M t="\vec n" /> theo hướng cây bút gọi là vectơ pháp tuyến. Mọi đường kẻ trên mặt bàn qua <M t="M_0" /> đều vuông góc với <M t="\vec n" />.</span></p></Sol>
  </div>;
}

/** Thao tác: lập phương trình từ điểm và pháp tuyến. */
export function PlaneLab() {
  const [a, setA] = useState(1), [b, setB] = useState(2), [c, setC] = useState(2), [z0, setZ0] = useState(1);
  const n: P3 = [a, b, c], M0: P3 = [1, 1, z0], d = -dot(n, M0), ok = len(n) > 0;
  return <div className="fig nw">
    <Space c={[0.6, 0.6, 0.6]} k={44} H={330} aria="Mặt phẳng qua một điểm với pháp tuyến cho trước">
      <Axes3 n={3} />
      {ok && <Patch p={M0} n={n} s={2.2} />}
      {ok && <Vec3 a={M0} b={add(M0, mul(n, 1.6 / len(n)))} cls="p3" label="n" />}
      <Pt3 p={M0} label="M₀" cls="pt3 on" dx={10} dy={16} />
    </Space>
    <div className="fig-ctl">
      <Slider label={<M t="a" />} v={a} set={setA} min={-3} max={3} step={1} show={nf(a)} />
      <Slider label={<M t="b" />} v={b} set={setB} min={-3} max={3} step={1} show={nf(b)} />
      <Slider label={<M t="c" />} v={c} set={setC} min={-3} max={3} step={1} show={nf(c)} />
      <Slider label={<>Cao độ của <M t="M_0" /></>} v={z0} set={setZ0} min={-1} max={3} step={1} show={nf(z0)} />
    </div>
    {ok ? <p className="fig-eq ok"><span>Qua <M t={`M_0(1;\\ 1;\\ ${nt(z0)})`} />, pháp tuyến <M t={`\\vec n = (${nt(a)};\\ ${nt(b)};\\ ${nt(c)})`} />: <M t={`${nt(a)}(x - 1) + ${nt(b)}(y - 1) + ${nt(c)}(z - ${nt(z0)}) = 0`} />, tức <M t={eqP(n, d)} />.</span></p>
      : <p className="fig-eq"><span>Vectơ pháp tuyến phải khác <M t="\vec 0" />.</span></p>}
  </div>;
}

/** Quan sát: phương trình đoạn chắn và khoảng cách. */
export function InterLab() {
  const [k, setK] = useState(0), [p, setP] = useState(2), [q, setQ] = useState(3), [r, setR] = useState(2);
  const A: P3 = [p, 0, 0], B: P3 = [0, q, 0], Cc: P3 = [0, 0, r];
  const n: P3 = [q * r, p * r, p * q], d = -p * q * r;
  const Mp: P3 = [2, 2, 2], dist = Math.abs(dot(n, Mp) + d) / len(n), H = sub(Mp, mul(n, (dot(n, Mp) + d) / dot(n, n)));
  return <div className="fig nw">
    <Tabs items={['Đoạn chắn', 'Khoảng cách từ một điểm']} k={k} set={setK} />
    <Space c={[1, 1, 1]} k={46} H={330} aria="Mặt phẳng cắt ba trục">
      <Axes3 n={3.6} ticks={false} />
      <Poly3 pts={[A, B, Cc]} cls="pp3" />
      <Pt3 p={A} label={`(${nf(p)}; 0; 0)`} cls="pt3 br" dx={-4} dy={18} anchor="end" />
      <Pt3 p={B} label={`(0; ${nf(q)}; 0)`} cls="pt3 ok" dx={6} dy={18} />
      <Pt3 p={Cc} label={`(0; 0; ${nf(r)})`} cls="pt3 on" dx={10} />
      {k === 1 && <><Line3 a={Mp} b={H} cls="e3 a3" /><Pt3 p={Mp} label="M" cls="pt3 on" dx={10} /><Pt3 p={H} label="H" cls="pt3" dx={10} dy={14} /></>}
    </Space>
    <div className="fig-ctl">
      <Slider label="Cắt Ox tại" v={p} set={setP} min={1} max={4} step={1} show={nf(p)} />
      <Slider label="Cắt Oy tại" v={q} set={setQ} min={1} max={4} step={1} show={nf(q)} />
      <Slider label="Cắt Oz tại" v={r} set={setR} min={1} max={4} step={1} show={nf(r)} />
    </div>
    <p className="fig-eq ok"><span>{k === 0
      ? <><M t={`\\dfrac{x}{${p}} + \\dfrac{y}{${q}} + \\dfrac{z}{${r}} = 1`} />, nhân lên được <M t={eqP(n, d)} />.</>
      : <><M t={`d(M, (P)) = \\dfrac{|${nt(n[0])}\\cdot 2 + ${nt(n[1])}\\cdot 2 + ${nt(n[2])}\\cdot 2 - ${nt(-d)}|}{\\sqrt{${n[0] ** 2} + ${n[1] ** 2} + ${n[2] ** 2}}} \\approx ${nt(dist, 3)}`} /> với <M t="M(2;\ 2;\ 2)" />, bằng độ dài đoạn <M t="MH" />.</>}</span></p>
  </div>;
}

const ROOF: { t: string; A: P3; B: P3; C: P3 }[] = [
  { t: 'Mái dốc', A: [0, 0, 2], B: [3, 0, 2], C: [0, 2, 3] },
  { t: 'Tấm pin mặt trời', A: [1, 0, 0], B: [0, 2, 0], C: [0, 0, 2] },
  { t: 'Dốc trượt', A: [0, 0, 3], B: [2, 0, 1], C: [0, 3, 1] },
];
/** Ứng dụng: mặt phẳng qua ba điểm. */
export function RoofLab() {
  const [k, setK] = useState(0), { A, B, C: Cc } = ROOF[k];
  const AB = sub(B, A), AC = sub(Cc, A), n = cross(AB, AC), d = -dot(n, A), G = mul(add(add(A, B), Cc), 1 / 3);
  return <div className="fig nw">
    <Tabs items={ROOF.map(r => r.t)} k={k} set={setK} />
    <Space c={[1, 1, 1.2]} k={48} H={320} aria="Mặt phẳng qua ba điểm">
      <Axes3 n={3} ticks={false} />
      <Poly3 pts={[A, B, Cc]} cls="pp3b" />
      <Vec3 a={G} b={add(G, mul(n, 1.4 / len(n)))} cls="p3" label="n" />
      <Pt3 p={A} label="A" cls="pt3 on" dx={-10} anchor="end" /><Pt3 p={B} label="B" cls="pt3 on" dx={10} /><Pt3 p={Cc} label="C" cls="pt3 on" dx={10} />
    </Space>
    <p className="fig-eq ok"><span>Kĩ sư đo ba điểm góc: <M t={`A${'(' + A.join(';\\ ') + ')'}, B${'(' + B.join(';\\ ') + ')'}, C${'(' + Cc.join(';\\ ') + ')'}`} />. Pháp tuyến <M t={`[\\overrightarrow{AB}, \\overrightarrow{AC}] = (${n.join(';\\ ')})`} />, phương trình <M t={eqP(n, d)} />. Từ đó tính được góc nghiêng và hướng đón nắng.</span></p>
  </div>;
}
