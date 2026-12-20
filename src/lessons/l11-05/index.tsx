import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { Matches, SeqLab, MonoLab } from './lab';
import { Quiz15 } from './quiz';
import { terms } from '../../lib/fmt';

const sg = (v: number, first = false) => (v < 0 ? ` - ${-v}` : first ? `${v}` : ` + ${v}`);
function gen(): DrillQ {
  const k = rnd(0, 4);
  if (k === 0) {
    const a = rnd(1, 3), b = rnd(-5, 5), c = rnd(-6, 6), n = rnd(3, 9);
    const t = terms([[a, 'n^2'], [b, 'n'], [c, '']]);
    return { q: <>Cho dãy <M t={`u_n = ${t}`} />. Tính <M t={`u_{${n}}`} />.</>, ans: a * n * n + b * n + c, why: <>Thay <M t={`n = ${n}`} />: <M t={`u_{${n}} = ${a}\\cdot ${n * n}${sg(b * n)}${sg(c)} = ${a * n * n + b * n + c}`} />.</> };
  }
  if (k === 1) {
    const u1 = rnd(-2, 3), p = pickOne([2, 3, -1]), q = rnd(-3, 3);
    const u = [u1]; for (let i = 0; i < 3; i++) u.push(p * u[i] + q);
    return { q: <>Cho <M t={`u_1 = ${u1}`} />, <M t={`u_{n+1} = ${p === -1 ? '-' : p}u_n${q ? sg(q) : ''}`} />. Tính <M t="u_4" />.</>, ans: u[3], why: <>Tính lần lượt: <M t={`u_2 = ${u[1]},\\ u_3 = ${u[2]},\\ u_4 = ${u[3]}`} />.</> };
  }
  if (k === 2) {
    const F: [string, (n: number) => number][] = [['n^2 + 1', n => n * n + 1], ['2n + 1', n => 2 * n + 1], ['3^n', n => 3 ** n], ['n(n+1)', n => n * (n + 1)], ['2^n - 1', n => 2 ** n - 1], ['3n - 1', n => 3 * n - 1]];
    const i = rnd(0, F.length - 1), others = F.filter((_, j) => j !== i).sort(() => Math.random() - 0.5).slice(0, 3);
    const [opts, ans] = mix([F[i], ...others].map(f => <M t={`u_n = ${f[0]}`} />));
    const ts = [1, 2, 3, 4].map(F[i][1]).join(';\\ ');
    return { q: <>Bốn số hạng đầu của một dãy là <M t={`${ts};\\ \\ldots`} />. Số hạng tổng quát có thể là</>, opts, ans, why: <>Thử <M t="n = 1, 2, 3, 4" /> vào <M t={`${F[i][0]}`} /> được đúng bốn số đã cho; các công thức khác lệch ngay ở một số hạng đầu.</> };
  }
  if (k === 3) {
    const c = rnd(1, 4), d = pickOne([-3, -2, -1, 1, 2, 3]);
    const [opts, ans] = mix([d < 0 ? 'Dãy tăng' : 'Dãy giảm', d < 0 ? 'Dãy giảm' : 'Dãy tăng', 'Không tăng, không giảm', 'Dãy hằng']);
    return { q: <>Dãy <M t={`u_n = ${c}${d < 0 ? ' - ' : ' + '}\\dfrac{${Math.abs(d)}}{n}`} /> là</>, opts, ans, why: <><M t={`u_{n+1} - u_n = ${d}\\left(\\dfrac{1}{n+1} - \\dfrac1n\\right) = \\dfrac{${-d}}{n(n+1)}`} />, {d < 0 ? 'luôn dương' : 'luôn âm'}.</> };
  }
  const m = rnd(4, 9), val = m * m - m;
  return { q: <>Dãy <M t="u_n = n^2 - n" />. Số <M t={`${val}`} /> là số hạng thứ mấy?</>, ans: m, why: <><M t={`n^2 - n = ${val} \\iff (n - ${m})(n + ${m - 1}) = 0`} />, và <M t="n" /> nguyên dương nên <M t={`n = ${m}`} />.</> };
}

