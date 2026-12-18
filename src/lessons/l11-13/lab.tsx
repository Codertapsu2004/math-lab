import { useState } from 'react';
import { Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Space, Solid, Line3, Pt3, Plane3, Names, lerp, add, type P3 } from '../../ui/Space';

const vn = (x: number, d = 2) => x.toFixed(d).replace('.', ',');
const tx = (x: number) => x.toFixed(2).replace('.', '{,}');

/** Khởi động: kệ sách nhiều tầng, các tầng song song. */
export function Shelf() {
  const [n, setN] = useState(3);
  const [tilt, setTilt] = useState(0);
  const H = 2.4, t = (tilt * Math.PI) / 180;
  const zs = Array.from({ length: n }, (_, i) => (H * i) / (n - 1));
  const z = (i: number, y: number) => zs[i] + (i === 1 ? Math.tan(t) * y : 0);
  const ok = tilt === 0;
  return <div className="fig nw">
    <Space c={[0, 0, 1.2]} k={70} H={360} aria="Kệ sách">
      {[[-1.4, -0.7], [1.4, -0.7], [1.4, 0.7], [-1.4, 0.7]].map(([x, y], i) => <Line3 key={i} a={[x, y, 0]} b={[x, y, H]} cls="e3 x3" />)}
      {zs.map((_, i) => <Plane3 key={'p' + i} o={[0, 0, z(i, 0)]} u={[1.4, 0, 0]} v={[0, 0.7, i === 1 ? 0.7 * Math.tan(t) : 0]} cls={i === 1 && !ok ? 'pp3b' : 'pp3'} />)}
    </Space>
    <div className="fig-ctl">
      <Slider label="Số tầng" v={n} set={setN} min={3} max={5} step={1} />
      <Slider label="Độ nghiêng tầng thứ hai" v={tilt} set={setTilt} min={-20} max={20} step={5} show={tilt + '°'} />
    </div>
    <p className={'fig-eq ' + (ok ? 'ok' : 'no')}><span>{ok ? 'Các tầng kệ song song: không có điểm chung, khoảng cách giữa hai tầng như nhau ở mọi chỗ.' : 'Tầng thứ hai bị nghiêng: nếu kéo rộng ra, nó sẽ cắt tầng dưới hoặc tầng trên. Sách sẽ trượt.'}</span></p>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Người thợ chỉ có thước, làm sao kiểm tra được hai tầng kệ song song mà không cần kéo rộng chúng ra mãi?</p></Unsol>
  </div>;
}

/** Quan sát: định lí Thalès trong không gian. */
export function ThalesLab() {
  const [h, setH] = useState(0.9);
  const [skew, setSkew] = useState(true);
  const z1 = 0, z2 = h, z3 = 2.4;
  const A: P3 = [-1.6, -0.6, z1], C: P3 = [-0.6, 0.5, z3];
  const A2: P3 = [0.7, -0.4, z1], C2: P3 = skew ? [1.8, -1.0, z3] : add(A2, [1.0, 1.1, 2.4]);
  const at = (P: P3, Q: P3, z: number) => lerp(P, Q, (z - P[2]) / (Q[2] - P[2]));
  const B = at(A, C, z2), B2 = at(A2, C2, z2);
  const r = (z2 - z1) / (z3 - z2);
  const d = (P: P3, Q: P3) => Math.hypot(P[0] - Q[0], P[1] - Q[1], P[2] - Q[2]);
  return <div className="fig nw">
    <Space c={[0, 0, 1.2]} k={66} H={400} pitch={18} aria="Định lí Thalès trong không gian">
      {[z1, z2, z3].map((z, i) => <Plane3 key={i} o={[0, 0, z]} u={[2.6, 0, 0]} v={[0, 1, 0]} />)}
      {[z1, z2, z3].map((z, i) => <Pt3 key={'l' + i} p={[-2.6, -1, z]} r={0.1} label={['(P)', '(Q)', '(R)'][i]} dx={-6} dy={6} anchor="end" />)}
      <Line3 a={lerp(A, C, -0.12)} b={lerp(A, C, 1.12)} cls="e3 r3" />
      <Line3 a={lerp(A2, C2, -0.12)} b={lerp(A2, C2, 1.12)} cls="e3 a3" />
      <Names pts={[[A, 'A'], [B, 'B'], [C, 'C']]} c={[1.5, 0, 1.2]} cls="pt3 br" />
      <Names pts={[[A2, "A'"], [B2, "B'"], [C2, "C'"]]} c={[-1.5, 0, 1.2]} cls="pt3 on" />
    </Space>
    <div className="fig-ctl">
      <Slider label={<>Độ cao của mặt <M t="(Q)" /></>} v={h} set={setH} min={0.3} max={2.1} step={0.1} show={vn(h, 1)} />
    </div>
    <div className="fig-btns"><Toggle on={skew} set={setSkew}>Hai cát tuyến chéo nhau</Toggle></div>
    <p className="fig-eq ok"><span><M t={`\\dfrac{AB}{BC} = \\dfrac{${tx(d(A, B))}}{${tx(d(B, C))}} = ${tx(r)}`} />, còn <M t={`\\dfrac{A'B'}{B'C'} = \\dfrac{${tx(d(A2, B2))}}{${tx(d(B2, C2))}} = ${tx(r)}`} />. Hai tỉ số luôn bằng nhau.</span></p>
  </div>;
}

