import { useState } from 'react';
import { Sol, Unsol, useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Toggle } from '../../ui/Slider';
import { num } from '../../lib/fmt';

const W = 640;
const tx = (v: number, d = 6) => num(+v.toFixed(d), d).replace('−', '-').replace(',', '{,}');

/* ---------- Khởi động: đo bút chì bằng hai loại thước ---------- */
export function Ruler() {
  const [L, setL] = useState(12.37), [mm, setMm] = useState(false), [show, setShow] = useState(false);
  const pad = 26, X = (c: number) => pad + (c / 15) * (W - 2 * pad), H = 170;
  const solved = useSolved();
  const st = mm ? 0.1 : 1, read = Math.round(L / st) * st, d = st / 2;
  const tk: number[] = []; for (let c = 0; c <= 15 + 1e-9; c += mm ? 0.1 : 0.5) tk.push(+c.toFixed(1));
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Bạn đo chiếc bút chì. Thước càng chia nhỏ thì kết quả càng gần độ dài thật, nhưng không bao giờ đúng tuyệt đối.</p>
      <div className="fig-btns">
        <Toggle on={!mm} set={() => setMm(false)}>Thước chia cm</Toggle>
        <Toggle on={mm} set={() => setMm(true)}>Thước chia mm</Toggle>
        <Sol><Toggle on={show} set={setShow}>Hiện độ dài thật</Toggle></Sol>
        <button type="button" className="tg" onClick={() => { setL(+(6 + Math.random() * 8).toFixed(3)); setShow(false); }}>Đo vật khác</button>
      </div>
      <svg className="sc" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Thước đo bút chì">
        <rect width={W} height={H} rx="10" className="pl-bg" />
        <rect x={X(0)} y={22} width={X(L) - X(0)} height={30} rx="6" className="ruler-bar" />
        <path d={`M${X(L)} 22l26 15l-26 15z`} className="ruler-bar" />
        {solved && <line x1={X(read - d)} x2={X(read + d)} y1={66} y2={66} className="ruler-iv" />}
        <rect x={pad - 10} y={78} width={W - 2 * pad + 20} height={64} rx="6" className="ruler-body" />
        {tk.map(c => { const big = Math.abs(c - Math.round(c)) < 1e-9, half = Math.abs(c * 2 - Math.round(c * 2)) < 1e-9;
          return <g key={c}><line x1={X(c)} x2={X(c)} y1={78} y2={78 + (big ? 26 : half ? 18 : 10)} className={'ruler-tk' + (big ? ' big' : '')} />{big && <text x={X(c)} y={128} className="ruler-t" textAnchor="middle">{c}</text>}</g>; })}
      </svg>
      <Unsol><p className="fig-eq"><span>Đọc được khoảng <b>{tx(read, 1).replace('{,}', ',')} cm</b>. Độ dài thật của bút có đúng bằng số này không? Nó có thể nằm trong khoảng nào, và em có thể sai nhiều nhất bao nhiêu?</span></p></Unsol>
      <Sol><p className="fig-eq"><M t={`\\text{Đọc được } a = ${tx(read, 1)}\\ \\text{cm},\\quad \\bar a \\in [${tx(read - d, 2)};\\,${tx(read + d, 2)}],\\quad d = ${tx(d, 2)}`} /></p>
      <p className="muted" style={{ margin: 0 }}>Vạch xanh là khoảng chắc chắn chứa độ dài thật <M t="\bar a" />.{show && <> Độ dài thật là <M t={`${tx(L, 3)}`} /> cm, sai số tuyệt đối <M t={`\\Delta_a = |\\bar a - a| = ${tx(Math.abs(L - read), 3)}`} />, không vượt quá <M t={`d = ${tx(d, 2)}`} />.</>}</p></Sol>
    </div>
  );
}

