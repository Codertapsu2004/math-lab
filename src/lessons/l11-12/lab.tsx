import { useState } from 'react';
import { Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Space, Solid, Line3, Pt3, Poly3, Plane3, Names, hitPlane, section, edgesOf, lerp, sub, cross, type P3 } from '../../ui/Space';

/** Khởi động: cây bút và mặt bàn. */
export function LinePlane() {
  const [h, setH] = useState(0.9);
  const [tilt, setTilt] = useState(0);
  const t = (tilt * Math.PI) / 180;
  const P0: P3 = [0, 0.2, h], dir: P3 = [Math.cos(t), 0, Math.sin(t)];
  const d1: P3 = [P0[0] - 2.2 * dir[0], P0[1], P0[2] - 2.2 * dir[2]], d2: P3 = [P0[0] + 2.2 * dir[0], P0[1], P0[2] + 2.2 * dir[2]];
  const inside = Math.abs(h) < 1e-6 && tilt === 0, par = tilt === 0 && !inside;
  const X = !inside && !par ? hitPlane(d1, d2, [0, 0, 0], [0, 0, 1]) : null;
  const state = inside ? 'd nằm trong (P): mọi điểm của d đều thuộc mặt bàn.' : par ? 'd song song với (P): d và (P) không có điểm chung.' : 'd cắt (P) tại đúng một điểm.';
  return <div className="fig nw">
    <Space c={[0, 0, 0.5]} k={68} H={340} aria="Đường thẳng và mặt phẳng">
      <Plane3 o={[0, 0, 0]} u={[2.7, 0, 0]} v={[0, 1.8, 0]} label="(P)" />
      <Line3 a={d1} b={d2} cls="e3 a3" />
      {!inside && <Line3 a={P0} b={[P0[0], P0[1], 0]} cls="e3 x3" dash />}
      {X && <Pt3 p={X.p} cls="pt3 ok" label="I" r={5} dx={8} dy={18} />}
      <Pt3 p={d2} label="d" cls="pt3" r={0.1} dx={8} dy={-6} />
    </Space>
    <div className="fig-ctl">
      <Slider label={<>Độ cao của <M t="d" /></>} v={h} set={setH} min={0} max={1.4} step={0.1} show={h.toFixed(1).replace('.', ',')} />
      <Slider label={<>Độ nghiêng của <M t="d" /></>} v={tilt} set={setTilt} min={-40} max={40} step={5} show={tilt + '°'} />
    </div>
    <p className={'fig-eq ' + (par ? 'ok' : '')}><span>{state}</span></p>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Đường thẳng và mặt phẳng có tất cả mấy vị trí? Không kéo dài được mãi, làm sao biết chắc d song song với (P)?</p></Unsol>
  </div>;
}

/** Quan sát: xoay mặt phẳng (Q) quanh d, giao tuyến với (P) luôn song song với d. */
export function TraceLab() {
  const [th, setTh] = useState(25);
  const z = 1.3, t = (th * Math.PI) / 180, y = -z * Math.tan(t);
  const d1: P3 = [-2, 0, z], d2: P3 = [2, 0, z], a1: P3 = [-2, y, 0], a2: P3 = [2, y, 0];
  return <div className="fig nw">
    <Space c={[0, 0, 0.6]} k={66} H={340} aria="Mặt phẳng quay quanh đường thẳng song song">
      <Plane3 o={[0, 0, 0]} u={[2.6, 0, 0]} v={[0, 2, 0]} label="(P)" />
      <Poly3 pts={[d1, d2, a2, a1]} cls="pl3" />
      <Line3 a={lerp(d1, d2, -0.1)} b={lerp(d1, d2, 1.1)} cls="e3 r3" />
      <Line3 a={lerp(a1, a2, -0.1)} b={lerp(a1, a2, 1.1)} cls="e3 g3" />
      <Pt3 p={d2} label="d" cls="pt3" r={0.1} dx={14} dy={0} />
      <Pt3 p={a2} label="a" cls="pt3" r={0.1} dx={14} dy={6} />
      <Pt3 p={lerp(d1, a1, 0.5)} label="(Q)" cls="pt3" r={0.1} dx={-10} dy={0} anchor="end" />
    </Space>
    <div className="fig-ctl"><Slider label={<>Góc quay của <M t="(Q)" /> quanh <M t="d" /></>} v={th} set={setTh} min={-55} max={55} step={5} show={th + '°'} /></div>
    <p className="fig-eq ok"><span><M t="d\parallel(P)" />. Mặt phẳng <M t="(Q)" /> chứa <M t="d" /> quay tới đâu thì giao tuyến <M t="a = (Q)\cap(P)" /> vẫn song song với <M t="d" />.</span></p>
  </div>;
}

const A: P3 = [-1.4, -0.9, 0], B: P3 = [1.5, -0.8, 0], Cc: P3 = [0.2, 1.3, 0], D: P3 = [-0.1, -0.1, 2.4];
const TV = [A, B, Cc, D], TF = [[0, 1, 2], [0, 1, 3], [1, 2, 3], [2, 0, 3]], TE = edgesOf(TF);

/** Thao tác: thiết diện của tứ diện với mặt phẳng qua M song song với AC và BD. */
export function CutLab() {
  const [t, setT] = useState(0.4);
  const Mp = lerp(A, B, t), n = cross(sub(Cc, A), sub(D, B));
  const poly = section(TV, TE, Mp, n);
  return <div className="fig nw">
    <Space c={[0, 0, 0.9]} k={84} H={370} yaw={-28} pitch={20} aria="Thiết diện của tứ diện">
      <Poly3 pts={poly} cls="pl3" />
      <Solid V={TV} F={TF} shade={false} />
      <Names pts={[[A, 'A'], [B, 'B'], [Cc, 'C'], [D, 'D']]} c={[0, 0, 0.8]} />
      {poly.map((p, i) => <Pt3 key={i} p={p} cls={'pt3' + (i === 0 ? ' br' : '')} r={3.6} />)}
      <Pt3 p={Mp} label="M" cls="pt3 br" from={[0, 0, 1.2]} />
    </Space>
    <div className="fig-ctl"><Slider label={<>Tỉ số <M t="AM : AB" /></>} v={t} set={setT} min={0.1} max={0.9} step={0.05} show={t.toFixed(2).replace('.', ',')} /></div>
    <p className="fig-eq ok"><span>Mặt phẳng qua <M t="M" />, song song với <M t="AC" /> và <M t="BD" />, cắt tứ diện theo một hình bình hành: hai cạnh song song với <M t="AC" />, hai cạnh song song với <M t="BD" />.</span></p>
  </div>;
}
