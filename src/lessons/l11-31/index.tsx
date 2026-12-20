import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, type DrillQ } from '../../ui/kit';
import { FallLab, SecantLab, SlopeTrace } from './lab';
import { Quiz15 } from './quiz';
import { terms } from '../../lib/fmt';

const sg = (n: number) => (n < 0 ? `- ${-n}` : `+ ${n}`);

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  if (k === 0) {
    const a = rnd(1, 4), b = rnd(-5, 5), x0 = rnd(-3, 3);
    return { q: <>Dùng định nghĩa, tính đạo hàm của <M t={`f(x) = ${terms([[a, 'x^2'], [b, 'x']])}`} /> tại <M t={`x_0 = ${x0}`} />.</>, ans: 2 * a * x0 + b,
      why: <><M t={`\\tfrac{f(x_0 + h) - f(x_0)}{h} = ${2 * a}x_0 ${sg(b)} + ${a}h \\to ${2 * a}\\cdot(${x0}) ${sg(b)} = ${2 * a * x0 + b}`} />.</> };
  }
  if (k === 1) {
    const n = rnd(2, 4), x0 = rnd(-2, 3), v = n * x0 ** (n - 1);
    return { q: <>Biết <M t="(x^n)' = nx^{n-1}" />. Tính hệ số góc tiếp tuyến của đồ thị <M t={`y = x^${n}`} /> tại điểm có hoành độ <M t={`${x0}`} />.</>, ans: v,
      why: <><M t={`y' = ${n}x^{${n - 1}}`} />, tại <M t={`x = ${x0}`} />: <M t={`${n}\\cdot(${x0})^{${n - 1}} = ${v}`} />.</> };
  }
  if (k === 2) {
    const x0 = rnd(-2, 2), m = 2 * x0, y0 = x0 * x0, c = y0 - m * x0;
    return { q: <>Phương trình tiếp tuyến của parabol <M t="y = x^2" /> tại điểm có hoành độ <M t={`${x0}`} /> có dạng <M t="y = ax + b" />. Tính <M t="b" />.</>, ans: c,
      why: <><M t={`y' = 2x`} />, hệ số góc <M t={`${m}`} />, tiếp điểm <M t={`(${x0}; ${y0})`} />. <M t={`y = ${m}(x ${sg(-x0)}) + ${y0}`} />, nên <M t={`b = ${c}`} />.</> };
  }
  if (k === 3) {
    const a = rnd(2, 6), t0 = rnd(1, 5);
    return { q: <>Một vật chuyển động với quãng đường <M t={`s(t) = ${a}t^2`} /> (mét, giây). Tính vận tốc tức thời tại <M t={`t = ${t0}`} /> giây (m/s).</>, ans: 2 * a * t0,
      why: <><M t={`v = s'(t) = ${2 * a}t`} />, tại <M t={`t = ${t0}`} />: <M t={`${2 * a * t0}`} /> m/s.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Đạo hàm của hàm số tại <M t="x_0" /> là hệ số góc tiếp tuyến của đồ thị tại điểm có hoành độ <M t="x_0" />.</>, true, <>Ý nghĩa hình học.</>],
    [<>Hàm số liên tục tại <M t="x_0" /> thì có đạo hàm tại <M t="x_0" />.</>, false, <><M t="y = |x|" /> liên tục nhưng không có đạo hàm tại 0.</>],
    [<>Hàm số có đạo hàm tại <M t="x_0" /> thì liên tục tại <M t="x_0" />.</>, true, <>Tính chất.</>],
    [<>Đạo hàm của hàm hằng bằng 0.</>, true, <><M t="\Delta y = 0" />.</>],
    [<>Vận tốc tức thời là đạo hàm của vận tốc theo thời gian.</>, false, <>Là đạo hàm của quãng đường; đạo hàm của vận tốc là gia tốc.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L11_31({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: vận tốc đúng một thời điểm', el: <FallLab /> },
    { id: 'khai-niem', t: 'Định nghĩa đạo hàm', el: <>
      <Box k="key" t="Đạo hàm tại một điểm"><p><M t="f'(x_0) = \lim_{x\to x_0}\tfrac{f(x) - f(x_0)}{x - x_0} = \lim_{\Delta x\to 0}\tfrac{\Delta y}{\Delta x}" />, nếu giới hạn này tồn tại và hữu hạn.</p></Box>
      <Box k="key" t="Ý nghĩa hình học"><p><M t="f'(x_0)" /> là hệ số góc tiếp tuyến của đồ thị tại <M t="M(x_0; f(x_0))" />. Tiếp tuyến: <M t="y = f'(x_0)(x - x_0) + f(x_0)" />.</p></Box>
      <Box k="key" t="Ý nghĩa vật lí"><p>Nếu <M t="s = s(t)" /> là quãng đường thì <M t="v(t_0) = s'(t_0)" /> là vận tốc tức thời tại thời điểm <M t="t_0" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: cát tuyến và tiếp tuyến', el: <>
      <ol className="todo"><li>Kéo điểm <M t="M" /> tới vị trí muốn tính đạo hàm.</li><li>Giảm dần <M t="h" /> để <M t="N" /> tiến về <M t="M" />.</li><li>So sánh hệ số góc cát tuyến với hệ số góc tiếp tuyến.</li></ol>
      <SecantLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: đồ thị của đạo hàm', el: <>
      <SlopeTrace />
      <Reveal q="Kết luận"><p>Ở đâu đồ thị đi lên thì <M t="f' > 0" />, đi xuống thì <M t="f' < 0" />, tại đỉnh hoặc đáy thì tiếp tuyến nằm ngang và <M t="f' = 0" />. Đạo hàm của <M t="x^2" /> là đường thẳng <M t="2x" />; đạo hàm của <M t="\sin x" /> có dạng của <M t="\cos x" />.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Tính đạo hàm bằng định nghĩa', el: <>
      <Box k="note" t="Ba bước"><p>Tính <M t="\Delta y = f(x_0 + \Delta x) - f(x_0)" />, lập tỉ số <M t="\tfrac{\Delta y}{\Delta x}" /> và rút gọn, rồi cho <M t="\Delta x\to 0" />.</p></Box>
      <Box k="note" t="Đạo hàm của một số hàm"><p><M t="(c)' = 0" />, <M t="(x)' = 1" />, <M t="(x^2)' = 2x" />, <M t="(x^n)' = nx^{n-1}" />, <M t="(\sqrt x)' = \tfrac1{2\sqrt x}" />.</p></Box>
      <Stepper title={<>Tính đạo hàm của <M t="f(x) = x^2" /> tại <M t="x_0 = 3" /> bằng định nghĩa.</>} steps={[
        <><M t="\Delta y = (3 + \Delta x)^2 - 9 = 6\Delta x + (\Delta x)^2" />.</>,
        <><M t="\tfrac{\Delta y}{\Delta x} = 6 + \Delta x" />.</>,
        <><M t="f'(3) = \lim_{\Delta x\to 0}(6 + \Delta x) = 6" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Viết phương trình tiếp tuyến của <M t="y = x^3" /> tại điểm <M t="M(1; 1)" />.</p>
        <Reveal q="Xem lời giải"><p><M t="y' = 3x^2" />, <M t="y'(1) = 3" />. Tiếp tuyến: <M t="y = 3(x - 1) + 1 = 3x - 2" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Một chiếc xe có quãng đường <M t="s(t) = t^2 + 2t" /> (mét, giây). Tính vận tốc tức thời tại <M t="t = 4" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\tfrac{s(4 + h) - s(4)}{h} = \tfrac{h^2 + 10h}{h} = h + 10 \to 10" />. Vận tốc 10 m/s.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: tốc độ thay đổi', el: <>
      <p>Đạo hàm đo tốc độ thay đổi tức thời của mọi đại lượng: vận tốc là tốc độ thay đổi quãng đường, cường độ dòng điện là tốc độ thay đổi điện lượng <M t="I = q'(t)" />, chi phí biên là tốc độ thay đổi tổng chi phí theo số sản phẩm.</p>
      <Judge items={[
        ['Cường độ dòng điện tức thời là đạo hàm của điện lượng theo thời gian.', true, '\\(I(t) = q\'(t)\\).'],
        ['Vận tốc trung bình trên khoảng rất ngắn xấp xỉ vận tốc tức thời.', true, 'Đó là ý của giới hạn.'],
        ['Tiếp tuyến nằm ngang khi đạo hàm bằng 0.', true, 'Hệ số góc bằng 0.'],
        ['Đồ thị đi xuống thì đạo hàm dương.', false, 'Đạo hàm âm.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: đạo hàm bằng định nghĩa, hệ số góc tiếp tuyến, phương trình tiếp tuyến, vận tốc tức thời, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-30" next="11-32" items={[
      ['Định nghĩa', <M t="f'(x_0) = \lim\tfrac{\Delta y}{\Delta x}" />],
      ['Hình học', <>hệ số góc tiếp tuyến</>],
      ['Tiếp tuyến', <M t="y = f'(x_0)(x - x_0) + f(x_0)" />],
      ['Vật lí', <M t="v = s'(t)" />],
      ['Công thức', <M t="(x^n)' = nx^{n-1}" />],
    ]} /> },
  ];
  return <Page id="11-31" part={part} parts={parts} lead="Đạo hàm đo xem một đại lượng thay đổi nhanh đến mức nào tại đúng một thời điểm. Trên đồ thị, nó là độ dốc của tiếp tuyến." />;
}
