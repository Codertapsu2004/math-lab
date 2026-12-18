import { useState } from 'react';
import { Box } from '../ui/Lesson';
import { M, MB } from '../ui/M';
import { Slider } from '../ui/Slider';
import { Reveal } from '../ui/Reveal';
import { Stepper, Drill, Summary, pickOne, type DrillQ } from '../ui/kit';
import { nf, nt } from '../ui/Fn';
import { LifePage, Guess } from './shell';

const R = Math.PI / 180;
const cot = (d: number) => 1 / Math.tan(d * R);

/** Cảnh đo: tòa nhà, hai chỗ đứng A (xa) và B (gần), hai tia nhìn lên đỉnh. */
function Scene({ m, al, be, h0 }: { m: number; al: number; be: number; h0: number }) {
  const y = m / (cot(al) - cot(be)), dB = y * cot(be), H = y + h0;
  const span = dB + m + 8, S = Math.min(410 / span, 300 / (H + 4));
  const W = 560, G = 330, bx = W - 130; // mép trái tòa nhà
  const X = (d: number) => bx - d * S, Y = (z: number) => G - z * S;
  const xA = X(dB + m), xB = X(dB), eye = Y(h0), top = Y(H);
  const arc = (x0: number, deg: number, r: number) => `M${x0 + r} ${eye}A${r} ${r} 0 0 0 ${x0 + r * Math.cos(deg * R)} ${eye - r * Math.sin(deg * R)}`;
  return (
    <svg viewBox={`0 ${Math.floor(top - 36)} ${W} ${Math.ceil(366 - top)}`} className="scene" role="img" aria-label="Đo chiều cao tòa nhà từ hai điểm">
      <rect x="0" y={G} width={W} height={30} className="sc-ground" />
      <rect x={bx} y={top} width={60} height={G - top} className="sc-bld" />
      {Array.from({ length: Math.max(0, Math.floor((G - top - 14) / 22)) }, (_, i) => <g key={i}><rect x={bx + 10} y={top + 10 + i * 22} width={14} height={11} className="sc-win" /><rect x={bx + 36} y={top + 10 + i * 22} width={14} height={11} className="sc-win" /></g>)}
      <line x1={xA} y1={eye} x2={bx} y2={top} className="sc-ray a" />
      <line x1={xB} y1={eye} x2={bx} y2={top} className="sc-ray b" />
      <line x1={xA} y1={eye} x2={bx} y2={eye} className="sc-h" />
      <path d={arc(xA, al, 46)} className="sc-arc a" /><path d={arc(xB, be, 34)} className="sc-arc b" />
      <text x={xA + 52} y={eye - 8} className="sc-t a">α = {al}°</text>
      <text x={xB + 40} y={eye - 8} className="sc-t b">β = {be}°</text>
      {[xA, xB].map((x, i) => <g key={i}><line x1={x} y1={G} x2={x} y2={eye} className="sc-man" /><circle cx={x} cy={eye} r={5} className="sc-eye" /><text x={x} y={G + 20} textAnchor="middle" className="sc-t">{i ? 'B' : 'A'}</text></g>)}
      <text x={(xA + xB) / 2} y={G + 20} textAnchor="middle" className="sc-t">m = {m} m</text>
      <circle cx={bx} cy={top} r={5} className="sc-top" /><text x={bx - 8} y={top - 8} textAnchor="end" className="sc-t">T</text>
      <text x={bx + 66} y={(top + G) / 2} className="sc-t">{nf(H, 1)} m</text>
    </svg>
  );
}

