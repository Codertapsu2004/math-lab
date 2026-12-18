import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { PowTable, LogLab, SlideRule } from './lab';
import { Quiz15 } from './quiz';

const opt = (t: string) => <M t={t} />;
const four = (ok: string, ...alts: string[]) => { const o = [ok]; for (const a of [...alts, '1', '2a', 'a^2', '3']) if (!o.includes(a) && o.length < 4) o.push(a); return mix(o); };

function gen(): DrillQ {
  const k = rnd(0, 5);
  if (k === 0) {
    const [bt, b, val, vt, ans] = pickOne([
      ['2', 2, 32, '32', 5], ['3', 3, 81, '81', 4], ['3', 3, 1 / 27, '\\tfrac{1}{27}', -3], ['5', 5, 125, '125', 3], ['\\tfrac12', 0.5, 8, '8', -3],
      ['4', 4, 8, '8', 1.5], ['9', 9, 27, '27', 1.5], ['10', 10, 0.001, '0{,}001', -3], ['2', 2, Math.SQRT2, '\\sqrt2', 0.5], ['8', 8, 4, '4', 2 / 3],
    ] as [string, number, number, string, number][]);
    void b; void val;
    return { q: <>Tính <M t={`\\log_{${bt}} ${vt}`} />. (Ghi số thập phân nếu cần, làm tròn hai chữ số)</>, ans, tol: 0.011,
      why: <>Tìm số mũ <M t="y" /> sao cho <M t={`${bt}^y = ${vt}`} />: <M t={`y = ${String(+ans.toFixed(3)).replace('.', '{,}')}`} />.</> };
  }
  if (k === 1) {
    const [a, b, c] = pickOne([[6, 4, 9], [10, 4, 25], [2, 12, 8 / 12], [3, 6, 4.5], [10, 2, 50], [6, 2, 18], [12, 3, 48], [5, 50, 2.5]]);
    const n = Math.round(Math.log(b * c) / Math.log(a));
    const ct = Number.isInteger(c) ? String(c) : c === 4.5 ? '\\tfrac92' : c === 2.5 ? '\\tfrac52' : '\\tfrac23';
    return { q: <>Tính <M t={`\\log_{${a}} ${b} + \\log_{${a}} ${ct}`} />.</>, ans: n,
      why: <>Cộng lôgarit là lôgarit của tích: <M t={`\\log_{${a}}(${b}\\cdot ${ct}) = \\log_{${a}} ${a ** n} = ${n}`} />.</> };
  }
  if (k === 2) {
    const a = pickOne([2, 3, 5]), n = rnd(1, 3), c = pickOne([3, 5, 7].filter(t => t !== a)), b = c * a ** n;
    return { q: <>Tính <M t={`\\log_{${a}} ${b} - \\log_{${a}} ${c}`} />.</>, ans: n,
      why: <><M t={`\\log_{${a}} \\dfrac{${b}}{${c}} = \\log_{${a}} ${a ** n} = ${n}`} />.</> };
  }
  if (k === 3) {
    const [q, ans, why] = pickOne([
      ['3^{\\log_3 7}', 7, 'a^{\\log_a b} = b'], ['5^{\\log_5 12}', 12, 'a^{\\log_a b} = b'], ['4^{\\log_2 3}', 9, '4^{\\log_2 3} = (2^{\\log_2 3})^2 = 3^2'],
      ['9^{\\log_3 5}', 25, '9^{\\log_3 5} = (3^{\\log_3 5})^2 = 5^2'], ['2^{3 + \\log_2 5}', 40, '2^3\\cdot 2^{\\log_2 5} = 8\\cdot 5'], ['10^{2\\log 3}', 9, '10^{\\log 9} = 9'],
    ] as [string, number, string][]);
    return { q: <>Tính <M t={q} />.</>, ans, why: <><M t={`${why} = ${ans}`} />.</> };
  }
  if (k === 4) {
    const [e, ok, al] = pickOne([
      ['\\log_2 12', '2 + a', ['2a', '1 + a', '4a']], ['\\log_2 18', '1 + 2a', ['2 + a', '2a', '9a']], ['\\log_2 \\tfrac{3}{4}', 'a - 2', ['\\tfrac a4', 'a + 2', '2 - a']],
      ['\\log_3 2', '\\tfrac1a', ['a', '-a', '1 - a']], ['\\log_4 9', 'a', ['2a', '\\tfrac a2', 'a^2']], ['\\log_2 \\sqrt3', '\\tfrac a2', ['2a', '\\sqrt a', 'a - 2']],
    ] as [string, string, string[]][]);
    const [opts, ans] = four(ok, ...al);
    return { q: <>Biết <M t="a = \log_2 3" />. Tính <M t={e} /> theo <M t="a" />.</>, opts: opts.map(opt), ans,
      why: <>Tách số thành tích các lũy thừa của 2 và 3, dùng quy tắc tích, thương, lũy thừa (và đổi cơ số nếu cần). Kết quả <M t={ok} />.</> };
  }
  const [a, b, c, n] = pickOne([[2, 3, 8, 3], [3, 5, 9, 2], [2, 7, 16, 4], [5, 2, 25, 2], [4, 3, 64, 3]]);
  return { q: <>Tính <M t={`\\log_{${a}} ${b}\\cdot \\log_{${b}} ${c}`} />.</>, ans: n,
    why: <><M t={`\\log_a b\\cdot\\log_b c = \\log_a c`} />, nên bằng <M t={`\\log_{${a}} ${c} = ${n}`} />.</> };
}

