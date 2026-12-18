import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, type DrillQ } from '../../ui/kit';
import { Birthday, UrnLab } from './lab';
import { C, A, fact } from '../l10-24/lab';
import { fr, fopts } from '../../ui/Prob';
import { Quiz15 } from './quiz';

function gen(): DrillQ {
  const k = rnd(0, 4);
  if (k === 0) {
    const m = rnd(4, 8), f = rnd(3, 7), n = 3, g = rnd(1, 2), T = C(m + f, n), F = C(f, g) * C(m, n - g);
    const [opts, ans] = fopts([F, T], [[C(f, g), T], [g, n], [F, A(m + f, n)], [C(m, n - g), T]]);
    return { q: <>Nhóm có {m} nam và {f} nữ. Chọn ngẫu nhiên 3 người. Xác suất để có đúng {g} nữ là</>, opts, ans, why: <><M t={`\\frac{C_{${f}}^{${g}}\\cdot C_{${m}}^{${n - g}}}{C_{${m + f}}^{3}} = \\frac{${F}}{${T}} = ${fr(F, T)}`} />.</> };
  }
  if (k === 1) {
    const m = rnd(4, 8), f = rnd(2, 6), n = 3, T = C(m + f, n), none = C(m, n);
    const [opts, ans] = fopts([T - none, T], [[none, T], [f, m + f], [T - C(f, n), T], [C(f, 1) * C(m, 2), T]]);
    return { q: <>Nhóm có {m} nam và {f} nữ. Chọn ngẫu nhiên 3 người. Xác suất để có <b>ít nhất</b> một nữ là</>, opts, ans, why: <>Biến cố đối "toàn nam": <M t={`\\frac{C_{${m}}^3}{C_{${m + f}}^3} = ${fr(none, T)}`} />. Vậy <M t={`P = 1 - ${fr(none, T)} = ${fr(T - none, T)}`} />.</> };
  }
  if (k === 2) {
    const n = rnd(4, 8);
    const [opts, ans] = fopts([2, n], [[1, n], [2, n - 1], [1, n - 1], [2 * fact(n - 1), fact(n) * 2]]);
    return { q: <>Xếp ngẫu nhiên {n} bạn, trong đó có An và Bình, vào một hàng {n} ghế. Xác suất An và Bình ngồi cạnh nhau là</>, opts, ans, why: <><M t={`\\frac{2\\cdot ${n - 1}!}{${n}!} = \\frac{2}{${n}}`} /> (buộc hai bạn thành một khối, khối có 2 cách đổi chỗ).</> };
  }
  if (k === 3) {
    const d = pickOne([1, 2, 3, 4, 5, 6]);
    const [opts, ans] = fopts([11, 36], [[1, 6], [1, 3], [12, 36], [10, 36]]);
    return { q: <>Gieo hai con xúc xắc. Xác suất có ít nhất một mặt {d} chấm là</>, opts, ans, why: <>Biến cố đối: cả hai mặt khác {d}, có <M t="5\cdot 5 = 25" /> kết quả. <M t="P = 1 - \tfrac{25}{36} = \tfrac{11}{36}" />.</> };
  }
  const n = rnd(3, 5);
  const [opts, ans] = fopts([1, fact(n)], [[1, n], [n - 1, fact(n)], [1, 2 ** n], [2, fact(n)]]);
  return { q: <>Xếp ngẫu nhiên {n} cuốn sách khác nhau thành một hàng. Xác suất chúng nằm đúng theo thứ tự tập 1, tập 2, ..., tập {n} từ trái sang phải là</>, opts, ans, why: <>Chỉ 1 cách đúng trong <M t={`${n}! = ${fact(n)}`} /> cách xếp: <M t={`P = \\frac{1}{${fact(n)}}`} />.</> };
}

