import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, mix, type DrillQ } from '../../ui/kit';
import { CanLab, GuardLab, ProfitLab } from './lab';
import { Quiz15 } from './quiz';

const opt = (t: string) => <M t={t} />;

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  if (k === 0) {
    const c = pickOne([5, 10, 15, 20]), b = pickOne([100, 120, 140, 160]), best = (b / 2 + c) / 2;
    if (best % 1) return gen();
    return { q: <>Giá vốn mỗi sản phẩm <M t={`${c}`} /> nghìn đồng. Bán giá <M t="x" /> nghìn thì bán được <M t={`${b} - 2x`} /> sản phẩm. Giá bán cho lợi nhuận lớn nhất là bao nhiêu nghìn?</>, ans: best,
      why: <><M t={`P(x) = (x - ${c})(${b} - 2x)`} />, <M t={`P'(x) = ${b + 2 * c} - 4x = 0`} /> tại <M t={`x = ${best}`} />.</> };
  }
  if (k === 1) {
    const L = pickOne([40, 60, 80, 100]);
    return { q: <>Có <M t={`${L}`} /> m lưới rào mảnh vườn hình chữ nhật sát tường (cạnh sát tường không rào). Diện tích lớn nhất là bao nhiêu m²?</>, ans: (L * L) / 8,
      why: <>Cạnh vuông góc tường <M t="x" />, cạnh song song <M t={`${L} - 2x`} />. <M t={`S = x(${L} - 2x)`} /> lớn nhất tại <M t={`x = ${L / 4}`} />, <M t={`S = ${(L * L) / 8}`} />.</> };
  }
  if (k === 2) {
    const a = pickOne([6, 12, 18]), x = a / 6, V = x * (a - 2 * x) ** 2;
    return { q: <>Từ tấm bìa vuông cạnh <M t={`${a}`} /> cm, cắt bốn góc hình vuông cạnh <M t="x" /> rồi gấp thành hộp không nắp. Thể tích lớn nhất là bao nhiêu cm³?</>, ans: V,
      why: <><M t={`V = x(${a} - 2x)^2`} />, <M t="V' = 0" /> tại <M t={`x = \\tfrac{${a}}{6} = ${x}`} />, <M t={`V = ${V}`} />.</> };
  }
  if (k === 3) {
    const p = rnd(1, 3), q = rnd(2, 6), t0 = rnd(1, 4);
    return { q: <>Một vật chuyển động với <M t={`s(t) = ${p === 1 ? '' : p}t^3 - ${q}t^2 + 10t`} /> (m, s). Vận tốc tại <M t={`t = ${t0}`} /> s là bao nhiêu m/s?</>, ans: 3 * p * t0 * t0 - 2 * q * t0 + 10,
      why: <><M t={`v = s' = ${3 * p}t^2 - ${2 * q}t + 10`} />.</> };
  }
  const [opts, ai] = mix(['2r', 'r', '4r', '\\tfrac r2']);
  return { q: <>Lon hình trụ có thể tích cho trước, tốn ít vật liệu nhất khi chiều cao <M t="h" /> bằng</>, opts: opts.map(opt), ans: ai,
    why: <><M t="S = 2\pi r^2 + \tfrac{2V}{r}" />, <M t="S' = 0" /> cho <M t="V = 2\pi r^3" />, mà <M t="V = \pi r^2 h" /> nên <M t="h = 2r" />.</> };
}

