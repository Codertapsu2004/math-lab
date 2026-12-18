import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Space, Line3, Pt3, Vec3, Axes3, Poly3, type P3 } from '../../ui/Space';
import { nf, nt } from '../../ui/Fn';

/** Các đường gióng từ M xuống mặt Oxy và các trục. */
function Guides({ p }: { p: P3 }) {
  const [x, y, z] = p, H: P3 = [x, y, 0];
  return <g>
    <Line3 a={p} b={H} cls="e3 hid" />
    <Line3 a={H} b={[x, 0, 0]} cls="e3 hid" /><Line3 a={H} b={[0, y, 0]} cls="e3 hid" />
    <Line3 a={p} b={[0, 0, z]} cls="e3 hid" />
  </g>;
}

/** Khởi động: định vị bóng đèn trong phòng. */
export function RoomLab() {
  const [x, setX] = useState(3), [y, setY] = useState(2), [z, setZ] = useState(2.5);
  const p: P3 = [x, y, z];
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Chọn một góc phòng làm gốc <M t="O" />. Bóng đèn cách tường thứ nhất <M t="x" /> m, cách tường thứ hai <M t="y" /> m, cách sàn <M t="z" /> m. Ba số ấy xác định đúng một vị trí.</p>
    <Space c={[2, 1.6, 1.4]} k={44} H={330} aria="Căn phòng và bóng đèn">
      <Poly3 pts={[[0, 0, 0], [5, 0, 0], [5, 4, 0], [0, 4, 0]]} cls="pp3" />
      <Poly3 pts={[[0, 0, 0], [5, 0, 0], [5, 0, 3.2], [0, 0, 3.2]]} cls="pp3b" />
      <Poly3 pts={[[0, 0, 0], [0, 4, 0], [0, 4, 3.2], [0, 0, 3.2]]} cls="pp3b" />
      <Axes3 n={4.5} ticks={false} neg={0} />
      <Guides p={p} />
      <Pt3 p={p} label={<>đèn ({nf(x, 1)}; {nf(y, 1)}; {nf(z, 1)})</>} cls="pt3 on" dx={10} />
      <Pt3 p={[x, y, 0]} cls="pt3" />
    </Space>
    <div className="fig-ctl">
      <Slider label={<M t="x" />} v={x} set={setX} min={0.5} max={4.5} step={0.5} show={nf(x) + ' m'} />
      <Slider label={<M t="y" />} v={y} set={setY} min={0.5} max={3.5} step={0.5} show={nf(y) + ' m'} />
      <Slider label={<M t="z" />} v={z} set={setZ} min={0.5} max={3} step={0.5} show={nf(z) + ' m'} />
    </div>
    <p className="fig-eq ok"><span>Kĩ sư lắp điện chỉ cần đọc ba con số <M t={`(${nt(x, 1)};\\ ${nt(y, 1)};\\ ${nt(z, 1)})`} />.<Sol> Đó là tọa độ của điểm trong không gian.</Sol><Unsol> Hai con số có đủ để chỉ đúng chỗ bóng đèn không? Vì sao cần đến ba?</Unsol></span></p>
  </div>;
}

