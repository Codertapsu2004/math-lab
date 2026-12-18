import { useState } from 'react';
import { Sol, Unsol, useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Plane, Curve, Dot, Seg } from '../../ui/Plane';
import { tx } from '../../ui/Seq';

/* ---------- Khởi động: số e ---------- */
const NS: [number, string][] = [[1, 'mỗi năm'], [2, 'mỗi nửa năm'], [4, 'mỗi quý'], [12, 'mỗi tháng'], [52, 'mỗi tuần'], [365, 'mỗi ngày'], [8760, 'mỗi giờ'], [525600, 'mỗi phút']];
export function EulerLab() {
  const [k, setK] = useState(3);
  const solved = useSolved();
  const [n, nm] = NS[k], v = (1 + 1 / n) ** n;
  const W = 600, x0 = 40, P = (y: number) => x0 + (y - 2) * 600;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Một ngân hàng tưởng tượng trả lãi 100% một năm. Gửi 1 đồng, nếu chia năm thành <M t="n" /> kì và tính lãi kép mỗi kì thì cuối năm có <M t="\left(1 + \tfrac1n\right)^n" /> đồng. Chia càng nhỏ thì được bao nhiêu?</p>
      <svg viewBox={`0 0 ${W} 90`} style={{ width: '100%', maxWidth: 600, display: 'block', margin: '0 auto' }} role="img" aria-label="Số tiền cuối năm trên trục số">
        <line x1={x0} x2={P(2.85)} y1={50} y2={50} stroke="var(--edge)" strokeWidth={2.5} />
        {[2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8].map(t => <g key={t}><line x1={P(t)} x2={P(t)} y1={44} y2={56} stroke="var(--edge)" strokeWidth={1.5} /><text x={P(t)} y={76} textAnchor="middle" className="pl-n">{String(t).replace('.', ',')}</text></g>)}
        {solved && <><line x1={P(Math.E)} x2={P(Math.E)} y1={18} y2={56} className="lim-l" />
        <text x={P(Math.E) + 6} y={22} className="pl-tag" style={{ fontSize: 14 }}>e</text></>}
        <circle cx={P(v)} cy={50} r={9} fill="var(--sun)" stroke="var(--edge)" strokeWidth={2} />
      </svg>
      <div className="fig-ctl"><Slider label={<>Tính lãi {nm}: <M t={`n = ${n.toLocaleString('vi-VN')}`} /></>} v={k} set={setK} min={0} max={NS.length - 1} step={1} show={n.toLocaleString('vi-VN')} /></div>
      <p className="fig-eq ok" style={{ margin: 0 }}><span><M t={`\\left(1 + \\tfrac{1}{${n}}\\right)^{${n}} \\approx ${tx(v, 6)}`} />.<Unsol> Chia càng nhỏ thì tiền càng nhiều. Vậy nếu chia vô cùng nhỏ, ngân hàng có phải trả vô số tiền không?</Unsol><Sol> Số tiền tăng nhưng không vượt quá <M t="e \approx 2{,}718282" />. Số <M t="e = \lim \left(1 + \tfrac1n\right)^n" /> là cơ số của lôgarit tự nhiên <M t="\ln" />.</Sol></span></p>
    </div>
  );
}

/* ---------- Thao tác: đồ thị hàm mũ và lôgarit ---------- */
export function GraphLab() {
  const [a, setA] = useState(2), [lg, setLg] = useState(true), [mir, setMir] = useState(true);
  const b = Math.abs(a - 1) < 1e-9 ? 1.1 : a;
  const up = b > 1;
  const v = { x0: -4.5, x1: 6.5, y0: -4.5, y1: 6.5 };
  return (
    <div className="fig nw">
      <Plane v={v} H={420} W={420} step={1} label={1}>
        {mir && <Curve f={x => x} cls="cv-ghost" />}
        <Curve f={x => b ** x} n={400} />
        {lg && <Curve f={x => Math.log(x) / Math.log(b)} from={0.0005} cls="cv-3" n={600} />}
        <Dot x={0} y={1} r={6} cls="dt dt-v" label="(0; 1)" dx={-62} dy={-8} />
        {lg && <Dot x={1} y={0} r={6} cls="dt dt-ok" label="(1; 0)" dx={8} dy={22} />}
        <Dot x={1} y={b} r={5} cls="dt dt-c" />
      </Plane>
      <div className="fig-btns">
        <Toggle on={lg} set={setLg}>Hiện <M t="y = \log_a x" /></Toggle>
        <Toggle on={mir} set={setMir}>Hiện đường <M t="y = x" /></Toggle>
      </div>
      <div className="fig-ctl"><Slider label={<>Cơ số <M t={`a = ${tx(b, 1)}`} /></>} v={a} set={x => setA(Math.abs(x - 1) < 1e-9 ? (a < 1 ? 1.1 : 0.9) : x)} min={0.2} max={4} step={0.1} /></div>
      <p className={'fig-eq ok'} style={{ margin: 0 }}><span>Với <M t={`a = ${tx(b, 1)} ${up ? '> 1' : '< 1'}`} />, hai hàm cùng <b>{up ? 'đồng biến' : 'nghịch biến'}</b>. Đồ thị <M t="y = a^x" /> đi qua <M t="(0;\ 1)" />, nằm trên trục hoành, nhận <M t="Ox" /> làm tiệm cận. {lg && <>Đồ thị <M t="y = \log_a x" /> đi qua <M t="(1;\ 0)" />, nằm bên phải trục tung, đối xứng với đồ thị hàm mũ qua đường <M t="y = x" />.</>}</span></p>
    </div>
  );
}

/* ---------- Quan sát: cuộc đua tăng trưởng ---------- */
export function RaceLab() {
  const [X, setX] = useState(6);
  const fs: [string, (x: number) => number, string][] = [['\\log_2 x', x => Math.log2(x), 'cv-3'], ['x^2', x => x * x, 'cv-2'], ['2^x', x => 2 ** x, 'cv']];
  const top = Math.max(...fs.map(f => f[1](X))) * 1.1;
  const v = { x0: -X * 0.08, x1: X * 1.08, y0: -top * 0.08, y1: top };
  const ys = top > 5000 ? 10 ** Math.floor(Math.log10(top / 2)) : top > 500 ? 100 : top > 60 ? 20 : top > 12 ? 5 : 1;
  return (
    <div className="fig nw">
      <Plane v={v} H={300} step={X > 12 ? 2 : 1} label={X > 12 ? 4 : 2} ystep={ys} ylabel={ys} noNums={top > 5000}>
        {fs.map(([, f, c]) => <Curve key={c} f={f} from={0.01} to={X} cls={c} n={400} />)}
        {fs.map(([, f, c], i) => <Dot key={'d' + c} x={X} y={f(X)} r={6} cls={['dt dt-v', 'dt dt-c', 'dt dt-bad'][i]} />)}
      </Plane>
      <div className="fig-ctl"><Slider label={<M t={`x = ${X}`} />} v={X} set={setX} min={2} max={20} step={1} /></div>
      <p className="fig-eq" style={{ margin: 0 }}><span><M t={`\\log_2 ${X} \\approx ${tx(Math.log2(X), 2)},\\quad ${X}^2 = ${X * X},\\quad 2^{${X}} = ${(2 ** X).toLocaleString('vi-VN')}`} />. {X < 4 ? 'Lúc đầu x² còn nhanh hơn.' : X === 4 ? 'Tại x = 4 thì 2^x đuổi kịp x².' : 'Hàm mũ bỏ xa lũy thừa, còn lôgarit tăng rất chậm.'}</span></p>
    </div>
  );
}
