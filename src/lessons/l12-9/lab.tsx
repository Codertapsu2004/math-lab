import { useState } from 'react';
import { Sol, Unsol, useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Tabs } from '../../ui/Tabs';
import { Band } from '../../ui/Plane';
import { Hist, GTable, gN, gMean, gQ, gEdge, ivl, tex, type G } from '../../ui/Group';

/** Khoảng biến thiên: từ mút trái nhóm đầu có giá trị đến mút phải nhóm cuối có giá trị. */
export function gRange(g: G) {
  const f = g.c.findIndex(x => x > 0), l = g.c.length - 1 - [...g.c].reverse().findIndex(x => x > 0);
  return { lo: gEdge(g, f), hi: gEdge(g, l + 1), R: gEdge(g, l + 1) - gEdge(g, f) };
}

/* Thời gian giao hàng (phút) của hai cửa hàng. */
export const SHOP: [string, G][] = [
  ['Cửa hàng A', { a: 10, h: 10, c: [0, 4, 22, 12, 2, 0] }],
  ['Cửa hàng B', { a: 10, h: 10, c: [6, 9, 8, 8, 5, 4] }],
];

/** Khởi động: cùng trung bình, khác độ phân tán. */
export function ShopLab() {
  const [k, setK] = useState(0), [name, g] = SHOP[k], r = gRange(g);
  const solved = useSolved();
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Bạn đặt cơm trưa và cần nhận trước giờ vào làm. Hai cửa hàng có thời gian giao trung bình gần như nhau. Nên chọn cửa hàng nào?</p>
    <Tabs items={SHOP.map(s => s[0])} k={k} set={setK} />
    <Hist g={g} H={260} ymax={26} ystep={5} marks={[{ x: gMean(g), label: 'x̄', cls: 'mk-a' }]}>
      {solved && <Band from={r.lo} to={r.hi} cls="bd bd-y" />}
    </Hist>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Hai cửa hàng có thời gian giao trung bình gần như nhau. Nhìn hai biểu đồ, em chọn cửa hàng nào? Có con số nào cho thấy cửa hàng nào thất thường hơn không?</p></Unsol>
    <Sol><p className="fig-eq ok"><span>{name}: trung bình khoảng <M t={tex(gMean(g), 1)} /> phút, nhưng thời gian giao trải từ <M t={`${r.lo}`} /> đến <M t={`${r.hi}`} /> phút. {k === 0 ? 'Các đơn dồn quanh giữa: dễ đoán.' : 'Các đơn trải rộng: có hôm rất trễ.'}</span></p></Sol>
  </div>;
}

export const DATA: [string, G][] = [
  ['Chiều cao (cm)', { a: 150, h: 5, c: [3, 8, 14, 10, 5] }],
  ['Cân nặng (kg)', { a: 40, h: 5, c: [4, 10, 12, 8, 4, 2] }],
  ['Thời gian chạy (giây)', { a: 12, h: 1, c: [2, 6, 16, 11, 5] }],
];
/** Thao tác: tính khoảng biến thiên và khoảng tứ phân vị. */
export function IqrLab() {
  const [k, setK] = useState(0), [name, g] = DATA[k], N = gN(g), r = gRange(g);
  const q1 = gQ(g, 0.25), q3 = gQ(g, 0.75);
  return <div className="fig nw">
    <Tabs items={DATA.map(d => d[0])} k={k} set={setK} />
    <Hist g={g} H={260} hi={[q1.m, q3.m]} marks={[{ x: q1.v, label: 'Q1', cls: 'mk-b' }, { x: q3.v, label: 'Q3', cls: 'mk-c' }]}>
      <Band from={q1.v} to={q3.v} />
    </Hist>
    <GTable g={g} cum hi={[q1.m, q3.m]} />
    <ol className="todo">
      <li>Khoảng biến thiên: <M t={`R = ${r.hi} - ${r.lo} = ${r.R}`} />.</li>
      <li><M t={`\\tfrac{n}{4} = ${tex(N / 4)}`} /> rơi vào nhóm <M t={ivl(g, q1.m)} />: <M t={`Q_1 = ${gEdge(g, q1.m)} + \\dfrac{${tex(N / 4)} - ${q1.C}}{${g.c[q1.m]}}\\cdot ${g.h} \\approx ${tex(q1.v)}`} />.</li>
      <li><M t={`\\tfrac{3n}{4} = ${tex((3 * N) / 4)}`} /> rơi vào nhóm <M t={ivl(g, q3.m)} />: <M t={`Q_3 = ${gEdge(g, q3.m)} + \\dfrac{${tex((3 * N) / 4)} - ${q3.C}}{${g.c[q3.m]}}\\cdot ${g.h} \\approx ${tex(q3.v)}`} />.</li>
      <li><M t={`\\Delta_Q = Q_3 - Q_1 \\approx ${tex(q3.v - q1.v)}`} />: một nửa số {name.split(' ')[0].toLowerCase()} ở giữa nằm trong dải tô màu.</li>
    </ol>
  </div>;
}

/** Quan sát: một vài giá trị bất thường. */
export function OutLab() {
  const [x, setX] = useState(0);
  const g: G = { a: 0, h: 10, c: [5, 12, 18, 10, 5, 0, 0, x] }, r = gRange(g), q1 = gQ(g, 0.25), q3 = gQ(g, 0.75);
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Doanh thu mỗi ngày (triệu đồng) của một quán trong 50 ngày. Thêm vài ngày có tiệc lớn, doanh thu vọt lên 70 đến 80 triệu.</p>
    <Hist g={g} H={250} ymax={22} ystep={4} marks={[{ x: q1.v, label: 'Q1', cls: 'mk-b' }, { x: q3.v, label: 'Q3', cls: 'mk-c' }]}>
      <Band from={q1.v} to={q3.v} />
    </Hist>
    <div className="pm-row"><span><button type="button" className="tg" onClick={() => setX(Math.max(0, x - 1))}>−</button><b>Ngày tiệc: {x}</b><button type="button" className="tg" onClick={() => setX(Math.min(4, x + 1))}>+</button></span></div>
    <p className="fig-eq ok"><span><M t={`R = ${r.R}`} />, <M t={`\\Delta_Q \\approx ${tex(q3.v - q1.v)}`} />. {x > 0 ? 'Chỉ vài ngày tiệc đã làm khoảng biến thiên tăng vọt, còn khoảng tứ phân vị gần như đứng yên.' : 'Bấm + để thêm ngày tiệc.'}</span></p>
  </div>;
}
