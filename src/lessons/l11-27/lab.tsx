import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Space, Solid, Line3, Pt3, Poly3, Names, Right3, type P3 } from '../../ui/Space';

const n2 = (x: number) => x.toFixed(2).replace('.', ',');
const tn = (x: number) => n2(x).replace(',', '{,}');

/** Khởi động: chóp xô lệch vẫn giữ thể tích. */
export function CavLab() {
  const [s, setS] = useState(0.8), [h, setH] = useState(2.4);
  const A: P3 = [-1, -1, 0], B: P3 = [1, -1, 0], C: P3 = [1, 1, 0], D: P3 = [-1, 1, 0], S: P3 = [s, 0.3 * s, h], H: P3 = [S[0], S[1], 0];
  const V = [S, A, B, C, D], F = [[1, 2, 3, 4], [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1]];
  const lv = 0.5 * h, k = 1 - lv / h, sl: P3[] = [A, B, C, D].map(p => [p[0] * k + S[0] * (1 - k), p[1] * k + S[1] * (1 - k), lv] as P3);
  return <div className="fig nw">
    <Space c={[0.4, 0, 1]} k={68} H={350} aria="Hình chóp xô lệch">
      <Poly3 pts={sl} cls="pl3" />
      <Solid V={V} F={F} />
      <Line3 a={S} b={H} cls="e3 g3" dash />
      <Right3 o={H} a={S} b={[H[0] + 1, H[1], 0]} s={0.16} />
      <Pt3 p={S} label="S" dx={8} dy={-6} />
      <Pt3 p={H} label="H" cls="pt3 ok" r={3.2} dx={8} dy={16} />
    </Space>
    <div className="fig-ctl">
      <Slider label="Đẩy đỉnh sang ngang" v={s} set={setS} min={-2.4} max={2.4} step={0.2} show={n2(s)} />
      <Slider label={<>Chiều cao <M t="SH" /></>} v={h} set={setH} min={1} max={3} step={0.2} show={n2(h)} />
    </div>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Đẩy đỉnh lệch hẳn sang một bên, khối chóp trông méo đi nhiều. Thể tích của nó thay đổi hay giữ nguyên? Vì sao?</p></Unsol>
    <Sol><p className="fig-eq ok"><span>Đáy là hình vuông diện tích 4. Đẩy đỉnh sang ngang, mỗi lát cắt ngang ở cùng độ cao (màu vàng) vẫn là hình vuông có diện tích như khi đỉnh nằm thẳng, nên thể tích không đổi: <M t={`V = \\tfrac13\\cdot 4\\cdot ${tn(h)} \\approx ${tn((4 * h) / 3)}`} />.</span></p></Sol>
  </div>;
}

