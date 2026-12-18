import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, type DrillQ } from '../../ui/kit';
import { Roads, TreeLab } from './lab';
import { Quiz15 } from './quiz';

function gen(): DrillQ {
  const k = rnd(0, 4);
  if (k === 0) {
    const a = rnd(3, 9), b = rnd(3, 9), c = rnd(2, 6);
    return { q: <>Thư viện lớp có {a} cuốn truyện tranh, {b} cuốn tiểu thuyết và {c} cuốn sách khoa học, các cuốn đều khác nhau. Bạn mượn <b>một</b> cuốn. Có bao nhiêu cách chọn?</>, ans: a + b + c, tol: 1e-9, why: <>Chọn một cuốn thuộc một trong ba loại, các loại không trùng nhau: quy tắc cộng <M t={`${a} + ${b} + ${c} = ${a + b + c}`} />.</> };
  }
  if (k === 1) {
    const a = rnd(2, 6), b = rnd(2, 5), c = rnd(2, 4);
    return { q: <>Bạn có {a} áo, {b} quần và {c} đôi giày. Một bộ trang phục gồm một áo, một quần và một đôi giày. Có bao nhiêu bộ khác nhau?</>, ans: a * b * c, tol: 1e-9, why: <>Chọn lần lượt ba bước: quy tắc nhân <M t={`${a}\\cdot ${b}\\cdot ${c} = ${a * b * c}`} />.</> };
  }
  if (k === 2) {
    const n = rnd(4, 8), ds = Array.from({ length: n }, (_, i) => i + 1).join(', ');
    return { q: <>Từ các chữ số {ds} lập được bao nhiêu số có ba chữ số <b>khác nhau</b>?</>, ans: n * (n - 1) * (n - 2), tol: 1e-9, why: <>Hàng trăm có {n} cách, hàng chục còn {n - 1}, hàng đơn vị còn {n - 2}: <M t={`${n}\\cdot ${n - 1}\\cdot ${n - 2} = ${n * (n - 1) * (n - 2)}`} />.</> };
  }
  if (k === 3) {
    const n = pickOne([5, 6, 7, 8, 9]), ev = Math.floor(n / 2);
    const ds = Array.from({ length: n }, (_, i) => i + 1).join(', ');
    return { q: <>Từ các chữ số {ds} lập được bao nhiêu số <b>chẵn</b> có ba chữ số (các chữ số có thể lặp lại)?</>, ans: ev * n * n, tol: 1e-9, why: <>Làm bước khó trước: hàng đơn vị chẵn có {ev} cách; hàng trăm và hàng chục mỗi hàng {n} cách: <M t={`${ev}\\cdot ${n}\\cdot ${n} = ${ev * n * n}`} />.</> };
  }
  const a = rnd(2, 4), b = rnd(2, 4), c = rnd(1, 3);
  return { q: <>Từ A tới B có {a} con đường, từ B tới C có {b} con đường, ngoài ra từ A tới C còn {c} đường đi thẳng không qua B. Có bao nhiêu cách đi từ A tới C?</>, ans: a * b + c, tol: 1e-9, why: <>Qua B: <M t={`${a}\\cdot ${b} = ${a * b}`} /> cách (nhân); đi thẳng: {c} cách; cộng lại được <M t={`${a * b + c}`} />.</> };
}

