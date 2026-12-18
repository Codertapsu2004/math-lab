import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { DotCols, BoxPlot, mean, quart, vari, sd, fences, outliers, fromCounts, n2, t2 } from '../../ui/Stat';

const W = 640;
const cnt = (xs: number[], lo: number, hi: number) => Array.from({ length: hi - lo + 1 }, (_, i) => xs.filter(x => x === lo + i).length);

/* ---------- Khởi động: hai xạ thủ cùng điểm trung bình ---------- */
const A = [8, 8, 7, 9, 8, 8, 9, 7, 8, 8], B = [10, 6, 9, 5, 10, 7, 10, 6, 9, 8];
export function Shooters() {
  const [s, setS] = useState(false);
  const row = (xs: number[], name: string) => <div>
    <p style={{ margin: '0 0 4px' }}><b>{name}</b>: <M t={xs.join(';\\ ')} /></p>
    <DotCols lo={5} hi={10} counts={cnt(xs, 5, 10)} maxH={6} marks={[{ x: mean(xs), label: 'x̄ = ' + n2(mean(xs)), cls: 'mu' }]} unit="điểm" />
    {s && <p className="fig-eq"><M t={`R = ${Math.max(...xs) - Math.min(...xs)},\\quad s^2 = ${t2(vari(xs))},\\quad s \\approx ${t2(sd(xs))}`} /></p>}
  </div>;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Hai xạ thủ mỗi người bắn 10 phát. Điểm trung bình của cả hai đều là 8. Nếu chỉ được chọn một người đi thi, bạn chọn ai?</p>
      {row(A, 'Xạ thủ An')}{row(B, 'Xạ thủ Bình')}
      <Unsol><p className="fig-eq"><span>Điểm trung bình bằng nhau, vậy dựa vào đâu để chọn? Nhìn cách các chấm điểm của mỗi người nằm trên trục và thử tìm một con số nói lên sự khác nhau đó.</span></p></Unsol>
      <Sol>
        <div className="fig-btns"><Toggle on={s} set={setS}>Hiện các số đo độ phân tán</Toggle></div>
        <p className="muted" style={{ margin: 0 }}>Số trung bình giống nhau, nhưng điểm của An dồn sát quanh 8, còn của Bình trải từ 5 đến 10. Các số đo độ phân tán (khoảng biến thiên, phương sai, độ lệch chuẩn) của An nhỏ hơn, nên An bắn ổn định hơn.</p>
      </Sol>
    </div>
  );
}

/* ---------- Biểu đồ chấm, biểu đồ hộp, các số đo phân tán ---------- */
const PRE: [string, number[]][] = [
  ['Tập trung', [0, 0, 0, 0, 2, 5, 5, 2, 0, 0, 0]],
  ['Trải rộng', [1, 1, 2, 1, 2, 1, 2, 1, 2, 1, 1]],
  ['Có ngoại lệ', [1, 0, 0, 0, 0, 1, 3, 4, 3, 1, 0]],
];
export function SpreadLab() {
  const [c, setC] = useState(PRE[2][1]);
  const xs = fromCounts(0, c), n = xs.length, [q1, , q3] = quart(xs), f = fences(xs), out = outliers(xs);
  const R = n ? Math.max(...xs) - Math.min(...xs) : NaN;
  return (
    <div className="fig nw">
      <div className="fig-btns">{PRE.map(([t, v]) => <button key={t} type="button" className="tg" onClick={() => setC(v)}>{t}</button>)}
        <button type="button" className="tg" onClick={() => setC(Array(11).fill(0))}>Xóa hết</button></div>
      <DotCols lo={0} hi={10} counts={c} set={setC} hot={v => n >= 4 && (v < f.lo || v > f.hi)} marks={n ? [{ x: q1, label: 'Q₁', cls: 'q' }, { x: q3, label: 'Q₃', cls: 'q' }] : []} unit="điểm" />
      {n >= 2 && <BoxPlot rows={[{ xs }]} lo={0} hi={10} />}
      <div className="stat-grid">
        <div><span>Khoảng biến thiên</span><b>R = {n2(R)}</b></div>
        <div className="q"><span>Khoảng tứ phân vị</span><b>ΔQ = {n2(q3 - q1)}</b></div>
        <div className="mu"><span>Phương sai</span><b>s² = {n2(vari(xs))}</b></div>
        <div className="mu"><span>Độ lệch chuẩn</span><b>s = {n2(sd(xs))}</b></div>
      </div>
      {n >= 4 && <p className="fig-eq"><M t={`Q_1 - 1{,}5\\Delta_Q = ${t2(f.lo)},\\quad Q_3 + 1{,}5\\Delta_Q = ${t2(f.hi)}`} /></p>}
      <p className={out.length ? 'no' : 'muted'} style={{ margin: 0 }}>{n < 4 ? 'Thêm ít nhất 4 chấm để xét giá trị ngoại lệ.' : out.length ? <>Giá trị ngoại lệ (chấm đỏ): {[...new Set(out)].join('; ')}. Chúng nằm ngoài đoạn trên.</> : 'Không có giá trị ngoại lệ.'}</p>
    </div>
  );
}