type Kind = 'lt3' | 'lt5' | 'hop';
/** Thao tác: lăng trụ và hình hộp. */
export function PrismLab() {
  const [kind, setKind] = useState<Kind>('lt3');
  const [lean, setLean] = useState(0.6);
  const n = kind === 'lt3' ? 3 : kind === 'lt5' ? 5 : 4;
  const base: P3[] = kind === 'hop' ? [[-1.3, -0.9, 0], [1.1, -0.9, 0], [1.5, 0.9, 0], [-0.9, 0.9, 0]]
    : Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 - Math.PI / n + (2 * Math.PI * i) / n; return [1.4 * Math.cos(a), 1.2 * Math.sin(a), 0] as P3; });
  const sh: P3 = [lean, 0.3 * lean, 2];
  const V = [...base, ...base.map(p => add(p, sh))];
  const F = [base.map((_, i) => i), base.map((_, i) => i + n), ...base.map((_, i) => [i, (i + 1) % n, ((i + 1) % n) + n, i + n])];
  const names = 'ABCDE'.slice(0, n).split('');
  return <div className="fig nw">
    <div className="seg-tabs">{([['lt3', 'Lăng trụ tam giác'], ['lt5', 'Lăng trụ ngũ giác'], ['hop', 'Hình hộp']] as [Kind, string][]).map(([k, t]) => <button key={k} type="button" className={kind === k ? 'on' : ''} onClick={() => setKind(k)}>{t}</button>)}</div>
    <Space c={[lean / 2, 0, 1]} k={72} H={370} aria="Hình lăng trụ">
      <Solid V={V} F={F} faceCls={i => (i < 2 ? 'fc3-a' : 'fc3')} extra={base.map(p => ({ a: p, b: add(p, sh), cls: 'e3 r3' }))} />
      <Names pts={[...base.map((p, i) => [p, names[i]] as [P3, string]), ...base.map((p, i) => [add(p, sh), names[i] + "'"] as [P3, string])]} c={[lean / 2, 0, 1]} />
    </Space>
    <div className="fig-ctl"><Slider label="Độ xiên của cạnh bên" v={lean} set={setLean} min={-1} max={1} step={0.1} show={vn(lean, 1)} /></div>
    <p className="fig-eq"><span>{2 * n} đỉnh, {3 * n} cạnh, {n + 2} mặt. Hai đáy (tô vàng) song song và bằng nhau, các cạnh bên (xanh) song song và bằng nhau, các mặt bên là hình bình hành.{kind === 'hop' ? ' Hình hộp có sáu mặt đều là hình bình hành, các mặt đối diện song song.' : ''}</span></p>
  </div>;
}
