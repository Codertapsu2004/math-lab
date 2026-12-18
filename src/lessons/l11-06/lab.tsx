import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Plane, Dot, Seg, Tag, Path } from '../../ui/Plane';
import { TermTable, tx } from '../../ui/Seq';

/* ---------- Khởi động: ghế trong rạp ---------- */
export function Seats() {
  const [r, setR] = useState(5);
  const u1 = 6, d = 2, R = 8, W = 600, rowH = 26;
  const H = R * rowH + 24;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Hàng đầu của một khán phòng có 6 ghế, mỗi hàng sau nhiều hơn hàng trước 2 ghế. Hàng thứ 20 có bao nhiêu ghế, và 20 hàng có tất cả bao nhiêu ghế?</p>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: 600, display: 'block', margin: '0 auto' }} role="img" aria-label="Các hàng ghế">
        <rect x={W / 2 - 90} y={2} width={180} height={12} rx={4} fill="var(--sun)" stroke="var(--edge)" strokeWidth={2} />
        {Array.from({ length: R }, (_, i) => {
          const n = u1 + d * i, gap = 15, x0 = W / 2 - ((n - 1) * gap) / 2, y = 30 + i * rowH;
          return <g key={i}>{Array.from({ length: n }, (_, j) => <rect key={j} x={x0 + j * gap - 5.5} y={y - 6} width={11} height={11} rx={3}
            fill={i < r ? (i === r - 1 ? 'var(--sun)' : 'var(--brand)') : 'transparent'} stroke="var(--edge)" strokeWidth={1.4} opacity={i < r ? 1 : 0.35} />)}</g>;
        })}
      </svg>
      <div className="fig-ctl"><Slider label={<>Số hàng <M t={`n = ${r}`} /></>} v={r} set={setR} min={1} max={R} step={1} /></div>
      <TermTable us={Array.from({ length: R }, (_, i) => u1 + d * i)} hi={r} d={0} />
      <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Hàng thứ {r} có {u1 + d * (r - 1)} ghế; {r} hàng có {r * u1 + d * r * (r - 1) / 2} ghế. Khán phòng có 20 hàng: đếm từng hàng thì lâu quá, có cách nào nhanh hơn?</p></Unsol>
      <Sol><p className="fig-eq ok" style={{ margin: 0 }}><span>Hàng thứ {r} có <M t={`${u1} + ${d}\\cdot ${r - 1} = ${u1 + d * (r - 1)}`} /> ghế; {r} hàng có <M t={`${r * u1 + d * r * (r - 1) / 2}`} /> ghế. Hàng thứ 20 có 44 ghế, 20 hàng có 500 ghế.</span></p></Sol>
    </div>
  );
}

