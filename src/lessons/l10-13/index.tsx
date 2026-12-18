import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, type DrillQ } from '../../ui/kit';
import { Salary, CenterLab } from './lab';
import { Quiz15 } from './quiz';
import { mean, median, quart, modes, sortN, t2 } from '../../ui/Stat';

function gen(): DrillQ {
  const k = rnd(0, 4);
  const n = rnd(7, 10), xs = Array.from({ length: n }, () => rnd(2, 10)), s = sortN(xs), list = <M t={xs.join(';\\ ')} />;
  if (k === 0) { const m = mean(xs); return { q: <>Điểm kiểm tra của {n} bạn: {list}. Tính số trung bình (làm tròn đến hàng phần trăm).</>, ans: Math.round(m * 100) / 100, tol: 0.006, why: <><M t={`\\bar x = \\frac{${xs.reduce((a, b) => a + b, 0)}}{${n}} \\approx ${t2(m)}`} />.</> }; }
  if (k === 1) { const m = median(xs); return { q: <>Tìm trung vị của mẫu số liệu: {list}.</>, ans: m, tol: 1e-9, why: <>Xếp tăng: <M t={s.join(';\\ ')} />. {n % 2 ? <>Số đứng giữa (thứ {(n + 1) / 2})</> : <>Trung bình hai số thứ {n / 2} và {n / 2 + 1}</>}: <M t={`M_e = ${t2(m)}`} />.</> }; }
  if (k === 2) { const [q1, , q3] = quart(xs), w = rnd(0, 1); return { q: <>Tìm tứ phân vị thứ {w ? 'ba' : 'nhất'} <M t={w ? 'Q_3' : 'Q_1'} /> của mẫu: {list}.</>, ans: w ? q3 : q1, tol: 1e-9, why: <>Xếp tăng: <M t={s.join(';\\ ')} />. {w ? 'Nửa trên' : 'Nửa dưới'}{n % 2 ? ' (bỏ số đứng giữa)' : ''}: <M t={(w ? s.slice(n - Math.floor(n / 2)) : s.slice(0, Math.floor(n / 2))).join(';\\ ')} />, trung vị của nửa này là <M t={t2(w ? q3 : q1)} />.</> }; }
  if (k === 3) {
    let ys = xs, mo = modes(ys); while (mo.length !== 1) { ys = Array.from({ length: n }, () => rnd(2, 10)); mo = modes(ys); }
    return { q: <>Tìm mốt của mẫu số liệu: <M t={ys.join(';\\ ')} />.</>, ans: mo[0], tol: 1e-9, why: <>Giá trị <M t={`${mo[0]}`} /> xuất hiện nhiều lần nhất ({ys.filter(y => y === mo[0]).length} lần).</> };
  }
  const vals = pickOne([[5, 6, 7, 8, 9], [1, 2, 3, 4, 5], [10, 20, 30, 40], [36, 37, 38, 39, 40]]), fr = vals.map(() => rnd(1, 6));
  const N = fr.reduce((a, b) => a + b, 0), S = vals.reduce((a, v, i) => a + v * fr[i], 0), m = S / N;
  return { q: <>Cho bảng tần số: giá trị <M t={vals.join(';\\ ')} /> có tần số lần lượt <M t={fr.join(';\\ ')} />. Tính số trung bình (làm tròn đến hàng phần trăm).</>, ans: Math.round(m * 100) / 100, tol: 0.006, why: <><M t={`\\bar x = \\frac{${vals.map((v, i) => `${v}\\cdot ${fr[i]}`).join(' + ')}}{${N}} = \\frac{${S}}{${N}} \\approx ${t2(m)}`} />.</> };
}

