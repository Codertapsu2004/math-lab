import { useState } from 'react';
import { Sol, Unsol, useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Plane, Dot, Seg } from '../../ui/Plane';
import { TermTable, tx, frac } from '../../ui/Seq';

/* ---------- Khởi động: gấp đôi tờ giấy ---------- */
const FAR: [number, string][] = [[0, 'vẫn thấp hơn mặt bàn học'], [7.5e2, 'đã cao hơn cái bàn học'], [3e3, 'đã cao hơn trần nhà'], [1e5, 'đã cao hơn tòa nhà 30 tầng'], [8.8e6, 'đã cao hơn đỉnh Everest'], [4e8, 'đã vượt độ cao của trạm vũ trụ quốc tế'], [3.84e11, 'đã vượt khoảng cách tới Mặt Trăng']];
export function Fold() {
  const [n0, setN] = useState(5);
  const solved = useSolved(), n = solved ? n0 : Math.min(n0, 10);
  const mm = 0.1 * 2 ** n;
  const far = [...FAR].reverse().find(f => mm >= f[0])![1];
  const show = Math.min(n, 7), L = 2 ** show, W = 600, H = 170, h = Math.max(1, (H - 30) / L);
  const nice = mm < 1000 ? `${tx(mm, 1)}\\ \\text{mm}` : mm < 1e6 ? `${tx(mm / 1000, 1)}\\ \\text{m}` : `${tx(mm / 1e6, 0).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}\\ \\text{km}`;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Một tờ giấy dày 0,1 mm. Mỗi lần gấp đôi, độ dày nhân 2. Gấp 42 lần thì cao bao nhiêu?</p>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: 600, display: 'block', margin: '0 auto' }} role="img" aria-label="Các lớp giấy chồng lên nhau">
        {Array.from({ length: L }, (_, i) => <rect key={i} x={W / 2 - 150} y={H - 10 - (i + 1) * h} width={300} height={h} fill={i % 2 ? 'var(--surface-2)' : 'var(--sun)'} stroke="var(--edge)" strokeWidth={L > 64 ? 0.3 : 1.2} />)}
        {n > 7 && <text x={W / 2} y={18} textAnchor="middle" className="pl-n">{`(chỉ vẽ 128 lớp, thực tế có ${2 ** n > 1e6 ? 'hơn một triệu' : 2 ** n} lớp)`}</text>}
      </svg>
      <div className="fig-ctl"><Slider label={<>Số lần gấp <M t={`n = ${n}`} /></>} v={n} set={setN} min={0} max={solved ? 42 : 10} step={1} /></div>
      <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Gấp {n} lần: dày khoảng <M t={nice} />. Em đoán xem, gấp đến lần thứ 42 thì cao cỡ nào: bằng cái bàn, ngôi nhà, hay hơn nữa?</p></Unsol>
      <Sol><p className="fig-eq ok" style={{ margin: 0 }}><span>Sau {n} lần gấp, độ dày là <M t={`0{,}1\\cdot 2^{${n}} \\approx ${nice}`} />, {far}.</span></p></Sol>
    </div>
  );
}

