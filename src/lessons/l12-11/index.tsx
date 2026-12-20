import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, mix, type DrillQ } from '../../ui/kit';
import { DriveLab, FamilyLab, CheckLab, TankLab } from './lab';
import { Quiz15 } from './quiz';
import { terms } from '../../lib/fmt';

const opt = (t: string) => <M t={t} />;

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  if (k === 0) {
    const n = rnd(2, 6), a = rnd(2, 5) * (n + 1);
    const [opts, ai] = mix([`\\tfrac{${a}}{${n + 1}}x^{${n + 1}} + C`.replace(`\\tfrac{${a}}{${n + 1}}`, `${a / (n + 1)}`), `${a * n}x^{${n - 1}} + C`, `${a}x^{${n + 1}} + C`, `\\tfrac{${a}}{${n}}x^{${n}} + C`]);
    return { q: <>Tìm <M t={`\\int ${a}x^{${n}}\\,dx`} />.</>, opts: opts.map(opt), ans: ai, why: <><M t="\int x^n dx = \tfrac{x^{n+1}}{n+1} + C" />, nhân thêm hệ số <M t={`${a}`} />.</> };
  }
  if (k === 1) {
    const it = pickOne([
      ['\\cos x', '\\sin x + C', ['-\\sin x + C', '\\cos x + C', '-\\cos x + C']],
      ['\\sin x', '-\\cos x + C', ['\\cos x + C', '-\\sin x + C', '\\sin x + C']],
      ['e^x', 'e^x + C', ['xe^{x-1} + C', '\\tfrac{e^{x+1}}{x+1} + C', 'e^{x} \\ln x + C']],
      ['\\tfrac1x', '\\ln|x| + C', ['-\\tfrac{1}{x^2} + C', '\\ln x^2 + C', 'x^{-1} + C']],
      ['\\tfrac{1}{\\cos^2 x}', '\\tan x + C', ['\\cot x + C', '-\\tan x + C', '\\tfrac{1}{\\sin^2x} + C']],
      ['2^x', '\\tfrac{2^x}{\\ln 2} + C', ['2^x\\ln 2 + C', 'x2^{x-1} + C', '\\tfrac{2^{x+1}}{x+1} + C']],
    ] as [string, string, string[]][]);
    const [opts, ai] = mix([it[1], ...it[2]]);
    return { q: <>Tìm <M t={`\\int ${it[0]}\\,dx`} />.</>, opts: opts.map(opt), ans: ai, why: <>Tra bảng nguyên hàm cơ bản, rồi kiểm tra bằng cách lấy đạo hàm.</> };
  }
  if (k === 2) {
    const a = rnd(1, 4), b = rnd(1, 5), c = rnd(-3, 3), x0 = pickOne([1, 2]), y0 = rnd(-4, 8);
    const C = y0 - (a * x0 ** 3 / 1 + b * x0 * x0 / 1 + c * x0) ;
    return { q: <>Hàm <M t="F" /> có <M t={`F'(x) = ${terms([[3 * a, 'x^2'], [2 * b, 'x'], [c, '']])}`} /> và <M t={`F(${x0}) = ${y0}`} />. Tính <M t="F(0)" />.</>, ans: C, why: <><M t={`F(x) = ${a}x^3 + ${b}x^2 ${c < 0 ? '-' : '+'} ${Math.abs(c)}x + C`} />; thay <M t={`x = ${x0}`} /> được <M t={`C = ${C}`} />, và <M t="F(0) = C" />.</> };
  }
  if (k === 3) {
    const a = rnd(2, 5);
    const [opts, ai] = mix([`\\tfrac{x^2}{2} + ${a}\\ln|x| + C`, `\\tfrac{x^2}{2} - \\tfrac{${a}}{x^2} + C`, `1 - \\tfrac{${a}}{x^2} + C`, `\\tfrac{x^2}{2} + \\tfrac{${a}}{x} + C`]);
    return { q: <>Tìm <M t={`\\int \\dfrac{x^2 + ${a}}{x}\\,dx`} /> trên <M t="(0; +\infty)" />.</>, opts: opts.map(opt), ans: ai, why: <>Tách <M t={`x + \\tfrac{${a}}{x}`} /> rồi lấy nguyên hàm từng hạng tử.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<><M t="\int f(x)g(x)dx = \int f(x)dx\cdot\int g(x)dx" />.</>, false, <>Không có quy tắc này cho tích.</>],
    [<><M t="\int kf(x)dx = k\int f(x)dx" /> với <M t="k \ne 0" />.</>, true, <>Tính chất cơ bản.</>],
    [<>Hai nguyên hàm của cùng một hàm số hơn kém nhau một hằng số.</>, true, <>Đạo hàm của hiệu bằng 0.</>],
    [<><M t="\int x^{-1}dx = \tfrac{x^0}{0} + C" />.</>, false, <>Trường hợp <M t="\alpha = -1" /> cho <M t="\ln|x|" />.</>],
    [<><M t="\left(\int f(x)dx\right)' = f(x)" />.</>, true, <>Định nghĩa nguyên hàm.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? {s}</>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L12_11({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: từ vận tốc ra quãng đường', el: <DriveLab /> },
    { id: 'khai-niem', t: 'Nguyên hàm và bảng nguyên hàm', el: <>
      <Box k="key" t="Định nghĩa"><p><M t="F" /> là nguyên hàm của <M t="f" /> trên <M t="K" /> nếu <M t="F'(x) = f(x)" /> với mọi <M t="x \in K" />. Khi đó <M t="\int f(x)\,dx = F(x) + C" />.</p></Box>
      <Box k="key" t="Bảng nguyên hàm cơ bản"><p><M t="\int x^\alpha dx = \tfrac{x^{\alpha+1}}{\alpha+1} + C\ (\alpha \ne -1)" />; <M t="\int \tfrac1x dx = \ln|x| + C" />; <M t="\int e^x dx = e^x + C" />; <M t="\int a^x dx = \tfrac{a^x}{\ln a} + C" />; <M t="\int \cos x\,dx = \sin x + C" />; <M t="\int \sin x\,dx = -\cos x + C" />; <M t="\int \tfrac{dx}{\cos^2x} = \tan x + C" />; <M t="\int \tfrac{dx}{\sin^2x} = -\cot x + C" />.</p></Box>
      <Box k="note" t="Tính chất"><p><M t="\int kf = k\int f" />, <M t="\int (f \pm g) = \int f \pm \int g" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: họ nguyên hàm', el: <>
      <ol className="todo"><li>Chọn một hàm <M t="f" />.</li><li>Kéo <M t="C" /> để chọn một đường trong họ.</li><li>Kéo hoành độ tiếp điểm: mọi tiếp tuyến song song nhau.</li></ol>
      <FamilyLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: đoán rồi kiểm tra', el: <>
      <CheckLab />
      <Reveal q="Kết luận"><p>Muốn biết <M t="F" /> có phải nguyên hàm của <M t="f" /> không, chỉ cần lấy đạo hàm của <M t="F" />. Đây là cách tự kiểm tra mọi bài nguyên hàm.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách giải', el: <>
      <Box k="note" t="Biến đổi về bảng"><p>Khai triển tích, tách phân thức thành tổng, dùng công thức hạ bậc cho <M t="\sin^2, \cos^2" />. Khi biết một giá trị <M t="F(x_0)" />, thay vào để tìm <M t="C" />.</p></Box>
      <Stepper title={<>Tìm <M t="\int (2x + 1)^2 dx" />.</>} steps={[
        <>Khai triển: <M t="4x^2 + 4x + 1" />.</>,
        <>Lấy nguyên hàm từng hạng tử: <M t="\tfrac43x^3 + 2x^2 + x" />.</>,
        <>Kết quả <M t="\tfrac43x^3 + 2x^2 + x + C" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Tìm <M t="\int \sin^2 x\,dx" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\sin^2x = \tfrac{1 - \cos 2x}{2}" />, nên nguyên hàm là <M t="\tfrac x2 - \tfrac{\sin 2x}{4} + C" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Tìm <M t="F" /> biết <M t="F'(x) = e^x - 2x" /> và <M t="F(0) = 3" />.</p>
        <Reveal q="Xem lời giải"><p><M t="F(x) = e^x - x^2 + C" />, <M t="F(0) = 1 + C = 3" />, <M t="C = 2" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: lượng nước trong bể', el: <>
      <TankLab />
      <Judge items={[
        ['Biết tốc độ thay đổi, lấy nguyên hàm ra đại lượng.', true, 'Ngược lại với đạo hàm.'],
        ['Cần thêm một giá trị ban đầu để xác định C.', true, 'Ở đây \\(V(0) = 100\\).'],
        ['Lưu lượng âm nghĩa là nước trong bể đang giảm.', true, 'Đạo hàm âm thì hàm giảm.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: lũy thừa, bảng cơ bản, tìm hằng số, tách phân thức, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-10" next="12-12" items={[
      ['Định nghĩa', <M t="F' = f" />],
      ['Họ nguyên hàm', <M t="F(x) + C" />],
      ['Lũy thừa', <M t="\tfrac{x^{\alpha+1}}{\alpha+1}" />],
      ['Kiểm tra', <>Lấy đạo hàm kết quả</>],
    ]} /> },
  ];
  return <Page id="12-11" part={part} parts={parts} lead="Đạo hàm đi từ quãng đường ra vận tốc. Nguyên hàm đi ngược lại: biết tốc độ thay đổi, tìm lại chính đại lượng." />;
}
