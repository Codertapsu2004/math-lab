import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { DotCols, mean, median, quart, modes, sortN, fromCounts, n2, t2, type Mark } from '../../ui/Stat';
import { num } from '../../lib/fmt';

const W = 640;

/* ---------- Khởi động: lương của một xưởng nhỏ ---------- */
export function Salary() {
  const [boss, setBoss] = useState(15);
  const xs = [7, 8, 8, 9, 10, 11, boss], mu = mean(xs), me = median(xs);
  const lo = 5, hi = 82, pad = 30, X = (v: number) => pad + (v - lo) / (hi - lo) * (W - 2 * pad), H = 150;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Một xưởng có 6 thợ và 1 chủ xưởng. Lương tháng (triệu đồng) của thợ là 7, 8, 8, 9, 10, 11. Kéo lương của chủ xưởng lên xem hai con số "lương tiêu biểu" thay đổi thế nào.</p>
      <Slider label="Lương chủ xưởng" v={boss} min={12} max={80} step={1} set={setBoss} />
      <svg className="sc" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Lương trên trục số">
        <rect width={W} height={H} rx="10" className="pl-bg" />
        <line x1={pad - 10} x2={W - pad + 10} y1={78} y2={78} className="sc-ax" />
        {[10, 20, 30, 40, 50, 60, 70, 80].map(t => <g key={t}><line x1={X(t)} x2={X(t)} y1={72} y2={84} className="sc-ax" /><text x={X(t)} y={102} className="sc-n" textAnchor="middle">{t}</text></g>)}
        {xs.map((x, i) => { const k = xs.slice(0, i).filter(y => y === x).length; return <circle key={i} cx={X(x)} cy={64 - k * 18} r={8} className={'sc-dot' + (i === 6 ? ' hot' : '')} />; })}
        <g className="sc-m mu"><line x1={X(mu)} x2={X(mu)} y1={10} y2={112} /><path d={`M${X(mu)} 112l-7 10h14z`} /><text x={X(mu)} y={142} textAnchor="middle">trung bình</text></g>
        <g className="sc-m me"><path d={`M${X(me) - 7} 4h14l-7 10z`} /><line x1={X(me)} x2={X(me)} y1={10} y2={70} /><text x={X(me)} y={22} textAnchor="start" dx={8}>trung vị</text></g>
      </svg>
      <Unsol><p className="fig-eq"><span>Kéo lương chủ xưởng thật cao. Khi đó con số nào vẫn cho biết đúng "lương thường gặp" của người thợ trong xưởng? Vì sao con số kia lại không?</span></p></Unsol>
      <Sol><p className="fig-eq ok"><M t={`\\bar x = \\frac{7 + 8 + 8 + 9 + 10 + 11 + ${boss}}{7} \\approx ${t2(mu)}\\qquad M_e = ${t2(me)}`} /></p>
      <p className="muted" style={{ margin: 0 }}>{mu > 12 ? <>Trung bình đã vượt lương của mọi người thợ, nên không còn "tiêu biểu" cho xưởng nữa. Trung vị thì vẫn đứng yên ở 9.</> : <>Lúc này trung bình và trung vị còn gần nhau.</>}</p></Sol>
    </div>
  );
}

/* ---------- Biểu đồ chấm và các số đặc trưng ---------- */
const PRE: [string, number[]][] = [
  ['Đối xứng', [0, 0, 1, 2, 3, 4, 3, 2, 1, 0, 0]],
  ['Lệch phải', [0, 1, 3, 4, 3, 2, 1, 1, 0, 0, 1]],
  ['Lệch trái', [1, 0, 0, 1, 1, 2, 3, 4, 3, 2, 0]],
  ['Có ngoại lệ', [1, 0, 0, 0, 0, 0, 1, 3, 4, 2, 0]],
];
export function CenterLab() {
  const [c, setC] = useState(PRE[0][1]), [qm, setQm] = useState(false);
  const xs = fromCounts(0, c), s = sortN(xs), n = s.length;
  const mu = mean(xs), me = median(xs), [q1, q2, q3] = quart(xs), mo = modes(xs);
  const marks: Mark[] = !n ? [] : qm ? [{ x: q1, label: 'Q₁', cls: 'q' }, { x: q2, label: 'Q₂', cls: 'me' }, { x: q3, label: 'Q₃', cls: 'q' }]
    : [{ x: mu, label: 'x̄', cls: 'mu' }, { x: me, label: 'Mₑ', cls: 'me' }, ...mo.slice(0, 2).map((m, i) => ({ x: m, label: i ? 'M₀ ' : 'M₀', cls: 'mo' }))];
  const h = Math.floor(n / 2);
  const role = (i: number) => {
    const med = (a: number, len: number) => len % 2 ? [a + (len - 1) / 2] : [a + len / 2 - 1, a + len / 2];
    if (!qm) return med(0, n).includes(i) ? 'me' : '';
    if (med(0, n).includes(i)) return 'me';
    if (n >= 2 && (med(0, h).includes(i) || med(n - h, h).includes(i))) return 'q';
    return '';
  };
  return (
    <div className="fig nw">
      <div className="fig-btns">{PRE.map(([t, v]) => <button key={t} type="button" className="tg" onClick={() => setC(v)}>{t}</button>)}
        <button type="button" className="tg" onClick={() => setC(Array(11).fill(0))}>Xóa hết</button></div>
      <div className="fig-btns"><Toggle on={!qm} set={() => setQm(false)}>Trung bình, trung vị, mốt</Toggle><Toggle on={qm} set={() => setQm(true)}>Tứ phân vị</Toggle></div>
      <DotCols lo={0} hi={10} counts={c} set={setC} marks={marks} unit="điểm" />
      <p className="muted" style={{ margin: 0 }}>Chạm chỗ trống trong một cột để thêm một bạn đạt điểm đó, chạm vào chấm để bớt.</p>
      <p className="data-row">{n ? s.map((v, i) => <span key={i}>{i > 0 && (qm && n >= 2 && (i === h || (n % 2 === 1 && i === h + 1)) ? ' | ' : ', ')}<span className={role(i) ? 'dk' + (role(i) === 'q' ? ' q' : '') : ''}>{v}</span></span>) : 'Chưa có số liệu'}</p>
      <div className="stat-grid">
        <div><span>Cỡ mẫu</span><b>n = {n}</b></div>
        <div className="mu"><span>Số trung bình</span><b>{n2(mu)}</b></div>
        <div className="me"><span>Trung vị</span><b>{n2(me)}</b></div>
        <div className="mo"><span>Mốt</span><b>{n ? (mo.length ? mo.map(m => num(m)).join('; ') : 'không có') : '—'}</b></div>
        <div className="q"><span>Q₁ ; Q₃</span><b>{n2(q1)} ; {n2(q3)}</b></div>
      </div>
      {qm && n >= 2 && <p className="muted" style={{ margin: 0 }}>Dãy đã xếp tăng. Trung vị <M t={`Q_2 = ${t2(q2)}`} /> chia dãy làm hai nửa (gạch đứng). <M t="Q_1" /> là trung vị nửa dưới, <M t="Q_3" /> là trung vị nửa trên{n % 2 ? ', số đứng giữa không thuộc nửa nào' : ''}.</p>}
    </div>
  );
}
