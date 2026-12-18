import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { frac } from '../../ui/Seq';
import { DoubleLab, SolveLab, IneqLab } from './lab';
import { Quiz15 } from './quiz';

const opt = (t: string) => <M t={t} />;
const sg = (b: number) => (b < 0 ? `- ${-b}` : `+ ${b}`);
const lin = (p: number, q: number) => `${p === 1 ? '' : p === -1 ? '-' : p}x${q ? ' ' + sg(q) : ''}`;

function gen(): DrillQ {
  const k = rnd(0, 5);
  if (k === 0) {
    const a = pickOne([2, 3, 5]), x = rnd(-2, 3), p = pickOne([1, 2, 3]), q = rnd(-3, 3);
    const e = p * x + q, rhs = e >= 0 ? String(a ** e) : frac(1, a ** -e);
    if (Math.abs(e) > 5 || a ** Math.abs(e) > 700) return gen();
    return { q: <>Giải phương trình <M t={`${a}^{${lin(p, q)}} = ${rhs}`} />.</>, ans: x,
      why: <><M t={`${rhs} = ${a}^{${e}}`} />, nên <M t={`${lin(p, q)} = ${e}`} />, <M t={`x = ${x}`} />.</> };
  }
  if (k === 1) {
    const a = pickOne([2, 3, 5]), n = rnd(1, 3), c = rnd(-4, 4);
    if (a ** n > 130) return gen();
    return { q: <>Giải phương trình <M t={`\\log_{${a}}(x ${c ? sg(c) : ''}) = ${n}`} />.</>, ans: a ** n - c,
      why: <><M t={`x ${c ? sg(c) : ''} = ${a}^{${n}} = ${a ** n}`} />, nên <M t={`x = ${a ** n - c}`} /> (thỏa điều kiện <M t={`x ${c ? sg(c) : ''} > 0`} />).</> };
  }
  if (k === 2) {
    const [s, t] = pickOne([[1, 2], [1, 4], [2, 4], [1, 8], [2, 8], [4, 8]]);
    const r1 = Math.log2(s), r2 = Math.log2(t);
    return { q: <>Tính tổng các nghiệm của phương trình <M t={`4^x ${sg(-(s + t))}\\cdot 2^x ${sg(s * t)} = 0`} />.</>, ans: r1 + r2,
      why: <>Đặt <M t="u = 2^x > 0" />: <M t={`u^2 ${sg(-(s + t))}u ${sg(s * t)} = 0`} /> cho <M t={`u = ${s}`} /> hoặc <M t={`u = ${t}`} />, tức <M t={`x = ${r1}`} /> hoặc <M t={`x = ${r2}`} />. Tổng bằng <M t={`${r1 + r2}`} />.</> };
  }
  if (k === 3) {
    const [at, a] = pickOne([['2', 2], ['3', 3], ['\\tfrac12', 0.5], ['\\tfrac13', 1 / 3]] as [string, number][]);
    const n = rnd(-2, 3), gt = Math.random() < 0.5;
    const val = a ** n, vt = Number.isInteger(+val.toFixed(9)) ? String(Math.round(val)) : frac(1, Math.round(1 / val));
    const keep = a > 1, sign = gt === keep ? '>' : '<';
    const [opts, ans] = mix([`x ${sign} ${n}`, `x ${sign === '>' ? '<' : '>'} ${n}`, `x ${sign} ${-n || 1}`, `x ${sign === '>' ? '<' : '>'} ${n + 1}`].filter((x, i, A) => A.indexOf(x) === i));
    return { q: <>Giải bất phương trình <M t={`${at}^x ${gt ? '>' : '<'} ${vt}`} />.</>, opts: opts.map(opt), ans,
      why: <><M t={`${vt} = ${at}^{${n}}`} />. Cơ số {keep ? 'lớn hơn 1 nên giữ chiều' : 'nhỏ hơn 1 nên đổi chiều'}: <M t={`x ${sign} ${n}`} />.</> };
  }
  if (k === 4) {
    const a = pickOne([2, 3]), n = rnd(1, 3), c = rnd(-2, 3), up = a ** n + c;
    const ok = `(${c};\\ ${up})`;
    const [opts, ans] = mix([ok, `(-\\infty;\\ ${up})`, `(${up};\\ +\\infty)`, `(${c};\\ ${a ** n})`].filter((x, i, A) => A.indexOf(x) === i));
    return { q: <>Tập nghiệm của bất phương trình <M t={`\\log_{${a}}(x ${c ? sg(-c) : ''}) < ${n}`} /> là</>, opts: opts.map(opt), ans,
      why: <>Điều kiện <M t={`x > ${c}`} />. Cơ số lớn hơn 1: <M t={`x ${c ? sg(-c) : ''} < ${a ** n}`} />, tức <M t={`x < ${up}`} />. Kết hợp: <M t={ok} />.</> };
  }
  const [m, n, x] = pickOne([[2, 3, 4], [1, 1, 2], [3, 2, 4], [4, 5, 8], [6, 4, 8], [7, 3, 8], [2, 4, 6]]);
  return { q: <>Giải phương trình <M t={`\\log_2 x + \\log_2 (x - ${m}) = ${n}`} />.</>, ans: x,
    why: <>Điều kiện <M t={`x > ${m}`} />. Gộp: <M t={`x(x - ${m}) = ${2 ** n}`} />, có nghiệm <M t={`x = ${x}`} /> và <M t={`x = ${m - x}`} />; chỉ <M t={`x = ${x}`} /> thỏa điều kiện.</> };
}

