import { Sol, Unsol } from '../../ui/Open';
import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { frac } from '../../ui/Seq';
import { Zeno, EpsLab, SumLab } from './lab';
import { Quiz15 } from './quiz';
import { terms } from '../../lib/fmt';

const sg = (b: number) => (b < 0 ? `- ${-b}` : `+ ${b}`);
const fr = (p: number, q: number) => frac(p, q).replace('\\tfrac', '\\dfrac');
const opt = (t: string) => <M t={t} />;
const four = (ok: string, ...alts: string[]) => { const o = [ok]; for (const a of [...alts, '+\\infty', '0', '1', '-1', '2']) if (!o.includes(a) && o.length < 4) o.push(a); return mix(o); };

function gen(): DrillQ {
  const k = rnd(0, 6);
  if (k === 0 || k === 1) {
    const a = pickOne([1, 2, 3, 4, 5, -2, -3]), b = rnd(-5, 5), c = pickOne([1, 2, 3, 4]), d = rnd(1, 6);
    const deg = k === 0 ? 'n' : 'n^2';
    const ok = fr(a, c);
    const [opts, ans] = four(ok, fr(b, d), fr(a + b, c + d), '+\\infty');
    return { q: <>Tính <M t={`\\lim \\dfrac{${terms([[a, deg], [b, '']])}}{${terms([[c, deg], [d, '']])}}`} />.</>, opts: opts.map(opt), ans,
      why: <>Chia cả tử và mẫu cho <M t={deg} />: <M t={`\\dfrac{${a} ${sg(b)}/${deg}}{${c} ${sg(d)}/${deg}} \\to ${ok}`} />.</> };
  }
  if (k === 2) {
    const u1 = pickOne([1, 2, 3, 4, 6, 9]), [p, q] = pickOne([[1, 2], [1, 3], [-1, 2], [2, 3], [-1, 3], [1, 4]]);
    const S = fr(u1 * q, q - p);
    const [opts, ans] = four(S, fr(u1 * q, q + p), fr(u1 * p, q - p), String(u1 * 2));
    return { q: <>Tính tổng <M t="S = u_1 + u_1 q + u_1 q^2 + \cdots" /> của cấp số nhân lùi vô hạn có <M t={`u_1 = ${u1}`} />, <M t={`q = ${fr(p, q)}`} />.</>, opts: opts.map(opt), ans,
      why: <><M t={`S = \\dfrac{u_1}{1 - q} = \\dfrac{${u1}}{1 ${p < 0 ? '+' : '-'} ${fr(Math.abs(p), q)}} = ${S}`} />.</> };
  }
  if (k === 3) {
    const two = Math.random() < 0.5;
    const d = two ? rnd(10, 98) : rnd(1, 8);
    const den = two ? 99 : 9;
    const ok = fr(d, den);
    const [opts, ans] = four(ok, fr(d, den + 1), fr(d, two ? 100 : 10), fr(d + 1, den));
    const s = two ? String(d).padStart(2, '0') : String(d);
    return { q: <>Viết số thập phân vô hạn tuần hoàn <M t={`0{,}(${s})`} /> dưới dạng phân số.</>, opts: opts.map(opt), ans,
      why: <><M t={`0{,}(${s}) = \\dfrac{${s}}{${two ? 100 : 10}} + \\dfrac{${s}}{${two ? '100^2' : '10^2'}} + \\cdots = \\dfrac{${s}/${two ? 100 : 10}}{1 - 1/${two ? 100 : 10}} = ${ok}`} />.</> };
  }
  if (k === 4) {
    const a = rnd(1, 5), b = rnd(1, 5), c = rnd(1, 4);
    const ok = fr(a, c);
    const [opts, ans] = four(ok, fr(a + b, c), fr(b, c), '0');
    return { q: <>Tính <M t={`\\lim \\dfrac{${a}\\cdot 3^n + ${b}\\cdot 2^n}{${c}\\cdot 3^n + 1}`} />.</>, opts: opts.map(opt), ans,
      why: <>Chia cho <M t="3^n" />: <M t={`\\dfrac{${a} + ${b}\\left(\\tfrac23\\right)^n}{${c} + \\left(\\tfrac13\\right)^n} \\to ${ok}`} /> vì <M t="\left(\tfrac23\right)^n \to 0" />.</> };
  }
  if (k === 5) {
    const a = pickOne([2, 4, 6, 8, 10, 3, 5]);
    return { q: <>Tính <M t={`\\lim \\left(\\sqrt{n^2 + ${a}n} - n\\right)`} />. (Ghi số thập phân nếu cần)</>, ans: a / 2,
      why: <>Nhân liên hợp: <M t={`\\dfrac{${a}n}{\\sqrt{n^2 + ${a}n} + n} = \\dfrac{${a}}{\\sqrt{1 + ${a}/n} + 1} \\to ${fr(a, 2)}`} />.</> };
  }
  const a = pickOne([1, 2, 3, -1, -2]), b = rnd(1, 9);
  const plus = a > 0;
  const [opts, ans] = four(plus ? '+\\infty' : '-\\infty', plus ? '-\\infty' : '+\\infty', '0', String(a));
  return { q: <>Tính <M t={`\\lim \\left(${terms([[a, 'n^3'], [-b, 'n^2'], [1, '']])}\\right)`} />.</>, opts: opts.map(opt), ans,
    why: <><M t={`n^3\\left(${a} - \\tfrac{${b}}{n} + \\tfrac{1}{n^3}\\right)`} />, ngoặc dần tới <M t={`${a}`} /> {plus ? 'dương' : 'âm'}, còn <M t="n^3 \to +\infty" />.</> };
}

