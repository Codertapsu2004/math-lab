import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, mix, type DrillQ } from '../../ui/kit';
import { FenceLab, SegLab, OpenLab } from './lab';
import { Quiz15 } from './quiz';

const opt = (t: string) => <M t={t} />;
const sg = (n: number, v = 'x') => (n === 0 ? '' : `${n < 0 ? '-' : '+'} ${Math.abs(n) === 1 && v ? '' : Math.abs(n)}${v}`);

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  if (k === 0) {
    const h = rnd(-2, 3), c = rnd(-3, 5), a = rnd(h - 3, h - 1), b = rnd(h + 1, h + 3);
    const f = (x: number) => (x - h) ** 2 + c, mx = Math.max(f(a), f(b)), ask = Math.random() < 0.5;
    return { q: <>Tìm {ask ? 'giá trị lớn nhất' : 'giá trị nhỏ nhất'} của <M t={`y = x^2 ${sg(-2 * h)} ${sg(h * h + c, '')}`} /> trên đoạn <M t={`[${a};\\ ${b}]`} />.</>, ans: ask ? mx : c,
      why: <>Đỉnh <M t={`x = ${h}`} /> nằm trong đoạn, <M t={`y(${h}) = ${c}`} />, <M t={`y(${a}) = ${f(a)}`} />, <M t={`y(${b}) = ${f(b)}`} />.</> };
  }
  if (k === 1) {
    const q = rnd(-3, 3), b = pickOne([2, 3]), f = (x: number) => x ** 3 - 3 * x + q;
    const vals = [f(0), f(1), f(b)], mx = Math.max(...vals), ask = Math.random() < 0.5;
    return { q: <>Tìm {ask ? 'giá trị lớn nhất' : 'giá trị nhỏ nhất'} của <M t={`y = x^3 - 3x ${sg(q, '')}`} /> trên đoạn <M t={`[0;\\ ${b}]`} />.</>, ans: ask ? mx : f(1),
      why: <><M t="y' = 3x^2 - 3 = 0" /> tại <M t="x = 1" /> (trong đoạn). So sánh <M t={`y(0) = ${f(0)},\\ y(1) = ${f(1)},\\ y(${b}) = ${f(b)}`} />.</> };
  }
  if (k === 2) {
    const r = pickOne([1, 2, 3, 4]), K = r * r;
    return { q: <>Giá trị nhỏ nhất của <M t={`y = x + \\tfrac{${K}}{x}`} /> trên <M t="(0;+\infty)" /> là</>, ans: 2 * r,
      why: <><M t={`y' = 1 - \\tfrac{${K}}{x^2} = 0`} /> tại <M t={`x = ${r}`} />, đổi dấu − sang +, <M t={`y(${r}) = ${2 * r}`} />.</> };
  }
  if (k === 3) {
    const P = pickOne([20, 24, 32, 40]), s = P / 4;
    const [opts, ai] = mix([`${s * s}`, `${(s - 1) * (s + 1)}`, `${P * P / 8}`, `${P}`]);
    return { q: <>Trong các hình chữ nhật có chu vi <M t={`${P}`} /> cm, hình có diện tích lớn nhất có diện tích (cm²)</>, opts: opts.map(opt), ans: ai,
      why: <>Cạnh <M t="x" />, cạnh kia <M t={`${P / 2} - x`} />. <M t={`S = x(${P / 2} - x)`} /> lớn nhất khi <M t={`x = ${s}`} />: hình vuông, <M t={`S = ${s * s}`} />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Hàm liên tục trên một đoạn luôn có GTLN và GTNN trên đoạn đó.</>, true, <>Định lí Weierstrass.</>],
    [<>GTLN trên đoạn luôn đạt tại điểm cực đại.</>, false, <>Có thể đạt tại đầu mút.</>],
    [<>Hàm <M t="y = \tfrac1x" /> có GTLN trên <M t="(0;1]" />.</>, false, <>Lớn tùy ý khi <M t="x \to 0^+" />.</>],
    [<>Nếu <M t="f" /> đồng biến trên <M t="[a;b]" /> thì <M t="\max f = f(b)" />.</>, true, <>Giá trị tăng dần theo <M t="x" />.</>],
    [<>Giá trị cực đại luôn bằng giá trị lớn nhất.</>, false, <>Cực đại chỉ là lớn nhất trong một lân cận.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L12_2({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: vườn rộng nhất', el: <FenceLab /> },
    { id: 'khai-niem', t: 'Giá trị lớn nhất, giá trị nhỏ nhất', el: <>
      <Box k="key" t="Định nghĩa"><p>Cho <M t="f" /> xác định trên tập <M t="D" />. Số <M t="M" /> là giá trị lớn nhất của <M t="f" /> trên <M t="D" /> nếu <M t="f(x) \le M" /> với mọi <M t="x \in D" /> và có <M t="x_0 \in D" /> sao cho <M t="f(x_0) = M" />. Kí hiệu <M t="\max_D f" />. Định nghĩa giá trị nhỏ nhất <M t="\min_D f" /> tương tự.</p></Box>
      <Box k="note" t="Khác với cực trị"><p>Cực trị so sánh với các điểm lân cận; giá trị lớn nhất, nhỏ nhất so sánh với toàn bộ tập <M t="D" />, và phải đạt được tại một điểm của <M t="D" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: tìm trên một đoạn', el: <>
      <ol className="todo"><li>Kéo hai đầu mút <M t="a, b" />.</li><li>Xem các ứng viên: hai đầu mút và các điểm tới hạn nằm trong đoạn.</li><li>Điểm vàng là max, điểm xanh là min.</li></ol>
      <SegLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: trên khoảng thì sao?', el: <>
      <OpenLab />
      <Reveal q="Kết luận"><p>Trên khoảng mở hoặc nửa khoảng, hàm có thể không có max hoặc min. Khi đó lập bảng biến thiên trên cả khoảng rồi mới kết luận.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Quy tắc tìm trên một đoạn', el: <>
      <Box k="note" t="Ba bước"><p>1. Tìm các điểm <M t="x_1, \dots, x_n" /> thuộc <M t="(a;b)" /> mà <M t="f'(x) = 0" /> hoặc không xác định. 2. Tính <M t="f(a), f(b), f(x_1), \dots, f(x_n)" />. 3. Số lớn nhất là <M t="\max" />, số nhỏ nhất là <M t="\min" />.</p></Box>
      <Stepper title={<>Tìm GTLN, GTNN của <M t="y = x^3 - 3x^2 + 1" /> trên <M t="[-1;\ 3]" />.</>} steps={[
        <><M t="y' = 3x^2 - 6x = 0" /> khi <M t="x = 0" /> hoặc <M t="x = 2" />, cả hai thuộc <M t="(-1;3)" />.</>,
        <><M t="y(-1) = -3" />, <M t="y(0) = 1" />, <M t="y(2) = -3" />, <M t="y(3) = 1" />.</>,
        <><M t="\max = 1" /> (tại <M t="x = 0" /> và <M t="x = 3" />), <M t="\min = -3" /> (tại <M t="x = -1" /> và <M t="x = 2" />).</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Tìm GTNN của <M t="y = x + \tfrac9x" /> trên <M t="(0;+\infty)" />.</p>
        <Reveal q="Xem lời giải"><p><M t="y' = 1 - \tfrac9{x^2}" />, bằng 0 tại <M t="x = 3" />, đổi dấu − sang +. <M t="\min = y(3) = 6" />. Không có GTLN.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Tìm GTLN, GTNN của <M t="y = \sin x + \cos x" /> trên <M t="[0;\ \pi]" />.</p>
        <Reveal q="Xem lời giải"><p><M t="y' = \cos x - \sin x = 0" /> tại <M t="x = \tfrac\pi4" />. <M t="y(0) = 1" />, <M t="y(\tfrac\pi4) = \sqrt2" />, <M t="y(\pi) = -1" />. Vậy <M t="\max = \sqrt2" />, <M t="\min = -1" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: hộp không nắp to nhất', el: <>
      <p>Từ tấm bìa vuông cạnh 12 cm, cắt bốn hình vuông cạnh <M t="x" /> ở bốn góc rồi gấp thành hộp không nắp. Thể tích <M t="V = x(12 - 2x)^2" /> với <M t="0 < x < 6" />. <M t="V' = (12 - 2x)(12 - 6x) = 0" /> tại <M t="x = 2" />, nên hộp to nhất có <M t="V = 128" /> cm³.</p>
      <Judge items={[
        ['Cắt góc càng lớn thì hộp càng to.', false, 'Khi \\(x\\) gần 6, đáy gần như bằng 0.'],
        ['Tập xét là khoảng \\((0;6)\\).', true, 'Cạnh đáy \\(12 - 2x > 0\\).'],
        ['Với \\(x = 2\\), đáy hộp là hình vuông cạnh 8 cm.', true, '\\(12 - 4 = 8\\).'],
        ['Thể tích lớn nhất là 128 cm³.', true, '\\(2 \\cdot 8^2\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: hàm bậc hai trên đoạn, hàm bậc ba trên đoạn, hàm <M t="x + \tfrac kx" /> trên khoảng, bài toán chu vi và diện tích, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-1" next="12-3" items={[
      ['Trên đoạn', <>So sánh đầu mút và điểm tới hạn</>],
      ['Trên khoảng', <>Lập bảng biến thiên</>],
      ['Weierstrass', <>Liên tục trên đoạn thì có max, min</>],
      ['Cô-si', <M t="x + \tfrac kx \ge 2\sqrt k" />],
    ]} /> },
  ];
  return <Page id="12-2" part={part} parts={parts} lead="Cực trị chỉ là đỉnh, đáy trong một vùng nhỏ. Giá trị lớn nhất, nhỏ nhất là đỉnh cao nhất, đáy thấp nhất trên cả miền ta quan tâm." />;
}
