import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Space, Line3, Pt3, Poly3, Plane3, lerp, add, mul, type P3 } from '../../ui/Space';

type Sh = 'tam-giac' | 'vuong' | 'tron';
const SHAPES: Record<Sh, P3[]> = {
  'tam-giac': [[-0.9, -0.5, 0], [1.0, -0.3, 0], [0.1, 0.9, 0]],
  vuong: [[-0.75, -0.75, 0], [0.75, -0.75, 0], [0.75, 0.75, 0], [-0.75, 0.75, 0]],
  tron: Array.from({ length: 48 }, (_, i) => [0.85 * Math.cos((2 * Math.PI * i) / 48), 0.85 * Math.sin((2 * Math.PI * i) / 48), 0] as P3),
};
/** Hình phẳng đặt dựng đứng trong không gian, nghiêng một góc. */
function place(p: P3, tilt: number, h: number): P3 {
  const t = (tilt * Math.PI) / 180; // quay quanh trục x
  return [p[0], p[1] * Math.cos(t), h + p[1] * Math.sin(t)];
}

/** Khởi động và quan sát: bóng của một hình dưới ánh nắng. */
export function ShadowLab({ start = 'vuong' as Sh }) {
  const [sh, setSh] = useState<Sh>(start);
  const [az, setAz] = useState(30);
  const [el, setEl] = useState(55);
  const [tilt, setTilt] = useState(70);
  const h = 1.4;
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180;
  const l: P3 = [Math.cos(e) * Math.sin(a), Math.cos(e) * Math.cos(a), -Math.sin(e)]; // hướng tia nắng
  const proj = (p: P3): P3 => add(p, mul(l, -p[2] / l[2]));
  const pts = SHAPES[sh].map(p => place(p, tilt, h)), sha = pts.map(proj);
  const mA = sh === 'tron' ? null : lerp(pts[0], pts[1], 0.5), mS = mA && proj(mA);
  return <div className="fig nw">
    <div className="seg-tabs">{([['tam-giac', 'Tam giác'], ['vuong', 'Hình vuông'], ['tron', 'Hình tròn']] as [Sh, string][]).map(([k, t]) => <button key={k} type="button" className={sh === k ? 'on' : ''} onClick={() => setSh(k)}>{t}</button>)}</div>
    <Space c={[0.4, 0.6, 0.6]} k={70} H={370} aria="Bóng nắng của một hình phẳng">
      <Plane3 o={[0.4, 0.8, 0]} u={[2.6, 0, 0]} v={[0, 2.2, 0]} label="mặt đất" />
      <Poly3 pts={sha} cls="pl3b" />
      {(sh === 'tron' ? [0, 12, 24, 36] : pts.map((_, i) => i)).map(i => <Line3 key={i} a={pts[i]} b={sha[i]} cls="e3 x3" dash />)}
      <Poly3 pts={pts} cls="pl3" />
      {mA && mS && <><Line3 a={mA} b={mS} cls="e3 x3" dash /><Pt3 p={mA} cls="pt3 br" label="M" dx={0} dy={-10} anchor="middle" /><Pt3 p={mS} cls="pt3 br" label="M'" dx={6} dy={16} /></>}
      {sh !== 'tron' && pts.map((p, i) => <Pt3 key={'a' + i} p={p} r={3.4} label={'ABCD'[i]} dx={-12} dy={-6} anchor="end" />)}
      {sh !== 'tron' && sha.map((p, i) => <Pt3 key={'b' + i} p={p} r={3.4} label={'ABCD'[i] + "'"} dx={8} dy={14} />)}
    </Space>
    <div className="fig-ctl">
      <Slider label="Hướng nắng (phương chiếu)" v={az} set={setAz} min={-60} max={60} step={5} show={az + '°'} />
      <Slider label="Độ cao mặt trời" v={el} set={setEl} min={30} max={85} step={5} show={el + '°'} />
      <Slider label="Độ nghiêng của hình" v={tilt} set={setTilt} min={0} max={90} step={5} show={tilt + '°'} />
    </div>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Đổi hình, đổi hướng nắng rồi so hình với bóng. Bóng giữ lại được những gì của hình ban đầu, và cái gì thì bị méo đi?</p></Unsol>
    <Sol><p className="fig-eq ok"><span>{sh === 'tam-giac' ? 'Bóng của tam giác là một tam giác, có thể khác hẳn hình dạng ban đầu.' : sh === 'vuong' ? 'Bóng của hình vuông luôn là hình bình hành: cạnh song song vẫn song song. Trung điểm M của AB có bóng M\' là trung điểm của A\'B\'.' : 'Bóng của hình tròn là một hình elip.'}</span></p></Sol>
  </div>;
}

/** Thao tác: tỉ số độ dài trên một đường thẳng được giữ nguyên. */
export function RatioLab() {
  const [k, setK] = useState(0.35);
  const [az, setAz] = useState(25);
  const A: P3 = [-1.4, 0, 1.6], B: P3 = [1.3, 0.2, 0.7];
  const C = lerp(A, B, k);
  const a = (az * Math.PI) / 180, l: P3 = [Math.sin(a) * 0.5, 0.6, -0.8];
  const proj = (p: P3): P3 => add(p, mul(l, -p[2] / l[2]));
  const A2 = proj(A), B2 = proj(B), C2 = proj(C);
  const d = (p: P3, q: P3) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  const vn = (x: number) => x.toFixed(2).replace('.', ',');
  const tx = (x: number) => x.toFixed(2).replace('.', '{,}');
  return <div className="fig nw">
    <Space c={[0, 0.6, 0.7]} k={74} H={340} aria="Tỉ số trên một đường thẳng">
      <Plane3 o={[0, 1, 0]} u={[2.4, 0, 0]} v={[0, 1.9, 0]} label="(P)" />
      {[A, B, C].map((p, i) => <Line3 key={i} a={p} b={proj(p)} cls="e3 x3" dash />)}
      <Line3 a={A} b={B} cls="e3 r3" />
      <Line3 a={A2} b={B2} cls="e3 g3" />
      <Pt3 p={A} label="A" dx={-10} dy={-6} anchor="end" /><Pt3 p={B} label="B" dx={8} dy={-8} /><Pt3 p={C} label="C" cls="pt3 on" dx={4} dy={-12} />
      <Pt3 p={A2} label="A'" dx={-10} dy={14} anchor="end" /><Pt3 p={B2} label="B'" dx={8} dy={16} /><Pt3 p={C2} label="C'" cls="pt3 on" dx={4} dy={18} />
    </Space>
    <div className="fig-ctl">
      <Slider label={<>Vị trí <M t="C" /> trên <M t="AB" /></>} v={k} set={setK} min={0.1} max={0.9} step={0.05} show={vn(k)} />
      <Slider label="Phương chiếu" v={az} set={setAz} min={-60} max={60} step={5} show={az + '°'} />
    </div>
    <p className="fig-eq ok"><span><M t={`\\dfrac{AC}{AB} = ${tx(d(A, C) / d(A, B))}`} /> và <M t={`\\dfrac{A'C'}{A'B'} = ${tx(d(A2, C2) / d(A2, B2))}`} />. Độ dài thay đổi nhưng tỉ số giữ nguyên.</span></p>
  </div>;
}
