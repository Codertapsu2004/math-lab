import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, type DrillQ } from '../../ui/kit';
import { radTex, trigTex, quad, opts4 } from '../../ui/Trig';
import { Wheel, UnitLab, RelLab } from './lab';
import { Quiz15 } from './quiz';

const QN = ['', 'I', 'II', 'III', 'IV'];
const SPECIAL = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
function gen(): DrillQ {
  const k = rnd(0, 5);
  if (k === 0) {
    const d = pickOne([-300, -210, -150, -135, -90, -45, 15, 36, 72, 105, 150, 210, 225, 270, 330, 405, 480, 540]);
    const [opts, ans] = opts4(radTex(d), [radTex(-d), radTex(d + 180), radTex(d / 2 === Math.round(d / 2) ? d / 2 : d * 2), radTex(d + 90), radTex(360 - d)]);
    return { q: <>Đổi <M t={`${d}^\\circ`} /> sang radian.</>, opts, ans, why: <><M t={`${d}^\\circ = ${d}\\cdot\\dfrac{\\pi}{180} = ${radTex(d)}`} />.</> };
  }
  if (k === 1) {
    const d = pickOne([-120, -60, -45, 18, 20, 75, 108, 135, 150, 240, 300, 330, 390, 450, 630]);
    return { q: <>Đổi <M t={radTex(d)} /> ra độ.</>, ans: d, tol: 1e-6, why: <>Thay <M t="\pi" /> bằng <M t="180^\circ" />: được <M t={`${d}^\\circ`} />.</> };
  }
  if (k === 2) {
    let d = 0; while (quad(d) === 0) d = rnd(-36, 72) * 10;
    const f = pickOne(['sin', 'cos', 'tan'] as const), q = quad(d);
    const pos = f === 'sin' ? q <= 2 : f === 'cos' ? q === 1 || q === 4 : q === 1 || q === 3;
    return { q: <>Dấu của <M t={`\\${f}(${d}^\\circ)`} /> là</>, opts: [<>dương</>, <>âm</>], ans: pos ? 0 : 1, why: <><M t={`${d}^\\circ`} /> có điểm cuối ở góc phần tư {QN[q]}, nên <M t={`\\${f}`} /> {pos ? 'dương' : 'âm'}.</> };
  }
  if (k === 3) {
    const [a, b, c] = pickOne([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17]]);
    const q = pickOne([2, 3, 4]), sPos = q <= 2, cPos = q === 4;
    const sv = `${sPos ? '' : '-'}\\dfrac{${a}}{${c}}`, right = `${cPos ? '' : '-'}\\dfrac{${b}}{${c}}`;
    const lo = ['', '0 < \\alpha < \\tfrac{\\pi}{2}', '\\tfrac{\\pi}{2} < \\alpha < \\pi', '\\pi < \\alpha < \\tfrac{3\\pi}{2}', '\\tfrac{3\\pi}{2} < \\alpha < 2\\pi'][q];
    const [opts, ans] = opts4(right, [`${cPos ? '-' : ''}\\dfrac{${b}}{${c}}`, `${cPos ? '' : '-'}\\dfrac{${a}}{${c}}`, `${cPos ? '-' : ''}\\dfrac{${a}}{${c}}`]);
    return { q: <>Cho <M t={`\\sin\\alpha = ${sv}`} /> và <M t={lo} />. Tính <M t="\cos\alpha" />.</>, opts, ans, why: <><M t={`\\cos^2\\alpha = 1 - \\dfrac{${a * a}}{${c * c}} = \\dfrac{${b * b}}{${c * c}}`} />; góc phần tư {QN[q]} có cos {cPos ? 'dương' : 'âm'}.</> };
  }
  if (k === 4) {
    const d = pickOne(SPECIAL) + 360 * pickOne([-1, 0, 0, 1]), f = pickOne(['sin', 'cos', 'tan'] as const);
    const right = trigTex(f, d);
    const pool = ['0', '1', '-1', '\\dfrac12', '-\\dfrac12', '\\dfrac{\\sqrt2}{2}', '-\\dfrac{\\sqrt2}{2}', '\\dfrac{\\sqrt3}{2}', '-\\dfrac{\\sqrt3}{2}', '\\sqrt3', '-\\sqrt3', '\\dfrac{\\sqrt3}{3}', '-\\dfrac{\\sqrt3}{3}'];
    const near = [right.startsWith('-') ? right.slice(1) : '-' + right, trigTex(f === 'sin' ? 'cos' : 'sin', d), trigTex(f, d + 90), pickOne(pool), pickOne(pool), pickOne(pool)];
    const [opts, ans] = opts4(right, near.filter(t => t !== '-0' && t !== '--0'));
    return { q: <>Tính <M t={`\\${f}\\left(${radTex(d)}\\right)`} />.</>, opts, ans, why: <>Góc <M t={radTex(d)} /> ứng với <M t={`${d}^\\circ`} />; đặt điểm cuối lên đường tròn lượng giác rồi đọc tọa độ.</> };
  }
  const R = rnd(2, 20), d = pickOne([30, 45, 60, 90, 120, 135, 150, 180]), l = R * d * Math.PI / 180;
  return { q: <>Một cung tròn bán kính <M t={`${R}`} /> cm có số đo <M t={radTex(d)} />. Tính độ dài cung (cm, làm tròn đến hàng phần trăm).</>, ans: Math.round(l * 100) / 100, tol: 0.006, why: <><M t={`l = R\\alpha = ${R}\\cdot ${radTex(d)} \\approx ${l.toFixed(2).replace('.', '{,}')}`} /> cm.</> };
}

