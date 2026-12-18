import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { frac } from '../../ui/Seq';
import { EulerLab, GraphLab, RaceLab } from './lab';
import { Quiz15 } from './quiz';

const opt = (t: string) => <M t={t} />;
const sg = (b: number) => (b < 0 ? `- ${-b}` : `+ ${b}`);

function gen(): DrillQ {
  const k = rnd(0, 5);
  if (k === 0) {
    const b = pickOne([1, 2, 3, -1, -2]), c = rnd(-6, 6);
    const r = frac(-c, b), right = b > 0;
    const ok = right ? `(${r};\\ +\\infty)` : `(-\\infty;\\ ${r})`;
    const [opts, ans] = mix([ok, right ? `(-\\infty;\\ ${r})` : `(${r};\\ +\\infty)`, `[${r};\\ +\\infty)`, '\\mathbb R']);
    return { q: <>Tập xác định của <M t={`y = \\log_{${pickOne([2, 3, '\\frac12'])}} (${b === 1 ? '' : b === -1 ? '-' : b}x ${c ? sg(c) : ''})`} /> là</>, opts: opts.map(opt), ans,
      why: <>Cần <M t={`${b === 1 ? '' : b === -1 ? '-' : b}x ${c ? sg(c) : ''} > 0`} />, tức <M t={right ? `x > ${r}` : `x < ${r}`} />.</> };
  }
  if (k === 1) {
    const m = rnd(1, 5);
    const ok = `(-\\infty;\\ 0)\\cup(${m};\\ +\\infty)`;
    const [opts, ans] = mix([ok, `(0;\\ ${m})`, `[0;\\ ${m}]`, `(${m};\\ +\\infty)`]);
    return { q: <>Tập xác định của <M t={`y = \\ln(x^2 - ${m === 1 ? '' : m}x)`} /> là</>, opts: opts.map(opt), ans,
      why: <><M t={`x^2 - ${m === 1 ? '' : m}x = x(x - ${m}) > 0`} /> khi <M t="x < 0" /> hoặc <M t={`x > ${m}`} />.</> };
  }
  if (k === 2) {
    const inc = pickOne(['\\left(\\tfrac{\\pi}{3}\\right)^x', '\\left(\\tfrac{3}{2}\\right)^x', 'e^x', '\\log_{\\sqrt2} x', '\\ln x']);
    const decs = ['\\left(\\tfrac{2}{3}\\right)^x', '\\left(\\tfrac{1}{e}\\right)^x', '\\log_{0{,}5} x', '\\left(\\tfrac{\\pi}{4}\\right)^x', '\\log_{\\frac13} x'];
    const d = [...decs].sort(() => Math.random() - 0.5).slice(0, 3);
    const [opts, ans] = mix([`y = ${inc}`, ...d.map(x => `y = ${x}`)]);
    return { q: <>Hàm số nào đồng biến trên tập xác định của nó?</>, opts: opts.map(opt), ans,
      why: <>Hàm mũ và hàm lôgarit đồng biến khi cơ số lớn hơn 1. Chỉ có <M t={inc} /> có cơ số lớn hơn 1.</> };
  }
  if (k === 3) {
    const a = pickOne([2, 3, 4, 5]), n = pickOne([2, 3]);
    return { q: <>Đồ thị hàm số <M t="y = \log_a x" /> đi qua điểm <M t={`(${a ** n};\\ ${n})`} />. Tìm <M t="a" />.</>, ans: a,
      why: <><M t={`\\log_a ${a ** n} = ${n} \\Rightarrow a^{${n}} = ${a ** n} \\Rightarrow a = ${a}`} />.</> };
  }
  if (k === 4) {
    const [bt, b] = pickOne([['0{,}5', 0.5], ['3', 3], ['\\tfrac13', 1 / 3], ['e', Math.E]] as [string, number][]);
    const x = rnd(2, 5), y = x + rnd(1, 4);
    const less = b > 1;
    const [opts, ans] = mix(less ? [`\\log_{${bt}} ${x} < \\log_{${bt}} ${y}`, `\\log_{${bt}} ${x} > \\log_{${bt}} ${y}`] : [`\\log_{${bt}} ${x} > \\log_{${bt}} ${y}`, `\\log_{${bt}} ${x} < \\log_{${bt}} ${y}`]);
    return { q: <>So sánh <M t={`\\log_{${bt}} ${x}`} /> và <M t={`\\log_{${bt}} ${y}`} />.</>, opts: opts.map(opt), ans,
      why: <>Cơ số {less ? 'lớn hơn 1, hàm đồng biến' : 'nhỏ hơn 1, hàm nghịch biến'}, mà <M t={`${x} < ${y}`} />.</> };
  }
  const a = pickOne([2, 3, 5]), n = rnd(-2, 4);
  const yv = n >= 0 ? String(a ** n) : frac(1, a ** -n);
  return { q: <>Điểm thuộc đồ thị <M t={`y = ${a}^x`} /> có tung độ <M t={yv} />. Tìm hoành độ của điểm đó.</>, ans: n,
    why: <><M t={`${a}^x = ${yv} \\Rightarrow x = ${n}`} />.</> };
}

