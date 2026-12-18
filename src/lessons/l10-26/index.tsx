import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, type DrillQ } from '../../ui/kit';
import { DiceSim, SpaceLab } from './lab';
import { C } from '../l10-24/lab';
import { fr, fopts } from '../../ui/Prob';
import { Quiz15 } from './quiz';

function gen(): DrillQ {
  const k = rnd(0, 4);
  if (k === 0) {
    const n = pickOne([2, 3, 4]), h = rnd(0, n), N = 2 ** n, w = C(n, h);
    const [opts, ans] = fopts([w, N], [[1, N], [h, n], [w, 2 * n], [n - h, N]]);
    return { q: <>Tung một đồng xu cân đối {n} lần. Xác suất để có đúng {h} lần xuất hiện mặt sấp là</>, opts, ans, why: <><M t={`n(\\Omega) = 2^{${n}} = ${N}`} />, số kết quả có đúng {h} mặt sấp là <M t={`C_{${n}}^{${h}} = ${w}`} />. <M t={`P = ${fr(w, N)}`} />.</> };
  }
  if (k === 1) {
    const [t, m] = pickOne<[string, number]>([['một số nguyên tố', 3], ['một số chẵn', 3], ['một số chia hết cho 3', 2], ['một số lớn hơn 4', 2], ['một số không nhỏ hơn 2', 5], ['một số là ước của 6', 4]]);
    const [opts, ans] = fopts([m, 6], [[m, 5], [6 - m, 6], [1, 6], [m + 1, 6]]);
    return { q: <>Gieo một con xúc xắc cân đối. Xác suất để mặt xuất hiện là {t} bằng</>, opts, ans, why: <>Có {m} kết quả thuận lợi trong 6 kết quả: <M t={`P = ${fr(m, 6)}`} />.</> };
  }
  if (k === 2) {
    const s = rnd(2, 12), w = 6 - Math.abs(s - 7);
    const [opts, ans] = fopts([w, 36], [[w, 11], [1, 11], [w + 1, 36], [s, 36]]);
    return { q: <>Gieo hai con xúc xắc cân đối. Xác suất để tổng số chấm bằng {s} là</>, opts, ans, why: <>Có {w} cặp <M t="(a;\,b)" /> có tổng {s} trong 36 cặp: <M t={`P = ${fr(w, 36)}`} />.</> };
  }
  if (k === 3) {
    const a = rnd(3, 7), b = rnd(2, 6), T = C(a + b, 2), w = C(a, 2);
    const [opts, ans] = fopts([w, T], [[a, a + b], [a * a, (a + b) ** 2], [C(b, 2), T], [a * b, T]]);
    return { q: <>Hộp có {a} bi đỏ và {b} bi xanh. Lấy ngẫu nhiên đồng thời 2 bi. Xác suất để cả hai bi đều đỏ là</>, opts, ans, why: <><M t={`n(\\Omega) = C_{${a + b}}^2 = ${T}`} />, <M t={`n(A) = C_{${a}}^2 = ${w}`} />, <M t={`P = ${fr(w, T)}`} />.</> };
  }
  const d = pickOne([5, 8, 10, 12, 20]), m = rnd(1, d - 1);
  const [opts, ans] = fopts([d - m, d], [[m, d], [1, d], [d - m + 1, d], [m, d + m]]);
  return { q: <>Biết <M t={`P(A) = ${fr(m, d)}`} />. Khi đó <M t="P(\overline{A})" /> bằng</>, opts, ans, why: <><M t={`P(\\overline A) = 1 - P(A) = 1 - ${fr(m, d)} = ${fr(d - m, d)}`} />.</> };
}

