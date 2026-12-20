import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { frac } from '../../ui/Seq';
import { Bacteria, RootLab, IrrLab } from './lab';
import { Quiz15 } from './quiz';

const fr = (p: number, q: number) => frac(p, q);
const opt = (t: string) => <M t={t} />;
/** Căn bậc n của a^m, viết gọn khi n = 2 hoặc m = 1. */
const rt = (n: number, m: number) => `${n === 2 ? '\\sqrt' : `\\sqrt[${n}]`}{${m === 1 ? 'a' : `a^{${m}}`}}`;
const four = (ok: string, ...alts: string[]) => { const o = [ok]; for (const a of [...alts, '1', '0', '2', '-1']) if (!o.includes(a) && o.length < 4) o.push(a); return mix(o); };
const pw = (p: number, q: number) => { const f = fr(p, q); return f === '1' ? 'a' : `a^{${f}}`; };

function gen(): DrillQ {
  const k = rnd(0, 4);
  if (k === 0) {
    const c = pickOne([2, 3, 4, 5]), q = pickOne([2, 3]), p = pickOne([1, 2, 3, -1, -2].filter(x => x !== q && Math.abs(c ** x) < 200));
    const b = c ** q;
    const ok = p > 0 ? String(c ** p) : fr(1, c ** -p);
    const [opts, ans] = four(ok, p > 0 ? fr(b * p, q) : String(-(c ** -p)), (p + 1 >= 0 ? String(c ** (p + 1)) : fr(1, c ** -(p + 1))), p > 0 ? fr(1, c ** p) : String(c ** -p));
    return { q: <>Tính <M t={`${b}^{${fr(p, q)}}`} />.</>, opts: opts.map(opt), ans,
      why: <><M t={`${b} = ${c}^{${q}}`} /> nên <M t={`${b}^{${fr(p, q)}} = ${c}^{${p}} = ${ok}`} />.</> };
  }
  if (k === 1) {
    const [p1, q1] = pickOne([[1, 2], [1, 3], [2, 3], [3, 4], [1, 4]]), [p2, q2] = pickOne([[1, 2], [1, 3], [1, 6], [5, 6], [3, 2]]);
    const mul = Math.random() < 0.5;
    const P = mul ? p1 * q2 + p2 * q1 : p1 * q2 - p2 * q1, Q = q1 * q2;
    const ok = pw(P, Q);
    const [opts, ans] = four(ok, pw(p1 * p2, Q), pw(mul ? p1 * q2 - p2 * q1 : p1 * q2 + p2 * q1, Q), pw(p1 + p2, q1 + q2));
    return { q: <>Rút gọn <M t={`${pw(p1, q1)} ${mul ? '\\cdot' : ':'} ${pw(p2, q2)}`} /> với <M t="a > 0" />.</>, opts: opts.map(opt), ans,
      why: <>{mul ? 'Cộng' : 'Trừ'} số mũ: <M t={`${fr(p1, q1)} ${mul ? '+' : '-'} ${fr(p2, q2)} = ${fr(P, Q)}`} />.</> };
  }
  if (k === 2) {
    const n = pickOne([2, 3, 4]), m = pickOne([1, 2, 3, 5].filter(x => x % n)), r = pickOne([1, 2]);
    const P = m + r * n, Q = n;
    const ok = pw(P, Q);
    const [opts, ans] = four(ok, pw(m * r, n), pw(m + r, n), pw(m, n + r));
    return { q: <>Viết <M t={`${r === 1 ? 'a' : `a^{${r}}`}\\cdot${rt(n, m)}`} /> dưới dạng lũy thừa (với <M t="a > 0" />).</>, opts: opts.map(opt), ans,
      why: <><M t={`${rt(n, m)} = a^{${fr(m, n)}}`} />, nên tích bằng <M t={`a^{${r} + ${fr(m, n)}} = ${ok}`} />.</> };
  }
  if (k === 3) {
    const [base, bt] = pickOne([[2, '2'], [3, '3'], [0.5, '0{,}5'], [0.3, '0{,}3']] as [number, string][]);
    const [[x, xt], [y, yt]] = pickOne([[[Math.SQRT2, '\\sqrt2'], [1.4, '1{,}4']], [[Math.sqrt(3), '\\sqrt3'], [1.8, '1{,}8']], [[Math.PI, '\\pi'], [3.2, '3{,}2']], [[Math.sqrt(5), '\\sqrt5'], [2.2, '2{,}2']]] as [number, string][][]);
    const bigger = base ** x > base ** y;
    const [opts, ans] = mix(bigger ? [`${bt}^{${xt}} > ${bt}^{${yt}}`, `${bt}^{${xt}} < ${bt}^{${yt}}`] : [`${bt}^{${xt}} < ${bt}^{${yt}}`, `${bt}^{${xt}} > ${bt}^{${yt}}`]);
    return { q: <>So sánh <M t={`${bt}^{${xt}}`} /> và <M t={`${bt}^{${yt}}`} />.</>, opts: opts.map(opt), ans,
      why: <><M t={`${xt} ${x > y ? '>' : '<'} ${yt}`} />, cơ số {base > 1 ? 'lớn hơn 1 nên giữ chiều' : 'nhỏ hơn 1 nên đổi chiều'}.</> };
  }
  const c = pickOne([2, 3]), p = pickOne([2, 3, 4]), q = pickOne([2, 3]);
  return { q: <>Tính <M t={`\\left(${c}^{${fr(1, q)}}\\right)^{${p * q}}`} />.</>, ans: c ** p,
    why: <>Nhân số mũ: <M t={`\\tfrac1${q}\\cdot ${p * q} = ${p}`} />, được <M t={`${c}^{${p}} = ${c ** p}`} />.</> };
}