/* ---------- Thao tác: dựng cấp số nhân ---------- */
const QS = [-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2, 3];
export function GPLab() {
  const [u1, setU] = useState(1), [qi, setQi] = useState(7), [k, setK] = useState(4);
  const q = QS[qi], N = 8, us = Array.from({ length: N }, (_, i) => u1 * q ** i);
  const cap = (v: number) => Math.max(-40, Math.min(40, v));
  const lo = Math.min(0, ...us.map(cap)), hi = Math.max(0, ...us.map(cap)), pad = Math.max(0.6, (hi - lo) * 0.1);
  const v = { x0: -0.6, x1: N + 0.8, y0: lo - pad, y1: hi + pad };
  const span = v.y1 - v.y0, ys = span > 40 ? 10 : span > 16 ? 4 : span > 6 ? 1 : 0.5;
  const kind = q > 1 && u1 > 0 ? 'tăng rất nhanh' : q > 1 ? 'giảm rất nhanh' : q === 1 ? 'là dãy hằng' : q > 0 ? 'dần về 0, không đổi dấu' : q === -1 ? 'nhảy qua lại giữa hai giá trị' : q > -1 ? 'đổi dấu liên tục và dần về 0' : 'đổi dấu liên tục, độ lớn tăng nhanh';
  return (
    <div className="fig nw">
      <Plane v={v} H={300} ystep={ys} ylabel={ys}>
        {us.map((u, i) => <Seg key={'s' + i} x1={i + 1} y1={0} x2={i + 1} y2={cap(u)} cls="sg-dash" />)}
        {us.slice(0, -1).map((u, i) => Math.abs(us[i + 1]) <= 40 && Math.abs(u) <= 40 ? <Seg key={'c' + i} x1={i + 1} y1={u} x2={i + 2} y2={us[i + 1]} cls="sg-d" /> : null)}
        {us.map((u, i) => Math.abs(u) <= 40 && <Dot key={i} x={i + 1} y={u} r={i + 1 === k ? 8 : 5.5} cls={i + 1 === k ? 'dt dt-v' : 'dt dt-c'} />)}
      </Plane>
      <div className="fig-ctl">
        <Slider label={<M t={`u_1 = ${tx(u1, 1)}`} />} v={u1} set={x => setU(x === 0 ? 0.5 : x)} min={-3} max={3} step={0.5} />
        <Slider label={<>Công bội <M t={`q = ${tx(q, 1)}`} /></>} v={qi} set={setQi} min={0} max={QS.length - 1} step={1} show={tx(q, 1).replace('{,}', ',')} />
        <Slider label={<>Số hạng thứ <M t={`n = ${k}`} /></>} v={k} set={setK} min={1} max={N} step={1} />
      </div>
      <TermTable us={us} hi={k} d={3} />
      <p className="fig-eq" style={{ margin: 0 }}><span><M t={`u_{${k}} = u_1 q^{${k - 1}} = ${tx(u1, 1)}\\cdot (${tx(q, 1)})^{${k - 1}} = ${tx(us[k - 1])}`} />. Với công bội này, dãy {kind}.</span></p>
    </div>
  );
}

/* ---------- Quan sát: cắt đôi hình vuông ---------- */
export function HalfLab() {
  const [n, setN] = useState(4);
  const S = 300, x0 = 150, y0 = 10;
  const rects: [number, number, number, number][] = [];
  let x = 0, y = 0, w = 1, h = 1;
  for (let i = 0; i < 12; i++) {
    if (i % 2 === 0) { rects.push([x, y, w / 2, h]); x += w / 2; w /= 2; }
    else { rects.push([x, y, w, h / 2]); y += h / 2; h /= 2; }
  }
  const Sn = 1 - 0.5 ** n;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Tô một nửa hình vuông diện tích 1, rồi nửa phần còn lại, rồi nửa phần còn lại nữa… Phần đã tô là <M t="S_n = \tfrac12 + \tfrac14 + \cdots + \tfrac{1}{2^n}" />.</p>
      <svg viewBox={`0 0 600 ${S + 20}`} style={{ width: '100%', maxWidth: 600, display: 'block', margin: '0 auto' }} role="img" aria-label="Hình vuông bị chia đôi liên tiếp">
        <rect x={x0} y={y0} width={S} height={S} fill="var(--surface)" stroke="var(--edge)" strokeWidth={2.5} />
        {rects.map(([a, b, c, d], i) => <rect key={i} x={x0 + a * S} y={y0 + b * S} width={c * S} height={d * S} fill={i < n ? (i === n - 1 ? 'var(--sun)' : 'var(--brand)') : 'transparent'} opacity={i < n ? 0.85 : 1} stroke="var(--edge)" strokeWidth={1.5} />)}
        {rects.slice(0, Math.min(n, 4)).map(([a, b, c, d], i) => <text key={'t' + i} x={x0 + (a + c / 2) * S} y={y0 + (b + d / 2) * S + 6} textAnchor="middle" className="pl-tag" style={{ fontSize: 18 - 2 * i }}>{`1/${2 ** (i + 1)}`}</text>)}
      </svg>
      <div className="fig-ctl"><Slider label={<>Số lần tô <M t={`n = ${n}`} /></>} v={n} set={setN} min={1} max={12} step={1} /></div>
      <p className="fig-eq ok" style={{ margin: 0 }}><span><M t={`S_{${n}} = \\dfrac{\\tfrac12\\left(1 - \\left(\\tfrac12\\right)^{${n}}\\right)}{1 - \\tfrac12} = 1 - \\dfrac{1}{${2 ** n}} = ${frac(2 ** n - 1, 2 ** n).replace('\\tfrac', '\\dfrac')} \\approx ${tx(Sn, 4)}`} />. Phần chưa tô luôn bằng đúng ô cuối vừa tô.</span></p>
    </div>
  );
}
