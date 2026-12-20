import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, type DrillQ } from '../../ui/kit';
import { RiemannLab, NLLab, SplitLab, TripLab } from './lab';
import { Quiz15 } from './quiz';
import { terms } from '../../lib/fmt';

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  if (k === 0) {
    const a = rnd(1, 3) * 3, b = rnd(-3, 3), m = rnd(1, 3);
    const I = (a / 3) * m ** 3 + (b * m * m) / 2;
    return { q: <>Tính <M t={`\\int_0^{${m}} (${terms([[a, 'x^2'], [b, 'x']])})\\,dx`} />.</>, ans: I, why: <>Nguyên hàm <M t={`${a / 3}x^3 ${b < 0 ? '-' : '+'} ${Math.abs(b) / 2 === Math.round(Math.abs(b) / 2) ? Math.abs(b) / 2 : `\\tfrac{${Math.abs(b)}}{2}`}x^2`} />, thay cận <M t={`${m}`} /> trừ cận <M t="0" />.</> };
  }
  if (k === 1) {
    const p = rnd(2, 9), q = rnd(1, 6);
    return { q: <>Biết <M t={`\\int_1^3 f(x)dx = ${p}`} /> và <M t={`\\int_3^5 f(x)dx = ${q}`} />. Tính <M t={`\\int_1^5 f(x)dx`} />.</>, ans: p + q, why: <>Cộng cận: <M t={`${p} + ${q}`} />.</> };
  }
  if (k === 2) {
    const p = rnd(2, 8), q = rnd(-4, 4) || 1, c = rnd(2, 4);
    return { q: <>Biết <M t={`\\int_0^2 f(x)dx = ${p}`} />, <M t={`\\int_0^2 g(x)dx = ${q}`} />. Tính <M t={`\\int_0^2 [${c}f(x) - g(x)]dx`} />.</>, ans: c * p - q, why: <><M t={`${c}\\cdot ${p} - (${q})`} />.</> };
  }
  if (k === 3) {
    const it = pickOne([['\\int_0^{\\pi} \\sin x\\,dx', 2, '[-\\cos x]_0^\\pi = 1 + 1'], ['\\int_0^{\\pi/2} \\cos x\\,dx', 1, '[\\sin x]_0^{\\pi/2}'], ['\\int_1^{e} \\tfrac1x\\,dx', 1, '\\ln e - \\ln 1'], ['\\int_0^{1} e^x\\,dx', Math.E - 1, 'e - 1'], ['\\int_1^{4} \\sqrt x\\,dx', 14 / 3, '\\tfrac23(8 - 1)']] as [string, number, string][]);
    return { q: <>Tính <M t={it[0]} /> (làm tròn đến hàng phần trăm nếu cần).</>, ans: Math.round(it[1] * 100) / 100, tol: 0.011, why: <><M t={it[2]} />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<><M t="\int_a^a f(x)dx = 0" />.</>, true, <>Hai cận trùng nhau.</>],
    [<><M t="\int_a^b f(x)dx = \int_b^a f(x)dx" />.</>, false, <>Đổi cận thì đổi dấu.</>],
    [<>Nếu <M t="f(x) \ge 0" /> trên <M t="[a; b]" /> thì <M t="\int_a^b f \ge 0" />.</>, true, <>Diện tích không âm.</>],
    [<>Tích phân không phụ thuộc tên biến: <M t="\int_a^b f(x)dx = \int_a^b f(t)dt" />.</>, true, <>Biến chỉ là kí hiệu.</>],
    [<><M t="\int_{-1}^{1} x^3 dx = 0" />.</>, true, <>Hàm lẻ trên đoạn đối xứng.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? {s}</>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L12_12({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: diện tích mảnh vườn cong', el: <RiemannLab /> },
    { id: 'khai-niem', t: 'Tích phân', el: <>
      <Box k="key" t="Định nghĩa"><p>Cho <M t="f" /> liên tục trên <M t="[a; b]" />, <M t="F" /> là một nguyên hàm của <M t="f" />. <M t="\int_a^b f(x)\,dx = F(b) - F(a) = \big[F(x)\big]_a^b" />. Kết quả không phụ thuộc việc chọn <M t="F" />.</p></Box>
      <Box k="key" t="Ý nghĩa hình học"><p>Nếu <M t="f \ge 0" /> trên <M t="[a; b]" />, tích phân là diện tích hình thang cong giới hạn bởi đồ thị, trục hoành và hai đường <M t="x = a, x = b" />.</p></Box>
      <Box k="note" t="Tính chất"><p><M t="\int_a^b kf = k\int_a^b f" />; <M t="\int_a^b (f \pm g) = \int_a^b f \pm \int_a^b g" />; <M t="\int_a^c f = \int_a^b f + \int_b^c f" />; <M t="\int_b^a f = -\int_a^b f" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: công thức Newton – Leibniz', el: <>
      <ol className="todo"><li>Chọn hàm <M t="f" />.</li><li>Kéo hai cận <M t="a, b" />, quan sát phần xanh và phần đỏ.</li><li>Thử đặt <M t="b < a" />.</li></ol>
      <NLLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: cộng cận và đổi cận', el: <>
      <SplitLab />
      <Reveal q="Kết luận"><p>Tích phân trên một đoạn bằng tổng tích phân trên các đoạn con. Đổi chỗ hai cận thì tích phân đổi dấu. Phần đồ thị dưới trục hoành cho đóng góp âm.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách giải', el: <>
      <Box k="note" t="Quy trình"><p>Tìm một nguyên hàm <M t="F" /> (không cần <M t="+C" />). Tính <M t="F(b)" />, <M t="F(a)" />, lấy hiệu. Với hàm chứa trị tuyệt đối, tách đoạn tại chỗ biểu thức đổi dấu.</p></Box>
      <Stepper title={<>Tính <M t="\int_0^2 |x - 1|\,dx" />.</>} steps={[
        <><M t="x - 1" /> đổi dấu tại <M t="x = 1" />.</>,
        <><M t="\int_0^1 (1 - x)dx = \tfrac12" />, <M t="\int_1^2 (x - 1)dx = \tfrac12" />.</>,
        <>Tổng bằng <M t="1" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Tính <M t="\int_1^2 \left(2x + \tfrac1x\right)dx" />.</p>
        <Reveal q="Xem lời giải"><p><M t="[x^2 + \ln x]_1^2 = 4 + \ln 2 - 1 = 3 + \ln 2" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Biết <M t="\int_0^3 f = 5" />, <M t="\int_0^1 f = 2" />. Tính <M t="\int_1^3 f" />.</p>
        <Reveal q="Xem lời giải"><p><M t="5 - 2 = 3" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: thang máy đi lên rồi đi xuống', el: <>
      <TripLab />
      <Judge items={[
        ['Tích phân của vận tốc cho độ dời.', true, 'Có thể âm nếu đi ngược chiều.'],
        ['Muốn tính quãng đường đi được phải lấy tích phân của |v|.', true, 'Phần đi ngược cũng được cộng vào.'],
        ['Độ dời luôn bằng quãng đường.', false, 'Chỉ khi vận tốc không đổi dấu.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: đa thức, cộng cận, tính chất tuyến tính, hàm cơ bản, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-11" next="12-13" items={[
      ['Newton – Leibniz', <M t="\int_a^b f = F(b) - F(a)" />],
      ['Hình học', <>Diện tích có dấu</>],
      ['Cộng cận', <M t="\int_a^c = \int_a^b + \int_b^c" />],
      ['Đổi cận', <M t="\int_b^a = -\int_a^b" />],
    ]} /> },
  ];
  return <Page id="12-12" part={part} parts={parts} lead="Cộng vô số dải mỏng lại, ta được một con số: tích phân. Nhờ nguyên hàm, con số đó tính được chỉ bằng một phép trừ." />;
}