export default function L11_19({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: biến nhân thành cộng', el: <PowTable /> },
    { id: 'khai-niem', t: 'Lôgarit', el: <>
      <Box k="key" t="Định nghĩa">
        <p>Cho <M t="0 < a \ne 1" /> và <M t="b > 0" />. Số <M t="\alpha" /> thỏa <M t="a^\alpha = b" /> gọi là <b>lôgarit cơ số <M t="a" /> của <M t="b" /></b>:</p>
        <MB t="\alpha = \log_a b \iff a^\alpha = b." />
      </Box>
      <Box k="key" t="Tính chất">
        <MB t="\log_a 1 = 0;\quad \log_a a = 1;\quad \log_a a^\alpha = \alpha;\quad a^{\log_a b} = b." />
      </Box>
      <Box k="key" t="Quy tắc tính (b, c > 0)">
        <MB t="\log_a (bc) = \log_a b + \log_a c;\quad \log_a \frac bc = \log_a b - \log_a c;\quad \log_a b^\alpha = \alpha\log_a b." />
      </Box>
      <Box k="key" t="Đổi cơ số">
        <MB t="\log_a b = \frac{\log_c b}{\log_c a};\qquad \log_a b = \frac{1}{\log_b a};\qquad \log_{a^\alpha} b = \frac1\alpha \log_a b." />
      </Box>
      <Box k="note" t="Lôgarit thập phân và tự nhiên"><p><M t="\log b = \log_{10} b" />. Với số <M t="e \approx 2{,}718" />, <M t="\ln b = \log_e b" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: tìm số mũ trên đồ thị', el: <>
      <ol className="todo"><li>Chọn cơ số, rồi kéo <M t="b" />.</li><li>Đi ngang tới đồ thị <M t="y = a^x" /> rồi xuống trục hoành: hoành độ là <M t="\log_a b" />.</li><li>Thử <M t="b = 1" /> và <M t="b = a" />, rồi đổi sang cơ số <M t="\tfrac12" />.</li></ol>
      <LogLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: thước lôgarit', el: <>
      <SlideRule />
      <Reveal q="Kết luận">
        <p>Độ dài trên thước tỉ lệ với lôgarit, nên ghép hai đoạn là cộng hai lôgarit, kết quả đọc được là tích: <M t="\log a + \log b = \log(ab)" />. Trước khi có máy tính, người ta dùng thước này và bảng lôgarit để nhân chia số lớn.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Tính trực tiếp"><p>Viết số dưới dạng lũy thừa của cơ số: <M t="\log_2 32 = \log_2 2^5 = 5" />.</p></Box>
      <Box k="note" t="Tổng, hiệu lôgarit"><p>Cùng cơ số thì gộp thành lôgarit của tích hoặc thương.</p></Box>
      <Box k="note" t="Biểu diễn theo một lôgarit cho trước"><p>Phân tích số thành tích lũy thừa các số nguyên tố, đưa về cùng cơ số.</p></Box>
      <Stepper title={<>Biết <M t="\log_2 3 = a" />, tính <M t="\log_6 9" /> theo <M t="a" />.</>} steps={[
        <>Đổi về cơ số 2: <M t="\log_6 9 = \dfrac{\log_2 9}{\log_2 6}" />.</>,
        <><M t="\log_2 9 = 2\log_2 3 = 2a" />; <M t="\log_2 6 = 1 + \log_2 3 = 1 + a" />.</>,
        <><M t="\log_6 9 = \dfrac{2a}{1 + a}" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Tính <M t="\log_3 \dfrac{1}{81}" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\tfrac{1}{81} = 3^{-4}" /> nên <M t="\log_3 \tfrac{1}{81} = -4" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Tính <M t="\log_5 50 - \log_5 2" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\log_5 \tfrac{50}{2} = \log_5 25 = 2" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Tính <M t="A = 2\log_3 6 - \log_3 4" />.</p>
        <Reveal q="Xem lời giải"><p><M t="A = \log_3 36 - \log_3 4 = \log_3 9 = 2" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: độ pH', el: <>
      <p>Độ pH của dung dịch là <M t="\text{pH} = -\log[\text{H}^+]" />, trong đó <M t="[\text{H}^+]" /> là nồng độ ion hydro (mol/l). Nước tinh khiết có <M t="[\text{H}^+] = 10^{-7}" />, nên pH bằng 7. Nước chanh có <M t="[\text{H}^+] \approx 10^{-2}" />, pH khoảng 2: nồng độ ion gấp 100 000 lần nước tinh khiết, nhưng pH chỉ chênh 5. Lôgarit nén những con số chênh lệch rất lớn về thang đo dễ đọc. Độ Richter của động đất và decibel của âm thanh cũng làm như vậy.</p>
      <Judge items={[
        ['\\(\\log_2 (-8) = -3\\).', false, 'Lôgarit chỉ xét số dương.'],
        ['\\(\\log_a (b + c) = \\log_a b + \\log_a c\\).', false, 'Quy tắc đúng là cho tích \\(bc\\), không phải tổng.'],
        ['\\(\\ln e^3 = 3\\).', true, '\\(\\log_a a^\\alpha = \\alpha\\).'],
        ['\\(\\log_2 5\\cdot\\log_5 2 = 1\\).', true, '\\(\\log_a b = \\tfrac{1}{\\log_b a}\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Sáu dạng: tính lôgarit, tổng và hiệu, lũy thừa có lôgarit ở số mũ, biểu diễn theo <M t="\log_2 3" />, tích hai lôgarit.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-18" next="11-20" items={[
      ['Định nghĩa', <M t="\log_a b = \alpha \iff a^\alpha = b" />],
      ['Điều kiện', <M t="0 < a \ne 1,\ b > 0" />],
      ['Tích, thương', <M t="\log_a bc = \log_a b + \log_a c" />],
      ['Lũy thừa', <M t="\log_a b^\alpha = \alpha\log_a b" />],
      ['Đổi cơ số', <M t="\log_a b = \tfrac{\log_c b}{\log_c a}" />],
      ['Kí hiệu', <M t="\log b,\ \ln b" />],
    ]} /> },
  ];
  return <Page id="11-19" part={part} parts={parts} lead="Lôgarit trả lời câu hỏi: phải nâng cơ số lên lũy thừa bao nhiêu? Nó biến phép nhân thành phép cộng, và nén những con số chênh nhau hàng triệu lần về một thang đo gọn." />;
}