export default function L10_27({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: nghịch lí ngày sinh', el: <Birthday /> },
    { id: 'khai-niem', t: 'Công cụ để đếm n(Ω) và n(A)', el: <>
      <p>Bài trước bạn đếm bằng cách liệt kê. Khi không gian mẫu lớn, ta đếm bằng quy tắc cộng, quy tắc nhân, hoán vị, chỉnh hợp, tổ hợp.</p>
      <Box k="key" t="Chọn công cụ theo cách lấy">
        <ul>
          <li>Lấy <b>đồng thời</b> <M t="k" /> phần tử (không thứ tự): <M t="n(\Omega) = C_n^k" />.</li>
          <li>Lấy <b>lần lượt không hoàn lại</b> (có thứ tự): <M t="n(\Omega) = A_n^k" />.</li>
          <li>Lấy <b>lần lượt có hoàn lại</b>: <M t="n(\Omega) = n^k" />.</li>
          <li>Sắp xếp cả <M t="n" /> phần tử: <M t="n(\Omega) = n!" />.</li>
        </ul>
      </Box>
      <Box k="key" t="Hai kĩ thuật">
        <p><b>Chia trường hợp</b>: <M t="A" /> gồm các trường hợp rời nhau thì cộng số kết quả. <b>Biến cố đối</b>: với "ít nhất một", tính <M t="P(A) = 1 - P(\overline A)" />.</p>
      </Box>
      <p>Tử số và mẫu số phải đếm <b>cùng một cách</b>: cùng có thứ tự hoặc cùng không thứ tự.</p>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: hộp bi', el: <>
      <ol className="todo"><li>Chọn số bi đỏ, bi xanh, số bi lấy ra và số bi đỏ mong muốn.</li><li>Đọc xác suất tính bằng tổ hợp.</li><li>Bấm "Bốc thử 1000 lần" vài lần và so tần suất với xác suất.</li></ol>
      <UrnLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: tổng các khả năng', el: <>
      <p>Giữ nguyên số bi, lần lượt chọn "đúng 0 bi đỏ", "đúng 1 bi đỏ", ... tới hết và cộng các xác suất.</p>
      <Reveal q="Kết luận">
        <ul>
          <li>Các xác suất cộng lại đúng bằng 1, vì các trường hợp rời nhau và phủ kín không gian mẫu.</li>
          <li>Vì vậy "ít nhất 1 bi đỏ" bằng 1 trừ "0 bi đỏ", nhanh hơn cộng nhiều trường hợp.</li>
          <li>Kết quả thí nghiệm dao động quanh con số tính được, càng nhiều lần càng sát.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Quy trình giải', el: <>
      <Stepper title={<>Hộp có 5 bi đỏ, 4 bi xanh. Lấy đồng thời 3 bi. Tính xác suất được ít nhất 2 bi đỏ.</>} steps={[
        <><M t="n(\Omega) = C_9^3 = 84" />.</>,
        <>Chia trường hợp: đúng 2 đỏ <M t="C_5^2 C_4^1 = 40" />; đúng 3 đỏ <M t="C_5^3 = 10" />.</>,
        <><M t="n(A) = 50" />, <M t="P = \tfrac{50}{84} = \tfrac{25}{42}" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Một đề trắc nghiệm có 10 câu, mỗi câu 4 phương án và 1 đáp án đúng. Bạn đánh ngẫu nhiên cả 10 câu. Tính xác suất đúng tất cả.</p>
        <Reveal q="Xem lời giải"><p><M t="n(\Omega) = 4^{10}" />, chỉ một cách đúng hết: <M t="P = \tfrac{1}{4^{10}} = \tfrac{1}{1\,048\,576}" />. Gần như không thể.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Rút ngẫu nhiên 2 lá từ bộ bài 52 lá. Tính xác suất được 2 lá Át.</p>
        <Reveal q="Xem lời giải"><p><M t="P = \dfrac{C_4^2}{C_{52}^2} = \dfrac{6}{1326} = \dfrac{1}{221}" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: xổ số và đánh lụi', el: <>
      <p>Vé 6/45 trúng độc đắc với xác suất <M t="\tfrac{1}{C_{45}^6} \approx 1{,}2\cdot 10^{-7}" />, nhỏ hơn nhiều so với khả năng bị sét đánh trong đời. Xác suất giúp bạn nhìn thẳng vào những con số đó trước khi bỏ tiền.</p>
      <Judge items={[
        ['Lấy lần lượt không hoàn lại 2 bi từ 10 bi, số kết quả là \\(A_{10}^2\\).', true, 'Có thứ tự, không lặp.'],
        ['Xác suất có ít nhất một mặt 6 khi gieo hai xúc xắc là \\(\\tfrac{2}{6}\\).', false, 'Bằng \\(1 - \\tfrac{25}{36} = \\tfrac{11}{36}\\).'],
        ['Tử số đếm không thứ tự thì mẫu số cũng phải đếm không thứ tự.', true, 'Hai cách đếm phải nhất quán.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Năm dạng: chọn nhóm có đúng bao nhiêu nữ, ít nhất một nữ, ngồi cạnh nhau, ít nhất một mặt, sắp đúng thứ tự.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-26" next="11-1" items={[
      ['Lấy đồng thời', <M t="C_n^k" />],
      ['Lần lượt, không hoàn lại', <M t="A_n^k" />],
      ['Lần lượt, có hoàn lại', <M t="n^k" />],
      ['Ít nhất một', <M t="1 - P(\overline A)" />],
      ['Nhất quán', <>tử và mẫu cùng cách đếm</>],
    ]} /> },
  ];
  return <Page id="10-27" part={part} parts={parts} lead="Khi không gian mẫu có hàng triệu kết quả, ta không liệt kê nữa mà đếm bằng tổ hợp. Bài này luyện cách chọn đúng công cụ đếm cho cả tử và mẫu." />;
}