export default function L11_18({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: vi khuẩn nhân đôi', el: <Bacteria /> },
    { id: 'khai-niem', t: 'Lũy thừa với số mũ thực', el: <>
      <Box k="key" t="Số mũ nguyên">
        <p>Với <M t="a \ne 0" />, <M t="n \in \mathbb N^*" />: <M t="a^0 = 1" />, <M t="a^{-n} = \dfrac{1}{a^n}" />. Kí hiệu <M t="0^0" /> và <M t="0^{-n}" /> không có nghĩa.</p>
      </Box>
      <Box k="key" t="Căn bậc n">
        <p>Số <M t="a" /> là căn bậc <M t="n" /> của <M t="b" /> nếu <M t="a^n = b" />. Khi <M t="n" /> lẻ, mỗi số <M t="b" /> có đúng một căn bậc <M t="n" />, kí hiệu <M t="\sqrt[n]{b}" />. Khi <M t="n" /> chẵn: <M t="b < 0" /> không có căn, <M t="b = 0" /> có căn 0, <M t="b > 0" /> có hai căn đối nhau, căn dương kí hiệu <M t="\sqrt[n]{b}" />.</p>
      </Box>
      <Box k="key" t="Số mũ hữu tỉ">
        <MB t="a^{\frac mn} = \sqrt[n]{a^m}\qquad (a > 0,\ m \in \mathbb Z,\ n \in \mathbb N,\ n \ge 2)." />
      </Box>
      <Box k="key" t="Số mũ thực">
        <p>Với <M t="a > 0" /> và <M t="\alpha" /> vô tỉ, lấy dãy hữu tỉ <M t="r_n \to \alpha" />, khi đó <M t="a^\alpha = \lim a^{r_n}" />.</p>
      </Box>
      <Box k="key" t="Tính chất (a, b > 0)">
        <MB t="a^\alpha a^\beta = a^{\alpha + \beta};\quad \frac{a^\alpha}{a^\beta} = a^{\alpha - \beta};\quad (a^\alpha)^\beta = a^{\alpha\beta};\quad (ab)^\alpha = a^\alpha b^\alpha;\quad \left(\frac ab\right)^\alpha = \frac{a^\alpha}{b^\alpha}." />
        <p>Nếu <M t="a > 1" /> thì <M t="a^\alpha > a^\beta \iff \alpha > \beta" />. Nếu <M t="0 < a < 1" /> thì <M t="a^\alpha > a^\beta \iff \alpha < \beta" />.</p>
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: căn bậc n', el: <>
      <ol className="todo"><li>Đặt <M t="n = 2" /> rồi kéo <M t="b" /> từ âm sang dương: lúc nào có căn, có mấy căn?</li><li>Đổi sang <M t="n = 3" /> và làm lại.</li><li>Rút ra quy luật theo <M t="n" /> chẵn hay lẻ.</li></ol>
      <RootLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: 2 mũ căn 2', el: <>
      <IrrLab />
      <Reveal q="Kết luận">
        <p>Số mũ càng sát <M t="\sqrt2" /> thì lũy thừa càng ổn định. Nhờ vậy lũy thừa được định nghĩa cho mọi số mũ thực, và các tính chất của số mũ hữu tỉ vẫn đúng.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Tính giá trị"><p>Viết cơ số thành lũy thừa của một số nguyên tố (<M t="8 = 2^3" />, <M t="27 = 3^3" />, <M t="0{,}25 = 2^{-2}" />) rồi nhân số mũ.</p></Box>
      <Box k="note" t="Rút gọn biểu thức có căn"><p>Đổi mọi căn ra lũy thừa với số mũ phân số, gom theo từng cơ số.</p></Box>
      <Box k="note" t="So sánh"><p>Cùng cơ số: so sánh số mũ, nhớ đổi chiều khi cơ số nhỏ hơn 1. Cùng số mũ dương: cơ số lớn hơn thì lũy thừa lớn hơn.</p></Box>
      <Stepper title={<>Tính <M t="A = 16^{0{,}75} + 27^{-\frac13}" />.</>} steps={[
        <><M t="16^{0{,}75} = (2^4)^{\frac34} = 2^3 = 8" />.</>,
        <><M t="27^{-\frac13} = (3^3)^{-\frac13} = 3^{-1} = \tfrac13" />.</>,
        <><M t="A = 8 + \tfrac13 = \tfrac{25}{3}" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Rút gọn <M t="B = \dfrac{a^{\frac43}\cdot\sqrt[3]{a^2}}{\sqrt a}" /> với <M t="a > 0" />.</p>
        <Reveal q="Xem lời giải"><p><M t="B = a^{\frac43 + \frac23 - \frac12} = a^{\frac32} = a\sqrt a" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> So sánh <M t="\left(\tfrac23\right)^{\sqrt3}" /> và <M t="\left(\tfrac23\right)^{1{,}7}" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\sqrt3 \approx 1{,}732 > 1{,}7" />, cơ số <M t="\tfrac23 < 1" /> nên đổi chiều: <M t="\left(\tfrac23\right)^{\sqrt3} < \left(\tfrac23\right)^{1{,}7}" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Tính <M t="\sqrt[3]{-125} + \sqrt[4]{81}" />.</p>
        <Reveal q="Xem lời giải"><p><M t="(-5)^3 = -125" />, <M t="3^4 = 81" />, nên tổng bằng <M t="-5 + 3 = -2" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: lãi kép theo tháng', el: <>
      <p>Gửi 100 triệu đồng, lãi suất 6% một năm, tính lãi kép mỗi tháng (mỗi tháng 0,5%). Sau <M t="t" /> năm số tiền là <M t="100\cdot 1{,}005^{12t}" /> triệu. Sau 2 năm rưỡi, <M t="t = 2{,}5" />: <M t="100\cdot 1{,}005^{30} \approx 116{,}1" /> triệu đồng. Số mũ không cần là số nguyên.</p>
      <Judge items={[
        ['\\((-8)^{\\frac13} = -2\\).', false, 'Lũy thừa số mũ hữu tỉ chỉ xét cơ số dương. Ta viết \\(\\sqrt[3]{-8} = -2\\).'],
        ['\\(2^{-3} = \\tfrac18\\).', true, '\\(\\tfrac{1}{2^3}\\).'],
        ['\\(\\sqrt[4]{16} = \\pm 2\\).', false, 'Kí hiệu căn chỉ căn dương: \\(\\sqrt[4]{16} = 2\\).'],
        ['\\(0{,}5^{\\pi} < 0{,}5^{3}\\).', true, '\\(\\pi > 3\\), cơ số nhỏ hơn 1 nên đổi chiều.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Năm dạng: tính lũy thừa số mũ hữu tỉ, nhân chia lũy thừa, đổi căn ra lũy thừa, so sánh, lũy thừa của lũy thừa.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-17" next="11-19" items={[
      ['Mũ âm', <M t="a^{-n} = \tfrac{1}{a^n}" />],
      ['Mũ hữu tỉ', <M t="a^{\frac mn} = \sqrt[n]{a^m}" />],
      ['Nhân, chia', <M t="a^\alpha a^\beta = a^{\alpha + \beta}" />],
      ['Lũy thừa của lũy thừa', <M t="(a^\alpha)^\beta = a^{\alpha\beta}" />],
      ['So sánh, a > 1', <>giữ chiều</>],
      ['So sánh, 0 < a < 1', <>đổi chiều</>],
    ]} /> },
  ];
  return <Page id="11-18" part={part} parts={parts} lead="Hai lần nhân đôi là 2², ba lần là 2³. Còn một lần rưỡi? Bài này mở rộng lũy thừa cho số mũ phân số, rồi số mũ thực bất kì." />;
}
