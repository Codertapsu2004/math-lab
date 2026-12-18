import { useState } from 'react';
import { Unsol, useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';

/* ---------- Khởi động: đếm đường đi từ A tới C ---------- */
const NA: [number, number] = [70, 170], NB: [number, number] = [320, 70], NC: [number, number] = [570, 170];
const qd = (p: [number, number], q: [number, number], k: number) => {
  const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy);
  return `M${p[0]} ${p[1]} Q${mx - dy / L * k} ${my + dx / L * k} ${q[0]} ${q[1]}`;
};
const AB = [-50, 0, 50], BC = [-35, 35], AC = [70, 130];
export function Roads() {
  const [ab, setAb] = useState<number | null>(null), [found, setFound] = useState<string[]>([]);
  const solved = useSolved();
  const add = (k: string) => setFound(f => f.includes(k) ? f : [...f, k]);
  const road = (d: string, on: boolean, cls: string, click: () => void, key: string) => <g key={key} className={'rd ' + cls + (on ? ' on' : '')} onClick={click}><path d={d} className="rd-hit" /><path d={d} className="rd-l" /></g>;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Từ nhà <b>A</b> tới trường <b>C</b> có thể đi qua chợ <b>B</b> hoặc đi thẳng. Bấm vào các con đường để ghép thành một lộ trình. Có tất cả bao nhiêu lộ trình khác nhau?</p>
      <svg className="sc" viewBox="0 0 640 300" role="img" aria-label="Bản đồ đường đi">
        <rect width="640" height="300" rx="10" className="pl-bg" />
        {AB.map((k, i) => road(qd(NA, NB, k), ab === i, 'r1', () => setAb(i), 'ab' + i))}
        {BC.map((k, i) => road(qd(NB, NC, k), false, 'r2', () => { if (ab !== null) { add(`a${ab + 1}→b${i + 1}`); setAb(null); } }, 'bc' + i))}
        {AC.map((k, i) => road(qd(NA, NC, k), false, 'r3', () => { add(`c${i + 1}`); setAb(null); }, 'ac' + i))}
        {([[NA, 'A'], [NB, 'B'], [NC, 'C']] as const).map(([p, t]) => <g key={t}><circle cx={p[0]} cy={p[1]} r="20" className="rd-n" /><text x={p[0]} y={p[1] + 6} className="rd-t" textAnchor="middle">{t}</text></g>)}
      </svg>
      <p className="fig-eq">{ab !== null ? <>Đã chọn đường thứ {ab + 1} từ A tới B, giờ chọn đường từ B tới C.</> : <>Đã tìm được <b>{found.length}</b> lộ trình{found.length ? ': ' + found.join(', ') : ''}.</>}</p>
      <div className="fig-btns"><button type="button" className="tg" onClick={() => { setFound([]); setAb(null); }}>Làm lại</button></div>
      <Unsol><p className="muted" style={{ margin: 0 }}>Em chắc là đã tìm đủ chưa? Nếu mỗi đoạn có tới 10 con đường thì có cách nào đếm nhanh mà không phải liệt kê?</p></Unsol>
      {solved && found.length === 8 && <p className="fig-eq ok" style={{ margin: 0 }}>Đủ cả 8 lộ trình: qua B có <M t="3 \cdot 2 = 6" /> cách (quy tắc nhân), đi thẳng có 2 cách, tổng <M t="6 + 2 = 8" /> (quy tắc cộng).</p>}
    </div>
  );
}

/* ---------- Phòng thực hành: sơ đồ cây ---------- */
const NAMES = [['Cơm', 'Phở', 'Bún', 'Mì'], ['Trà', 'Nước cam', 'Sữa'], ['Chè', 'Kem', 'Sữa chua']];
export function TreeLab() {
  const [k1, setK1] = useState(3), [k2, setK2] = useState(2), [k3, setK3] = useState(2), [dess, setDess] = useState(true);
  const ks = dess ? [k1, k2, k3] : [k1, k2], leaves = ks.reduce((a, b) => a * b, 1);
  const W = 640, row = leaves > 18 ? 13 : 20, H = leaves * row + 30, colX = [30, 200, 370, 540].slice(0, ks.length + 1);
  const lines: React.ReactElement[] = [], labels: React.ReactElement[] = [];
  // tọa độ y của nút ở tầng d, chỉ số i: trung bình các lá con
  const span = (d: number) => ks.slice(d).reduce((a, b) => a * b, 1);
  const yOf = (d: number, i: number) => 15 + (i * span(d) + (span(d) - 1) / 2) * row + row / 2;
  let count = 1;
  for (let d = 0; d < ks.length; d++) {
    const parents = count; count *= ks[d];
    for (let p = 0; p < parents; p++) for (let j = 0; j < ks[d]; j++) {
      const c = p * ks[d] + j, y0 = d === 0 ? 15 + leaves * row / 2 : yOf(d, p), y1 = yOf(d + 1, c);
      lines.push(<line key={`l${d}-${c}`} x1={colX[d]} y1={y0} x2={colX[d + 1]} y2={y1} className={'tr-l t' + d} />);
      if (leaves <= 24 || d < ks.length - 1) labels.push(d === ks.length - 1 ? <text key={`t${d}-${c}`} x={colX[d + 1] + 6} y={y1 + 4} className={'tr-t t' + d}>{NAMES[d][j]}</text> : <text key={`t${d}-${c}`} x={colX[d + 1] - 4} y={y1 - 7} textAnchor="end" className={'tr-t t' + d}>{NAMES[d][j]}</text>);
    }
  }
  return (
    <div className="fig nw">
      <div className="fig-ctl">
        <Slider label={<span className="tr-k t0">Món chính: {k1}</span>} v={k1} set={setK1} min={1} max={4} step={1} />
        <Slider label={<span className="tr-k t1">Đồ uống: {k2}</span>} v={k2} set={setK2} min={1} max={3} step={1} />
        {dess && <Slider label={<span className="tr-k t2">Tráng miệng: {k3}</span>} v={k3} set={setK3} min={1} max={3} step={1} />}
      </div>
      <div className="fig-btns"><Toggle on={dess} set={setDess}>Thêm bước chọn món tráng miệng</Toggle></div>
      <svg className="sc" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Sơ đồ cây chọn thực đơn">
        <rect width={W} height={H} rx="10" className="pl-bg" />
        {lines}{labels}
        <circle cx={colX[0]} cy={15 + leaves * row / 2} r="6" className="rd-n" />
      </svg>
      <p className="fig-eq"><M t={`\\text{Số thực đơn} = ${ks.join(' \\cdot ')} = ${leaves}`} /></p>
      <p className="muted" style={{ margin: 0 }}>Mỗi nhánh đi từ gốc ra tới một lá là một thực đơn. Mỗi bước chọn nhân số nhánh lên đúng bằng số cách chọn của bước đó.</p>
    </div>
  );
}
