import { useState } from 'react';
import { useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Plane, Curve, Dot, Seg } from '../../ui/Plane';
import { nf, nt } from '../../ui/Fn';

const V = 330, S = (r: number) => 2 * Math.PI * r * r + (2 * V) / r, R0 = Math.cbrt(V / (2 * Math.PI));
/** Khởi động: lon nước tốn ít vỏ nhất. */
export function CanLab() {
  const [r, setR] = useState(2.5), h = V / (Math.PI * r * r), K = 14;
  const solved = useSolved();
  const w = 2 * r * K, hh = Math.min(h * K, 300), best = Math.abs(r - R0) < 0.08;
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Một lon hình trụ chứa 330 ml. Chọn bán kính đáy <M t="r" /> (cm) thế nào để tốn ít nhôm làm vỏ nhất?</p>
    <div className="duo">
      <svg className="sc" viewBox="0 0 220 320" role="img" aria-label="Lon hình trụ">
        <g transform={`translate(${110 - w / 2} ${310 - hh})`}>
          <rect x={0} y={0} width={w} height={hh} className="can" />
          <ellipse cx={w / 2} cy={0} rx={w / 2} ry={Math.max(3, w / 8)} className="can-top" />
          <ellipse cx={w / 2} cy={hh} rx={w / 2} ry={Math.max(3, w / 8)} className="can" />
        </g>
        <text x="110" y="18" textAnchor="middle" className="lbl">h = {nf(h, 1)} cm</text>
      </svg>
      <Plane v={{ x0: -1, x1: 8, y0: -40, y1: 600 }} H={300} W={300} step={1} label={2} ystep={100} ylabel={200} aria="Diện tích vỏ theo bán kính">
        <Curve f={S} from={1.2} to={8} />
        {solved && <Dot x={R0} y={S(R0)} cls="dt dt-v" label="nhỏ nhất" dy={24} dx={-30} />}
        <Dot x={r} y={S(r)} cls="dt dt-c" />
      </Plane>
    </div>
    <div className="fig-ctl"><Slider label={<>Bán kính <M t="r" /></>} v={r} set={setR} min={1.4} max={7} step={0.02} show={nf(r) + ' cm'} /></div>
    <p className={'fig-eq ' + (best ? 'ok' : '')}><span>Diện tích vỏ <M t={`S = 2\\pi r^2 + \\tfrac{660}{r} \\approx ${nt(S(r), 1)}`} /> cm². {best && !solved ? 'Có vẻ đây là chỗ thấp nhất. Làm sao tính đúng bán kính ấy, không cần dò?' : best ? <>Gần mức nhỏ nhất: <M t="S'(r) = 4\pi r - \tfrac{660}{r^2} = 0" /> cho <M t="r = \sqrt[3]{\tfrac{165}{\pi}} \approx 3{,}74" /> cm, lúc đó chiều cao bằng đường kính.</> : 'Kéo r để tìm chỗ thấp nhất của đồ thị.'}</span></p>
  </div>;
}