export default function L11_21({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: bao lâu thì tiền gấp đôi', el: <DoubleLab /> },
    { id: 'khai-niem', t: 'Phương trình, bất phương trình mũ và lôgarit', el: <>
      <Box k="key" t="Phương trình mũ cơ bản">
        <p>Với <M t="0 < a \ne 1" />: <M t="a^x = b" /> có nghiệm duy nhất <M t="x = \log_a b" /> khi <M t="b > 0" />, vô nghiệm khi <M t="b \le 0" />.</p>
        <MB t="a^{f(x)} = a^{g(x)} \iff f(x) = g(x)." />
      </Box>
      <Box k="key" t="Phương trình lôgarit cơ bản">
        <p><M t="\log_a x = b \iff x = a^b" />, luôn có nghiệm duy nhất.</p>
        <MB t="\log_a f(x) = \log_a g(x) \iff \begin{cases} f(x) > 0\ (\text{hoặc } g(x) > 0)\\ f(x) = g(x)\end{cases}" />
      </Box>
      <Box k="key" t="Bất phương trình">
        <p>Khi <M t="a > 1" />: <M t="a^{f(x)} > a^{g(x)} \iff f(x) > g(x)" />; <M t="\log_a f(x) > \log_a g(x) \iff f(x) > g(x) > 0" />.</p>
        <p>Khi <M t="0 < a < 1" />: đổi chiều bất đẳng thức, vẫn giữ điều kiện các biểu thức dưới dấu lôgarit dương.</p>
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: nghiệm là giao điểm', el: <>
      <ol className="todo"><li>Ở phương trình mũ, kéo <M t="b" /> xuống 0 hoặc âm: đường ngang còn cắt đồ thị không?</li><li>Chuyển sang phương trình lôgarit và kéo <M t="b" /> khắp nơi.</li><li>Đổi cơ số sang <M t="\tfrac12" /> và so sánh.</li></ol>
      <SolveLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: khi nào phải đổi chiều', el: <>
      <IneqLab />
      <Reveal q="Kết luận">
        <p>Hàm đồng biến thì "lớn hơn ở vế trái" vẫn là "lớn hơn ở số mũ"; hàm nghịch biến thì ngược lại. Mọi bất phương trình mũ và lôgarit đều dựa vào tính đơn điệu này.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Đưa về cùng cơ số"><p><M t="9^x = 27 \iff 3^{2x} = 3^3 \iff x = \tfrac32" />.</p></Box>
      <Box k="note" t="Đặt ẩn phụ"><p>Thấy <M t="4^x" /> và <M t="2^x" />: đặt <M t="t = 2^x > 0" />, được phương trình bậc hai. Nhớ loại nghiệm <M t="t \le 0" />.</p></Box>
      <Box k="note" t="Lôgarit hóa"><p>Hai vế khác cơ số: lấy lôgarit hai vế, <M t="2^x = 5 \iff x = \log_2 5" />.</p></Box>
      <Box k="note" t="Phương trình lôgarit"><p>Đặt điều kiện trước, gộp các lôgarit cùng cơ số, giải, rồi đối chiếu điều kiện.</p></Box>
      <Stepper title={<>Giải <M t="\log_3 (x + 1) + \log_3 (x - 1) = 1" />.</>} steps={[
        <>Điều kiện: <M t="x > 1" />.</>,
        <>Gộp: <M t="\log_3 (x^2 - 1) = 1 \iff x^2 - 1 = 3 \iff x = \pm 2" />.</>,
        <>Đối chiếu điều kiện, nghiệm là <M t="x = 2" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Giải <M t="2^{x^2 - x} = 4" />.</p>
        <Reveal q="Xem lời giải"><p><M t="x^2 - x = 2 \iff x = -1" /> hoặc <M t="x = 2" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Giải <M t="9^x - 4\cdot 3^x + 3 = 0" />.</p>
        <Reveal q="Xem lời giải"><p>Đặt <M t="t = 3^x > 0" />: <M t="t^2 - 4t + 3 = 0" /> cho <M t="t = 1" /> hoặc <M t="t = 3" />, tức <M t="x = 0" /> hoặc <M t="x = 1" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Giải <M t="\log_{\frac12}(x - 2) \ge -2" />.</p>
        <Reveal q="Xem lời giải"><p>Điều kiện <M t="x > 2" />. Cơ số nhỏ hơn 1 nên đổi chiều: <M t="x - 2 \le \left(\tfrac12\right)^{-2} = 4" />, tức <M t="x \le 6" />. Tập nghiệm <M t="(2;\ 6]" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: khi nào dân số vượt mốc', el: <>
      <p>Dân số một tỉnh là 1,2 triệu người, tăng 1,5% mỗi năm. Dân số vượt 1,5 triệu khi <M t="1{,}2\cdot 1{,}015^t > 1{,}5" />, tức <M t="t > \log_{1{,}015} 1{,}25 \approx 15{,}0" />. Khoảng 15 năm nữa. Bất phương trình mũ trả lời câu hỏi "từ khi nào" như vậy.</p>
      <Judge items={[
        ['Phương trình \\(3^x = -9\\) có nghiệm \\(x = -2\\).', false, '\\(3^x > 0\\) nên vô nghiệm.'],
        ['\\(\\log_2 x = -1 \\iff x = \\tfrac12\\).', true, '\\(x = 2^{-1}\\).'],
        ['\\(\\left(\\tfrac12\\right)^x > \\tfrac14 \\iff x > 2\\).', false, 'Cơ số nhỏ hơn 1, đổi chiều: \\(x < 2\\).'],
        ['Giải phương trình lôgarit phải đối chiếu điều kiện.', true, 'Biến đổi có thể sinh nghiệm ngoại lai.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Sáu dạng: đưa về cùng cơ số, lôgarit cơ bản, đặt ẩn phụ, bất phương trình mũ, bất phương trình lôgarit, gộp hai lôgarit.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-20" next="11-22" items={[
      ['Mũ cơ bản', <><M t="a^x = b \iff x = \log_a b" /> (<M t="b > 0" />)</>],
      ['Lôgarit cơ bản', <M t="\log_a x = b \iff x = a^b" />],
      ['Cùng cơ số', <>so sánh số mũ hoặc biểu thức trong lôgarit</>],
      ['Ẩn phụ', <M t="t = a^x > 0" />],
      ['a > 1', <>giữ chiều bất đẳng thức</>],
      ['0 < a < 1', <>đổi chiều, nhớ điều kiện</>],
    ]} /> },
  ];
  return <Page id="11-21" part={part} parts={parts} lead="Khi ẩn số nằm ở số mũ, ta cần lôgarit để kéo nó xuống. Bài này giải các phương trình và bất phương trình như vậy, trả lời những câu hỏi kiểu: bao lâu thì tiền gấp đôi?" />;
}