export default function L10_13({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: lương "tiêu biểu" của một xưởng', el: <Salary /> },
    { id: 'khai-niem', t: 'Số trung bình, trung vị, tứ phân vị, mốt', el: <>
      <p>Cho mẫu số liệu <M t="x_1, x_2, \ldots, x_n" />. Ba loại số dưới đây cùng cho biết số liệu "tập trung" quanh đâu.</p>
      <Box k="key" t="Số trung bình">
        <MB t="\bar x = \frac{x_1 + x_2 + \cdots + x_n}{n}." />
        <p>Nếu có bảng tần số: giá trị <M t="x_i" /> xuất hiện <M t="n_i" /> lần thì <M t="\bar x = \dfrac{n_1x_1 + n_2x_2 + \cdots + n_kx_k}{n}" />.</p>
      </Box>
      <Box k="key" t="Trung vị">
        <p>Sắp xếp mẫu theo thứ tự không giảm. Nếu <M t="n" /> lẻ, trung vị <M t="M_e" /> là số đứng giữa. Nếu <M t="n" /> chẵn, <M t="M_e" /> là trung bình cộng hai số đứng giữa.</p>
      </Box>
      <Box k="key" t="Tứ phân vị">
        <p>Sắp xếp không giảm. <M t="Q_2 = M_e" />. <M t="Q_1" /> là trung vị của nửa số liệu bên trái <M t="Q_2" />, <M t="Q_3" /> là trung vị của nửa bên phải (khi <M t="n" /> lẻ thì không tính <M t="Q_2" /> vào hai nửa). Ba số này chia mẫu thành bốn phần, mỗi phần chứa khoảng 25% số liệu.</p>
      </Box>
      <Box k="key" t="Mốt">
        <p>Mốt <M t="M_o" /> là giá trị xuất hiện với tần số lớn nhất. Một mẫu có thể có nhiều mốt.</p>
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: tự xếp điểm cho cả lớp', el: <>
      <ol className="todo"><li>Bấm một bộ dữ liệu có sẵn, hoặc Xóa hết rồi tự thêm chấm.</li><li>Ở chế độ đầu, so ba mũi tên <M t="\bar x" />, <M t="M_e" />, <M t="M_o" />.</li><li>Chuyển sang Tứ phân vị, xem dãy số được chia hai nửa thế nào.</li></ol>
      <CenterLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: ngoại lệ kéo số trung bình đi xa', el: <>
      <p>Ở hình trên, bấm <b>Có ngoại lệ</b>: một bạn được 0 điểm trong khi cả lớp từ 6 đến 9. Rồi thử kéo các chấm sang lệch phải, lệch trái.</p>
      <Reveal q="Kết luận">
        <ul>
          <li>Số trung bình dùng mọi giá trị nên bị kéo mạnh về phía giá trị bất thường. Trung vị gần như không đổi.</li>
          <li>Mẫu đối xứng: <M t="\bar x \approx M_e \approx M_o" />. Mẫu lệch phải (đuôi dài bên phải): <M t="\bar x > M_e" />. Lệch trái: <M t="\bar x < M_e" />.</li>
          <li>Khi mẫu có giá trị bất thường, nên dùng trung vị để đại diện.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Trung vị, tứ phân vị"><p>Luôn sắp xếp trước. Đếm <M t="n" />, chia đôi, chú ý <M t="n" /> chẵn hay lẻ.</p></Box>
      <Box k="note" t="Số trung bình từ bảng tần số"><p>Nhân mỗi giá trị với tần số, cộng lại, chia cho tổng tần số.</p></Box>
      <Box k="note" t="Chọn số đại diện"><p>Số liệu đều, không có giá trị bất thường: dùng <M t="\bar x" />. Có giá trị bất thường: dùng <M t="M_e" />. Số liệu định tính (cỡ áo, màu sắc): dùng <M t="M_o" />.</p></Box>
      <Stepper title={<>Tìm các tứ phân vị của mẫu <M t="3;\ 7;\ 5;\ 9;\ 4;\ 8;\ 6;\ 10;\ 2" />.</>} steps={[
        <>Xếp tăng: <M t="2;\ 3;\ 4;\ 5;\ 6;\ 7;\ 8;\ 9;\ 10" />, <M t="n = 9" />.</>,
        <>Số đứng giữa là số thứ 5: <M t="Q_2 = 6" />.</>,
        <>Nửa dưới <M t="2;\ 3;\ 4;\ 5" />: <M t="Q_1 = \tfrac{3 + 4}{2} = 3{,}5" />.</>,
        <>Nửa trên <M t="7;\ 8;\ 9;\ 10" />: <M t="Q_3 = \tfrac{8 + 9}{2} = 8{,}5" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Số con của 20 hộ gia đình: 0 con có 2 hộ, 1 con có 5 hộ, 2 con có 9 hộ, 3 con có 3 hộ, 4 con có 1 hộ. Tìm số trung bình, trung vị, mốt.</p>
        <Reveal q="Xem lời giải"><p><M t="\bar x = \dfrac{0\cdot 2 + 1\cdot 5 + 2\cdot 9 + 3\cdot 3 + 4\cdot 1}{20} = \dfrac{36}{20} = 1{,}8" />. Với <M t="n = 20" />, trung vị là trung bình số thứ 10 và 11. Hai hộ đầu không con, 5 hộ tiếp một con (vị trí 3 đến 7), 9 hộ hai con (vị trí 8 đến 16), nên <M t="M_e = 2" />. Mốt <M t="M_o = 2" /> (tần số 9).</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Giá (triệu đồng/m²) của 8 căn hộ: 30; 32; 33; 35; 35; 36; 38; 120. Nên dùng số nào làm giá đại diện?</p>
        <Reveal q="Xem lời giải"><p><M t="\bar x = \tfrac{359}{8} \approx 44{,}9" />, cao hơn giá của 7 trong 8 căn. <M t="M_e = \tfrac{35 + 35}{2} = 35" />. Căn 120 triệu là giá trị bất thường, nên dùng trung vị 35 triệu/m².</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: đọc báo cáo cho tỉnh táo', el: <>
      <p>Tin tức hay nói "thu nhập bình quân", sàn bất động sản báo "giá trung vị", cửa hàng quần áo nhập nhiều nhất cỡ M vì đó là mốt. Hiểu ba con số này giúp bạn không bị một con số đẹp đánh lừa.</p>
      <Judge items={[
        ['Một công ty nói "lương trung bình 25 triệu" thì phần lớn nhân viên được khoảng 25 triệu.', false, 'Vài người lương rất cao kéo trung bình lên. Muốn biết "người ở giữa" được bao nhiêu thì cần trung vị.'],
        ['Cửa hàng giày nên nhập nhiều nhất cỡ giày là mốt của số liệu bán hàng.', true, 'Mốt là cỡ bán chạy nhất.'],
        ['Khoảng 50% số liệu nằm giữa \\(Q_1\\) và \\(Q_3\\).', true, 'Mỗi phần giữa hai tứ phân vị liên tiếp chứa khoảng 25%.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Năm dạng: số trung bình, trung vị, tứ phân vị, mốt, trung bình từ bảng tần số.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-12" next="10-14" items={[
      ['Trung bình', <><M t="\bar x = \tfrac{\sum x_i}{n}" /></>],
      ['Trung vị', <>số đứng giữa sau khi xếp</>],
      ['Tứ phân vị', <><M t="Q_1, Q_2 = M_e, Q_3" />, chia 4 phần</>],
      ['Mốt', <>giá trị có tần số lớn nhất</>],
      ['Ngoại lệ', <>kéo <M t="\bar x" />, ít ảnh hưởng <M t="M_e" /></>],
      ['Lệch phải', <><M t="\bar x > M_e" /></>],
    ]} /> },
  ];
  return <Page id="10-13" part={part} parts={parts} lead="Một dãy số liệu dài có thể tóm lại bằng một con số đại diện. Bạn tự xếp điểm cho cả lớp và thấy vì sao trung bình đôi khi đánh lừa, còn trung vị thì không." />;
}