/* ---------- Kính lúp: các giá trị gần đúng của π ---------- */
const PI_A: [string, number][] = [['3', 3], ['3{,}14', 3.14], ['\\tfrac{22}{7}', 22 / 7], ['3{,}1416', 3.1416], ['\\tfrac{355}{113}', 355 / 113]];
export function PiLab() {
  const [k, setK] = useState(1);
  const [t, a] = PI_A[k], D = Math.abs(Math.PI - a), hw = D * 1.8, lo = Math.min(a, Math.PI) - hw * 0.4, hi = lo + D + hw * 0.8;
  const pad = 40, X = (v: number) => pad + (v - lo) / (hi - lo) * (W - 2 * pad), H = 120;
  const dg = Math.max(0, Math.ceil(-Math.log10(D)) + 1);
  return (
    <div className="fig nw">
      <div className="fig-btns">{PI_A.map(([s], i) => <Toggle key={i} on={k === i} set={() => setK(i)}><M t={s} /></Toggle>)}</div>
      <svg className="sc" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Phóng to quanh số pi">
        <rect width={W} height={H} rx="10" className="pl-bg" />
        <line x1={pad - 20} x2={W - pad + 20} y1={60} y2={60} className="sc-ax" />
        <line x1={X(a)} x2={X(Math.PI)} y1={60} y2={60} className="ruler-iv" />
        <g className="sc-m me"><line x1={X(Math.PI)} x2={X(Math.PI)} y1={30} y2={60} /><circle cx={X(Math.PI)} cy={60} r={7} className="bx-o" style={{ fill: 'var(--ok)' }} /><text x={X(Math.PI)} y={22} textAnchor="middle">π</text></g>
        <g className="sc-m mu"><line x1={X(a)} x2={X(a)} y1={60} y2={90} /><circle cx={X(a)} cy={60} r={7} style={{ fill: 'var(--brand)' }} /><text x={X(a)} y={108} textAnchor="middle">a</text></g>
      </svg>
      <p className="fig-eq"><M t={`\\pi = 3{,}14159265\\ldots,\\quad a = ${t} \\approx ${tx(a, Math.min(9, dg + 2))}`} /></p>
      <p className="fig-eq"><M t={`\\Delta_a = |\\pi - a| \\approx ${tx(D, Math.min(9, dg + 1))},\\qquad \\delta_a = \\frac{\\Delta_a}{|a|} \\approx ${tx(D / a * 100, Math.min(8, dg))}\\%`} /></p>
      <p className="muted" style={{ margin: 0 }}>Hình đã phóng to sao cho <M t="a" /> và <M t="\pi" /> luôn cách nhau một đoạn dễ thấy. Thực tế, với <M t="\tfrac{355}{113}" /> hai điểm gần nhau tới mức phải phóng to hàng triệu lần mới tách ra được.</p>
    </div>
  );
}

/* ---------- Quy tròn theo độ chính xác ---------- */
const NUMS = [2841675, 3.14159265, 0.0482316];
const DS = [[3000, 300, 30, 3], [0.2, 0.02, 0.002, 0.0002], [0.003, 0.0003, 0.00003]];
const ROW: Record<string, string> = { '10000': 'hàng chục nghìn', '1000': 'hàng nghìn', '100': 'hàng trăm', '10': 'hàng chục', '1': 'hàng đơn vị', '0.1': 'hàng phần mười', '0.01': 'hàng phần trăm', '0.001': 'hàng phần nghìn', '0.0001': 'hàng phần chục nghìn', '0.00001': 'hàng phần trăm nghìn', '0.000001': 'hàng phần triệu' };
export function unitFor(d: number) { let u = 1e-9; while (!(u > d * (1 + 1e-12))) u *= 10; return +u.toPrecision(1); }
export const roundTo = (a: number, u: number) => +(Math.round(a / u) * u).toFixed(Math.max(0, -Math.floor(Math.log10(u))));
export const rowName = (u: number) => ROW[String(u)] ?? '';
export function RoundLab() {
  const [i, setI] = useState(0), [j, setJ] = useState(1);
  const a = NUMS[i], d = DS[i][Math.min(j, DS[i].length - 1)], u = unitFor(d), r = roundTo(a, u);
  const dec = Math.max(0, -Math.floor(Math.log10(u)));
  const s = num(a, 8), parts = s.split(',');
  const intP = parts[0], frac = parts[1] || '';
  const pos = dec > 0 ? dec - 1 : null, ipos = dec === 0 ? intP.replace(/\s|\./g, '').length - 1 - Math.round(Math.log10(u)) : null;
  let cnt = -1;
  return (
    <div className="fig nw">
      <div className="fig-btns">{NUMS.map((x, k) => <Toggle key={k} on={i === k} set={() => { setI(k); setJ(1); }}><M t={tx(x, 8).replace(/(\d)(?=(\d{3})+(?!\d))/g, k === 0 ? '$1\\,' : '$1')} /></Toggle>)}</div>
      <div className="fig-btns"><span className="muted">Độ chính xác</span>{DS[i].map((x, k) => <Toggle key={k} on={j === k} set={() => setJ(k)}><M t={`d = ${tx(x, 6)}`} /></Toggle>)}</div>
      <p className="data-row" style={{ fontSize: 24, letterSpacing: 3 }}>
        {intP.split('').map((c, k) => { if (/\d/.test(c)) cnt++; return <span key={'i' + k} className={ipos !== null && /\d/.test(c) && cnt === ipos ? 'dk' : ''}>{c}</span>; })}
        {frac && <>,{frac.split('').map((c, k) => <span key={'f' + k} className={pos === k ? 'dk' : ''}>{c}</span>)}</>}
      </p>
      <p className="fig-eq"><span><M t={`d = ${tx(d, 6)} < ${tx(u, 6)}`} />, nên quy tròn đến <b>{rowName(u)}</b> (hàng thấp nhất mà <M t="d" /> còn nhỏ hơn một đơn vị của hàng đó).</span></p>
      <p className="fig-eq"><M t={`a \\approx ${i === 0 ? tx(r, dec).replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1\\,') : tx(r, dec)}`} /></p>
      <p className="muted" style={{ margin: 0 }}>Chữ số tô màu là chữ số cuối cùng được giữ lại. Chữ số liền sau nó từ 5 trở lên thì cộng thêm 1, nhỏ hơn 5 thì giữ nguyên.</p>
    </div>
  );
}