/* ---------- Thao tác: dựng cấp số cộng ---------- */
export function APLab() {
  const [u1, setU] = useState(1), [d, setD] = useState(1.5), [k, setK] = useState(5);
  const N = 10, us = Array.from({ length: N }, (_, i) => u1 + i * d);
  const lo = Math.min(0, ...us), hi = Math.max(0, ...us), pad = Math.max(1, (hi - lo) * 0.12);
  const v = { x0: -0.6, x1: N + 0.8, y0: lo - pad, y1: hi + pad };
  const span = v.y1 - v.y0, ys = span > 24 ? 5 : span > 10 ? 2 : 1;
  return (
    <div className="fig nw">
      <Plane v={v} H={300} ystep={ys} ylabel={ys}>
        <Seg x1={0} y1={u1 - d} x2={N + 1} y2={u1 + N * d} cls="sg-d" />
        {us.slice(0, -1).map((u, i) => <g key={'st' + i}>
          <Seg x1={i + 1} y1={u} x2={i + 2} y2={u} cls="sg-r2" />
          <Seg x1={i + 2} y1={u} x2={i + 2} y2={u + d} cls="sg-r" />
        </g>)}
        {us.map((u, i) => <Dot key={i} x={i + 1} y={u} r={i + 1 === k ? 8 : 5.5} cls={i + 1 === k ? 'dt dt-v' : 'dt dt-c'} />)}
        <Tag x={2.12} y={u1 + d / 2} cls="br">{`d = ${tx(d, 1).replace('{,}', ',')}`}</Tag>
      </Plane>
      <div className="fig-ctl">
        <Slider label={<M t={`u_1 = ${tx(u1, 1)}`} />} v={u1} set={setU} min={-6} max={6} step={0.5} />
        <Slider label={<>Công sai <M t={`d = ${tx(d, 1)}`} /></>} v={d} set={setD} min={-3} max={3} step={0.5} />
        <Slider label={<>Số hạng thứ <M t={`n = ${k}`} /></>} v={k} set={setK} min={1} max={N} step={1} />
      </div>
      <TermTable us={us} hi={k} d={1} />
      <p className="fig-eq" style={{ margin: 0 }}><span><M t={`u_{${k}} = u_1 + ${k - 1}d = ${tx(u1, 1)} ${d < 0 ? '-' : '+'} ${k - 1}\\cdot ${tx(Math.abs(d), 1)} = ${tx(us[k - 1], 1)}`} />. {d > 0 ? 'Công sai dương: dãy tăng.' : d < 0 ? 'Công sai âm: dãy giảm.' : 'Công sai bằng 0: dãy hằng.'} Các điểm luôn nằm trên một đường thẳng.</span></p>
    </div>
  );
}

/* ---------- Quan sát: cách Gauss tính tổng ---------- */
export function GaussLab() {
  const [n, setN] = useState(6), [two, setTwo] = useState(false);
  const u1 = 2, d = 1, us = Array.from({ length: n }, (_, i) => u1 + i * d), top = us[0] + us[n - 1];
  const v = { x0: -0.4, x1: 10.4, y0: -1.3, y1: 2 + 2 + 9 + 1.2 };
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Mỗi cột cao <M t="u_k" /> ô (<M t="u_1 = 2,\ d = 1" />). Bật bản sao lộn ngược để thấy vì sao tổng dễ tính.</p>
      <Plane v={v} H={300} noNums>
        {us.map((u, i) => <Path key={'a' + i} close cls="bar-a" pts={[[i + 0.08, 0], [i + 0.92, 0], [i + 0.92, u], [i + 0.08, u]]} />)}
        {two && us.map((_, i) => { const w = us[n - 1 - i]; return <Path key={'b' + i} close cls="bar-b" pts={[[i + 0.08, us[i]], [i + 0.92, us[i]], [i + 0.92, us[i] + w], [i + 0.08, us[i] + w]]} />; })}
        {two && <><Seg x1={0} y1={top} x2={n} y2={top} cls="sg-r" /><Tag x={n + 0.15} y={top - 0.3}>{`u₁ + uₙ = ${top}`}</Tag></>}
        {us.map((u, i) => <Tag key={'t' + i} x={i + 0.5} y={-0.9} anchor="middle">{String(u)}</Tag>)}
      </Plane>
      <div className="fig-btns"><Toggle on={two} set={setTwo}>Ghép bản sao lộn ngược</Toggle></div>
      <div className="fig-ctl"><Slider label={<>Số số hạng <M t={`n = ${n}`} /></>} v={n} set={setN} min={2} max={10} step={1} /></div>
      <p className={'fig-eq' + (two ? ' ok' : '')} style={{ margin: 0 }}>{two
        ? <>Hai bản ghép thành hình chữ nhật <M t={`${n} \\times ${top}`} />, nên <M t={`2S_{${n}} = ${n}(u_1 + u_{${n}}) = ${n * top}`} /> và <M t={`S_{${n}} = ${n * top / 2}`} />.</>
        : <><M t={`S_{${n}} = ${us.join(' + ')} = ${us.reduce((a, b) => a + b, 0)}`} />. Có cách nào không phải cộng từng số?</>}</p>
    </div>
  );
}
