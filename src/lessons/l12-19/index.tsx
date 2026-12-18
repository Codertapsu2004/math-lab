import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, type DrillQ } from '../../ui/kit';
import { FactoryLab, TotalLab, TestLab, SpamLab } from './lab';
import { Quiz15 } from './quiz';

const d = (x: number) => String(x).replace('.', '{,}');

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 4);
  const p = rnd(1, 9) / 10, q1 = rnd(1, 9) / 10, q2 = rnd(1, 9) / 10, tot = p * q1 + (1 - p) * q2;
  const head = <><M t={`P(A) = ${d(p)}`} />, <M t={`P(B \\mid A) = ${d(q1)}`} />, <M t={`P(B \\mid \\overline A) = ${d(q2)}`} />.</>;
  if (k === 0) return { q: <>{head} Tính <M t="P(B)" /> (làm tròn đến hàng phần trăm).</>, ans: Math.round(tot * 100) / 100, tol: 0.006, why: <><M t={`${d(p)}\\cdot ${d(q1)} + ${d(Math.round((1 - p) * 10) / 10)}\\cdot ${d(q2)}`} />.</> };
  if (k === 1) return { q: <>{head} Tính <M t="P(A \mid B)" /> (làm tròn đến hàng phần trăm).</>, ans: Math.round(((p * q1) / tot) * 100) / 100, tol: 0.006, why: <>Bayes: <M t="\tfrac{P(A)P(B \mid A)}{P(B)}" />, với <M t={`P(B) \\approx ${d(Math.round(tot * 1000) / 1000)}`} />.</> };
  if (k === 2) {
    const a = rnd(3, 7) * 10, ea = rnd(1, 5), eb = rnd(1, 5);
    const t = (a * ea + (100 - a) * eb) / 100;
    return { q: <>Máy I làm {a}% sản phẩm, tỉ lệ lỗi {ea}%; máy II làm phần còn lại, tỉ lệ lỗi {eb}%. Tỉ lệ sản phẩm lỗi chung là bao nhiêu phần trăm?</>, ans: Math.round(t * 100) / 100, tol: 0.006, why: <><M t={`${d(a / 100)}\\cdot ${ea} + ${d((100 - a) / 100)}\\cdot ${eb}`} /> (đơn vị %).</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<><M t="P(B) = P(A)P(B \mid A) + P(\overline A)P(B \mid \overline A)" />.</>, true, <>Xác suất toàn phần.</>],
    [<>Xét nghiệm có độ chính xác 99% thì người dương tính chắc chắn 99% bị bệnh.</>, false, <>Còn phụ thuộc tỉ lệ mắc bệnh.</>],
    [<><M t="P(A \mid B) = \tfrac{P(A)P(B \mid A)}{P(B)}" />.</>, true, <>Công thức Bayes.</>],
    [<><M t="A" /> và <M t="\overline A" /> tạo thành một hệ đầy đủ.</>, true, <>Xung khắc, hợp là không gian mẫu.</>],
    [<>Bayes cho phép tính <M t="P(B \mid A)" /> mà không cần <M t="P(A)" />.</>, false, <>Cần xác suất ban đầu.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? {s}</>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L12_19({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: bóng đèn hỏng từ đâu?', el: <FactoryLab /> },
    { id: 'khai-niem', t: 'Xác suất toàn phần và Bayes', el: <>
      <Box k="key" t="Công thức xác suất toàn phần"><p><M t="P(B) = P(A)\cdot P(B \mid A) + P(\overline A)\cdot P(B \mid \overline A)" />.</p></Box>
      <Box k="key" t="Công thức Bayes"><p>Với <M t="P(B) > 0" />: <M t="P(A \mid B) = \dfrac{P(A)\cdot P(B \mid A)}{P(B)}" />.</p></Box>
      <Box k="note" t="Ý nghĩa"><p><M t="P(A)" /> là niềm tin ban đầu. Khi quan sát thấy <M t="B" />, Bayes cập nhật thành <M t="P(A \mid B)" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: sơ đồ cây', el: <>
      <ol className="todo"><li>Đặt <M t="P(A)" /> và hai xác suất có điều kiện.</li><li>Ở thẻ thứ nhất, cộng hai nhánh tô màu được <M t="P(B)" />.</li><li>Ở thẻ thứ hai, chia nhánh qua <M t="A" /> cho tổng được <M t="P(A \mid B)" />.</li></ol>
      <TotalLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: dương tính có chắc là bệnh?', el: <>
      <TestLab />
      <Reveal q="Kết luận"><p>Khi bệnh hiếm, số người khỏe rất lớn nên dù tỉ lệ dương tính giả nhỏ, số ca báo nhầm vẫn có thể nhiều hơn số ca thật. Vì vậy bác sĩ thường cho xét nghiệm lại lần hai.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Các bước giải', el: <>
      <Box k="note" t="Ba bước"><p>Gọi tên biến cố và hệ đầy đủ <M t="A, \overline A" />. Ghi các xác suất lên sơ đồ cây. Tính <M t="P(B)" /> bằng xác suất toàn phần, rồi dùng Bayes nếu cần.</p></Box>
      <Stepper title={<>Tỉ lệ mắc bệnh 1%, độ nhạy 0,9, dương tính giả 0,05. Tính <M t="P(\text{bệnh} \mid +)" />.</>} steps={[
        <><M t="P(+) = 0{,}01\cdot 0{,}9 + 0{,}99\cdot 0{,}05 = 0{,}0585" />.</>,
        <><M t="P(\text{bệnh} \mid +) = \tfrac{0{,}009}{0{,}0585}" />.</>,
        <>Khoảng <M t="0{,}154" />, chỉ hơn 15%.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Hộp I có 3 đỏ, 2 xanh; hộp II có 1 đỏ, 4 xanh. Chọn ngẫu nhiên một hộp rồi lấy một bi. Tính xác suất được bi đỏ.</p>
        <Reveal q="Xem lời giải"><p><M t="\tfrac12\cdot\tfrac35 + \tfrac12\cdot\tfrac15 = \tfrac25" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Ở ví dụ 1, biết bi lấy ra màu đỏ. Tính xác suất bi đó từ hộp I.</p>
        <Reveal q="Xem lời giải"><p><M t="\tfrac{0{,}3}{0{,}4} = \tfrac34" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: bộ lọc thư rác', el: <>
      <SpamLab />
      <Judge items={[
        ['Bộ lọc thư rác dựa trên công thức Bayes.', true, 'Cập nhật từ tỉ lệ ban đầu theo từ xuất hiện.'],
        ['Một từ hay gặp trong thư thường làm giảm xác suất là thư rác.', true, 'Mẫu số tăng.'],
        ['Tỉ lệ thư rác ban đầu không ảnh hưởng tới kết luận.', false, 'Đó là P(A) trong Bayes.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Bốn dạng: xác suất toàn phần, Bayes, bài toán hai máy, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-18" items={[
      ['Toàn phần', <M t="P(B) = P(A)P(B \mid A) + P(\overline A)P(B \mid \overline A)" />],
      ['Bayes', <M t="P(A \mid B) = \tfrac{P(A)P(B \mid A)}{P(B)}" />],
      ['Sơ đồ cây', <>Nhân dọc nhánh, cộng các nhánh</>],
      ['Tỉ lệ nền', <>Bệnh hiếm thì dương tính dễ là báo nhầm</>],
    ]} /> },
  ];
  return <Page id="12-19" part={part} parts={parts} lead="Từ một kết quả quan sát được, ta suy ngược về nguyên nhân. Đó là cách bác sĩ đọc kết quả xét nghiệm và cách hộp thư lọc thư rác." />;
}