export default function L11_01({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: van bánh xe', el: <Wheel /> },
    { id: 'khai-niem', t: 'Góc lượng giác và giá trị lượng giác', el: <>
      <p>Ở lớp 10, góc chỉ đo từ <M t="0^\circ" /> đến <M t="180^\circ" />. Khi một tia <M t="Om" /> quay quanh <M t="O" /> từ vị trí <M t="Ou" /> đến <M t="Ov" />, nó có thể quay nhiều vòng, theo cả hai chiều. Mỗi lần quay như thế cho một <b>góc lượng giác</b> <M t="(Ou, Ov)" />.</p>
      <Box k="key" t="Số đo của góc lượng giác">
        <p>Chiều dương là ngược chiều kim đồng hồ. Nếu một góc lượng giác có số đo <M t="\alpha" /> thì mọi góc cùng tia đầu, tia cuối có số đo</p>
        <MB t="\alpha + k\cdot 360^\circ\quad\text{hay}\quad \alpha + k2\pi,\qquad k\in\mathbb Z." />
      </Box>
      <Box k="key" t="Radian">
        <p>Cung có độ dài bằng bán kính thì có số đo <M t="1" /> rad. Vì nửa đường tròn dài <M t="\pi R" /> nên</p>
        <MB t="\pi\ \text{rad} = 180^\circ,\qquad 1^\circ = \frac{\pi}{180}\ \text{rad},\qquad l = R\alpha\ (\alpha\ \text{tính bằng rad})." />
      </Box>
      <Box k="key" t="Giá trị lượng giác">
        <p>Trên đường tròn lượng giác (tâm <M t="O" />, bán kính 1, gốc <M t="A(1;\,0)" />), gọi <M t="M(x;\,y)" /> là điểm cuối của góc <M t="\alpha" />. Khi đó</p>
        <MB t="\cos\alpha = x,\quad \sin\alpha = y,\quad \tan\alpha = \frac{\sin\alpha}{\cos\alpha}\ (\cos\alpha\ne0),\quad \cot\alpha = \frac{\cos\alpha}{\sin\alpha}\ (\sin\alpha\ne0)." />
      </Box>
      <Box k="key" t="Hệ thức cơ bản">
        <MB t="\sin^2\alpha + \cos^2\alpha = 1,\qquad 1 + \tan^2\alpha = \frac{1}{\cos^2\alpha},\qquad 1 + \cot^2\alpha = \frac{1}{\sin^2\alpha},\qquad \tan\alpha\cdot\cot\alpha = 1." />
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: đường tròn lượng giác', el: <>
      <ol className="todo"><li>Kéo điểm <M t="M" /> quanh đường tròn. Điểm dừng ở các góc cách nhau <M t="15^\circ" />.</li><li>Bấm Thêm một vòng hoặc Bớt một vòng: số đo đổi, nhưng sin và cos thì không.</li><li>Đưa <M t="M" /> qua bốn góc phần tư, đọc dấu của sin, cos, tan.</li><li>Bật trục tang: <M t="\tan\alpha" /> là tung độ của điểm <M t="T" /> trên đường <M t="x = 1" />.</li></ol>
      <UnitLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: góc đối, bù, hơn kém π, phụ nhau', el: <>
      <p>Chọn một kiểu góc liên quan và đổi <M t="\alpha" />. Hai điểm <M t="M" /> và <M t="M'" /> đối xứng với nhau theo cách nào?</p>
      <RelLab />
      <Reveal q="Kết luận">
        <MB t="\begin{aligned}&\cos(-\alpha) = \cos\alpha, & &\sin(-\alpha) = -\sin\alpha,\\ &\sin(\pi - \alpha) = \sin\alpha, & &\cos(\pi - \alpha) = -\cos\alpha,\\ &\tan(\pi + \alpha) = \tan\alpha, & &\sin(\pi + \alpha) = -\sin\alpha,\\ &\sin\left(\tfrac{\pi}{2} - \alpha\right) = \cos\alpha, & &\cos\left(\tfrac{\pi}{2} - \alpha\right) = \sin\alpha.\end{aligned}" />
        <p>Câu dễ nhớ: <i>cos đối, sin bù, phụ chéo, hơn kém π thì tan, cot</i>.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Biết một giá trị, tìm các giá trị còn lại"><p>Dùng <M t="\sin^2\alpha + \cos^2\alpha = 1" /> để tìm bình phương, rồi dựa vào góc phần tư chứa điểm cuối để chọn dấu. Sau đó <M t="\tan\alpha = \sin\alpha/\cos\alpha" />, <M t="\cot\alpha = 1/\tan\alpha" />.</p></Box>
      <Box k="note" t="Tính giá trị của góc lớn"><p>Bớt đi bội của <M t="2\pi" /> (với tan, cot là bội của <M t="\pi" />) để đưa về góc quen thuộc, rồi dùng các góc liên quan đặc biệt.</p></Box>
      <Stepper title={<>Cho <M t="\cos\alpha = -\tfrac{3}{5}" /> với <M t="\pi < \alpha < \tfrac{3\pi}{2}" />. Tính <M t="\sin\alpha" /> và <M t="\tan\alpha" />.</>} steps={[
        <><M t="\sin^2\alpha = 1 - \tfrac{9}{25} = \tfrac{16}{25}" />.</>,
        <>Điểm cuối ở góc phần tư III nên <M t="\sin\alpha < 0" />: <M t="\sin\alpha = -\tfrac45" />.</>,
        <><M t="\tan\alpha = \dfrac{-4/5}{-3/5} = \tfrac43" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Đổi <M t="72^\circ" /> sang radian và <M t="\tfrac{5\pi}{6}" /> sang độ.</p>
        <Reveal q="Xem lời giải"><p><M t="72^\circ = 72\cdot\tfrac{\pi}{180} = \tfrac{2\pi}{5}" />; <M t="\tfrac{5\pi}{6} = \tfrac{5\cdot180^\circ}{6} = 150^\circ" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Tính <M t="\sin\tfrac{25\pi}{6}" /> và <M t="\tan\left(-\tfrac{7\pi}{4}\right)" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\tfrac{25\pi}{6} = 4\pi + \tfrac{\pi}{6}" /> nên <M t="\sin\tfrac{25\pi}{6} = \sin\tfrac{\pi}{6} = \tfrac12" />. <M t="-\tfrac{7\pi}{4} = -2\pi + \tfrac{\pi}{4}" /> nên <M t="\tan\left(-\tfrac{7\pi}{4}\right) = 1" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Rút gọn <M t="A = \sin(\pi - x) + \cos\left(\tfrac{\pi}{2} - x\right) + \sin(\pi + x)" />.</p>
        <Reveal q="Xem lời giải"><p><M t="A = \sin x + \sin x - \sin x = \sin x" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: bánh xe và kim đồng hồ', el: <>
      <p>Bánh xe đạp bán kính 35 cm quay 10 vòng thì xe đi được <M t="10\cdot 2\pi\cdot 35 \approx 2199" /> cm, khoảng 22 m. Kim phút đi từ 12 giờ đến 12 giờ 20 thì quay một góc <M t="-120^\circ = -\tfrac{2\pi}{3}" />: dấu trừ vì kim quay theo chiều kim đồng hồ.</p>
      <Judge items={[
        ['Hai góc \\(30^\\circ\\) và \\(390^\\circ\\) có cùng điểm cuối trên đường tròn lượng giác.', true, '\\(390^\\circ = 30^\\circ + 360^\\circ\\).'],
        ['Nếu \\(\\alpha\\) ở góc phần tư II thì \\(\\tan\\alpha > 0\\).', false, 'Sin dương, cos âm nên tan âm.'],
        ['\\(\\sin\\alpha\\) và \\(\\cos\\alpha\\) luôn thuộc đoạn \\([-1;\\,1]\\).', true, 'Chúng là tọa độ của một điểm trên đường tròn bán kính 1.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Sáu dạng: đổi độ sang radian, radian sang độ, xét dấu, tìm cos khi biết sin, giá trị đặc biệt, độ dài cung.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-27" next="11-2" items={[
      ['Cùng điểm cuối', <M t="\alpha + k2\pi" />],
      ['Đổi đơn vị', <M t="\pi\ \text{rad} = 180^\circ" />],
      ['Độ dài cung', <M t="l = R\alpha" />],
      ['Định nghĩa', <M t="M(\cos\alpha;\ \sin\alpha)" />],
      ['Hệ thức', <M t="\sin^2\alpha + \cos^2\alpha = 1" />],
      ['Góc liên quan', <>cos đối, sin bù, phụ chéo</>],
    ]} /> },
  ];
  return <Page id="11-1" part={part} parts={parts} lead="Một tia quay quanh gốc có thể quay nhiều vòng, theo cả hai chiều. Đặt điểm cuối lên đường tròn bán kính 1, tọa độ của nó cho ngay sin và cos của mọi góc." />;
}
