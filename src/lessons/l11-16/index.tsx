import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { frac } from '../../ui/Seq';
import { Hole, SideLab, ZoomLab } from './lab';
import { Quiz15 } from './quiz';
import { terms } from '../../lib/fmt';

const sg = (b: number) => (b < 0 ? `- ${-b}` : `+ ${b}`);
/** Một hạng tử: bỏ hệ số 1, bỏ hạng tử 0. */
const tm = (v: number, vp: string, first = false) => v === 0 ? '' : (first ? (v < 0 ? '-' : '') : (v < 0 ? ' - ' : ' + ')) + (Math.abs(v) === 1 && vp ? '' : String(Math.abs(v))) + vp;
const fr = (p: number, q: number) => frac(p, q).replace('\\tfrac', '\\dfrac');
const opt = (t: string) => <M t={t} />;
const four = (ok: string, ...alts: string[]) => { const o = [ok]; for (const a of [...alts, '+\\infty', '0', '1', '-1', '2']) if (!o.includes(a) && o.length < 4) o.push(a); return mix(o); };
const lin = (a: number, b: number) => `${a === 1 ? '' : a === -1 ? '-' : a}x ${b ? sg(b) : ''}`;

function gen(): DrillQ {
  const k = rnd(0, 5);
  if (k === 0) {
    const a = rnd(-3, 3), b = rnd(-5, 5), c = rnd(-6, 6);
    return { q: <>Tính <M t={`\\lim_{x \\to ${a}} \\left(${terms([[1, 'x^2'], [b, 'x'], [c, '']])}\\right)`} />.</>, ans: a * a + b * a + c,
      why: <>Hàm đa thức: thay thẳng <M t={`x = ${a}`} />, được <M t={`${a * a + b * a + c}`} />.</> };
  }
  if (k === 1) {
    const r = pickOne([-3, -2, -1, 1, 2, 3, 4]), s = pickOne([-4, -2, -1, 0, 1, 3, 5].filter(t => t !== r));
    const B = -(r + s), C = r * s;
    return { q: <>Tính <M t={`\\lim_{x \\to ${r}} \\dfrac{${terms([[1, 'x^2'], [B, 'x'], [C, '']])}}{${terms([[1, 'x'], [-r, '']])}}`} />.</>, ans: r - s,
      why: <>Dạng <M t="\tfrac00" />. Tử bằng <M t={`(x ${sg(-r)})(x ${s ? sg(-s) : ''})`} />, rút gọn còn <M t={`x ${s ? sg(-s) : ''}`} />, thay <M t={`x = ${r}`} /> được <M t={`${r - s}`} />.</> };
  }
  if (k === 2) {
    const a = rnd(1, 4);
    const ok = fr(1, 2 * a);
    const [opts, ans] = four(ok, fr(1, a), fr(1, a * a), '0');
    return { q: <>Tính <M t={`\\lim_{x \\to 0} \\dfrac{\\sqrt{x + ${a * a}} - ${a}}{x}`} />.</>, opts: opts.map(opt), ans,
      why: <>Nhân liên hợp: <M t={`\\dfrac{x}{x\\left(\\sqrt{x + ${a * a}} + ${a}\\right)} = \\dfrac{1}{\\sqrt{x + ${a * a}} + ${a}} \\to ${ok}`} />.</> };
  }
  if (k === 3) {
    const a = pickOne([1, 2, 3, -2, 4]), b = rnd(-5, 5), c = pickOne([1, 2, 3, 4]), d = rnd(-4, 4) || 1;
    const ok = fr(a, c), inf = pickOne(['+', '-']);
    const [opts, ans] = four(ok, fr(b, d), fr(a, d), '+\\infty');
    return { q: <>Tính <M t={`\\lim_{x \\to ${inf}\\infty} \\dfrac{${tm(a, 'x^2', true)}${tm(b, '')}}{${tm(c, 'x^2', true)}${tm(d, 'x')}}`} />.</>, opts: opts.map(opt), ans,
      why: <>Chia tử và mẫu cho <M t="x^2" />: <M t={`\\dfrac{${a} ${sg(b)}/x^2}{${c} ${sg(d)}/x} \\to ${ok}`} />.</> };
  }
  if (k === 4) {
    const a = rnd(-3, 3), b = pickOne([1, 2, 3, -1, -2]), side = pickOne(['+', '-']);
    const pos = (side === '+') === (b > 0);
    const ok = pos ? '+\\infty' : '-\\infty';
    const [opts, ans] = four(ok, pos ? '-\\infty' : '+\\infty', '0', String(b));
    return { q: <>Tính <M t={`\\lim_{x \\to ${a}^${side}} \\dfrac{${b}}{x ${a ? sg(-a) : ''}}`} />.</>, opts: opts.map(opt), ans,
      why: <>Khi <M t={`x \\to ${a}^${side}`} />, mẫu <M t={`x ${a ? sg(-a) : ''}`} /> tiến về 0 và {side === '+' ? 'dương' : 'âm'}, tử bằng <M t={`${b}`} /> {b > 0 ? 'dương' : 'âm'}, nên thương tiến tới <M t={ok} />.</> };
  }
  const p = rnd(-2, 2), a = pickOne([1, 2, -1, 3]), b = pickOne([2, 1, -2, 3].filter(t => t !== a)), c = rnd(-3, 3);
  const m = (b - a) * p + c;
  return { q: <>Cho <M t={`f(x) = \\begin{cases} ${lin(a, 0)} + m & x < ${p}\\\\ ${lin(b, c)} & x \\ge ${p}\\end{cases}`} />. Tìm <M t="m" /> để <M t={`f`} /> có giới hạn tại <M t={`x = ${p}`} />.</>, ans: m,
    why: <>Giới hạn trái <M t={`${a * p} + m`} />, giới hạn phải <M t={`${b * p + c}`} />. Cho bằng nhau: <M t={`m = ${m}`} />.</> };
}