/* ---------- Phương sai là diện tích trung bình của các hình vuông ---------- */
const COL = ['var(--brand)', 'var(--pink)', 'var(--ok)', '#d98a00', 'var(--grape)'];
export function VarLab() {
  const [xs, setXs] = useState([2, 4, 5, 7, 9]);
  const m = mean(xs), pad = 30, k = (W - 2 * pad) / 12, X = (v: number) => pad + (v + 1) * k, base = 250, H = 300;
  const set = (i: number) => (v: number) => setXs(xs.map((x, j) => j === i ? v : x));
  return (
    <div className="fig nw">
      <div className="fig-ctl">{xs.map((x, i) => <Slider key={i} label={<span style={{ color: COL[i] }}>● <M t={`x_${i + 1}`} /></span>} v={x} min={0} max={10} step={1} set={set(i)} />)}</div>
      <svg className="sc" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Các hình vuông độ lệch">
        <rect width={W} height={H} rx="10" className="pl-bg" />
        {xs.map((x, i) => { const d = x - m, a = Math.abs(d) * k; return <rect key={i} x={Math.min(X(x), X(m))} y={base - a} width={a} height={a} style={{ fill: `color-mix(in oklab,${COL[i]} 16%,transparent)`, stroke: COL[i], strokeWidth: 2.5 }} />; })}
        <line x1={pad - 10} x2={W - pad + 10} y1={base} y2={base} className="sc-ax" />
        {Array.from({ length: 11 }, (_, t) => <g key={t}><line x1={X(t)} x2={X(t)} y1={base - 5} y2={base + 5} className="sc-ax" /><text x={X(t)} y={base + 26} className="sc-n" textAnchor="middle">{t}</text></g>)}
        {xs.map((x, i) => <circle key={i} cx={X(x)} cy={base} r={8} style={{ fill: COL[i], stroke: 'var(--ink)', strokeWidth: 2 }} />)}
        <g className="sc-m mu"><line x1={X(m)} x2={X(m)} y1={10} y2={base} /><text x={X(m)} y={H - 4} textAnchor="middle">x̄ = {n2(m)}</text></g>
      </svg>
      <p className="fig-eq"><span><M t={`s^2 = \\frac{${xs.map(x => `(${x} - ${t2(m)})^2`).join(' + ')}}{5} = ${t2(vari(xs))}`} /></span></p>
      <p className="fig-eq"><M t={`s = \\sqrt{s^2} \\approx ${t2(sd(xs))}`} /></p>
      <p className="muted" style={{ margin: 0 }}>Mỗi hình vuông có cạnh bằng khoảng cách từ một số liệu tới <M t="\bar x" />. Phương sai là <b>diện tích trung bình</b> của năm hình vuông. Kéo một số ra xa: hình vuông của nó to rất nhanh.</p>
    </div>
  );
}