const P = [[-1.3, -0.9, 0], [1.4, -0.8, 0], [0, 1.2, 0], [-1.3, -0.9, 2.3], [1.4, -0.8, 2.3], [0, 1.2, 2.3]] as P3[];
const [A, B, C, A1, B1, C1] = P;
const TET: { v: P3[]; n: string; cls: string; why: React.ReactNode }[] = [
  { v: [A1, A, B, C], n: "A'.ABC", cls: 'fc3-a', why: <>Chóp <M t="A'.ABC" /> có đáy <M t="ABC" /> và chiều cao bằng chiều cao lăng trụ: <M t="V_1 = \tfrac13 Sh" />.</> },
  { v: [B, A1, B1, C1], n: "B.A'B'C'", cls: 'fc3-b', why: <>Chóp <M t="B.A'B'C'" /> có đáy <M t="A'B'C'" /> và chiều cao <M t="h" />: <M t="V_3 = \tfrac13 Sh" />.</> },
  { v: [A1, B, C, C1], n: "A'.BCC'", cls: 'pl3', why: <>Chóp <M t="A'.BCC'" /> và chóp <M t="A'.BC'B'" /> có chung đỉnh <M t="A'" />, hai đáy là hai nửa hình bình hành <M t="BCC'B'" />: bằng nhau. Mà <M t="A'.BC'B'" /> chính là <M t="B.A'B'C'" />, nên <M t="V_2 = V_3" />.</> },
];
const faces = (v: P3[]) => [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]].map(f => f.map(i => v[i]));
/** Thao tác: cắt lăng trụ thành ba chóp bằng nhau. */
export function SplitLab() {
  const [k, setK] = useState(0);
  const show = k === 3 ? [0, 1, 2] : [k];
  return <div className="fig nw">
    <Tabs items={[...TET.map(t => <M t={t.n} />), 'Cả ba']} k={k} set={setK} />
    <Space c={[0, 0.1, 1.15]} k={78} H={360} yaw={-75} pitch={18} aria="Lăng trụ tam giác chia thành ba hình chóp">
      {show.map(i => faces(TET[i].v).map((f, j) => <Poly3 key={i + '-' + j} pts={f} cls={TET[i].cls} />))}
      <Solid V={P} F={[[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]]} shade={false} extra={[{ a: A1, b: B, cls: 'e3 r3' }, { a: A1, b: C, cls: 'e3 r3' }, { a: B, b: C1, cls: 'e3 r3' }]} />
      <Names pts={[[A, 'A'], [B, 'B'], [C, 'C'], [A1, "A'"], [B1, "B'"], [C1, "C'"]]} c={[0, 0.1, 1.15]} />
    </Space>
    <p className="fig-eq ok"><span>{k === 3 ? <>Ba hình chóp có thể tích bằng nhau và ghép lại thành lăng trụ: <M t="3V_{\text{chóp}} = Sh" />, nên <M t="V_{\text{chóp}} = \tfrac13 Sh" />.</> : TET[k].why}</span></p>
  </div>;
}

/** Quan sát: chóp cụt đều. */
export function FrustLab() {
  const [t, setT] = useState(0.6);
  const H = 3, h = t * H, q = 1 - t;
  const base: P3[] = [[-1, -1, 0], [1, -1, 0], [1, 1, 0], [-1, 1, 0]], top = base.map(p => [p[0] * q, p[1] * q, h] as P3);
  const V = [...base, ...top], F = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
  const S = 4, S1 = 4 * q * q, vf = (h / 3) * (S + Math.sqrt(S * S1) + S1), vd = (4 * H) / 3 - (S1 * (H - h)) / 3;
  return <div className="fig nw">
    <Space c={[0, 0, 1.1]} k={72} H={350} aria="Hình chóp cụt đều">
      {t < 1 && <Line3 a={top[0]} b={[0, 0, H]} cls="e3 x3" dash />}
      {t < 1 && <Line3 a={top[1]} b={[0, 0, H]} cls="e3 x3" dash />}
      {t < 1 && <Line3 a={top[2]} b={[0, 0, H]} cls="e3 x3" dash />}
      {t < 1 && <Line3 a={top[3]} b={[0, 0, H]} cls="e3 x3" dash />}
      <Solid V={t < 1 ? V : [...base, [0, 0, H]]} F={t < 1 ? F : [[0, 1, 2, 3], [4, 0, 1], [4, 1, 2], [4, 2, 3], [4, 3, 0]]} faceCls={i => (i === 1 && t < 1 ? 'fc3-a' : undefined)} />
      <Line3 a={[0, 0, 0]} b={[0, 0, h]} cls="e3 g3" dash />
      <Pt3 p={[0, 0, H]} label="S" r={3} dx={8} dy={-4} />
    </Space>
    <div className="fig-ctl"><Slider label="Vị trí mặt cắt" v={t} set={setT} min={0.2} max={1} step={0.1} show={Math.round(t * 100) + '%'} /></div>
    <p className="fig-eq ok"><span>Đáy lớn <M t="S = 4" />, đáy nhỏ <M t={`S' = ${tn(S1)}`} />, chiều cao <M t={`h = ${tn(h)}`} />. Công thức <M t="\tfrac h3\big(S + \sqrt{SS'} + S'\big)" /> cho <M t={tn(vf)} />; lấy chóp lớn trừ chóp nhỏ cũng được <M t={tn(vd)} />.</span></p>
  </div>;
}