export default function L11_16({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: một lỗ thủng trên đồ thị', el: <Hole /> },
    { id: 'khai-niem', t: 'Giới hạn của hàm số', el: <>
      <Box k="key" t="Giới hạn hữu hạn tại một điểm">
        <p>Cho <M t="f" /> xác định trên một khoảng chứa <M t="x_0" /> (có thể trừ <M t="x_0" />). Ta nói <M t="\lim_{x \to x_0} f(x) = L" /> nếu với mọi dãy <M t="x_n \to x_0" /> (<M t="x_n \ne x_0" />) ta đều có <M t="f(x_n) \to L" />.</p>
      </Box>
      <Box k="key" t="Phép toán">
        <p>Nếu <M t="\lim_{x \to x_0} f(x) = L" />, <M t="\lim_{x \to x_0} g(x) = M" /> thì giới hạn của tổng, hiệu, tích, thương (khi <M t="M \ne 0" />) bằng tổng, hiệu, tích, thương các giới hạn. Với đa thức và phân thức xác định tại <M t="x_0" />, chỉ cần thay <M t="x = x_0" />.</p>
      </Box>
      <Box k="key" t="Giới hạn một bên">
        <p><M t="\lim_{x \to x_0^-} f(x)" /> chỉ xét <M t="x < x_0" />, <M t="\lim_{x \to x_0^+} f(x)" /> chỉ xét <M t="x > x_0" />.</p>
        <MB t="\lim_{x \to x_0} f(x) = L \iff \lim_{x \to x_0^-} f(x) = \lim_{x \to x_0^+} f(x) = L." />
      </Box>
      <Box k="key" t="Giới hạn tại vô cực">
        <MB t="\lim_{x \to \pm\infty} c = c;\qquad \lim_{x \to \pm\infty} \frac{c}{x^k} = 0\quad (k \in \mathbb N^*)." />
      </Box>
      <Box k="note" t="Giới hạn vô cực">
        <p><M t="\lim_{x \to 0^+} \tfrac1x = +\infty" />, <M t="\lim_{x \to 0^-} \tfrac1x = -\infty" />. Nếu tử dần tới <M t="L \ne 0" /> và mẫu dần tới 0 thì thương dần tới vô cực, dấu theo dấu của tử và mẫu.</p>
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: tới gần từ hai phía', el: <>
      <ol className="todo"><li>Chọn một hàm số.</li><li>Chọn phía tới gần, rồi giảm <M t="h" /> để điểm trượt sát <M t="x_0" />.</li><li>So sánh giá trị từ bên trái và bên phải: bằng nhau thì có giới hạn.</li></ol>
      <SideLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: nhìn ra xa trên trục hoành', el: <>
      <ZoomLab />
      <Reveal q="Kết luận">
        <p>Chia tử và mẫu cho <M t="x" />: <M t="\dfrac{2 + 1/x}{1 - 1/x}" />. Khi <M t="x \to \pm\infty" />, <M t="\tfrac1x \to 0" />, nên <M t="f(x) \to 2" />. Như với dãy số, phân thức cùng bậc có giới hạn tại vô cực bằng tỉ số hai hệ số cao nhất.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Thay trực tiếp"><p>Nếu hàm xác định tại <M t="x_0" /> (đa thức, phân thức có mẫu khác 0, căn có biểu thức dưới căn dương), thay <M t="x = x_0" />.</p></Box>
      <Box k="note" t="Dạng 0/0"><p>Phân tích tử và mẫu thành nhân tử chung <M t="(x - x_0)" /> rồi rút gọn. Có căn thì nhân liên hợp.</p></Box>
      <Box k="note" t="Dạng ∞/∞"><p>Chia tử và mẫu cho lũy thừa cao nhất của <M t="x" /> ở mẫu.</p></Box>
      <Stepper title={<>Tính <M t="\lim_{x \to 3} \dfrac{x^2 - 9}{x - 3}" />.</>} steps={[
        <>Thay <M t="x = 3" /> được <M t="\tfrac00" />, chưa kết luận được.</>,
        <><M t="x^2 - 9 = (x - 3)(x + 3)" />, rút gọn: <M t="\dfrac{x^2 - 9}{x - 3} = x + 3" /> khi <M t="x \ne 3" />.</>,
        <>Giới hạn bằng <M t="3 + 3 = 6" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Tính <M t="\lim_{x \to 1} \dfrac{x^2 + 2x - 3}{x - 1}" />.</p>
        <Reveal q="Xem lời giải"><p><M t="x^2 + 2x - 3 = (x - 1)(x + 3)" />, nên giới hạn bằng <M t="\lim_{x \to 1} (x + 3) = 4" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Tính <M t="\lim_{x \to 0} \dfrac{\sqrt{x + 9} - 3}{x}" />.</p>
        <Reveal q="Xem lời giải"><p>Nhân liên hợp: <M t="\dfrac{(x + 9) - 9}{x\left(\sqrt{x + 9} + 3\right)} = \dfrac{1}{\sqrt{x + 9} + 3} \to \dfrac16" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Tính <M t="\lim_{x \to 2^-} \dfrac{x + 1}{x - 2}" />.</p>
        <Reveal q="Xem lời giải"><p>Tử dần tới <M t="3 > 0" />. Khi <M t="x \to 2^-" />, mẫu <M t="x - 2 < 0" /> và dần tới 0. Thương dần tới <M t="-\infty" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: chi phí trung bình', el: <>
      <p>Một xưởng in áo bỏ 2 triệu đồng tiền khuôn in, mỗi áo tốn thêm 50 nghìn đồng. In <M t="x" /> áo thì chi phí trung bình mỗi áo là <M t="C(x) = \dfrac{2000 + 50x}{x}" /> (nghìn đồng). Khi <M t="x \to +\infty" />, <M t="C(x) \to 50" />: in càng nhiều, giá mỗi áo càng sát tiền vải và mực, phần tiền khuôn chia ra gần như không đáng kể.</p>
      <Judge items={[
        ['\\(\\lim_{x \\to 2} (x^2 + 1) = 5\\).', true, 'Thay thẳng \\(x = 2\\).'],
        ['Nếu \\(f(x_0)\\) không xác định thì không có \\(\\lim_{x \\to x_0} f(x)\\).', false, 'Ví dụ \\(\\tfrac{x^2 - 1}{x - 1}\\) vẫn có giới hạn 2 tại 1.'],
        ['\\(\\lim_{x \\to 0} \\tfrac{|x|}{x}\\) không tồn tại.', true, 'Giới hạn trái \\(-1\\), giới hạn phải \\(1\\).'],
        ['\\(\\lim_{x \\to +\\infty} \\tfrac{3x + 1}{x^2} = 3\\).', false, 'Bậc tử nhỏ hơn bậc mẫu, giới hạn bằng 0.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Sáu dạng: thay trực tiếp, dạng 0/0 phân tích, nhân liên hợp, giới hạn tại vô cực, giới hạn một bên vô cực, tìm tham số để có giới hạn.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-15" next="11-17" items={[
      ['Định nghĩa', <>mọi dãy <M t="x_n \to x_0" /> đều cho <M t="f(x_n) \to L" /></>],
      ['Một bên', <>có giới hạn khi hai giới hạn một bên bằng nhau</>],
      ['Dạng 0/0', <>rút nhân tử chung, nhân liên hợp</>],
      ['Tại vô cực', <M t="\tfrac{c}{x^k} \to 0" />],
      ['Phân thức', <>chia cho lũy thừa cao nhất ở mẫu</>],
      ['Vô cực', <>tử khác 0, mẫu dần về 0: xét dấu</>],
    ]} /> },
  ];
  return <Page id="11-16" part={part} parts={parts} lead="Có những chỗ hàm số không xác định, nhưng ta vẫn biết nó đang tiến về đâu. Giới hạn của hàm số cho biết điều đó, và là nền móng để học đạo hàm ở chương IX." />;
}
