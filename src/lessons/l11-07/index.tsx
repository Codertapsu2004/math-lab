import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, type DrillQ } from '../../ui/kit';
import { Fold, GPLab, HalfLab } from './lab';
import { Quiz15 } from './quiz';

const pw = (q: number, e: number) => (q < 0 ? `(${q})^{${e}}` : `${q}^{${e}}`);
function gen(): DrillQ {
  const k = rnd(0, 5);
  const u1 = pickOne([-3, -2, -1, 1, 2, 3, 4, 5]), q = pickOne([-3, -2, 2, 3]);
  if (k === 0) {
    const n = rnd(4, 7);
    return { q: <>Cấp số nhân có <M t={`u_1 = ${u1}`} />, <M t={`q = ${q}`} />. Tính <M t={`u_{${n}}`} />.</>, ans: u1 * q ** (n - 1), why: <><M t={`u_{${n}} = u_1 q^{${n - 1}} = ${u1}\\cdot ${pw(q, n - 1)} = ${u1 * q ** (n - 1)}`} />.</> };
  }
  if (k === 1) {
    const n = rnd(4, 7), S = u1 * (1 - q ** n) / (1 - q);
    return { q: <>Cấp số nhân có <M t={`u_1 = ${u1}`} />, <M t={`q = ${q}`} />. Tính <M t={`S_{${n}}`} />.</>, ans: S, why: <><M t={`S_{${n}} = \\dfrac{u_1(1 - q^{${n}})}{1 - q} = \\dfrac{${u1}\\,(1 - ${q ** n < 0 ? `(${q ** n})` : q ** n})}{${1 - q}} = ${S}`} />.</> };
  }
  if (k === 2) {
    const a = rnd(1, 2), b = a + 2;
    const ua = u1 * q ** (a - 1), ub = u1 * q ** (b - 1);
    return { q: <>Cấp số nhân có <M t={`u_{${a}} = ${ua}`} />, <M t={`u_{${b}} = ${ub}`} /> và công bội dương. Tìm <M t="q" />.</>, ans: Math.abs(q), why: <><M t={`q^2 = \\dfrac{u_{${b}}}{u_{${a}}} = ${q * q}`} />, công bội dương nên <M t={`q = ${Math.abs(q)}`} />.</> };
  }
  if (k === 3) {
    const a = pickOne([1, 2, 3, 4]), r = pickOne([2, 3]), c = a * r * r;
    return { q: <>Ba số dương <M t={`${a};\\ x;\\ ${c}`} /> theo thứ tự lập thành cấp số nhân. Tìm <M t="x" />.</>, ans: a * r, why: <><M t={`x^2 = ${a}\\cdot ${c} = ${a * c}`} />, <M t="x > 0" /> nên <M t={`x = ${a * r}`} />.</> };
  }
  if (k === 4) {
    const qq = Math.abs(q), uu = Math.abs(u1), n = rnd(4, 7), last = uu * qq ** (n - 1);
    return { q: <>Số <M t={`${last}`} /> là số hạng thứ mấy của cấp số nhân <M t={`${uu};\\ ${uu * qq};\\ ${uu * qq * qq};\\ \\ldots`} />?</>, ans: n, why: <><M t={`${uu}\\cdot ${qq}^{n-1} = ${last} \\Rightarrow ${qq}^{n-1} = ${qq ** (n - 1)} = ${qq}^{${n - 1}}`} />, nên <M t={`n = ${n}`} />.</> };
  }
  const p = pickOne([2, 5, 8, 10]), y = rnd(2, 4), P = 100;
  return { q: <>Dân số một xã là {P} nghìn người, mỗi năm tăng {p}%. Sau {y} năm dân số khoảng bao nhiêu nghìn người? (làm tròn đến hàng đơn vị)</>, ans: Math.round(P * (1 + p / 100) ** y), tol: 0.6, why: <>Dân số sau mỗi năm nhân <M t={`${1 + p / 100}`.replace('.', '{,}')} />: <M t={`${P}\\cdot ${String(1 + p / 100).replace('.', '{,}')}^{${y}} \\approx ${Math.round(P * (1 + p / 100) ** y)}`} />.</> };
}

