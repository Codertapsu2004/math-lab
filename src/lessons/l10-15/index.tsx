import { LessonShell, Step, Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { TempDay, VLineTest, FnLab, OnGraph, MonoLab, LinearMono } from './lab';
import { ThreeWays, FnOrNot, Electricity, DomainDrill, MonoDrill, ExGraph } from './apps';
import { Quiz15 } from './quiz';

export default function L10_15({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: nhiệt độ trong một ngày', el: <TempDay /> },
    { id: 'khai-niem', t: 'Hàm số là gì', el: <>
      <Box k="key" t="Định nghĩa">
        <p>Giả sử có hai đại lượng biến thiên <M t="x" /> và <M t="y" />, trong đó <M t="x" /> nhận giá trị thuộc tập số <M t="D" />. Nếu với <b>mỗi</b> giá trị của <M t="x" /> thuộc <M t="D" /> có <b>một và chỉ một</b> giá trị tương ứng của <M t="y" /> thì ta có một hàm số, viết <M t="y = f(x)" />.</p>
        <ul className="tight"><li><M t="x" /> là biến số, <M t="D" /> là <b>tập xác định</b> của hàm số.</li><li>Tập các giá trị <M t="y" /> nhận được gọi là <b>tập giá trị</b> của hàm số.</li></ul>
      </Box>
      <p>Một hàm số có thể cho bằng bảng, bằng biểu đồ hoặc bằng công thức. Xem từng cách:</p>
      <ThreeWays />
      <h3 className="sub">Thử nhận biết</h3>
      <p>Bấm vào lựa chọn của bạn ở từng thẻ.</p>
      <FnOrNot />
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: tập xác định, tập giá trị, đồ thị', el: <>
      <p>Làm lần lượt ba bước. Mỗi bước có hình riêng để bạn kéo và quan sát.</p>
      <Step n={1} t="Tìm tập xác định" fig={<FnLab mode="D" start={1} />}>
        <p>Chọn một hàm số ở các thẻ phía trên hình. Kéo điểm trên trục Ox.</p>
        <ol className="todo"><li>Với <M t="y = \sqrt{x - 1}" />, kéo điểm sang trái dần. Từ đâu thì không tính được <M t="f(x)" /> nữa?</li><li>Với <M t="y = \dfrac{1}{x - 2}" />, đặt đúng <M t="x = 2" />.</li><li>Bật <b>Tô tập xác định trên Ox</b> để kiểm tra.</li></ol>
        <Reveal q="Bạn thấy gì?">
          <p>Tập xác định là tập các <M t="x" /> làm biểu thức <M t="f(x)" /> có nghĩa. Hai điều cần nhớ:</p>
          <ul><li><M t="\sqrt{A}" /> có nghĩa khi <M t="A \ge 0" />.</li><li><M t="\dfrac{1}{A}" /> có nghĩa khi <M t="A \ne 0" />.</li></ul>
        </Reveal>
      </Step>
      <Step n={2} t="Tìm tập giá trị" fig={<FnLab mode="T" start={3} />}>
        <p>Bây giờ kéo điểm trên trục Oy. Đường ngang <M t="y = m" /> cắt đồ thị ở đâu thì có <M t="x" /> để <M t="f(x) = m" />.</p>
        <ol className="todo"><li>Với <M t="y = x^2 - 2x - 1" />, kéo đường ngang xuống thấp dần. Đến đâu thì không còn cắt đồ thị?</li><li>Với <M t="y = \dfrac{1}{x - 2}" />, đặt <M t="m = 0" />.</li></ol>
        <Reveal q="Bạn thấy gì?">
          <p>Tập giá trị là "bóng" của đồ thị chiếu lên trục Oy. Với <M t="y = x^2 - 2x - 1" />, đường ngang chỉ cắt đồ thị khi <M t="m \ge -2" />, nên <M t="T = [-2;\,+\infty)" />.</p>
        </Reveal>
      </Step>
      <Step n={3} t="Điểm nào thuộc đồ thị" fig={<OnGraph />}>
        <p>Đồ thị của hàm số <M t="y = f(x)" /> là tập hợp các điểm <M t="M(x;\,f(x))" /> với <M t="x \in D" />. Kéo điểm <b>M</b>.</p>
        <ol className="todo"><li>Tìm hai điểm thuộc đồ thị có tung độ bằng 3.</li><li>Tìm điểm thuộc đồ thị có hoành độ bằng <M t="-2" />.</li><li>Thử một điểm không thuộc đồ thị và đọc phép tính bên dưới hình.</li></ol>
        <Reveal q="Kết luận">
          <MB t="M(x_0;\,y_0) \text{ thuộc đồ thị } \Leftrightarrow x_0 \in D \text{ và } y_0 = f(x_0)." />
          <p>Hai điểm có tung độ 3 là <M t="(2;\,3)" /> và <M t="(-2;\,3)" />.</p>
        </Reveal>
      </Step>
    </> },
    { id: 'thu-duong-dung', t: 'Quan sát: khi nào một đường là đồ thị hàm số', el: <VLineTest /> },
    { id: 'quan-sat', t: 'Quan sát: đồng biến và nghịch biến', el: <>
      <Box k="key" t="Định nghĩa">
        <p>Cho hàm số <M t="y = f(x)" /> xác định trên khoảng <M t="(a;\,b)" />.</p>
        <ul className="tight"><li>Hàm số <b>đồng biến</b> trên <M t="(a;\,b)" /> nếu <M t="\forall x_1, x_2 \in (a;\,b),\ x_1 < x_2 \Rightarrow f(x_1) < f(x_2)" />.</li><li>Hàm số <b>nghịch biến</b> trên <M t="(a;\,b)" /> nếu <M t="\forall x_1, x_2 \in (a;\,b),\ x_1 < x_2 \Rightarrow f(x_1) > f(x_2)" />.</li></ul>
      </Box>
      <Step n="A" tag="Quan sát" t="Hai điểm A và B trên đồ thị" fig={<MonoLab />}>
        <p>Kéo hai điểm <b>A</b>, <b>B</b> trên đồ thị và so sánh <M t="f(x_1)" />, <M t="f(x_2)" /> ở bảng tính bên dưới hình.</p>
        <ol className="todo"><li>Đặt cả A và B bên trái <M t="x = -1" />.</li><li>Đặt cả hai trong khoảng <M t="(-1;\,1)" />.</li><li>Đặt cả hai bên phải <M t="x = 1" />.</li><li>Bật <b>Tô màu các khoảng</b> để đối chiếu.</li></ol>
        <Reveal q="Bạn thấy gì?">
          <ul><li>Trên <M t="(-\infty;\,-1)" /> và <M t="(1;\,+\infty)" />: <M t="x" /> tăng thì <M t="f(x)" /> tăng, đồ thị <b>đi lên</b> từ trái sang phải. Hàm số đồng biến.</li><li>Trên <M t="(-1;\,1)" />: <M t="x" /> tăng thì <M t="f(x)" /> giảm, đồ thị <b>đi xuống</b>. Hàm số nghịch biến.</li></ul>
        </Reveal>
      </Step>
      <Step n="B" tag="Quan sát" t="Hàm số bậc nhất y = ax + b" fig={<LinearMono />}>
        <p>Kéo <M t="a" /> qua số dương, số âm và đúng 0. Tam giác nhỏ cho biết khi <M t="x" /> tăng 1 thì <M t="y" /> thay đổi bao nhiêu.</p>
        <Reveal q="Kết luận">
          <p>Hàm số <M t="y = ax + b" /> đồng biến trên <M t="\mathbb{R}" /> khi <M t="a > 0" />, nghịch biến trên <M t="\mathbb{R}" /> khi <M t="a < 0" />. Khi <M t="a = 0" /> ta có hàm hằng <M t="y = b" />.</p>
        </Reveal>
      </Step>
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <Step n={1} tag="Ví dụ" t="Tìm tập xác định" fig={<ExGraph f={x => x >= 1 ? Math.sqrt(x - 1) + 1 / (x - 3) : NaN} v={{ x0: -1, x1: 7, y0: -4, y1: 5 }} band={{ from: 1, to: Infinity, holes: [3] }} />}>
        <p>Tìm tập xác định của hàm số <M t="y = \sqrt{x - 1} + \dfrac{1}{x - 3}" />.</p>
        <Reveal q="Xem lời giải">
          <p>Biểu thức có nghĩa khi <M t="x - 1 \ge 0" /> và <M t="x - 3 \ne 0" />, tức <M t="x \ge 1" /> và <M t="x \ne 3" />.</p>
          <p>Vậy <M t="D = [1;\,+\infty)\setminus\{3\}" />. Trên hình, phần tô xanh trên Ox có một lỗ tại <M t="x = 3" />.</p>
        </Reveal>
      </Step>
      <Step n={2} tag="Ví dụ" t="Chứng minh tính đồng biến, nghịch biến" fig={<ExGraph f={x => x * x} v={{ x0: -4, x1: 4, y0: -1, y1: 7 }} col={[[-4, 0, false], [0, 4, true]]} />}>
        <p>Chứng minh hàm số <M t="y = x^2" /> nghịch biến trên <M t="(-\infty;\,0)" /> và đồng biến trên <M t="(0;\,+\infty)" />.</p>
        <Reveal q="Xem lời giải">
          <p>Lấy <M t="x_1 < x_2" />. Ta có <M t="f(x_1) - f(x_2) = x_1^2 - x_2^2 = (x_1 - x_2)(x_1 + x_2)" />, trong đó <M t="x_1 - x_2 < 0" />.</p>
          <ul><li>Nếu <M t="x_1, x_2 \in (0;\,+\infty)" /> thì <M t="x_1 + x_2 > 0" />, nên <M t="f(x_1) < f(x_2)" />: đồng biến.</li><li>Nếu <M t="x_1, x_2 \in (-\infty;\,0)" /> thì <M t="x_1 + x_2 < 0" />, nên <M t="f(x_1) > f(x_2)" />: nghịch biến.</li></ul>
        </Reveal>
      </Step>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: tiền điện bậc thang', el: <Electricity /> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <h3 className="sub">Tìm tập xác định, câu mới vô hạn</h3>
      <DomainDrill />
      <h3 className="sub">Đọc đồ thị: đồng biến hay nghịch biến</h3>
      <MonoDrill />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <div className="sum">
      <div className="card"><b>Hàm số</b><span>mỗi <M t="x \in D" /> ứng với đúng một <M t="y" /></span></div>
      <div className="card"><b>Tập xác định</b><span>các <M t="x" /> làm <M t="f(x)" /> có nghĩa: <M t="\sqrt{A}" /> cần <M t="A \ge 0" />, <M t="\frac{1}{A}" /> cần <M t="A \ne 0" /></span></div>
      <div className="card"><b>Tập giá trị</b><span>các giá trị <M t="y = f(x)" /> nhận được, là hình chiếu của đồ thị lên Oy</span></div>
      <div className="card"><b>Đồ thị</b><span>tập các điểm <M t="(x;\,f(x))" />, <M t="x \in D" /></span></div>
      <div className="card"><b>Đồng biến</b><span><M t="x_1 < x_2 \Rightarrow f(x_1) < f(x_2)" />, đồ thị đi lên</span></div>
      <div className="card"><b>Nghịch biến</b><span><M t="x_1 < x_2 \Rightarrow f(x_1) > f(x_2)" />, đồ thị đi xuống</span></div>
      <p className="muted next">Bài trước: <a href="#/bai/10-14">Bài 14. Các số đặc trưng đo độ phân tán</a>. Bài tiếp theo: <a href="#/bai/10-16">Bài 16. Hàm số bậc hai</a>.</p>
    </div> },
  ];
  return (
    <LessonShell
      crumbs={[['Lộ trình học', '#/lo-trinh/10'], ['Lớp 10', '#/lo-trinh/10'], ['Chương VI. Hàm số, đồ thị và ứng dụng']]}
      title="Bài 15. Hàm số"
      lead="Nhiệt độ theo giờ, tiền điện theo số kWh, diện tích theo độ dài cạnh: đâu đâu cũng có một đại lượng phụ thuộc vào đại lượng khác. Bài này giúp bạn gọi đúng tên mối phụ thuộc đó, tìm tập xác định, đọc đồ thị và nhận ra khi nào hàm số tăng hay giảm."
      chips={['Toán 10 · Kết nối tri thức', 'Tập 2', 'Khoảng 45 phút', '11 phần']}
      parts={parts} jump={part} />
  );
}