const A = 3, B = 4, D = 10, v1 = 5, v2 = 2;
const T = (x: number) => Math.hypot(A, x) / v1 + Math.hypot(B, D - x) / v2;
const xBest = (() => { let bx = 0, bt = 1e9; for (let x = 0; x <= D; x += 0.001) { const t = T(x); if (t < bt) { bt = t; bx = x; } } return bx; })();
/** Thao tác: cứu hộ trên bãi biển. */
export function GuardLab() {
  const [x, setX] = useState(5), K = 34, ox = 20, oy = 30, shore = oy + A * K;
  const best = Math.abs(x - xBest) < 0.1;
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Nhân viên cứu hộ ở trên cát cách mép nước 3 m, người cần cứu ở dưới nước cách bờ 4 m, lệch ngang 10 m. Chạy trên cát 5 m/s, bơi 2 m/s. Nên xuống nước ở điểm <M t="P" /> nào?</p>
    <div className="duo">
      <svg className="sc" viewBox="0 0 380 300" role="img" aria-label="Bãi biển">
        <rect x={0} y={0} width={380} height={shore} className="sand" />
        <rect x={0} y={shore} width={380} height={300 - shore} className="sea" />
        <line x1={ox} y1={oy} x2={ox + x * K} y2={shore} className="path-run" />
        <line x1={ox + x * K} y1={shore} x2={ox + D * K} y2={shore + B * K} className="path-swim" />
        <circle cx={ox} cy={oy} r={8} className="dt dt-c" /><text x={ox + 12} y={oy - 6} className="lbl">cứu hộ</text>
        <circle cx={ox + D * K} cy={shore + B * K} r={8} className="dt dt-v" /><text x={ox + D * K - 14} y={shore + B * K - 14} textAnchor="end" className="lbl">người cần cứu</text>
        <circle cx={ox + x * K} cy={shore} r={7} className="dt" /><text x={ox + x * K} y={shore - 12} textAnchor="middle" className="lbl">P</text>
      </svg>
      <Plane v={{ x0: -1, x1: 10.5, y0: -0.5, y1: 7 }} H={300} W={300} step={1} label={2} aria="Thời gian theo vị trí P">
        <Curve f={T} from={0} to={10} />
        <Dot x={xBest} y={T(xBest)} cls="dt dt-v" label="nhanh nhất" dy={26} dx={-40} />
        <Dot x={x} y={T(x)} cls="dt dt-c" />
      </Plane>
    </div>
    <div className="fig-ctl"><Slider label={<>Khoảng cách ngang tới <M t="P" /></>} v={x} set={setX} min={0} max={10} step={0.05} show={nf(x) + ' m'} /></div>
    <p className={'fig-eq ' + (best ? 'ok' : '')}><span><M t={`T(x) = \\tfrac{\\sqrt{9 + x^2}}{5} + \\tfrac{\\sqrt{16 + (10 - x)^2}}{2} \\approx ${nt(T(x), 2)}`} /> giây. {best ? <>Gần tối ưu: chạy gần hết trên cát rồi mới bơi, vì bơi chậm hơn nhiều.</> : <>Đường thẳng không phải đường nhanh nhất. Thử tìm <M t="x" /> cho <M t="T" /> nhỏ nhất.</>}</span></p>
  </div>;
}

/** Quan sát: giá bán cho lợi nhuận lớn nhất. */
export function ProfitLab() {
  const [p, setP] = useState(20), q = (x: number) => 100 - 2 * x, P = (x: number) => (x - 10) * q(x), R = (x: number) => x * q(x);
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Một quán bán trà sữa, giá vốn 10 nghìn một cốc. Khảo sát cho thấy bán giá <M t="x" /> nghìn thì mỗi ngày bán được <M t="100 - 2x" /> cốc.</p>
    <Plane v={{ x0: -8, x1: 52, y0: -150, y1: 1400 }} H={320} W={460} step={5} label={10} ystep={100} ylabel={400} aria="Doanh thu và lợi nhuận">
      <Curve f={R} from={0} to={50} cls="cv-2" />
      <Curve f={P} from={10} to={50} />
      <Seg x1={p} y1={0} x2={p} y2={R(p)} cls="sg-d" />
      <Dot x={p} y={R(p)} cls="dt dt-c" label="doanh thu" />
      <Dot x={p} y={P(p)} cls="dt dt-v" label="lợi nhuận" dy={24} />
    </Plane>
    <div className="fig-ctl"><Slider label={<>Giá bán <M t="x" /></>} v={p} set={setP} min={10} max={50} step={1} show={p + ' nghìn'} /></div>
    <p className={'fig-eq ' + (p === 30 ? 'ok' : '')}><span>Bán {q(p)} cốc, doanh thu {R(p)} nghìn, lợi nhuận <b>{P(p)} nghìn</b>. {p === 30 ? <>Lợi nhuận lớn nhất: <M t="P'(x) = 120 - 4x = 0" /> tại <M t="x = 30" />. Doanh thu lớn nhất lại ở giá 25: hai mục tiêu khác nhau.</> : 'Đường xanh là doanh thu, đường cam là lợi nhuận. Đỉnh của hai đường không trùng nhau.'}</span></p>
  </div>;
}