function Lab() {
  const [m, setM] = useState(20);
  const [al, setAl] = useState(30);
  const [be, setBe] = useState(45);
  const [h0, setH0] = useState(1.5);
  const b2 = Math.max(be, al + 3);
  const BT = m * Math.sin(al * R) / Math.sin((b2 - al) * R), y = BT * Math.sin(b2 * R);
  return (
    <div className="step">
      <div className="step-txt">
        <p>Bạn đứng ở <b>A</b> đo góc nâng <M t="\alpha" /> lên đỉnh tòa nhà, rồi tiến lại gần thêm <M t="m" /> mét tới <b>B</b> đo góc <M t="\beta" />. Không cần biết khoảng cách tới chân tòa nhà.</p>
        <div className="fig-ctl">
          <Slider label="Khoảng AB = m (m)" v={m} set={setM} min={5} max={60} step={1} />
          <Slider label="Góc α tại A (°)" v={al} set={setAl} min={10} max={60} step={1} color="var(--grape)" />
          <Slider label="Góc β tại B (°)" v={b2} set={setBe} min={al + 3} max={80} step={1} color="var(--mint)" />
          <Slider label="Mắt cao (m)" v={h0} set={setH0} min={1.2} max={1.8} step={0.1} show={nf(h0, 1)} color="var(--sun)" />
        </div>
        <div className="calc">
          <span>Góc <M t="\widehat{ATB} = \beta - \alpha" /> = {b2 - al}°</span>
          <span><M t="BT = \dfrac{m\sin\alpha}{\sin(\beta-\alpha)}" /> ≈ <b>{nf(BT, 2)} m</b></span>
          <span>Chiều cao: <M t={`${nt(y, 2)} + ${nt(h0, 1)}`} /> ≈ <b className="num">{nf(y + h0, 2)} m</b></span>
        </div>
      </div>
      <div className="step-fig fig"><Scene m={m} al={al} be={b2} h0={h0} /></div>
    </div>
  );
}

const PAIRS: [number, number][] = [[30, 45], [30, 60], [45, 60], [35, 50], [40, 55], [25, 40]];
function gen(): DrillQ {
  const [al, be] = pickOne(PAIRS), m = pickOne([10, 12, 15, 20, 24, 30]), h0 = pickOne([1.5, 1.6]);
  const y = m / (cot(al) - cot(be)), H = +(y + h0).toFixed(2);
  return {
    q: <>Đứng ở A nhìn đỉnh một tháp với góc nâng <b>{al}°</b>, tiến thẳng lại gần tháp <b>{m} m</b> tới B thì góc nâng là <b>{be}°</b>. Mắt người đo cách mặt đất <b>{nf(h0, 1)} m</b>. Tháp cao bao nhiêu mét? (làm tròn đến hàng phần trăm)</>,
    ans: H, tol: 0.06,
    why: <><M t={`BT = \\frac{${m}\\sin ${al}^\\circ}{\\sin ${be - al}^\\circ}`} />, chiều cao <M t={`= BT\\sin ${be}^\\circ + ${nt(h0, 1)} \\approx ${nt(H, 2)}`} /> m.</>,
  };
}