export default function L11_07({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: gấp đôi một tờ giấy', el: <Fold /> },
    { id: 'khai-niem', t: 'Cấp số nhân', el: <>
      <p>Độ dày tờ giấy lúc chưa gấp, rồi sau mỗi lần gấp, lần lượt là <M t="0{,}1;\ 0{,}2;\ 0{,}4;\ 0{,}8;\ \ldots" />: mỗi số hạng bằng số hạng đứng trước nhân với cùng một số. Dãy như vậy gọi là cấp số nhân.</p>
      <Box k="key" t="Định nghĩa">
        <p>Dãy <M t="(u_n)" /> là <b>cấp số nhân</b> nếu <M t="u_{n+1} = u_n\cdot q" /> với mọi <M t="n \ge 1" />, trong đó <M t="q" /> là một số không đổi gọi là <b>công bội</b>.</p>
      </Box>
      <Box k="key" t="Số hạng tổng quát">
        <MB t="u_n = u_1\cdot q^{\,n-1}\qquad (n \ge 2)." />
      </Box>
      <Box k="key" t="Tổng n số hạng đầu">
        <MB t="S_n = u_1 + u_2 + \cdots + u_n = \frac{u_1(1 - q^n)}{1 - q}\quad (q \ne 1);\qquad S_n = n u_1\ \text{khi}\ q = 1." />
      </Box>
      <Box k="note" t="Tính chất ba số hạng liên tiếp"><p><M t="u_k^2 = u_{k-1}\cdot u_{k+1}" /> với <M t="k \ge 2" />. Khi các số hạng dương, số ở giữa là trung bình nhân của hai số kề bên.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: mỗi bước nhân với q', el: <>
      <ol className="todo"><li>Chọn số hạng đầu <M t="u_1" /> và công bội <M t="q" />.</li><li>Thử <M t="q > 1" />, <M t="0 < q < 1" />, rồi <M t="q < 0" />: các điểm vọt lên, dần sát trục, hay nhảy hai bên trục?</li><li>Kéo <M t="n" /> để kiểm tra <M t="u_n = u_1 q^{n-1}" /> trong bảng.</li></ol>
      <GPLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: tổng các phần đã tô', el: <>
      <HalfLab />
      <Reveal q="Kết luận">
        <p>Nhân <M t="S_n" /> với <M t="q" /> rồi trừ: <M t="S_n - qS_n = u_1 - u_1 q^n" />, vì mọi số hạng ở giữa triệt tiêu. Từ đó <M t="S_n = \tfrac{u_1(1 - q^n)}{1 - q}" />. Khi <M t="|q| < 1" />, <M t="q^n" /> nhỏ dần, nên <M t="S_n" /> tiến gần <M t="\tfrac{u_1}{1 - q}" />. Bài 15 sẽ nói rõ điều này.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Chứng minh một dãy là cấp số nhân"><p>Với các số hạng khác 0, tính <M t="\tfrac{u_{n+1}}{u_n}" />. Nếu thương là hằng số thì dãy là cấp số nhân với công bội đó.</p></Box>
      <Box k="note" t="Tìm u₁ và q"><p>Viết các điều kiện theo <M t="u_1" /> và <M t="q" />, rồi chia hai vế cho nhau để khử <M t="u_1" />.</p></Box>
      <Stepper title={<>Tìm cấp số nhân biết <M t="u_2 = 6" /> và <M t="u_5 = 162" />.</>} steps={[
        <><M t="u_1 q = 6" />, <M t="u_1 q^4 = 162" />.</>,
        <>Chia vế theo vế: <M t="q^3 = 27" />, nên <M t="q = 3" />.</>,
        <><M t="u_1 = 2" />. Cấp số nhân là <M t="2;\ 6;\ 18;\ 54;\ 162;\ \ldots" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Chứng minh dãy <M t="u_n = 3\cdot 2^n" /> là cấp số nhân.</p>
        <Reveal q="Xem lời giải"><p><M t="\dfrac{u_{n+1}}{u_n} = \dfrac{3\cdot 2^{n+1}}{3\cdot 2^n} = 2" />. Cấp số nhân với <M t="u_1 = 6" />, <M t="q = 2" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Tính <M t="S = 1 + 3 + 9 + \cdots + 3^{9}" />.</p>
        <Reveal q="Xem lời giải"><p>Có 10 số hạng, <M t="u_1 = 1,\ q = 3" />: <M t="S = \dfrac{1 - 3^{10}}{1 - 3} = \dfrac{3^{10} - 1}{2} = 29\,524" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Tìm <M t="x" /> để <M t="x - 1;\ x + 1;\ 3x + 1" /> lập thành cấp số nhân.</p>
        <Reveal q="Xem lời giải"><p><M t="(x + 1)^2 = (x - 1)(3x + 1)" /> cho <M t="x^2 + 2x + 1 = 3x^2 - 2x - 1" />, tức <M t="x^2 - 2x - 1 = 0" />, nên <M t="x = 1 \pm \sqrt2" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: lãi kép', el: <>
      <p>Gửi 100 triệu đồng với lãi kép 7% mỗi năm. Số tiền sau mỗi năm là một cấp số nhân với công bội <M t="q = 1{,}07" />: sau 10 năm có <M t="100\cdot 1{,}07^{10} \approx 196{,}7" /> triệu đồng, gần gấp đôi. Đó là vì sao người ta nói lãi kép là "lãi mẹ đẻ lãi con".</p>
      <Judge items={[
        ['Dãy \\(1;\\ -1;\\ 1;\\ -1;\\ \\ldots\\) là cấp số nhân.', true, 'Công bội \\(q = -1\\).'],
        ['Dãy \\(2;\\ 4;\\ 6;\\ 8\\) là cấp số nhân.', false, '\\(\\tfrac42 \\ne \\tfrac64\\); đây là cấp số cộng.'],
        ['Nếu \\(a;\\ b;\\ c\\) là cấp số nhân thì \\(b^2 = ac\\).', true, 'Tính chất ba số hạng liên tiếp.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Sáu dạng: số hạng thứ n, tổng n số hạng, tìm công bội, số hạng giữa, vị trí số hạng, bài toán tăng trưởng.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-6" next="11-8" items={[
      ['Định nghĩa', <M t="u_{n+1} = u_n\cdot q" />],
      ['Số hạng tổng quát', <M t="u_n = u_1 q^{n-1}" />],
      ['Ba số liên tiếp', <M t="u_k^2 = u_{k-1} u_{k+1}" />],
      ['Tổng', <M t="S_n = \tfrac{u_1(1 - q^n)}{1 - q}\ (q \ne 1)" />],
      ['Nhận biết', <><M t="\tfrac{u_{n+1}}{u_n}" /> là hằng số</>],
      ['Lãi kép', <M t="A(1 + r)^n" />],
    ]} /> },
  ];
  return <Page id="11-7" part={part} parts={parts} lead="Nhân đôi 42 lần, một tờ giấy chạm tới Mặt Trăng. Cấp số nhân mô tả mọi thứ tăng hay giảm theo cùng một tỉ lệ: lãi kép, dân số, thuốc đào thải khỏi cơ thể." />;
}
