import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, mix, type DrillQ } from '../../ui/kit';
import { ProductLab, RuleLab, ChainLab } from './lab';
import { Quiz15 } from './quiz';

const opt = (t: string) => <M t={t} />;
const sg = (n: number) => (n < 0 ? `- ${-n}` : `+ ${n}`);

/** Một hạng tử: bỏ hệ số 1, bỏ hạng tử 0. */
const tm = (v: number, vp: string) => v === 0 ? '' : (v < 0 ? ' - ' : ' + ') + (Math.abs(v) === 1 ? '' : String(Math.abs(v))) + vp;
function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  if (k === 0) {
    const a = rnd(1, 4), b = rnd(-6, 6), c = rnd(-5, 5), x0 = rnd(-2, 2);
    const v = 3 * a * x0 * x0 + 2 * b * x0 + c;
    return { q: <>Cho <M t={`f(x) = ${a === 1 ? '' : a}x^3${tm(b, 'x^2')}${tm(c, 'x')} + 1`} />. Tính <M t={`f'(${x0})`} />.</>, ans: v,
      why: <><M t={`f'(x) = ${3 * a}x^2 ${sg(2 * b)}x ${sg(c)}`} />, thay <M t={`x = ${x0}`} /> được <M t={`${v}`} />.</> };
  }
  if (k === 1) {
    const items: [string, string, string[]][] = [
      ['(2x + 1)^5', '10(2x + 1)^4', ['5(2x + 1)^4', '10(2x + 1)^5', '2(2x + 1)^4']],
      ['\\sin 3x', '3\\cos 3x', ['\\cos 3x', '-3\\cos 3x', '3\\sin 3x']],
      ['\\cos(x^2)', '-2x\\sin(x^2)', ['2x\\sin(x^2)', '-\\sin(x^2)', '-2x\\cos(x^2)']],
      ['e^{2x}', '2e^{2x}', ['e^{2x}', '2xe^{2x}', 'e^{2x}\\ln 2']],
      ['\\ln(x^2 + 1)', '\\tfrac{2x}{x^2 + 1}', ['\\tfrac1{x^2 + 1}', '\\tfrac{x}{x^2 + 1}', '2x\\ln(x^2 + 1)']],
      ['\\sqrt{x^2 + 3}', '\\tfrac{x}{\\sqrt{x^2 + 3}}', ['\\tfrac1{2\\sqrt{x^2 + 3}}', '\\tfrac{2x}{\\sqrt{x^2 + 3}}', '\\tfrac{x}{2\\sqrt{x^2 + 3}}']],
    ];
    const [f, d, w] = pickOne(items);
    const [opts, ans] = mix([d, ...w]);
    return { q: <>Đạo hàm của <M t={`y = ${f}`} /> là</>, opts: opts.map(opt), ans, why: <>Quy tắc hàm hợp: đạo hàm hàm ngoài nhân đạo hàm hàm trong, được <M t={d} />.</> };
  }
  if (k === 2) {
    const items: [string, string, string[]][] = [
      ['x\\sin x', '\\sin x + x\\cos x', ['\\cos x', 'x\\cos x', '\\sin x - x\\cos x']],
      ['x^2e^x', '(x^2 + 2x)e^x', ['2xe^x', 'x^2e^x', '(x^2 - 2x)e^x']],
      ['x\\ln x', '\\ln x + 1', ['\\tfrac1x', '\\ln x', 'x + \\ln x']],
      ['\\tfrac{x + 1}{x - 1}', '\\tfrac{-2}{(x - 1)^2}', ['\\tfrac{2}{(x - 1)^2}', '1', '\\tfrac{2x}{(x - 1)^2}']],
      ['\\tfrac{1}{x^2}', '-\\tfrac{2}{x^3}', ['\\tfrac{2}{x^3}', '-\\tfrac{1}{x^4}', '\\tfrac{1}{2x}']],
    ];
    const [f, d, w] = pickOne(items);
    const [opts, ans] = mix([d, ...w]);
    return { q: <>Đạo hàm của <M t={`y = ${f}`} /> là</>, opts: opts.map(opt), ans, why: <>Dùng quy tắc tích hoặc thương: <M t={d} />.</> };
  }
  if (k === 3) {
    const a = rnd(2, 5), x0 = rnd(0, 3), v = a / (a * x0 + 1);
    return { q: <>Cho <M t={`f(x) = \\ln(${a}x + 1)`} />. Tính <M t={`f'(${x0})`} /> (làm tròn đến hàng phần trăm).</>, ans: +v.toFixed(2), tol: 0.01,
      why: <><M t={`f'(x) = \\tfrac{${a}}{${a}x + 1}`} />, <M t={`f'(${x0}) = \\tfrac{${a}}{${a * x0 + 1}}`} />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<><M t="(uv)' = u'v'" />.</>, false, <><M t="(uv)' = u'v + uv'" />.</>],
    [<><M t="(\tan x)' = \tfrac1{\cos^2 x}" />.</>, true, <>Công thức.</>],
    [<><M t="(\cos x)' = \sin x" />.</>, false, <><M t="(\cos x)' = -\sin x" />.</>],
    [<><M t="(\ln x)' = \tfrac1x" /> với <M t="x > 0" />.</>, true, <>Công thức.</>],
    [<><M t="(a^x)' = a^x" /> với mọi <M t="a > 0" />.</>, false, <><M t="(a^x)' = a^x\ln a" />.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L11_32({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: diện tích lớn dần', el: <ProductLab /> },
    { id: 'khai-niem', t: 'Các quy tắc và bảng đạo hàm', el: <>
      <Box k="key" t="Tổng, hiệu, tích, thương"><p><M t="(u\pm v)' = u'\pm v'" />, <M t="(uv)' = u'v + uv'" />, <M t="(ku)' = ku'" />, <M t="\left(\tfrac uv\right)' = \tfrac{u'v - uv'}{v^2}" />.</p></Box>
      <Box k="key" t="Hàm hợp"><p>Nếu <M t="y = f(u)" />, <M t="u = u(x)" /> thì <M t="y'_x = y'_u\cdot u'_x" />. Ví dụ <M t="(u^n)' = nu^{n-1}u'" />, <M t="(\sqrt u)' = \tfrac{u'}{2\sqrt u}" />.</p></Box>
      <Box k="key" t="Hàm lượng giác"><p><M t="(\sin x)' = \cos x" />, <M t="(\cos x)' = -\sin x" />, <M t="(\tan x)' = \tfrac1{\cos^2 x}" />, <M t="(\cot x)' = -\tfrac1{\sin^2 x}" />.</p></Box>
      <Box k="key" t="Hàm mũ và lôgarit"><p><M t="(e^x)' = e^x" />, <M t="(a^x)' = a^x\ln a" />, <M t="(\ln x)' = \tfrac1x" />, <M t="(\log_a x)' = \tfrac1{x\ln a}" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: kiểm tra từng quy tắc', el: <>
      <ol className="todo"><li>Chọn phép toán và hai hàm <M t="u" />, <M t="v" />.</li><li>Đọc đạo hàm viết theo quy tắc.</li><li>Di chuyển <M t="x_0" /> và so kết quả công thức với kết quả tính số.</li></ol>
      <RuleLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: nén đồ thị làm nó dốc hơn', el: <>
      <ChainLab />
      <Reveal q="Kết luận"><p>Thay <M t="x" /> bằng <M t="kx" />, đồ thị chạy nhanh gấp <M t="k" /> lần nên độ dốc nhân thêm <M t="k" />. Tổng quát, đạo hàm của hàm hợp bằng đạo hàm hàm ngoài nhân với đạo hàm hàm trong.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách tính đạo hàm', el: <>
      <Box k="note" t="Xác định cấu trúc"><p>Hàm có dạng tổng, tích, thương hay hàm hợp? Tách từng lớp từ ngoài vào trong và áp dụng quy tắc tương ứng.</p></Box>
      <Box k="note" t="Rút gọn trước khi đạo hàm"><p>Ví dụ <M t="\tfrac{x^2 + x}{x}" /> nên rút gọn thành <M t="x + 1" /> (với <M t="x\ne 0" />) rồi mới tính.</p></Box>
      <Stepper title={<>Tính đạo hàm của <M t="y = (x^2 + 1)\sin 2x" />.</>} steps={[
        <>Đây là tích <M t="u = x^2 + 1" />, <M t="v = \sin 2x" />.</>,
        <><M t="u' = 2x" />, <M t="v' = 2\cos 2x" /> (hàm hợp).</>,
        <><M t="y' = 2x\sin 2x + 2(x^2 + 1)\cos 2x" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Tính đạo hàm của <M t="y = \tfrac{2x - 1}{x + 3}" />.</p>
        <Reveal q="Xem lời giải"><p><M t="y' = \tfrac{2(x + 3) - (2x - 1)}{(x + 3)^2} = \tfrac{7}{(x + 3)^2}" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Viết phương trình tiếp tuyến của <M t="y = e^{2x}" /> tại điểm có hoành độ 0.</p>
        <Reveal q="Xem lời giải"><p><M t="y' = 2e^{2x}" />, <M t="y'(0) = 2" />, <M t="y(0) = 1" />. Tiếp tuyến <M t="y = 2x + 1" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: tốc độ phân rã phóng xạ', el: <>
      <p>Lượng chất phóng xạ còn lại <M t="m(t) = m_0e^{-kt}" />. Tốc độ phân rã là <M t="m'(t) = -km_0e^{-kt} = -k\,m(t)" />: chất còn càng nhiều thì phân rã càng nhanh. Đây là ví dụ quen thuộc của quy tắc hàm hợp.</p>
      <Judge items={[
        ['\\((e^{-kt})\' = -ke^{-kt}\\).', true, 'Hàm hợp với \\(u = -kt\\).'],
        ['Tốc độ phân rã tỉ lệ với lượng chất còn lại.', true, '\\(m\' = -km\\).'],
        ['\\((e^{-kt})\' = e^{-kt}\\).', false, 'Thiếu thừa số \\(-k\\).'],
        ['Dấu âm trong \\(m\'(t)\\) cho biết lượng chất đang giảm.', true, 'Đạo hàm âm.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: đạo hàm đa thức, hàm hợp, tích và thương, hàm mũ, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-31" next="11-33" items={[
      ['Tích', <M t="(uv)' = u'v + uv'" />],
      ['Thương', <M t="\left(\tfrac uv\right)' = \tfrac{u'v - uv'}{v^2}" />],
      ['Hàm hợp', <M t="y'_x = y'_u\cdot u'_x" />],
      ['Lượng giác', <M t="(\sin x)' = \cos x,\ (\cos x)' = -\sin x" />],
      ['Mũ, lôgarit', <M t="(e^x)' = e^x,\ (\ln x)' = \tfrac1x" />],
    ]} /> },
  ];
  return <Page id="11-32" part={part} parts={parts} lead="Không cần dùng định nghĩa mỗi lần. Chỉ với vài quy tắc cho tổng, tích, thương, hàm hợp và một bảng đạo hàm cơ bản, ta tính được đạo hàm của hầu hết các hàm số thường gặp." />;
}