export default function L11_20({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: lãi kép liên tục và số e', el: <EulerLab /> },
    { id: 'khai-niem', t: 'Hàm số mũ và hàm số lôgarit', el: <>
      <Box k="key" t="Hàm số mũ">
        <p>Với <M t="0 < a \ne 1" />, hàm số <M t="y = a^x" /> gọi là hàm số mũ cơ số <M t="a" />. Tập xác định <M t="\mathbb R" />, tập giá trị <M t="(0;\ +\infty)" />.</p>
        <p>Đồng biến khi <M t="a > 1" />, nghịch biến khi <M t="0 < a < 1" />. Đồ thị đi qua <M t="(0;\ 1)" /> và <M t="(1;\ a)" />, nằm phía trên trục hoành, nhận trục hoành làm tiệm cận ngang.</p>
      </Box>
      <Box k="key" t="Hàm số lôgarit">
        <p>Với <M t="0 < a \ne 1" />, hàm số <M t="y = \log_a x" /> có tập xác định <M t="(0;\ +\infty)" />, tập giá trị <M t="\mathbb R" />.</p>
        <p>Đồng biến khi <M t="a > 1" />, nghịch biến khi <M t="0 < a < 1" />. Đồ thị đi qua <M t="(1;\ 0)" /> và <M t="(a;\ 1)" />, nằm bên phải trục tung, nhận trục tung làm tiệm cận đứng.</p>
      </Box>
      <Box k="note" t="Quan hệ hai đồ thị"><p>Đồ thị <M t="y = a^x" /> và <M t="y = \log_a x" /> đối xứng nhau qua đường thẳng <M t="y = x" />, vì <M t="y = a^x \iff x = \log_a y" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: đổi cơ số', el: <>
      <ol className="todo"><li>Kéo cơ số từ 4 xuống 0,2. Khi qua <M t="a = 1" />, đồ thị đổi chiều thế nào?</li><li>Bật đường <M t="y = x" /> để thấy hai đồ thị đối xứng.</li><li>Để ý hai điểm cố định <M t="(0;\ 1)" /> và <M t="(1;\ 0)" />.</li></ol>
      <GraphLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: ai tăng nhanh hơn', el: <>
      <RaceLab />
      <Reveal q="Kết luận">
        <p>Với <M t="x" /> đủ lớn, hàm mũ <M t="a^x" /> (<M t="a > 1" />) lớn hơn mọi lũy thừa <M t="x^n" />, còn hàm lôgarit tăng chậm hơn mọi lũy thừa. "Tăng theo cấp số nhân" nghĩa là tăng cực nhanh.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Tìm tập xác định"><p><M t="y = \log_a f(x)" /> cần <M t="f(x) > 0" />. Hàm mũ <M t="a^{f(x)}" /> xác định khi <M t="f(x)" /> xác định.</p></Box>
      <Box k="note" t="Xét tính đơn điệu"><p>Chỉ cần so sánh cơ số với 1. Cẩn thận với cơ số như <M t="\tfrac{\pi}{4} < 1" />, <M t="\tfrac{e}{2} > 1" />.</p></Box>
      <Box k="note" t="So sánh"><p>Cùng cơ số: dùng tính đơn điệu. Khác cơ số: so sánh với số trung gian như 0 hoặc 1.</p></Box>
      <Stepper title={<>So sánh <M t="\log_3 5" /> và <M t="\log_{0{,}5} 3" />.</>} steps={[
        <><M t="\log_3 5 > \log_3 1 = 0" /> vì cơ số 3 lớn hơn 1 và <M t="5 > 1" />.</>,
        <><M t="\log_{0{,}5} 3 < \log_{0{,}5} 1 = 0" /> vì cơ số nhỏ hơn 1.</>,
        <>Vậy <M t="\log_3 5 > \log_{0{,}5} 3" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Tìm tập xác định của <M t="y = \log_2 (4 - x^2)" />.</p>
        <Reveal q="Xem lời giải"><p><M t="4 - x^2 > 0 \iff -2 < x < 2" />. Tập xác định <M t="(-2;\ 2)" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Hàm số <M t="y = \left(\tfrac{e}{3}\right)^x" /> đồng biến hay nghịch biến?</p>
        <Reveal q="Xem lời giải"><p><M t="\tfrac e3 \approx 0{,}906 < 1" />, nên hàm số nghịch biến trên <M t="\mathbb R" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Số lượng một loài vi khuẩn là <M t="N(t) = 500\cdot e^{0{,}4t}" /> (t tính bằng giờ). Sau bao lâu có 5000 con?</p>
        <Reveal q="Xem lời giải"><p><M t="e^{0{,}4t} = 10 \iff t = \dfrac{\ln 10}{0{,}4} \approx 5{,}76" /> giờ.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: phân rã phóng xạ', el: <>
      <p>Carbon-14 có chu kì bán rã khoảng 5730 năm: lượng còn lại sau <M t="t" /> năm là <M t="m(t) = m_0\left(\tfrac12\right)^{t/5730}" />, một hàm mũ nghịch biến. Đo thấy một mẫu gỗ cổ còn 60% lượng C-14 ban đầu, thì <M t="t = 5730\log_{0{,}5} 0{,}6 \approx 4223" /> năm. Đó là cách các nhà khảo cổ xác định tuổi hiện vật.</p>
      <Judge items={[
        ['Đồ thị \\(y = 2^x\\) luôn nằm trên trục hoành.', true, '\\(2^x > 0\\) với mọi \\(x\\).'],
        ['Hàm \\(y = \\log_{0{,}2} x\\) đồng biến trên \\((0;\\ +\\infty)\\).', false, 'Cơ số nhỏ hơn 1 nên nghịch biến.'],
        ['Đồ thị \\(y = \\ln x\\) đi qua \\((e;\\ 1)\\).', true, '\\(\\ln e = 1\\).'],
        ['Hàm \\(y = \\log_3 x\\) xác định trên \\(\\mathbb R\\).', false, 'Chỉ xác định khi \\(x > 0\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Sáu dạng: tập xác định (bậc nhất, bậc hai), nhận biết hàm đồng biến, tìm cơ số qua một điểm, so sánh lôgarit, đọc điểm trên đồ thị hàm mũ.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-19" next="11-21" items={[
      ['Hàm mũ', <><M t="y = a^x" />, xác định trên <M t="\mathbb R" />, giá trị dương</>],
      ['Hàm lôgarit', <><M t="y = \log_a x" />, xác định khi <M t="x > 0" /></>],
      ['a > 1', <>cả hai đồng biến</>],
      ['0 < a < 1', <>cả hai nghịch biến</>],
      ['Điểm cố định', <M t="(0;\ 1)\ \text{và}\ (1;\ 0)" />],
      ['Đối xứng', <>qua đường <M t="y = x" /></>],
    ]} /> },
  ];
  return <Page id="11-20" part={part} parts={parts} lead="Lãi kép, dân số, phóng xạ, độ pH: tất cả đều được mô tả bằng hai hàm số đi đôi với nhau, hàm mũ và hàm lôgarit, đối xứng qua đường thẳng y = x." />;
}