export default function ChieuCao({ part }: { part?: string }) {
  const parts = [
    { id: 'cau-hoi', t: 'Câu hỏi: đo tòa nhà mà không leo lên', el: <>
      <p>Lớp bạn muốn biết tòa nhà trước cổng trường cao bao nhiêu mét. Không thể leo lên, cũng không vào được tới chân tòa nhà vì có hàng rào. Trong tay chỉ có <b>thước dây</b> và một <b>giác kế</b> tự làm (thước đo độ, ống hút và sợi chỉ dọi) để đo góc nhìn.</p>
      <Guess q="Cần đo ít nhất mấy lần góc nhìn?" opts={['Một lần', 'Hai lần', 'Không thể đo được']}
        after={i => <p className="fb">{i === 1 ? 'Chính xác! ' : ''}Nếu đến được chân tòa nhà thì một góc và một khoảng cách là đủ. Ở đây không đến được, nên ta đo góc ở hai chỗ đứng khác nhau rồi giải tam giác.</p>} />
    </> },
    { id: 'mot-goc', t: 'Khi đến được chân tòa nhà', el: <>
      <p>Đứng cách chân tòa nhà <M t="d" /> mét, đo góc nâng <M t="\alpha" />. Tam giác tạo bởi mắt, chân và đỉnh là tam giác vuông:</p>
      <Box k="key" t="Một lần đo"><MB t="H = h_0 + d\tan\alpha" /><p><M t="h_0" /> là chiều cao từ mặt đất tới mắt. Ví dụ <M t="d = 30" /> m, <M t="\alpha = 40^\circ" />, <M t="h_0 = 1{,}5" /> m thì <M t="H \approx 1{,}5 + 30\cdot 0{,}839 \approx 26{,}7" /> m.</p></Box>
    </> },
    { id: 'hai-goc', t: 'Khi không đến được chân: đo hai lần', el: <>
      <p>Đo góc <M t="\alpha" /> tại A, tiến thẳng lại gần <M t="m" /> mét tới B đo góc <M t="\beta" /> (<M t="\beta > \alpha" />). Gọi T là đỉnh tòa nhà.</p>
      <Scene m={20} al={30} be={45} h0={1.5} />
      <Box k="note" t="Trong tam giác ATB"><p>Góc ngoài tại B bằng <M t="\beta" /> nên <M t="\widehat{ATB} = \beta - \alpha" />. Theo <b>định lí sin</b>:</p><MB t="\dfrac{BT}{\sin\alpha} = \dfrac{AB}{\sin(\beta - \alpha)} \;\Rightarrow\; BT = \dfrac{m\sin\alpha}{\sin(\beta-\alpha)}." /></Box>
      <Box k="key" t="Chiều cao"><MB t="H = h_0 + BT\sin\beta." /></Box>
    </> },
    { id: 'thi-nghiem', t: 'Thí nghiệm: đổi số đo, xem kết quả', el: <Lab /> },
    { id: 'loi-giai', t: 'Lời giải một lần đo thật', el: <>
      <p>Số liệu đo được: <M t="m = 20" /> m, <M t="\alpha = 30^\circ" />, <M t="\beta = 45^\circ" />, mắt cao <M t="1{,}5" /> m.</p>
      <Stepper title="Tính chiều cao tòa nhà" steps={[
        <><M t="\widehat{ATB} = 45^\circ - 30^\circ = 15^\circ." /></>,
        <><M t="BT = \dfrac{20\sin 30^\circ}{\sin 15^\circ} = \dfrac{10}{0{,}2588} \approx 38{,}64" /> m.</>,
        <>Phần cao hơn mắt: <M t="BT\sin 45^\circ \approx 38{,}64\cdot 0{,}7071 \approx 27{,}32" /> m.</>,
        <>Chiều cao tòa nhà: <M t="27{,}32 + 1{,}5 \approx 28{,}8" /> m, cỡ một tòa nhà 9 đến 10 tầng.</>,
      ]} />
      <Reveal q="Sai 1° khi đo góc thì kết quả lệch bao nhiêu?"><p>Thử ở phần Thí nghiệm: giữ <M t="\alpha = 30^\circ" />, đổi <M t="\beta" /> từ 45° thành 46°, chiều cao đổi từ khoảng 28,8 m xuống khoảng 27,6 m, lệch hơn 1 m. Vì vậy nên đo mỗi góc vài lần rồi lấy trung bình, và chọn hai chỗ đứng cách nhau đủ xa.</p></Reveal>
    </> },
    { id: 'tu-lam', t: 'Tự làm', el: <><p>Dùng máy tính bỏ túi, nhập kết quả làm tròn đến hàng phần trăm.</p><Drill gen={gen} /></> },
    { id: 'ghi-nho', t: 'Ghi nhớ', el: <Summary items={[
      ['Một lần đo', <><M t="H = h_0 + d\tan\alpha" /> khi biết khoảng cách tới chân.</>],
      ['Hai lần đo', <><M t="BT = \dfrac{m\sin\alpha}{\sin(\beta - \alpha)}" />, <M t="H = h_0 + BT\sin\beta" />.</>],
      ['Đo cho chuẩn', <>Đo nhiều lần lấy trung bình, đừng quên cộng chiều cao tới mắt.</>],
    ]} /> },
  ];
  return <LifePage title="Đo chiều cao tòa nhà không cần leo" tag="Lớp 10 · Hệ thức lượng trong tam giác" lead="Chỉ cần thước dây và một giác kế tự làm. Đo hai góc nhìn, dùng định lí sin là ra chiều cao." parts={parts} part={part} />;
}
