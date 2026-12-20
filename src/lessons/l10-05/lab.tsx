import { useState } from 'react';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Plane, Drag, Dot, Seg, Tag, useSc } from '../../ui/Plane';
import { num } from '../../lib/fmt';

const R = Math.PI / 180;
const f3 = (v: number) => Math.abs(v) < 5e-4 ? '0' : num(Math.round(v * 1000) / 1000);
/** Cung tròn chỉ góc tại O, bán kính r, từ 0 đến a độ. */
function Arc({ a, r = 0.28, cls = 'ang', from = 0 }: { a: number; r?: number; cls?: string; from?: number }) {
  const s = useSc();
  const n = 40, pts: string[] = [];
  for (let i = 0; i <= n; i++) { const t = (from + (a - from) * i / n) * R; pts.push((i ? 'L' : 'M') + s.X(r * Math.cos(t)).toFixed(1) + ' ' + s.Y(r * Math.sin(t)).toFixed(1)); }
  return <path d={pts.join('')} className={cls} />;
}
function Semi() {
  const s = useSc(); const pts: string[] = [];
  for (let i = 0; i <= 90; i++) { const t = i * 2 * R; pts.push((i ? 'L' : 'M') + s.X(Math.cos(t)).toFixed(1) + ' ' + s.Y(Math.sin(t)).toFixed(1)); }
  return <path d={pts.join('')} className="semi" />;
}

/* ---------- Khởi động: cần cẩu ---------- */
export function Crane() {
  const [a, setA] = useState(50);
  const L = 10, x = L * Math.cos(a * R), y = L * Math.sin(a * R);
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Cần cẩu dài 10 m quay quanh chốt O. Kéo thanh trượt để đổi góc nâng <M t="\alpha" />.</p>
      <Slider label={<M t="\alpha" />} v={a} min={0} max={180} step={1} set={setA} />
      <Plane v={{ x0: -12, x1: 12, y0: -1.5, y1: 11.5 }} H={320} step={2} label={2}>
        <Seg x1={0} y1={0} x2={x} y2={y} cls="crane" />
        <Seg x1={x} y1={y} x2={x} y2={0} cls="sg-d" />
        <Arc a={a} r={2} />
        <Dot x={x} y={y} cls="dt dt-v" label={`(${f3(x)}; ${f3(y)})`} dx={x < 0 ? -10 : 10} anchor={x < 0 ? 'end' : 'start'} />
        <Dot x={0} y={0} cls="dt" />
      </Plane>
      <p className="fig-eq"><span>Đầu cần cao <b>{f3(y)} m</b>, cách chốt theo phương ngang <b>{f3(x)} m</b>{x < -1e-6 ? ' (về phía sau, nên mang dấu âm)' : ''}.</span></p>
      <p className="muted" style={{ margin: 0 }}>Khi <M t="\alpha < 90^\circ" /> ta dùng tỉ số trong tam giác vuông. Khi <M t="\alpha > 90^\circ" /> không còn tam giác vuông chứa góc đó, nên cần định nghĩa mới.</p>
    </div>
  );
}