export default function L11_15({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: Achilles và con rùa', el: <><Zeno />
      <p>Nhà triết học Zeno cho rằng Achilles không bao giờ đuổi kịp, vì phải đi qua vô số đoạn đường.<Unsol> Cộng vô số đoạn đường thì tổng có phải lớn vô cùng không?</Unsol><Sol> Nhưng tổng của vô số đoạn đó vẫn là một số hữu hạn, khoảng 11,11 m. Muốn nói chính xác "vô số số hạng cộng lại bằng bao nhiêu", ta cần khái niệm giới hạn.</Sol></p>
    </> },
    { id: 'khai-niem', t: 'Giới hạn của dãy số', el: <>
      <Box k="key" t="Dãy có giới hạn 0">
        <p>Dãy <M t="(u_n)" /> có <b>giới hạn 0</b>, viết <M t="\lim u_n = 0" />, nếu <M t="|u_n|" /> nhỏ hơn một số dương bé tùy ý cho trước, kể từ một số hạng nào đó trở đi.</p>
      </Box>
      <Box k="key" t="Dãy có giới hạn hữu hạn">
        <p><M t="\lim u_n = a" /> khi và chỉ khi <M t="\lim (u_n - a) = 0" />.</p>
      </Box>
      <Box k="key" t="Các giới hạn cơ bản">
        <MB t="\lim \frac{1}{n^k} = 0\ (k \in \mathbb N^*);\qquad \lim q^n = 0\ (|q| < 1);\qquad \lim c = c." />
      </Box>
      <Box k="key" t="Các phép toán">
        <p>Nếu <M t="\lim u_n = a" />, <M t="\lim v_n = b" /> thì <M t="\lim (u_n \pm v_n) = a \pm b" />, <M t="\lim u_n v_n = ab" />, <M t="\lim \tfrac{u_n}{v_n} = \tfrac ab" /> (khi <M t="b \ne 0" />). Nếu <M t="u_n \ge 0" /> thì <M t="a \ge 0" /> và <M t="\lim \sqrt{u_n} = \sqrt a" />.</p>
      </Box>
      <Box k="key" t="Tổng của cấp số nhân lùi vô hạn">
        <MB t="S = u_1 + u_1 q + u_1 q^2 + \cdots = \frac{u_1}{1 - q}\qquad (|q| < 1)." />
      </Box>
      <Box k="note" t="Giới hạn vô cực">
        <p><M t="\lim u_n = +\infty" /> nếu <M t="u_n" /> lớn hơn một số dương lớn tùy ý, kể từ một số hạng nào đó. Ví dụ <M t="\lim n^k = +\infty" />, <M t="\lim q^n = +\infty" /> khi <M t="q > 1" />. Nếu <M t="\lim u_n = a" /> và <M t="\lim v_n = \pm\infty" /> thì <M t="\lim \tfrac{u_n}{v_n} = 0" />.</p>
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: dải epsilon', el: <>
      <ol className="todo"><li>Chọn một dãy. Dải xanh là các số cách giới hạn nhỏ hơn <M t="\varepsilon" />.</li><li>Thu hẹp <M t="\varepsilon" />: điểm đỏ nằm ngoài dải, điểm xanh nằm trong.</li><li>Để ý số <M t="N" />: dải càng hẹp, <M t="N" /> càng lớn, nhưng luôn tìm được.</li></ol>
      <EpsLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: khi nào cộng vô hạn số được một số', el: <>
      <SumLab />
      <Reveal q="Kết luận">
        <p>Tổng riêng <M t="S_n = u_1\dfrac{1 - q^n}{1 - q}" />. Khi <M t="|q| < 1" /> thì <M t="q^n \to 0" />, nên <M t="S_n \to \dfrac{u_1}{1 - q}" />. Đó là tổng của cấp số nhân lùi vô hạn. Khi <M t="|q| \ge 1" />, tổng riêng không dần tới một số nào cả.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Phân thức bậc tử, bậc mẫu"><p>Chia cả tử và mẫu cho lũy thừa cao nhất của <M t="n" /> ở mẫu. Bậc tử bằng bậc mẫu: giới hạn là tỉ số hệ số cao nhất. Bậc tử nhỏ hơn: giới hạn 0. Bậc tử lớn hơn: giới hạn vô cực.</p></Box>
      <Box k="note" t="Có lũy thừa aⁿ"><p>Chia cho lũy thừa có cơ số lớn nhất, rồi dùng <M t="q^n \to 0" /> với <M t="|q| < 1" />.</p></Box>
      <Box k="note" t="Hiệu hai căn"><p>Dạng <M t="\infty - \infty" />: nhân và chia cho biểu thức liên hợp.</p></Box>
      <Stepper title={<>Tính <M t="\lim \dfrac{3n^2 - n + 2}{n^2 + 4}" />.</>} steps={[
        <>Lũy thừa cao nhất ở mẫu là <M t="n^2" />. Chia cả tử và mẫu cho <M t="n^2" />.</>,
        <><M t="\dfrac{3 - \tfrac1n + \tfrac{2}{n^2}}{1 + \tfrac{4}{n^2}}" />.</>,
        <><M t="\tfrac1n \to 0" />, <M t="\tfrac{1}{n^2} \to 0" />, nên giới hạn bằng <M t="\tfrac31 = 3" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Tính <M t="\lim \dfrac{2n + 5}{n^2 + 1}" />.</p>
        <Reveal q="Xem lời giải"><p>Chia cho <M t="n^2" />: <M t="\dfrac{\tfrac2n + \tfrac{5}{n^2}}{1 + \tfrac{1}{n^2}} \to \dfrac01 = 0" />. Bậc tử nhỏ hơn bậc mẫu.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Viết <M t="0{,}(27)" /> dưới dạng phân số.</p>
        <Reveal q="Xem lời giải"><p><M t="0{,}(27) = \dfrac{27}{100} + \dfrac{27}{100^2} + \cdots" /> là cấp số nhân lùi vô hạn, <M t="u_1 = \tfrac{27}{100}" />, <M t="q = \tfrac{1}{100}" />. Tổng <M t="\dfrac{27/100}{99/100} = \dfrac{27}{99} = \dfrac{3}{11}" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Tính <M t="\lim \left(\sqrt{n^2 + 4n} - n\right)" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\sqrt{n^2 + 4n} - n = \dfrac{4n}{\sqrt{n^2 + 4n} + n} = \dfrac{4}{\sqrt{1 + 4/n} + 1} \to \dfrac42 = 2" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: quả bóng nảy', el: <>
      <p>Thả quả bóng từ độ cao 10 m, mỗi lần chạm đất bóng nảy lên bằng <M t="\tfrac34" /> độ cao trước. Các độ cao nảy <M t="7{,}5;\ 5{,}625;\ \ldots" /> là cấp số nhân lùi vô hạn có tổng <M t="\dfrac{7{,}5}{1 - 0{,}75} = 30" />. Mỗi độ cao bóng đi lên rồi rơi xuống, nên tổng quãng đường là <M t="10 + 2\cdot 30 = 70" /> m, dù bóng nảy vô số lần.</p>
      <Judge items={[
        ['\\(\\lim \\dfrac{1}{\\sqrt n} = 0\\).', true, '\\(\\sqrt n\\) lớn tùy ý nên nghịch đảo nhỏ tùy ý.'],
        ['\\(\\lim (0{,}99)^n = 1\\).', false, '\\(|0{,}99| < 1\\) nên \\((0{,}99)^n \\to 0\\).'],
        ['Mọi cấp số nhân đều có tổng vô hạn số hạng.', false, 'Chỉ khi \\(|q| < 1\\).'],
        ['\\(0{,}(9) = 1\\).', true, '\\(\\tfrac{9/10}{1 - 1/10} = 1\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Bảy dạng: phân thức cùng bậc, tổng cấp số nhân lùi vô hạn, số thập phân tuần hoàn, lũy thừa, nhân liên hợp, giới hạn vô cực.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-14" next="11-16" items={[
      ['Định nghĩa', <><M t="\lim u_n = a \iff \lim (u_n - a) = 0" /></>],
      ['Cơ bản', <M t="\tfrac{1}{n^k} \to 0,\ \ q^n \to 0\ (|q| < 1)" />],
      ['Phân thức', <>chia cho lũy thừa cao nhất ở mẫu</>],
      ['Hiệu hai căn', <>nhân liên hợp</>],
      ['Tổng lùi vô hạn', <M t="S = \tfrac{u_1}{1 - q},\ |q| < 1" />],
      ['Vô cực', <M t="n^k \to +\infty,\ q^n \to +\infty\ (q > 1)" />],
    ]} /> },
  ];
  return <Page id="11-15" part={part} parts={parts} lead="Cộng vô số số hạng mà vẫn ra một số hữu hạn: 0,999… bằng đúng 1, và Achilles vẫn đuổi kịp rùa. Giới hạn là công cụ để nói những điều đó cho chính xác." />;
}
