import { useState } from 'react';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Ask } from '../../ui/Ask';
import { useWarm } from '../../ui/Open';
import { Plane, Curve, Dot, VLine } from '../../ui/Plane';
import { C } from '../l10-24/lab';
import { num } from '../../lib/fmt';

const k3 = (v: number) => num(v, 3).replace(',', '{,}');
export const bday = (k: number) => { let q = 1; for (let i = 0; i < k; i++) q *= (365 - i) / 365; return 1 - q; };

/* ---------- Khởi động: nghịch lí ngày sinh ---------- */
export function Birthday() {
  const [k, setK] = useState(10);
  if (useWarm()) return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Một năm có 365 ngày. Trong một nhóm người, khả năng có hai người trùng ngày sinh là bao nhiêu? Theo em, nhóm cần ít nhất bao nhiêu người để khả năng ấy vượt quá một nửa (50%)?</p>
      <Ask q="Em đoán: cần ít nhất bao nhiêu người?" ans={23} tol={0} unit="người" />
      <p className="muted" style={{ margin: 0 }}>Hỏi thử vài bạn trong lớp xem mỗi người đoán bao nhiêu. Câu trả lời đúng có thể làm cả lớp bất ngờ.</p>
    </div>
  );
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Lớp bạn có <M t="k" /> người. Theo bạn, cần bao nhiêu người để khả năng có hai bạn trùng ngày sinh vượt quá một nửa? Kéo thanh trượt để xem khả năng ấy thay đổi theo số người.</p>
      <Plane v={{ x0: -4, x1: 72, y0: -0.12, y1: 1.12 }} H={300} step={10} label={10} ystep={0.25} ylabel={0.5}>
        <Curve f={x => { const a = Math.floor(x), t = x - a; return bday(a) * (1 - t) + bday(a + 1) * t; }} from={1} to={70} n={140} />
        <VLine x={k} />
        <Dot x={k} y={bday(k)} r={7} cls="dt dt-v" />
      </Plane>
      <div className="fig-ctl"><Slider label={<M t={`k = ${k}`} />} v={k} set={setK} min={2} max={70} step={1} /></div>
      <p className="fig-eq"><M t={`P = 1 - \\frac{A_{365}^{${k}}}{365^{${k}}} \\approx ${k3(bday(k))}`} /></p>
      <p className="muted" style={{ margin: 0 }}>Chỉ cần 23 người là khả năng có hai người trùng ngày sinh đã vượt 50%, và với 50 người thì gần như chắc chắn (khoảng 97%). Bí quyết là tính qua biến cố đối "mọi người sinh khác ngày" (bỏ qua năm nhuận).</p>
    </div>
  );
}

/* ---------- Phòng thực hành: lấy bi, công thức và thí nghiệm ---------- */
export function UrnLab() {
  const [r, setR] = useState(5), [b, setB] = useState(4), [k, setK] = useState(3), [j, setJ] = useState(2), [sim, setSim] = useState<[number, number]>([0, 0]);
  const kk = Math.min(k, r + b), jj = Math.min(j, kk), T = C(r + b, kk), F = C(r, jj) * C(b, kk - jj);
  const run = (n: number) => {
    let hit = 0;
    for (let t = 0; t < n; t++) { const bag = [...Array(r).fill(1), ...Array(b).fill(0)]; let red = 0; for (let i = 0; i < kk; i++) { const p = Math.floor(Math.random() * bag.length); red += bag[p]; bag.splice(p, 1); } if (red === jj) hit++; }
    setSim(([h, N]) => [h + hit, N + n]);
  };
  const reset = (f: (v: number) => void) => (v: number) => { f(v); setSim([0, 0]); };
  return (
    <div className="fig nw">
      <div className="fig-ctl">
        <Slider label={<span style={{ color: 'var(--brand)' }}>Bi đỏ: {r}</span>} v={r} set={reset(setR)} min={1} max={8} step={1} />
        <Slider label={<span style={{ color: 'var(--accent)' }}>Bi xanh: {b}</span>} v={b} set={reset(setB)} min={1} max={8} step={1} />
        <Slider label={<>Lấy ra: {kk} bi</>} v={kk} set={reset(setK)} min={1} max={Math.min(6, r + b)} step={1} />
        <Slider label={<>Đúng {jj} bi đỏ</>} v={jj} set={reset(setJ)} min={0} max={kk} step={1} />
      </div>
      <div className="urn" aria-hidden="true">{Array.from({ length: r }, (_, i) => <span key={'r' + i} className="ball r" />)}{Array.from({ length: b }, (_, i) => <span key={'b' + i} className="ball b" />)}</div>
      <p className="fig-eq"><M t={`P = \\frac{C_{${r}}^{${jj}}\\cdot C_{${b}}^{${kk - jj}}}{C_{${r + b}}^{${kk}}} = \\frac{${C(r, jj)}\\cdot ${C(b, kk - jj)}}{${T}} = \\frac{${F}}{${T}} \\approx ${k3(F / T)}`} /></p>
      <div className="fig-btns"><button type="button" className="tg" onClick={() => run(100)}>Bốc thử 100 lần</button><button type="button" className="tg" onClick={() => run(1000)}>Bốc thử 1000 lần</button><button type="button" className="tg" onClick={() => setSim([0, 0])}>Xóa</button></div>
      <p className="fig-eq"><span>{sim[1] ? <>Thí nghiệm: {sim[0]} lần thành công trong {sim[1]} lần bốc, tần suất <M t={`\\approx ${k3(sim[0] / sim[1])}`} /></> : 'Chưa bốc lần nào.'}</span></p>
      <p className="muted" style={{ margin: 0 }}>Chọn đỏ và chọn xanh là hai công đoạn nên nhân; mẫu số là mọi cách bốc {kk} bi từ {r + b} bi.</p>
    </div>
  );
}