export default function L10_26({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: tổng nào hay ra nhất?', el: <DiceSim /> },
    { id: 'khai-niem', t: 'Không gian mẫu, biến cố, xác suất', el: <>
      <Box k="key" t="Phép thử, không gian mẫu, biến cố">
        <p><b>Phép thử ngẫu nhiên</b> là việc làm mà ta không đoán trước được kết quả, dù biết tập hợp các kết quả có thể. Tập hợp đó là <b>không gian mẫu</b> <M t="\Omega" />. Mỗi tập con <M t="A \subset \Omega" /> là một <b>biến cố</b>; kết quả thuộc <M t="A" /> gọi là kết quả thuận lợi cho <M t="A" />.</p>
        <p>Biến cố đối <M t="\overline A = \Omega \setminus A" /> xảy ra khi và chỉ khi <M t="A" /> không xảy ra.</p>
      </Box>
      <Box k="key" t="Định nghĩa cổ điển của xác suất">
        <p>Nếu các kết quả trong <M t="\Omega" /> đồng khả năng thì</p>
        <MB t="P(A) = \frac{n(A)}{n(\Omega)},\qquad 0 \le P(A) \le 1,\quad P(\Omega) = 1,\quad P(\varnothing) = 0,\quad P(\overline A) = 1 - P(A)." />
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: tô màu không gian mẫu', el: <>
      <ol className="todo"><li>Chọn một biến cố có sẵn và đếm số ô được tô.</li><li>Bật "biến cố đối": hai số đếm cộng lại bằng bao nhiêu?</li><li>Bấm vào các ô để tự tạo một biến cố có xác suất đúng bằng <M t="\tfrac14" />.</li></ol>
      <SpaceLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: tần suất và xác suất', el: <>
      <p>Quay lại phần khởi động: tung 1000 lần vài lượt và so cột tổng 7 với vạch lí thuyết.</p>
      <Reveal q="Kết luận">
        <ul>
          <li>Xác suất là con số tính trước, không cần thí nghiệm, khi các kết quả đồng khả năng.</li>
          <li>Tần suất thực nghiệm dao động, nhưng khi số lần thử lớn nó tiến gần xác suất.</li>
          <li>Phải chọn không gian mẫu đồng khả năng. Các tổng 2, 3, ..., 12 không đồng khả năng, còn 36 cặp <M t="(a;\,b)" /> thì đồng khả năng.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách tính xác suất cổ điển', el: <>
      <Box k="note" t="Ba bước"><p>Mô tả và đếm <M t="n(\Omega)" />, đếm <M t="n(A)" /> (liệt kê, quy tắc đếm hoặc tổ hợp), rồi chia. Nếu <M t="A" /> khó đếm mà <M t="\overline A" /> dễ đếm, tính <M t="1 - P(\overline A)" />.</p></Box>
      <Stepper title={<>Tung một đồng xu 3 lần. Tính xác suất có ít nhất một lần ngửa.</>} steps={[
        <><M t="n(\Omega) = 2^3 = 8" />.</>,
        <>Biến cố đối "không lần nào ngửa" chỉ có một kết quả SSS.</>,
        <><M t="P = 1 - \tfrac18 = \tfrac78" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Chọn ngẫu nhiên một số nguyên dương không vượt quá 30. Tính xác suất số đó chia hết cho 3 hoặc cho 5.</p>
        <Reveal q="Xem lời giải"><p>Chia hết cho 3: 10 số; cho 5: 6 số; cho cả hai (cho 15): 2 số. <M t="n(A) = 10 + 6 - 2 = 14" />, <M t="P = \tfrac{14}{30} = \tfrac{7}{15}" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Lớp có 20 nam, 15 nữ. Chọn ngẫu nhiên 3 bạn. Tính xác suất có đúng 2 nữ.</p>
        <Reveal q="Xem lời giải"><p><M t="P = \dfrac{C_{15}^2 C_{20}^1}{C_{35}^3} = \dfrac{105\cdot 20}{6545} = \dfrac{60}{187} \approx 0{,}32" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: trò chơi công bằng', el: <>
      <p>Một trò chơi là công bằng khi hai bên có cùng xác suất thắng. Ví dụ: tung hai xúc xắc, bạn thắng khi tổng là 6, 7 hoặc 8 (16 cách), người kia thắng trong các trường hợp còn lại (20 cách). Trò này không công bằng, bạn chỉ thắng với xác suất <M t="\tfrac{16}{36} = \tfrac49" />.</p>
      <Judge items={[
        ['Gieo một xúc xắc, xác suất ra mặt 7 bằng 0.', true, 'Không có kết quả thuận lợi: biến cố không thể.'],
        ['Khi tung hai xúc xắc, tổng 2 và tổng 7 có cùng xác suất.', false, 'Tổng 2 có 1 cách, tổng 7 có 6 cách.'],
        ['\\(P(A) + P(\\overline A) = 1\\).', true, 'Hai biến cố đối chia đôi không gian mẫu.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Năm dạng: đồng xu, một xúc xắc, hai xúc xắc, lấy bi, biến cố đối.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-25" next="10-27" items={[
      ['Không gian mẫu', <><M t="\Omega" />: mọi kết quả có thể</>],
      ['Biến cố', <>tập con <M t="A \subset \Omega" /></>],
      ['Xác suất', <M t="P(A) = \tfrac{n(A)}{n(\Omega)}" />],
      ['Biến cố đối', <M t="P(\overline A) = 1 - P(A)" />],
      ['Điều kiện', <>các kết quả đồng khả năng</>],
    ]} /> },
  ];
  return <Page id="10-26" part={part} parts={parts} lead="Không ai đoán trước được xúc xắc ra mặt nào, nhưng ta tính được khả năng của mỗi kết quả. Chỉ cần đếm đúng hai con số." />;
}