export default function L10_23({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: có bao nhiêu đường tới trường?', el: <Roads /> },
    { id: 'khai-niem', t: 'Quy tắc cộng và quy tắc nhân', el: <>
      <Box k="key" t="Quy tắc cộng">
        <p>Một công việc được hoàn thành bởi <b>một trong hai</b> phương án. Phương án thứ nhất có <M t="m" /> cách, phương án thứ hai có <M t="n" /> cách, không cách nào trùng nhau. Khi đó công việc có <M t="m + n" /> cách thực hiện.</p>
      </Box>
      <Box k="key" t="Quy tắc nhân">
        <p>Một công việc được hoàn thành qua <b>hai công đoạn liên tiếp</b>. Công đoạn thứ nhất có <M t="m" /> cách, ứng với mỗi cách đó công đoạn thứ hai có <M t="n" /> cách. Khi đó công việc có <M t="m \cdot n" /> cách thực hiện.</p>
      </Box>
      <p>Cả hai quy tắc mở rộng được cho nhiều phương án hoặc nhiều công đoạn. Mẹo nhớ: <b>"hoặc"</b> thì cộng, <b>"và rồi"</b> thì nhân.</p>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: sơ đồ cây chọn thực đơn', el: <>
      <ol className="todo"><li>Chỉnh số món ở mỗi bước và xem cây mọc thêm nhánh.</li><li>Đếm số lá ở cột cuối, so với tích các số đã chọn.</li><li>Tắt bước tráng miệng: số thực đơn giảm đi mấy lần?</li></ol>
      <TreeLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: khi nào cộng, khi nào nhân?', el: <>
      <p>Hãy tự hỏi: để hoàn thành việc, tôi phải làm <b>một</b> việc trong số nhiều lựa chọn, hay phải làm <b>lần lượt</b> nhiều bước?</p>
      <Reveal q="Kết luận">
        <ul>
          <li>Chọn một món trong thực đơn gồm cơm hoặc phở: cộng. Chọn món chính rồi chọn đồ uống: nhân.</li>
          <li>Với quy tắc cộng, các phương án không được trùng nhau. Nếu trùng, phải trừ phần đếm hai lần.</li>
          <li>Với quy tắc nhân, số cách ở bước sau không phụ thuộc lựa chọn cụ thể ở bước trước, chỉ cần cùng một số lượng.</li>
          <li>Có điều kiện ràng buộc (chữ số khác 0, số chẵn) thì xếp bước bị ràng buộc lên đầu.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm bài toán đếm số', el: <>
      <Box k="note" t="Ba bước"><p>Chia việc thành các bước (thường là từng chữ số), làm bước có điều kiện trước, đếm số cách của mỗi bước rồi nhân. Nếu có nhiều trường hợp rời nhau thì đếm từng trường hợp rồi cộng.</p></Box>
      <Stepper title={<>Từ các chữ số 0, 1, 2, 3, 4, 5 lập được bao nhiêu số có ba chữ số khác nhau?</>} steps={[
        <>Hàng trăm khác 0: có 5 cách.</>,
        <>Hàng chục khác hàng trăm (được dùng 0): còn 5 cách.</>,
        <>Hàng đơn vị khác hai chữ số trước: còn 4 cách.</>,
        <>Quy tắc nhân: <M t="5 \cdot 5 \cdot 4 = 100" /> số.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Từ 0, 1, 2, 3, 4, 5 lập được bao nhiêu số chẵn có ba chữ số khác nhau?</p>
        <Reveal q="Xem lời giải"><p>Hàng đơn vị là 0: <M t="5 \cdot 4 = 20" /> số. Hàng đơn vị là 2 hoặc 4 (2 cách): hàng trăm khác 0 và khác chữ số cuối có 4 cách, hàng chục còn 4 cách, được <M t="2 \cdot 4 \cdot 4 = 32" />. Tổng <M t="20 + 32 = 52" /> số.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Số <M t="360 = 2^3 \cdot 3^2 \cdot 5" /> có bao nhiêu ước nguyên dương?</p>
        <Reveal q="Xem lời giải"><p>Mỗi ước có dạng <M t="2^i 3^j 5^k" /> với <M t="i" /> có 4 cách, <M t="j" /> có 3 cách, <M t="k" /> có 2 cách: <M t="4 \cdot 3 \cdot 2 = 24" /> ước.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: mật khẩu và biển số xe', el: <>
      <p>Mã PIN 6 chữ số có <M t="10^6" /> = một triệu khả năng. Mật khẩu 8 kí tự gồm chữ thường, chữ hoa và chữ số có <M t="62^8 \approx 2{,}2\cdot 10^{14}" /> khả năng. Đó là lí do mật khẩu dài và đa dạng kí tự khó dò hơn rất nhiều.</p>
      <Judge items={[
        ['Có 3 áo và 4 quần thì có 7 bộ trang phục áo và quần.', false, 'Chọn áo rồi chọn quần: \\(3 \\cdot 4 = 12\\) bộ.'],
        ['Chọn một bạn làm lớp trưởng từ 20 nam hoặc 15 nữ có 35 cách.', true, 'Chọn một người trong hai nhóm rời nhau: cộng.'],
        ['Mã khóa 3 chữ số (mỗi chữ số từ 0 đến 9) có 1000 khả năng.', true, '\\(10^3 = 1000\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Năm dạng: cộng, nhân, số có chữ số khác nhau, số chẵn, kết hợp cộng và nhân.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-22" next="10-24" items={[
      ['Quy tắc cộng', <>làm một trong các phương án: <M t="m + n" /></>],
      ['Quy tắc nhân', <>làm lần lượt các công đoạn: <M t="m \cdot n" /></>],
      ['Sơ đồ cây', <>số lá bằng tích số nhánh</>],
      ['Mẹo', <>làm bước có điều kiện trước</>],
      ['Chia trường hợp', <>đếm từng trường hợp rồi cộng</>],
    ]} /> },
  ];
  return <Page id="10-23" part={part} parts={parts} lead="Đếm không cần liệt kê. Chỉ hai quy tắc, cộng và nhân, giúp bạn đếm hàng nghìn khả năng trong vài dòng." />;
}