/** Thao tác: tọa độ điểm và vectơ OM. */
export function CoordLab() {
  const [x, setX] = useState(2), [y, setY] = useState(3), [z, setZ] = useState(2), [vec, setVec] = useState(0);
  const p: P3 = [x, y, z];
  return <div className="fig nw">
    <Tabs items={['Tọa độ điểm', 'Phân tích vectơ']} k={vec} set={setVec} />
    <Space c={[1.4, 1.6, 1.4]} k={50} H={340} aria="Điểm M trong hệ Oxyz">
      <Axes3 n={4} />
      {vec === 0 && <><Guides p={p} />
        <Pt3 p={[x, 0, 0]} label={nf(x)} cls="pt3 br" dx={-6} dy={18} anchor="end" />
        <Pt3 p={[0, y, 0]} label={nf(y)} cls="pt3 ok" dx={6} dy={18} />
        <Pt3 p={[0, 0, z]} label={nf(z)} cls="pt3 on" dx={-10} anchor="end" />
        <Pt3 p={[x, y, 0]} label="M'" dx={8} dy={16} /></>}
      {vec === 1 && <><Vec3 a={[0, 0, 0]} b={[x, 0, 0]} cls="r3" label={<>{nf(x)}i</>} dy={18} />
        <Vec3 a={[x, 0, 0]} b={[x, y, 0]} cls="g3" label={<>{nf(y)}j</>} dy={18} />
        <Vec3 a={[x, y, 0]} b={p} cls="p3" label={<>{nf(z)}k</>} />
        <Vec3 a={[0, 0, 0]} b={p} cls="a3" /></>}
      <Pt3 p={p} label="M" cls="pt3 on" dx={10} />
    </Space>
    <div className="fig-ctl">
      <Slider label={<M t="x" />} v={x} set={setX} min={-2} max={4} step={0.5} show={nf(x)} />
      <Slider label={<M t="y" />} v={y} set={setY} min={-2} max={4} step={0.5} show={nf(y)} />
      <Slider label={<M t="z" />} v={z} set={setZ} min={-2} max={3} step={0.5} show={nf(z)} />
    </div>
    <p className="fig-eq ok"><span>{vec === 0 ? <><M t={`M(${nt(x)};\\ ${nt(y)};\\ ${nt(z)})`} />. Hình chiếu của <M t="M" /> lên mặt <M t="(Oxy)" /> là <M t={`M'(${nt(x)};\\ ${nt(y)};\\ 0)`} />.</> : <><M t={`\\overrightarrow{OM} = ${nt(x)}\\vec i + ${nt(y)}\\vec j + ${nt(z)}\\vec k`} />, nên <M t={`\\overrightarrow{OM} = (${nt(x)};\\ ${nt(y)};\\ ${nt(z)})`} />. Tọa độ của điểm <M t="M" /> chính là tọa độ của vectơ <M t="\overrightarrow{OM}" />.</>}</span></p>
  </div>;
}

const Mp: P3 = [2, 3, 1.5];
const OPS: { t: string; f: (p: P3) => P3; d: string }[] = [
  { t: 'Chiếu lên (Oxy)', f: ([x, y]) => [x, y, 0], d: 'giữ x, y; z thành 0' },
  { t: 'Chiếu lên (Oyz)', f: ([, y, z]) => [0, y, z], d: 'x thành 0' },
  { t: 'Chiếu lên Ox', f: ([x]) => [x, 0, 0], d: 'chỉ giữ x' },
  { t: 'Đối xứng qua (Oxy)', f: ([x, y, z]) => [x, y, -z], d: 'đổi dấu z' },
  { t: 'Đối xứng qua O', f: ([x, y, z]) => [-x, -y, -z], d: 'đổi dấu cả ba' },
  { t: 'Đối xứng qua Oz', f: ([x, y, z]) => [-x, -y, z], d: 'đổi dấu x, y' },
];
/** Quan sát: hình chiếu và đối xứng. */
export function ProjLab() {
  const [k, setK] = useState(0), O = OPS[k], q = O.f(Mp);
  const fmt = (p: P3) => `(${p.map(v => nt(v)).join(';\\ ')})`;
  return <div className="fig nw">
    <Tabs items={OPS.map(o => o.t)} k={k} set={setK} />
    <Space c={[0.4, 0.6, 0.2]} k={48} H={340} aria="Hình chiếu và điểm đối xứng">
      <Axes3 n={3.6} neg={3} />
      <Line3 a={Mp} b={q} cls="e3 a3" dash />
      <Pt3 p={Mp} label="M" cls="pt3 br" dx={10} />
      <Pt3 p={q} label="N" cls="pt3 on" dx={10} dy={16} />
    </Space>
    <p className="fig-eq ok"><span><M t={`M${fmt(Mp)} \\to N${fmt(q)}`} />: {O.d}.</span></p>
  </div>;
}