export default function L11_05({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: hình thứ 20 cần bao nhiêu que?', el: <Matches /> },
    { id: 'khai-niem', t: 'Dãy số là gì', el: <>
      <p>Viết các số theo một thứ tự: số thứ nhất, số thứ hai, số thứ ba… Đó là một dãy số. Nói gọn, dãy số là một hàm số xác định trên tập số nguyên dương.</p>
      <Box k="key" t="Định nghĩa">
        <p>Mỗi hàm số <M t="u: \mathbb N^* \to \mathbb R" /> gọi là một <b>dãy số vô hạn</b>. Kí hiệu <M t="(u_n)" />, với <M t="u_n = u(n)" /> là <b>số hạng thứ n</b> (số hạng tổng quát), <M t="u_1" /> là số hạng đầu. Nếu chỉ xét <M t="n = 1, 2, \ldots, m" /> ta có dãy số hữu hạn, <M t="u_m" /> là số hạng cuối.</p>
      </Box>
      <Box k="note" t="Ba cách cho một dãy">
        <p>Bằng công thức số hạng tổng quát, ví dụ <M t="u_n = 3n + 1" />. Bằng hệ thức truy hồi, ví dụ <M t="u_1 = 4,\ u_{n+1} = u_n + 3" />. Bằng lời mô tả hoặc liệt kê, ví dụ dãy các số nguyên tố <M t="2;\ 3;\ 5;\ 7;\ 11;\ \ldots" />.</p>
      </Box>
      <Box k="key" t="Dãy tăng, dãy giảm, dãy bị chặn">
        <p><M t="(u_n)" /> <b>tăng</b> nếu <M t="u_{n+1} > u_n" />, <b>giảm</b> nếu <M t="u_{n+1} < u_n" /> với mọi <M t="n" />.</p>
        <p><b>Bị chặn trên</b> nếu có <M t="M" /> để <M t="u_n \le M" /> với mọi <M t="n" />; <b>bị chặn dưới</b> nếu có <M t="m" /> để <M t="u_n \ge m" />; <b>bị chặn</b> nếu vừa bị chặn trên vừa bị chặn dưới.</p>
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: biểu diễn dãy trên mặt phẳng', el: <>
      <ol className="todo"><li>Chọn một dãy. Mỗi điểm <M t="(n;\ u_n)" /> là một số hạng; dãy số chỉ có các điểm rời, không có đường nối.</li><li>Kéo <M t="k" /> để xem từng số hạng trong bảng và trên hình.</li><li>Tăng <M t="N" />: điểm cứ đi lên là dãy tăng; tất cả nằm trong một dải ngang là dãy bị chặn.</li></ol>
      <SeqLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: dấu của hiệu u(n+1) − u(n)', el: <>
      <MonoLab />
      <Reveal q="Kết luận">
        <p>Để xét tính tăng giảm, tính hiệu <M t="u_{n+1} - u_n" /> rồi xét dấu. Khi mọi <M t="u_n > 0" />, có thể so thương <M t="\tfrac{u_{n+1}}{u_n}" /> với 1. Ở đây hiệu có cùng dấu với <M t="2a - 1" />: dãy tăng khi <M t="a > \tfrac12" />, giảm khi <M t="a < \tfrac12" />.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Tìm số hạng"><p>Có công thức tổng quát: thay <M t="n" />. Có hệ thức truy hồi: tính lần lượt từ <M t="u_1" />.</p></Box>
      <Box k="note" t="Xét tính bị chặn"><p>Biến đổi <M t="u_n" /> cho dễ đánh giá, ví dụ <M t="\tfrac{n}{n+1} = 1 - \tfrac{1}{n+1}" />, rồi dùng <M t="n \ge 1" />.</p></Box>
      <Stepper title={<>Xét tính tăng giảm và bị chặn của <M t="u_n = \dfrac{2n + 1}{n + 1}" />.</>} steps={[
        <><M t="u_n = 2 - \dfrac{1}{n + 1}" />.</>,
        <><M t="u_{n+1} - u_n = \dfrac{1}{n+1} - \dfrac{1}{n+2} = \dfrac{1}{(n+1)(n+2)} > 0" />: dãy tăng.</>,
        <>Vì <M t="0 < \tfrac{1}{n+1} \le \tfrac12" /> nên <M t="\tfrac32 \le u_n < 2" />: dãy bị chặn.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Viết năm số hạng đầu của <M t="u_n = \dfrac{(-1)^n}{n}" />.</p>
        <Reveal q="Xem lời giải"><p><M t="-1;\ \tfrac12;\ -\tfrac13;\ \tfrac14;\ -\tfrac15" />. Dãy đổi dấu liên tục nên không tăng, không giảm.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Cho <M t="u_1 = 2,\ u_{n+1} = 2u_n - 1" />. Tìm <M t="u_5" /> và đoán công thức tổng quát.</p>
        <Reveal q="Xem lời giải"><p><M t="u_2 = 3,\ u_3 = 5,\ u_4 = 9,\ u_5 = 17" />. Mỗi số bằng một lũy thừa của 2 cộng 1, nên đoán <M t="u_n = 2^{n-1} + 1" />; có thể chứng minh bằng quy nạp.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Chứng minh dãy <M t="u_n = \dfrac{3^n}{n!}" /> giảm từ số hạng thứ ba.</p>
        <Reveal q="Xem lời giải"><p>Mọi số hạng dương và <M t="\dfrac{u_{n+1}}{u_n} = \dfrac{3}{n + 1} < 1" /> khi <M t="n \ge 3" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: tiền gửi tiết kiệm', el: <>
      <p>Gửi 100 triệu đồng, lãi 6% mỗi năm, lãi nhập vào gốc. Gọi <M t="u_n" /> là số tiền sau <M t="n" /> năm. Ta có hệ thức truy hồi <M t="u_1 = 106" />, <M t="u_{n+1} = 1{,}06\,u_n" />, và công thức <M t="u_n = 100\cdot 1{,}06^n" />. Sau 5 năm được khoảng 133,8 triệu đồng.</p>
      <Judge items={[
        ['Dãy số là một hàm số xác định trên tập số nguyên dương.', true, 'Đúng định nghĩa.'],
        ['Dãy \\(u_n = (-1)^n n\\) bị chặn.', false, '\\(|u_n| = n\\) lớn tùy ý.'],
        ['Dãy tăng thì luôn bị chặn dưới.', true, 'Bị chặn dưới bởi \\(u_1\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Năm dạng: tính số hạng từ công thức, từ hệ thức truy hồi, nhận ra công thức, xét tăng giảm, tìm vị trí của một số hạng.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-4" next="11-6" items={[
      ['Dãy số', <>hàm số <M t="u: \mathbb N^* \to \mathbb R" />, viết <M t="(u_n)" /></>],
      ['Cách cho', <>công thức, truy hồi, mô tả</>],
      ['Dãy tăng', <M t="u_{n+1} > u_n\ \forall n" />],
      ['Dãy giảm', <M t="u_{n+1} < u_n\ \forall n" />],
      ['Bị chặn', <M t="m \le u_n \le M\ \forall n" />],
      ['Mẹo', <>xét dấu <M t="u_{n+1} - u_n" /> hoặc so <M t="\tfrac{u_{n+1}}{u_n}" /> với 1</>],
    ]} /> },
  ];
  return <Page id="11-5" part={part} parts={parts} lead="Một hàng que diêm, một khoản tiền gửi, một chuỗi số nguyên tố: tất cả là dãy số. Bài này dạy cách cho một dãy, cách vẽ nó và cách biết nó đi lên hay đi xuống." />;
}