export default function L12_5({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: lon nước tiết kiệm', el: <CanLab /> },
    { id: 'khai-niem', t: 'Đạo hàm trong thực tiễn', el: <>
      <Box k="key" t="Tốc độ thay đổi"><p>Nếu đại lượng <M t="y = f(x)" /> phụ thuộc <M t="x" />, thì <M t="f'(x_0)" /> là tốc độ thay đổi tức thời của <M t="y" /> theo <M t="x" /> tại <M t="x_0" />: vận tốc, gia tốc, tốc độ tăng dân số, chi phí biên trong kinh tế.</p></Box>
      <Box k="key" t="Bài toán tối ưu"><p>Tìm giá trị lớn nhất, nhỏ nhất của một đại lượng (diện tích, chi phí, thời gian, lợi nhuận) bằng cách viết nó thành hàm một biến rồi khảo sát trên miền thực tế.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: đường cứu hộ nhanh nhất', el: <>
      <ol className="todo"><li>Kéo điểm <M t="P" /> dọc mép nước.</li><li>Đoạn cam là chạy trên cát, nét đứt xanh là bơi.</li><li>Tìm điểm thấp nhất của đồ thị thời gian bên phải.</li></ol>
      <GuardLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: doanh thu và lợi nhuận', el: <>
      <ProfitLab />
      <Reveal q="Kết luận"><p>Đặt đúng hàm mục tiêu rất quan trọng: tối đa doanh thu cho giá 25, tối đa lợi nhuận cho giá 30. Tại giá tối ưu, doanh thu biên bằng chi phí biên.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Bốn bước giải bài toán tối ưu', el: <>
      <Box k="note" t="Quy trình"><p>1. Chọn ẩn <M t="x" />, ghi điều kiện thực tế. 2. Viết đại lượng cần tối ưu thành hàm <M t="f(x)" />. 3. Tìm GTLN hoặc GTNN của <M t="f" /> trên miền đó. 4. Trả lời bằng ngôn ngữ bài toán, kèm đơn vị.</p></Box>
      <Stepper title={<>Rào 100 m lưới quanh mảnh đất chữ nhật chia đôi bằng một hàng rào song song cạnh rộng. Diện tích lớn nhất?</>} steps={[
        <>Cạnh rộng <M t="x" /> (ba hàng rào), cạnh dài <M t="y" />: <M t="3x + 2y = 100" />, <M t="0 < x < \tfrac{100}3" />.</>,
        <><M t="S = xy = x \cdot \tfrac{100 - 3x}{2} = 50x - \tfrac32x^2" />.</>,
        <><M t="S' = 50 - 3x = 0" /> tại <M t="x = \tfrac{50}3" />, <M t="S' " /> đổi dấu + sang −.</>,
        <>Diện tích lớn nhất <M t="\tfrac{1250}3 \approx 416{,}7" /> m², với cạnh rộng khoảng 16,7 m, cạnh dài 25 m.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Số dân một thị trấn sau <M t="t" /> năm là <M t="N(t) = \tfrac{26t + 10}{t + 5}" /> (nghìn người). Tốc độ tăng dân số vào năm thứ 5?</p>
        <Reveal q="Xem lời giải"><p><M t="N'(t) = \tfrac{120}{(t+5)^2}" />, <M t="N'(5) = 1{,}2" /> nghìn người mỗi năm. Tốc độ này giảm dần theo thời gian.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Chi phí sản xuất <M t="x" /> sản phẩm là <M t="C(x) = x^2 + 20x + 400" /> (nghìn đồng). Sản xuất bao nhiêu sản phẩm thì chi phí trung bình mỗi sản phẩm thấp nhất?</p>
        <Reveal q="Xem lời giải"><p><M t="\bar C(x) = x + 20 + \tfrac{400}x" />, nhỏ nhất khi <M t="x = 20" />, bằng 60 nghìn mỗi sản phẩm.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: ánh sáng đi đường nhanh nhất', el: <>
      <p>Bài toán cứu hộ chính là cách ánh sáng chọn đường khi đi từ không khí vào nước: nó luôn đi theo đường tốn ít thời gian nhất (nguyên lí Fermat). Lấy đạo hàm hàm thời gian sẽ ra định luật khúc xạ <M t="\tfrac{\sin i}{v_1} = \tfrac{\sin r}{v_2}" /> mà các em học ở Vật lí.</p>
      <Judge items={[
        ['Đường nhanh nhất là đường thẳng nối hai điểm.', false, 'Chỉ đúng khi hai môi trường cùng tốc độ.'],
        ['Ánh sáng bị gãy khúc khi vào nước vì đổi tốc độ.', true, 'Khúc xạ.'],
        ['Người cứu hộ nên chạy nhiều hơn trên cát vì chạy nhanh hơn bơi.', true, 'Đi nhanh ở đoạn dài.'],
        ['Bài toán tối ưu luôn có nghiệm ở đầu mút.', false, 'Thường ở điểm tới hạn bên trong.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: giá bán tối ưu, rào vườn sát tường, hộp không nắp, vận tốc tức thời, lon hình trụ.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-4" next="12-6" items={[
      ['Tốc độ thay đổi', <M t="f'(x_0)" />],
      ['Tối ưu', <>Lập hàm, tìm max hoặc min</>],
      ['Miền thực tế', <>Luôn ghi điều kiện của ẩn</>],
      ['Lon trụ', <M t="h = 2r" />],
    ]} /> },
  ];
  return <Page id="12-5" part={part} parts={parts} lead="Tiết kiệm vật liệu, đi nhanh nhất, lãi nhiều nhất: những câu hỏi đời thường ấy đều là bài toán tìm giá trị lớn nhất, nhỏ nhất bằng đạo hàm." />;
}
