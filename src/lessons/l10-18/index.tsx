import { LessonShell, Step, Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Ask } from '../../ui/Ask';
import { TwoHouses, SquareLab, LineRootLab, Cable } from './lab';
import { SolveSteps, CheckDrill, EqFig } from './apps';
import { Quiz15 } from './quiz';

export default function L10_18({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: đặt trạm sạc cách đều hai nhà', el: <TwoHouses /> },
    { id: 'khai-niem', t: 'Hai dạng phương trình chứa căn', el: <>
      <Box k="key" t="Hai dạng trong bài">
        <p><b>Dạng 1.</b> <M t="\sqrt{ax^2 + bx + c} = \sqrt{dx^2 + ex + f}" />.</p>
        <p><b>Dạng 2.</b> <M t="\sqrt{ax^2 + bx + c} = dx + e" />.</p>
        <p>Cách chung: bình phương hai vế để mất dấu căn, giải phương trình bậc hai nhận được, rồi <b>thử lại</b> từng nghiệm.</p>
      </Box>
      <p>Vì sao phải thử lại? Bình phương hai vế có thể sinh ra nghiệm <b>không thỏa mãn</b> phương trình ban đầu. Ví dụ <M t="x = -1" /> không thỏa <M t="\sqrt{x + 2} = x" /> (vế trái bằng 1, vế phải bằng −1), nhưng lại thỏa <M t="x + 2 = x^2" />. Bạn sẽ thấy tận mắt nghiệm "lạ" này đến từ đâu ở phần tiếp theo.</p>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: nhìn nghiệm trên đồ thị', el: <>
      <p>Trong cả hai hình, vùng tô nhạt phía dưới trục Ox là nơi <M t="y < 0" />. Giá trị của một căn bậc hai không bao giờ âm, nên giao điểm rơi vào vùng này là nghiệm phải loại.</p>
      <Step n={1} t="Dạng 1: hai parabol cắt nhau" fig={<SquareLab />}>
        <ol className="todo"><li>Xem từng phương trình ở ba thẻ phía trên hình.</li><li>Đọc hai giao điểm của hai parabol: điểm nào nằm trên Ox, điểm nào nằm dưới?</li></ol>
        <Reveal q="Bạn thấy gì?"><p>Bình phương <M t="\sqrt{f} = \sqrt{g}" /> cho <M t="f(x) = g(x)" />, tức là hoành độ giao điểm hai parabol. Giao điểm nằm dưới Ox có <M t="f = g < 0" />, căn không xác định, nên phải loại. Chỉ cần kiểm tra <M t="g(x) \ge 0" /> (hoặc <M t="f(x) \ge 0" />).</p></Reveal>
      </Step>
      <Step n={2} t="Dạng 2: đường cong căn và đường thẳng" fig={<LineRootLab />}>
        <ol className="todo"><li>Kéo điểm trên trục Oy (hoặc thanh <M t="e" />) để dịch đường thẳng lên xuống.</li><li>Đổi độ dốc <M t="d" />. Theo dõi các giao điểm và danh sách nghiệm.</li></ol>
        <Reveal q="Bạn thấy gì?"><p>Bình phương <M t="\sqrt{R} = dx + e" /> cho <M t="R = (dx + e)^2" />. Phương trình này gồm cả giao điểm với nhánh <M t="y = -\sqrt{R}" /> (nét đứt). Những giao điểm đó có <M t="dx + e < 0" />, nên chỉ cần giữ nghiệm thỏa <M t="dx + e \ge 0" />.</p></Reveal>
      </Step>
    </> },
    { id: 'quan-sat', t: 'Quan sát: phương trình có mấy nghiệm', el: <>
      <Step n="A" tag="Quan sát" t="Đếm nghiệm khi dịch đường thẳng" fig={<LineRootLab r={1} d0={0} e0={2} />}>
        <p>Phương trình <M t="\sqrt{-x^2 + 2x + 8} = e" /> có vế phải là đường thẳng nằm ngang. Kéo đường thẳng từ dưới lên trên và đếm số nghiệm.</p>
        <Reveal q="Kết quả"><p>Khi <M t="e < 0" />: vô nghiệm. Khi <M t="0 \le e < 3" />: hai nghiệm. Khi <M t="e = 3" />: một nghiệm (đường thẳng chạm đỉnh nửa đường tròn). Khi <M t="e > 3" />: vô nghiệm.</p></Reveal>
      </Step>
    </> },
    { id: 'cach-giai', t: 'Cách giải từng bước', el: <>
      <Box k="key" t="Cách giải">
        <p><b>Dạng 1.</b> <M t="\sqrt{f(x)} = \sqrt{g(x)}" />: bình phương được <M t="f(x) = g(x)" />, giải ra rồi giữ nghiệm thỏa <M t="g(x) \ge 0" />.</p>
        <p><b>Dạng 2.</b> <M t="\sqrt{f(x)} = g(x)" />: bình phương được <M t="f(x) = [g(x)]^2" />, giải ra rồi giữ nghiệm thỏa <M t="g(x) \ge 0" />.</p>
      </Box>
      <p>Chọn một phương trình, rồi bấm <b>Bước tiếp</b>. Từ bước 3, các nghiệm hiện trên hình với màu nhận hoặc loại.</p>
      <SolveSteps />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <Step n={1} tag="Ví dụ" t="Dạng 1" fig={<div className="fig"><EqFig s={{ k: 1, f: [3, -6, 1], g: [-2, -9, 1], v: { x0: -5, x1: 3, y0: -4, y1: 12 } }} H={440} /></div>}>
        <p>Giải phương trình <M t="\sqrt{3x^2 - 6x + 1} = \sqrt{-2x^2 - 9x + 1}" />.</p>
        <Reveal q="Xem lời giải">
          <p>Bình phương hai vế: <M t="3x^2 - 6x + 1 = -2x^2 - 9x + 1 \Leftrightarrow 5x^2 + 3x = 0" />, được <M t="x = 0" /> hoặc <M t="x = -\dfrac{3}{5}" />.</p>
          <p>Thử lại: tại <M t="x = 0" />, <M t="-2x^2 - 9x + 1 = 1 \ge 0" />; tại <M t="x = -\dfrac{3}{5}" />, <M t="-2x^2 - 9x + 1 = \dfrac{142}{25} \ge 0" />. Cả hai đều nhận.</p>
          <p>Tập nghiệm <M t="S = \left\{-\dfrac{3}{5};\,0\right\}" />.</p>
        </Reveal>
      </Step>
      <Step n={2} tag="Ví dụ" t="Dạng 2" fig={<div className="fig"><EqFig s={{ k: 2, r: [2, 3, -11], d: 1, e: 1, v: { x0: -6, x1: 5, y0: -6, y1: 7 } }} H={440} /></div>}>
        <p>Giải phương trình <M t="\sqrt{2x^2 + 3x - 11} = x + 1" />.</p>
        <Reveal q="Xem lời giải">
          <p>Điều kiện <M t="x + 1 \ge 0 \Leftrightarrow x \ge -1" />.</p>
          <p>Bình phương hai vế: <M t="2x^2 + 3x - 11 = x^2 + 2x + 1 \Leftrightarrow x^2 + x - 12 = 0" />, được <M t="x = 3" /> hoặc <M t="x = -4" />.</p>
          <p><M t="x = -4" /> không thỏa điều kiện nên loại. Tập nghiệm <M t="S = \{3\}" />.</p>
        </Reveal>
      </Step>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: kéo dây điện ra đảo', el: <Cable /> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <h3 className="sub">Nhận hay loại, câu mới vô hạn</h3>
      <CheckDrill />
      <h3 className="sub">Tự giải</h3>
      <Ask q={<>Tính tổng các nghiệm của phương trình <M t="\sqrt{x^2 - 2x + 4} = \sqrt{2x^2 + x}" />.</>} ans={-3} tol={0.01} hint="Gợi ý: bình phương hai vế rồi kiểm tra x² − 2x + 4."
        after={<p className="fb">Bình phương: <M t="x^2 + 3x - 4 = 0 \Leftrightarrow x = 1" /> hoặc <M t="x = -4" />. Vì <M t="x^2 - 2x + 4 = (x - 1)^2 + 3 > 0" /> với mọi <M t="x" /> nên cả hai đều nhận. Tổng bằng <M t="-3" />.</p>} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <div className="sum">
      <div className="card"><b>Dạng 1</b><M t="\sqrt{f} = \sqrt{g} \Rightarrow f = g,\ \text{giữ } g \ge 0" /></div>
      <div className="card"><b>Dạng 2</b><M t="\sqrt{f} = g \Rightarrow f = g^2,\ \text{giữ } g \ge 0" /></div>
      <div className="card"><b>Nghiệm "lạ"</b><span>bình phương có thể sinh nghiệm mới, nên luôn thử lại</span></div>
      <div className="card"><b>Trên đồ thị</b><span>giao điểm nằm dưới trục Ox thì loại</span></div>
      <p className="muted next">Bài trước: <a href="#/bai/10-17">Bài 17. Dấu của tam thức bậc hai</a>. Bài tiếp theo: <a href="#/bai/10-19">Bài 19. Phương trình đường thẳng</a>.</p>
    </div> },
  ];
  return (
    <LessonShell
      crumbs={[['Lộ trình học', '#/lo-trinh/10'], ['Lớp 10', '#/lo-trinh/10'], ['Chương VI. Hàm số, đồ thị và ứng dụng']]}
      title="Bài 18. Phương trình quy về phương trình bậc hai"
      lead="Đặt trạm sạc cách đều hai nhà, kéo dây điện ra đảo vừa đủ chiều dài: những bài toán này dẫn tới phương trình có ẩn nằm dưới dấu căn. Bạn sẽ bình phương để đưa về phương trình bậc hai, và thấy trên đồ thị vì sao có nghiệm phải loại."
      chips={['Toán 10 · Kết nối tri thức', 'Tập 2', 'Khoảng 45 phút', '11 phần']}
      parts={parts} jump={part} />
  );
}
