import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, type DrillQ } from '../../ui/kit';
import { radTex, opts4 } from '../../ui/Trig';
import { Unwrap, GraphLab, ParityLab } from './lab';
import { Quiz15 } from './quiz';

const PAR: [string, number, string][] = [
  ['y = \\sin x', 1, '\\sin(-x) = -\\sin x'], ['y = \\cos x', 0, '\\cos(-x) = \\cos x'], ['y = \\tan x', 1, '\\tan(-x) = -\\tan x'],
  ['y = x\\cos x', 1, '(-x)\\cos(-x) = -x\\cos x'], ['y = \\sin^2 x', 0, '\\sin^2(-x) = \\sin^2 x'], ['y = x + \\sin x', 1, '-x - \\sin x = -(x + \\sin x)'],
  ['y = \\cos x + x^2', 0, '\\cos(-x) + (-x)^2 = \\cos x + x^2'], ['y = \\sin x + \\cos x', 2, 'f(-x) = -\\sin x + \\cos x, \\text{ khác cả } f(x) \\text{ và } -f(x)'],
  ['y = x\\sin x', 0, '(-x)\\sin(-x) = x\\sin x'], ['y = \\cos x + 1', 0, '\\cos(-x) + 1 = \\cos x + 1'], ['y = \\sin x + 1', 2, 'f(-x) = 1 - \\sin x'],
];
function gen(): DrillQ {
  const k = rnd(0, 4);
  if (k === 0) {
    const b = rnd(1, 6), f = pickOne(['sin', 'cos', 'tan', 'cot']), tr = f === 'sin' || f === 'cos';
    const right = radTex((tr ? 360 : 180) / b);
    const [opts, ans] = opts4(right, [radTex((tr ? 180 : 360) / b), radTex(tr ? 360 * b : 180 * b), radTex(tr ? 360 : 180), radTex((tr ? 720 : 540) / b)]);
    return { q: <>Chu kì của hàm số <M t={`y = \\${f} ${b === 1 ? '' : b}x`} /> là</>, opts, ans, why: <>{tr ? <M t={`T = \\dfrac{2\\pi}{${b}}`} /> : <M t={`T = \\dfrac{\\pi}{${b}}`} />}<M t={` = ${right}`} />.</> };
  }
  if (k === 1) {
    const a = pickOne([-4, -3, -2, 2, 3, 4, 5]), c = rnd(-3, 3), mx = rnd(0, 1) === 0;
    const v = mx ? Math.abs(a) + c : -Math.abs(a) + c, f = pickOne(['sin', 'cos']);
    return { q: <>Tìm giá trị {mx ? 'lớn nhất' : 'nhỏ nhất'} của <M t={`y = ${a}\\${f} x${c === 0 ? '' : ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}`}`} />.</>, ans: v, tol: 1e-9, why: <>Vì <M t={`-1 \\le \\${f} x \\le 1`} /> nên <M t={`${-Math.abs(a) + c} \\le y \\le ${Math.abs(a) + c}`} />.</> };
  }
  if (k === 2) {
    const [e, t, w] = pickOne(PAR);
    return { q: <>Hàm số <M t={e} /> là</>, opts: [<>hàm số chẵn</>, <>hàm số lẻ</>, <>không chẵn, không lẻ</>], ans: t === 0 ? 0 : t === 1 ? 1 : 2, why: <>Tập xác định đối xứng; <M t={w} />.</> };
  }
  if (k === 3) {
    const b = pickOne([1, 2, 3]), right = radTex(90 / b);
    const [opts, ans] = opts4(right, [radTex(180 / b), '0', radTex(360 / b), radTex(-180 / b)]);
    return { q: <>Giá trị nào của <M t="x" /> làm hàm số <M t={`y = \\tan ${b === 1 ? '' : b}x`} /> không xác định?</>, opts, ans, why: <>Cần <M t={`${b === 1 ? '' : b}x \\ne \\tfrac{\\pi}{2} + k\\pi`} />; tại <M t={`x = ${right}`} /> thì <M t={`${b === 1 ? '' : b}x = \\tfrac{\\pi}{2}`} />.</> };
  }
  const lo = -rnd(0, 3), hi = rnd(1, 4);
  return { q: <>Phương trình <M t="\sin x = 0" /> có bao nhiêu nghiệm trên đoạn <M t={`[${lo === 0 ? '0' : radTex(180 * lo)};\\ ${radTex(180 * hi)}]`} />?</>, ans: hi - lo + 1, tol: 1e-9, why: <>Đồ thị <M t="y = \sin x" /> cắt trục hoành tại <M t="x = k\pi" />, với <M t={`${lo} \\le k \\le ${hi}`} />: có {hi - lo + 1} giá trị.</> };
}

export default function L11_03({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: trải đường tròn ra thành sóng', el: <Unwrap /> },
    { id: 'khai-niem', t: 'Hàm số lượng giác và tính chất', el: <>
      <p>Quy tắc đặt mỗi số thực <M t="x" /> với <M t="\sin x" /> (x tính bằng radian) cho ta hàm số <M t="y = \sin x" />. Tương tự với cos, tan, cot.</p>
      <Box k="key" t="Hàm số chẵn, lẻ, tuần hoàn">
        <p>Hàm số <M t="f" /> có tập xác định <M t="D" /> đối xứng là <b>chẵn</b> nếu <M t="f(-x) = f(x)" /> (đồ thị đối xứng qua <M t="Oy" />), là <b>lẻ</b> nếu <M t="f(-x) = -f(x)" /> (đối xứng qua <M t="O" />). Hàm số <b>tuần hoàn</b> nếu có <M t="T > 0" /> sao cho <M t="f(x + T) = f(x)" /> với mọi <M t="x\in D" />; số <M t="T" /> nhỏ nhất là chu kì.</p>
      </Box>
      <Box k="key" t="Bốn hàm số cơ bản">
        <MB t="\begin{aligned}&y = \sin x: & &D = \mathbb R, & &[-1;\,1], & &\text{lẻ}, & &T = 2\pi\\ &y = \cos x: & &D = \mathbb R, & &[-1;\,1], & &\text{chẵn}, & &T = 2\pi\\ &y = \tan x: & &x\ne\tfrac{\pi}{2} + k\pi, & &\mathbb R, & &\text{lẻ}, & &T = \pi\\ &y = \cot x: & &x\ne k\pi, & &\mathbb R, & &\text{lẻ}, & &T = \pi\end{aligned}" />
      </Box>
      <Box k="note" t="Chu kì khi nhân góc"><p><M t="y = \sin bx" /> và <M t="y = \cos bx" /> có chu kì <M t="\tfrac{2\pi}{|b|}" />; <M t="y = \tan bx" /> và <M t="y = \cot bx" /> có chu kì <M t="\tfrac{\pi}{|b|}" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: vẽ y = a·f(bx)', el: <>
      <ol className="todo"><li>Chọn một trong bốn hàm số.</li><li>Tăng <M t="a" />: đỉnh sóng cao lên, chu kì không đổi.</li><li>Tăng <M t="b" />: sóng dày lên, đoạn xanh <M t="T" /> ngắn lại.</li><li>Với tan và cot, để ý các đường tiệm cận đứng.</li></ol>
      <GraphLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: chẵn, lẻ và tuần hoàn trên đồ thị', el: <>
      <p>So giá trị tại <M t="x" /> và <M t="-x" />, rồi dịch <M t="x" /> thêm một chu kì.</p>
      <ParityLab />
      <Reveal q="Kết luận">
        <p>Chỉ có <M t="\cos" /> là hàm số chẵn; <M t="\sin, \tan, \cot" /> là hàm số lẻ. Vì tuần hoàn, chỉ cần vẽ đồ thị trên một đoạn dài bằng chu kì rồi tịnh tiến sang hai bên.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Tập xác định"><p>Mẫu khác 0, biểu thức dưới căn không âm, góc trong tan khác <M t="\tfrac{\pi}{2} + k\pi" />, góc trong cot khác <M t="k\pi" />.</p></Box>
      <Box k="note" t="Giá trị lớn nhất, nhỏ nhất"><p>Bắt đầu từ <M t="-1 \le \sin x \le 1" /> (hoặc <M t="0 \le \sin^2 x \le 1" />) rồi nhân, cộng từng bước để chặn <M t="y" />.</p></Box>
      <Stepper title={<>Tìm tập xác định của <M t="y = \dfrac{1}{\sin x - 1}" />.</>} steps={[
        <>Cần <M t="\sin x \ne 1" />.</>,
        <><M t="\sin x = 1 \iff x = \tfrac{\pi}{2} + k2\pi" />.</>,
        <><M t="D = \mathbb R \setminus \left\{\tfrac{\pi}{2} + k2\pi \mid k\in\mathbb Z\right\}" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Xét tính chẵn lẻ của <M t="f(x) = x^3\cos x" />.</p>
        <Reveal q="Xem lời giải"><p><M t="D = \mathbb R" />, <M t="f(-x) = -x^3\cos x = -f(x)" />: hàm số lẻ.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Tìm giá trị lớn nhất, nhỏ nhất của <M t="y = 3 - 2\cos x" />.</p>
        <Reveal q="Xem lời giải"><p><M t="-1 \le \cos x \le 1 \Rightarrow 1 \le y \le 5" />. Lớn nhất 5 khi <M t="\cos x = -1" />, nhỏ nhất 1 khi <M t="\cos x = 1" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Tìm chu kì của <M t="y = \sin\tfrac{x}{2}" />.</p>
        <Reveal q="Xem lời giải"><p><M t="b = \tfrac12" />, <M t="T = \dfrac{2\pi}{1/2} = 4\pi" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: thủy triều và dòng điện xoay chiều', el: <>
      <p>Mực nước ở một cảng biển có thể mô tả gần đúng bởi <M t="h(t) = 3\cos\left(\tfrac{\pi}{6}t\right) + 5" /> (mét, <M t="t" /> là giờ): cao nhất 8 m, thấp nhất 2 m, lặp lại sau <M t="T = 12" /> giờ. Điện lưới 50 Hz có điện áp dạng <M t="u = U_0\cos(100\pi t)" />, chu kì <M t="0{,}02" /> giây.</p>
      <Judge items={[
        ['Hàm số \\(y = \\cos x\\) là hàm số lẻ.', false, '\\(\\cos(-x) = \\cos x\\): hàm số chẵn.'],
        ['Hàm số \\(y = \\tan 2x\\) có chu kì \\(\\tfrac{\\pi}{2}\\).', true, '\\(T = \\tfrac{\\pi}{2}\\).'],
        ['Tập giá trị của \\(y = 2\\sin x\\) là \\([-2;\\,2]\\).', true, 'Nhân hai vế của \\(-1 \\le \\sin x \\le 1\\) với 2.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Năm dạng: chu kì, giá trị lớn nhất nhỏ nhất, chẵn lẻ, tập xác định của tan, đếm giao điểm với trục hoành.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-2" next="11-4" items={[
      ['sin, cos', <>xác định trên <M t="\mathbb R" />, giá trị trong <M t="[-1;\,1]" />, <M t="T = 2\pi" /></>],
      ['tan, cot', <>giá trị là <M t="\mathbb R" />, <M t="T = \pi" /></>],
      ['Chẵn', <M t="\cos" />],
      ['Lẻ', <M t="\sin,\ \tan,\ \cot" />],
      ['Chu kì của f(bx)', <M t="\tfrac{2\pi}{|b|}" />],
      ['y = a f(bx)', <>a kéo đứng, b nén ngang</>],
    ]} /> },
  ];
  return <Page id="11-3" part={part} parts={parts} lead="Cho điểm chạy quanh đường tròn rồi ghi lại tung độ theo thời gian, bạn được một con sóng lặp lại mãi. Đó là đồ thị hàm số lượng giác, mô hình của mọi thứ tuần hoàn." />;
}