/* ---------- Nửa đường tròn đơn vị ---------- */
export function UnitLab() {
  const [a, setA] = useState(135);
  const [sup, setSup] = useState(false);
  const x = Math.cos(a * R), y = Math.sin(a * R);
  const tan = Math.abs(x) < 1e-9 ? null : y / x, cot = Math.abs(y) < 1e-9 ? null : x / y;
  const set = (px: number, py: number) => { let t = Math.atan2(Math.max(py, 0), px) / R; t = Math.round(t); setA(Math.max(0, Math.min(180, t))); };
  const b = 180 - a, xb = Math.cos(b * R), yb = Math.sin(b * R);
  return (
    <div className="fig nw">
      <Plane v={{ x0: -1.4, x1: 1.4, y0: -0.35, y1: 1.3 }} H={330} step={0.5} label={0.5}>
        <Semi />
        <Seg x1={x} y1={y} x2={x} y2={0} cls="sg-d" />
        <Seg x1={x} y1={y} x2={0} y2={y} cls="sg-d" />
        <Seg x1={0} y1={0} x2={x} y2={y} cls="sg-r" />
        <Arc a={a} r={0.22} />
        {sup && <><Seg x1={0} y1={0} x2={xb} y2={yb} cls="sg-r2" /><Dot x={xb} y={yb} cls="dt dt-y" label={`M'  (${180 - a}°)`} dx={xb < 0 ? -10 : 10} anchor={xb < 0 ? 'end' : 'start'} /><Seg x1={x} y1={y} x2={xb} y2={yb} cls="sg-d" /></>}
        <Dot x={x} y={0} cls="dt dt-c" /><Dot x={0} y={y} cls="dt dt-s" />
        <Tag x={x} y={-0.13} anchor="middle" cls="br">cos α</Tag>
        <Tag x={0.03} y={y + 0.05} cls="ok">sin α</Tag>
        <Drag x={x} y={y} on={set} label={`M (${a}°)`} dx={x < 0 ? -14 : 14} />
      </Plane>
      <div className="fig-btns"><Toggle on={sup} set={setSup}>Hiện góc bù 180° − α</Toggle></div>
      <div className="vt-w"><table className="vt"><tbody>
        <tr><th>α</th><th>sin α</th><th>cos α</th><th>tan α</th><th>cot α</th></tr>
        <tr><td>{a}°</td><td>{f3(y)}</td><td>{f3(x)}</td><td>{tan === null ? 'không xác định' : f3(tan)}</td><td>{cot === null ? 'không xác định' : f3(cot)}</td></tr>
        {sup && <tr><td>{b}°</td><td>{f3(yb)}</td><td>{f3(xb)}</td><td>{Math.abs(xb) < 1e-9 ? 'không xác định' : f3(yb / xb)}</td><td>{Math.abs(yb) < 1e-9 ? 'không xác định' : f3(xb / yb)}</td></tr>}
      </tbody></table></div>
    </div>
  );
}

/* ---------- Bảng giá trị đặc biệt: tự điền ---------- */
const SP: [number, string, string, string, string][] = [
  [0, '0', '1', '0', '\\|'],
  [30, '\\tfrac12', '\\tfrac{\\sqrt3}{2}', '\\tfrac{\\sqrt3}{3}', '\\sqrt3'],
  [45, '\\tfrac{\\sqrt2}{2}', '\\tfrac{\\sqrt2}{2}', '1', '1'],
  [60, '\\tfrac{\\sqrt3}{2}', '\\tfrac12', '\\sqrt3', '\\tfrac{\\sqrt3}{3}'],
  [90, '1', '0', '\\|', '0'],
  [120, '\\tfrac{\\sqrt3}{2}', '-\\tfrac12', '-\\sqrt3', '-\\tfrac{\\sqrt3}{3}'],
  [135, '\\tfrac{\\sqrt2}{2}', '-\\tfrac{\\sqrt2}{2}', '-1', '-1'],
  [150, '\\tfrac12', '-\\tfrac{\\sqrt3}{2}', '-\\tfrac{\\sqrt3}{3}', '-\\sqrt3'],
  [180, '0', '-1', '0', '\\|'],
];
export function SpecialTable() {
  const [open, setOpen] = useState<boolean[]>(SP.map(() => false));
  return (
    <div className="fig">
      <p style={{ margin: 0 }}>Nhẩm giá trị trước, rồi bấm vào từng cột để mở. Kí hiệu <M t="\|" /> nghĩa là không xác định.</p>
      <div className="vt-w"><table className="vt sp-t"><tbody>
        <tr><th>α</th>{SP.map(([d], i) => <th key={d}><button type="button" className="tg" onClick={() => setOpen(open.map((v, j) => j === i ? !v : v))}>{d}°</button></th>)}</tr>
        {['sin α', 'cos α', 'tan α', 'cot α'].map((h, r) => <tr key={h}><th>{h}</th>{SP.map((row, i) => <td key={i}>{open[i] ? <M t={String(row[r + 1])} /> : "?"}</td>)}</tr>)}
      </tbody></table></div>
      <div className="fig-btns"><button type="button" className="tg" onClick={() => setOpen(SP.map(() => true))}>Mở tất cả</button><button type="button" className="tg" onClick={() => setOpen(SP.map(() => false))}>Đóng tất cả</button></div>
    </div>
  );
}
