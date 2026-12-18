import { useState } from 'react';
import { Sol, Unsol, useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Tabs } from '../../ui/Tabs';
import { Slider } from '../../ui/Slider';
import { Band } from '../../ui/Plane';
import { Hist, gN, gMean, gMid, gVar, gEdge, tex, type G } from '../../ui/Group';

/* Tuổi thọ (trăm giờ) của hai loại pin. */
const PIN: [string, G][] = [
  ['Pin loại 1', { a: 2, h: 1, c: [1, 4, 20, 12, 3] }],
  ['Pin loại 2', { a: 2, h: 1, c: [7, 9, 9, 8, 7] }],
];
/** Khởi động: hai loại pin. */
export function PinLab() {
  const [k, setK] = useState(0), [name, g] = PIN[k], m = gMean(g), s = Math.sqrt(gVar(g));
  const solved = useSolved();
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Một xưởng thử 40 viên pin mỗi loại. Tuổi thọ trung bình gần bằng nhau, nhưng loại nào đáng tin hơn?</p>
    <Tabs items={PIN.map(p => p[0])} k={k} set={setK} />
    <Hist g={g} H={250} ymax={24} ystep={4} marks={[{ x: m, label: 'x̄', cls: 'mk-a' }]}>
      {solved && <Band from={m - s} to={m + s} />}
    </Hist>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Hai loại có tuổi thọ trung bình gần như nhau. Nhìn hình dạng hai biểu đồ, loại nào đáng tin hơn? Có con số nào đo được độ đồng đều ấy không?</p></Unsol>
    <Sol><p className="fig-eq ok"><span>{name}: <M t={`\\bar x \\approx ${tex(m)}`} />, độ lệch chuẩn <M t={`s \\approx ${tex(s)}`} /> (trăm giờ). Dải xanh từ <M t="\bar x - s" /> đến <M t="\bar x + s" />: {k === 0 ? 'hẹp, các viên pin khá giống nhau.' : 'rộng, có viên rất bền, có viên hỏng sớm.'}</span></p></Sol>
  </div>;
}

/** Thao tác: bảng tính phương sai. */
export function VarTable() {
  const [c, setC] = useState([2, 7, 12, 6, 3]);
  const g: G = { a: 40, h: 10, c }, N = gN(g), m = gMean(g), v = gVar(g);
  const set = (i: number, d: number) => setC(c.map((x, j) => (j === i ? Math.max(0, Math.min(15, x + d)) : x)));
  const ok = N > 0;
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Điểm thi (thang 90) của một lớp. Bấm + và − để đổi tần số, bảng tự tính lại.</p>
    <div className="pm-row">{c.map((k, i) => <span key={i}><button type="button" className="tg" onClick={() => set(i, -1)}>−</button><b>{`[${gEdge(g, i)};${gEdge(g, i + 1)}): ${k}`}</b><button type="button" className="tg" onClick={() => set(i, 1)}>+</button></span>)}</div>
    {ok && <div className="vt-w"><table className="vt"><tbody>
      <tr><th>Giá trị đại diện <M t="x_i" /></th>{c.map((_, i) => <td key={i}>{gMid(g, i)}</td>)}</tr>
      <tr><th>Tần số <M t="n_i" /></th>{c.map((k, i) => <td key={i}>{k}</td>)}</tr>
      <tr><th><M t="(x_i - \bar x)^2" /></th>{c.map((_, i) => <td key={i}>{tex((gMid(g, i) - m) ** 2, 1).replace('{,}', ',')}</td>)}</tr>
      <tr><th><M t="n_i(x_i - \bar x)^2" /></th>{c.map((k, i) => <td key={i}>{tex(k * (gMid(g, i) - m) ** 2, 1).replace('{,}', ',')}</td>)}</tr>
    </tbody></table></div>}
    {ok && <ol className="todo">
      <li><M t={`n = ${N}`} />, <M t={`\\bar x = \\dfrac{\\sum n_i x_i}{n} \\approx ${tex(m)}`} />.</li>
      <li><M t={`s^2 = \\dfrac{\\sum n_i (x_i - \\bar x)^2}{n} \\approx \\dfrac{${tex(v * N, 1)}}{${N}} \\approx ${tex(v)}`} />.</li>
      <li><M t={`s = \\sqrt{s^2} \\approx ${tex(Math.sqrt(v))}`} /> điểm.</li>
    </ol>}
  </div>;
}

/** Quan sát: dồn lại hay trải ra. */
export function SpreadLab() {
  const [t, setT] = useState(0.5);
  const base = [1, 3, 6, 10, 6, 3, 1], flat = [4, 4, 4, 4, 4, 4, 4];
  const c = base.map((b, i) => Math.round(b * (1 - t) + flat[i] * t + (i === 3 ? (1 - t) * 6 : 0)));
  const g: G = { a: 0, h: 2, c }, m = gMean(g), s = Math.sqrt(gVar(g));
  return <div className="fig nw">
    <Hist g={g} H={250} ymax={18} ystep={4} marks={[{ x: m, label: 'x̄', cls: 'mk-a' }]}>
      <Band from={m - s} to={m + s} />
    </Hist>
    <div className="fig-ctl"><Slider label="Độ trải" v={t} set={setT} min={0} max={1} step={0.1} show={Math.round(t * 100) + '%'} /></div>
    <p className="fig-eq ok"><span><M t={`\\bar x \\approx ${tex(m)}`} />, <M t={`s \\approx ${tex(s)}`} />. Trung bình đứng yên ở giữa, còn độ lệch chuẩn lớn dần khi số liệu trải đều ra hai bên.</span></p>
  </div>;
}

/* Lợi nhuận tháng (%) của hai khoản đầu tư. */
const INV: [string, G][] = [
  ['Gửi tiết kiệm', { a: 0, h: 0.5, c: [0, 2, 20, 2, 0, 0] }],
  ['Cổ phiếu', { a: -2, h: 1, c: [3, 4, 5, 4, 4, 4] }],
];
/** Ứng dụng: rủi ro đầu tư. */
export function RiskLab() {
  const [k, setK] = useState(0), [name, g] = INV[k], m = gMean(g), s = Math.sqrt(gVar(g));
  return <div className="fig nw">
    <Tabs items={INV.map(p => p[0])} k={k} set={setK} />
    <Hist g={g} H={240} marks={[{ x: m, label: 'x̄', cls: 'mk-a' }]}>
      <Band from={m - s} to={m + s} />
    </Hist>
    <p className="fig-eq ok"><span>{name}, lợi nhuận tháng trong 24 tháng: trung bình <M t={`${tex(m)}\\%`} />, độ lệch chuẩn <M t={`${tex(s)}\\%`} />. Trong tài chính, độ lệch chuẩn được dùng làm thước đo rủi ro.</span></p>
  </div>;
}
