import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, mix, type DrillQ } from '../../ui/kit';
import { Bbt } from '../../ui/Bbt';
import { HikeLab, CubicLab, SignLab } from './lab';
import { Quiz15 } from './quiz';

const opt = (t: string) => <M t={t} />;
const sg = (n: number, v = 'x') => (n === 0 ? '' : `${n < 0 ? '-' : '+'} ${Math.abs(n) === 1 && v ? '' : Math.abs(n)}${v}`);

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  if (k === 0) {
    let r1 = rnd(-3, 2), r2 = rnd(r1 + 1, 4);
    if ((r1 + r2) % 2) r2 += r2 < 4 ? 1 : -1;
    if (r2 <= r1) return gen();
    const B = (-3 * (r1 + r2)) / 2, C = 3 * r1 * r2, neg = Math.random() < 0.5;
    const s = neg ? -1 : 1, ask = Math.random() < 0.5 ? 'cực đại' : 'cực tiểu';
    const cd = neg ? r2 : r1, ans = ask === 'cực đại' ? cd : (cd === r1 ? r2 : r1);
    const others = [r1 === ans ? r2 : r1, -ans, ans + 1, ans - 1].filter((v, i, a) => v !== ans && a.indexOf(v) === i).slice(0, 3);
    const [opts, ai] = mix([`x = ${ans}`, ...others.map(v => `x = ${v}`)]);
    return { q: <>Hàm số <M t={`y = ${neg ? '-' : ''}x^3 ${sg(s * B, 'x^2')} ${sg(s * C)}`} /> đạt {ask} tại</>, opts: opts.map(opt), ans: ai,
      why: <><M t={`y' = ${neg ? '-' : ''}3(x ${sg(-r1, '')})(x ${sg(-r2, '')})`} /> có nghiệm <M t={`${r1}`} /> và <M t={`${r2}`} />. {neg ? 'Hệ số âm: dấu y\' là −, +, −' : 'Hệ số dương: dấu y\' là +, −, +'}, nên cực đại tại <M t={`x = ${cd}`} />.</> };
  }
  if (k === 1) {
    const e = [rnd(1, 3), rnd(1, 3), rnd(1, 3)], ans = e.filter(v => v % 2).length;
    const pw = (b: string, n: number) => (n === 1 ? b : `${b}^${n}`);
    return { q: <>Cho <M t={`f'(x) = ${pw('x', e[0])}${pw('(x - 1)', e[1])}${pw('(x + 2)', e[2])}`} />. Hàm số <M t="f" /> có bao nhiêu điểm cực trị?</>, ans,
      why: <>Chỉ những nghiệm bội lẻ làm <M t="f'" /> đổi dấu. Số mũ lẻ: {ans}.</> };
  }
  if (k === 2) {
    const p = pickOne([1, 2, 3]), q = rnd(-3, 3);
    const [opts, ai] = mix([`(-${p};\\ ${p})`, `(-\\infty;\\ -${p})`, `(${p};\\ +\\infty)`, `(0;\\ ${p})`]);
    return { q: <>Hàm số <M t={`y = x^3 - ${3 * p * p}x ${sg(q, '')}`} /> nghịch biến trên khoảng</>, opts: opts.map(opt), ans: ai,
      why: <><M t={`y' = 3x^2 - ${3 * p * p} < 0`} /> khi <M t={`-${p} < x < ${p}`} />.</> };
  }
  if (k === 3) {
    const q = rnd(-4, 4);
    return { q: <>Tìm giá trị cực tiểu của hàm số <M t={`y = x^3 - 3x ${sg(q, '')}`} />.</>, ans: q - 2,
      why: <><M t="y' = 3x^2 - 3" />, cực tiểu tại <M t="x = 1" />, <M t={`y(1) = ${q - 2}`} />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Nếu <M t="f'(x_0) = 0" /> thì <M t="x_0" /> là điểm cực trị.</>, false, <>Ví dụ <M t="y = x^3" /> tại 0.</>],
    [<>Hàm bậc ba có thể không có cực trị.</>, true, <>Khi <M t="y'" /> không đổi dấu, như <M t="y = x^3 + x" />.</>],
    [<>Điểm cực đại luôn có giá trị lớn hơn điểm cực tiểu.</>, false, <>Cực đại, cực tiểu chỉ so sánh với lân cận; với <M t="y = x + \tfrac1x" />, giá trị cực đại <M t="-2" /> nhỏ hơn giá trị cực tiểu <M t="2" />.</>],
    [<>Nếu <M t="f' > 0" /> trên <M t="(a;b)" /> thì <M t="f" /> đồng biến trên đó.</>, true, <>Định lí về dấu đạo hàm.</>],
    [<>Hàm <M t="y = |x|" /> có cực tiểu tại 0.</>, true, <>Đạo hàm đổi dấu từ − sang + tại 0, dù tại đó không có đạo hàm.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L12_1({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: lên dốc, xuống dốc', el: <HikeLab /> },
    { id: 'khai-niem', t: 'Đồng biến, nghịch biến và cực trị', el: <>
      <Box k="key" t="Định lí"><p>Cho <M t="f" /> có đạo hàm trên khoảng <M t="K" />. Nếu <M t="f'(x) > 0" /> với mọi <M t="x \in K" /> thì <M t="f" /> đồng biến trên <M t="K" />; nếu <M t="f'(x) < 0" /> thì <M t="f" /> nghịch biến. (Đạo hàm được phép bằng 0 tại hữu hạn điểm.)</p></Box>
      <Box k="key" t="Cực trị"><p><M t="x_0" /> là điểm cực đại nếu <M t="f(x) < f(x_0)" /> với mọi <M t="x \ne x_0" /> trong một lân cận của <M t="x_0" />; cực tiểu thì ngược lại. Khi đó <M t="f(x_0)" /> là giá trị cực đại (cực tiểu), điểm <M t="(x_0;\,f(x_0))" /> là điểm cực đại (cực tiểu) của đồ thị.</p></Box>
      <Box k="note" t="Dấu hiệu"><p>Nếu <M t="f'" /> đổi dấu từ + sang − khi qua <M t="x_0" /> thì <M t="x_0" /> là điểm cực đại; từ − sang + thì là điểm cực tiểu.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: hàm bậc ba', el: <>
      <ol className="todo"><li>Kéo <M t="c" /> từ âm sang dương, xem hai cực trị nhập lại rồi biến mất.</li><li>Bật <M t="a = -1" />: thứ tự cực đại, cực tiểu đổi chỗ.</li><li>Đọc bảng biến thiên ngay dưới hình.</li></ol>
      <CubicLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: khi nào có cực trị', el: <>
      <SignLab />
      <Reveal q="Kết luận"><p>Điểm cực trị là nơi đạo hàm <b>đổi dấu</b>. Đạo hàm bằng 0 mà không đổi dấu thì không có cực trị; ngược lại có thể có cực trị ở chỗ đạo hàm không tồn tại.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Các bước xét tính đơn điệu và tìm cực trị', el: <>
      <Box k="note" t="Ba bước"><p>1. Tìm tập xác định. 2. Tính <M t="f'(x)" />, tìm các điểm mà <M t="f'(x) = 0" /> hoặc không xác định. 3. Lập bảng biến thiên, đọc khoảng đồng biến, nghịch biến và cực trị.</p></Box>
      <Stepper title={<>Xét <M t="y = x^3 - 3x^2 + 2" />.</>} steps={[
        <>Tập xác định <M t="\mathbb R" />. <M t="y' = 3x^2 - 6x = 3x(x - 2)" />.</>,
        <><M t="y' = 0" /> khi <M t="x = 0" /> hoặc <M t="x = 2" />.</>,
        <>Bảng biến thiên: <Bbt xs={['−∞', '0', '2', '+∞']} d={['+', '-', '+']} dz={['', '0', '0', '']} ys={[{ t: '−∞', up: false }, { t: '2', up: true }, { t: '−2', up: false }, { t: '+∞', up: true }]} /></>,
        <>Đồng biến trên <M t="(-\infty;0)" /> và <M t="(2;+\infty)" />, nghịch biến trên <M t="(0;2)" />. Cực đại tại <M t="x = 0" />, <M t="y_{\text{CĐ}} = 2" />; cực tiểu tại <M t="x = 2" />, <M t="y_{\text{CT}} = -2" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Tìm cực trị của <M t="y = x^4 - 2x^2 + 3" />.</p>
        <Reveal q="Xem lời giải"><p><M t="y' = 4x^3 - 4x = 4x(x-1)(x+1)" />. Dấu <M t="y'" />: −, +, −, +. Cực tiểu tại <M t="x = \pm1" />, <M t="y_{\text{CT}} = 2" />; cực đại tại <M t="x = 0" />, <M t="y_{\text{CĐ}} = 3" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Tìm khoảng đơn điệu của <M t="y = \tfrac{x+1}{x-1}" />.</p>
        <Reveal q="Xem lời giải"><p>Tập xác định <M t="\mathbb R\setminus\{1\}" />. <M t="y' = \tfrac{-2}{(x-1)^2} < 0" />, nên hàm nghịch biến trên từng khoảng <M t="(-\infty;1)" /> và <M t="(1;+\infty)" /> (không nói nghịch biến trên cả tập xác định).</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: lúc nào thuốc đậm đặc nhất', el: <>
      <p>Nồng độ một loại thuốc trong máu sau <M t="t" /> giờ được mô hình <M t="C(t) = \tfrac{5t}{t^2 + 4}" />. Ta có <M t="C'(t) = \tfrac{5(4 - t^2)}{(t^2+4)^2}" />, đổi dấu từ + sang − tại <M t="t = 2" />: nồng độ đạt cực đại <M t="1{,}25" /> sau 2 giờ rồi giảm dần.</p>
      <Judge items={[
        ['Trước 2 giờ nồng độ tăng.', true, '\\(C\'(t) > 0\\) khi \\(0 < t < 2\\).'],
        ['Sau 2 giờ nồng độ tăng chậm lại.', false, 'Sau 2 giờ nồng độ giảm.'],
        ['Giá trị cực đại của nồng độ là 1,25.', true, '\\(C(2) = 10/8\\).'],
        ['Tại \\(t = 2\\), \\(C\'(2) = 0\\).', true, '\\(4 - t^2 = 0\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: điểm cực đại, cực tiểu của hàm bậc ba; đếm cực trị từ <M t="f'" />; khoảng nghịch biến; giá trị cực tiểu; mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-33" next="12-2" items={[
      ['Đồng biến', <M t="f' > 0 \Rightarrow f \nearrow" />],
      ['Nghịch biến', <M t="f' < 0 \Rightarrow f \searrow" />],
      ['Cực đại', <><M t="f'" /> đổi dấu + sang −</>],
      ['Cực tiểu', <><M t="f'" /> đổi dấu − sang +</>],
      ['Lưu ý', <><M t="f'(x_0) = 0" /> chưa đủ</>],
    ]} /> },
  ];
  return <Page id="12-1" part={part} parts={parts} lead="Đạo hàm cho biết đồ thị đang đi lên hay đi xuống. Chỗ đổi chiều chính là đỉnh và đáy, gọi là cực trị." />;
}
