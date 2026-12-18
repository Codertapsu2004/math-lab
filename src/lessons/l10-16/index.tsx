import { LessonShell, Step, Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Plane, Curve, Dot, VLine, type View } from '../../ui/Plane';
import { ParLab, VertexDrag, DeltaLab, DrawSteps, BBTLab } from './lab';
import { KickBall, Classify, Gate, Match, VertexDrill } from './apps';
import { Quiz15 } from './quiz';
import '../../styles/lesson.css';

function ExFig({ a, b, c, pts, v }: { a: number; b: number; c: number; pts: [number, number, string][]; v: View }) {
  const h = -b / (2 * a);
  return (
    <div className="fig">
      <Plane v={v} step={1} label={1} H={440}>
        <VLine x={h} />
        <Curve f={x => a * x * x + b * x + c} />
        {pts.map(([x, y, l], i) => <Dot key={i} x={x} y={y} cls={i === 0 ? 'dt dt-v' : 'dt dt-y'} label={l} dy={i === 0 && a > 0 ? 24 : -10} />)}
      </Plane>
    </div>
  );
}

export default function L10_16({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: đường bay của quả bóng', el: <KickBall /> },
    { id: 'khai-niem', t: 'Hàm số bậc hai là gì', el: <>
      <Box k="key" t="Định nghĩa">
        <p>Hàm số bậc hai là hàm số cho bởi công thức</p>
        <MB t="y = ax^2 + bx + c," />
        <p>trong đó <M t="x" /> là biến số, <M t="a, b, c" /> là các hằng số và <M t="a \ne 0" />. Tập xác định là <M t="\mathbb{R}" />.</p>
      </Box>
      <p>Thử nhận biết: bấm vào lựa chọn của bạn ở từng thẻ.</p>
      <Classify />
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: ba hệ số a, b, c', el: <>
      <p>Làm lần lượt bốn bước. Mỗi bước có một hình riêng ngay bên cạnh để bạn thao tác.</p>
      <Step n={1} t="Chỉ đổi a" fig={<ParLab a ghost init={[1, 0, 0]} />}>
        <p>Hình đang vẽ <M t="y = ax^2" />, đường nét đứt là <M t="y = x^2" /> để so sánh.</p>
        <ol className="todo"><li>Kéo <M t="a" /> từ 1 lên 3.</li><li>Kéo <M t="a" /> xuống 0,25.</li><li>Kéo <M t="a" /> sang số âm, rồi thử đúng <M t="a = 0" />.</li></ol>
        <Reveal q="Bạn thấy gì?">
          <ul><li><M t="a > 0" />: bề lõm hướng lên. <M t="a < 0" />: bề lõm hướng xuống.</li><li><M t="|a|" /> càng lớn, parabol càng hẹp (dốc).</li><li><M t="a = 0" />: đồ thị thành đường thẳng, không còn là hàm số bậc hai.</li></ul>
        </Reveal>
      </Step>
      <Step n={2} t="Chỉ đổi c" fig={<ParLab c ghost init={[1, 0, 0]} />}>
        <p>Giữ <M t="a = 1, b = 0" />. Kéo <M t="c" /> lên và xuống.</p>
        <ol className="todo"><li>Đặt <M t="c = 3" />, đọc giao điểm của đồ thị với trục Oy.</li><li>Đặt <M t="c = -2" />, làm lại.</li></ol>
        <Reveal q="Bạn thấy gì?">
          <ul><li>Cả parabol trượt lên hoặc xuống đúng <M t="|c|" /> đơn vị, hình dạng giữ nguyên.</li><li>Đồ thị luôn cắt Oy tại <M t="(0;\,c)" />.</li></ul>
        </Reveal>
      </Step>
      <Step n={3} t="Chỉ đổi b, theo dõi đỉnh" fig={<ParLab b trail init={[1, 0, 1]} />}>
        <p>Giữ <M t="a = 1, c = 1" />. Kéo <M t="b" /> từ −6 đến 6 và nhìn điểm <b>I</b> (đỉnh). Đường chấm là đường đỉnh đi qua.</p>
        <Reveal q="Bạn thấy gì?">
          <ul><li>Parabol vừa trượt ngang vừa trượt dọc, đỉnh chạy trên một parabol khác.</li><li>Điểm <M t="(0;\,1)" /> không đổi vì <M t="c" /> không đổi.</li><li>Khi <M t="b" /> và <M t="a" /> cùng dấu, đỉnh nằm bên trái Oy. Khi trái dấu, đỉnh nằm bên phải.</li></ul>
        </Reveal>
      </Step>
      <Step n={4} t="Đổi tự do cả ba" fig={<ParLab a b c marks={false} init={[0.5, -1, -2]} />}>
        <p>Bật <b>Đỉnh và trục</b>, <b>Giao với các trục</b>. Thử tạo một parabol:</p>
        <ol className="todo"><li>có đỉnh nằm trên trục Ox;</li><li>không cắt trục Ox;</li><li>đi qua gốc tọa độ O.</li></ol>
        <Reveal q="Gợi ý">
          <p>Đi qua O khi <M t="c = 0" />. Đỉnh trên Ox và không cắt Ox liên quan tới dấu của <M t="\Delta = b^2 - 4ac" />, xem phần Quan sát ngay dưới.</p>
        </Reveal>
      </Step>
    </> },
    { id: 'quan-sat', t: 'Quan sát: đỉnh, trục đối xứng, giao điểm', el: <>
      <Step n="A" tag="Quan sát" t="Kéo đỉnh I bằng tay" fig={<VertexDrag />}>
        <p>Kéo thẳng điểm <b>I</b> trên hình. Máy tính lại <M t="b" /> và <M t="c" /> để đỉnh nằm đúng chỗ bạn đặt.</p>
        <p>So hoành độ của <b>I</b> với kết quả <M t="-\dfrac{b}{2a}" />, tung độ với <M t="-\dfrac{\Delta}{4a}" /> ở bảng tính bên dưới hình.</p>
        <Reveal q="Kết luận">
          <MB t="I\left(-\dfrac{b}{2a};\ -\dfrac{\Delta}{4a}\right),\qquad \Delta = b^2 - 4ac." />
          <p>Đồ thị nhận đường thẳng <M t="x = -\dfrac{b}{2a}" /> làm trục đối xứng.</p>
        </Reveal>
      </Step>
      <Step n="B" tag="Quan sát" t="Dấu của Δ" fig={<DeltaLab />}>
        <p>Đổi <M t="c" /> chậm rãi và nhìn ô màu trên hình. Đếm số giao điểm của parabol với trục Ox.</p>
        <Reveal q="Kết luận">
          <ul><li><M t="\Delta > 0" />: cắt Ox tại hai điểm.</li><li><M t="\Delta = 0" />: tiếp xúc Ox tại đỉnh.</li><li><M t="\Delta < 0" />: không cắt Ox.</li></ul>
          <p>Hoành độ giao điểm là nghiệm của phương trình <M t="ax^2 + bx + c = 0" />.</p>
        </Reveal>
      </Step>
    </> },
    { id: 'cach-ve', t: 'Cách vẽ đồ thị hàm số bậc hai', el: <>
      <Box k="key" t="Năm bước vẽ parabol">
        <ol className="tight"><li>Xác định đỉnh <M t="I\left(-\frac{b}{2a};\,-\frac{\Delta}{4a}\right)" />.</li><li>Vẽ trục đối xứng <M t="x = -\frac{b}{2a}" />.</li><li>Tìm giao điểm với Oy là <M t="(0;\,c)" /> và điểm đối xứng với nó qua trục.</li><li>Tìm giao điểm với Ox (nếu có), hoặc lấy thêm vài điểm.</li><li>Nối các điểm thành parabol, chú ý bề lõm theo dấu của <M t="a" />.</li></ol>
      </Box>
      <p>Chọn một hàm số, rồi bấm <b>Bước tiếp</b> để xem từng bước hiện ra trên hình.</p>
      <DrawSteps />
    </> },
    { id: 'bien-thien', t: 'Sự biến thiên và bảng biến thiên', el: <>
      <Box k="key" t="Ghi nhớ">
        <ul className="tight">
          <li><M t="a > 0" />: hàm số nghịch biến trên <M t="\left(-\infty;\,-\frac{b}{2a}\right)" />, đồng biến trên <M t="\left(-\frac{b}{2a};\,+\infty\right)" />, đạt giá trị nhỏ nhất tại đỉnh.</li>
          <li><M t="a < 0" />: hàm số đồng biến trên <M t="\left(-\infty;\,-\frac{b}{2a}\right)" />, nghịch biến trên <M t="\left(-\frac{b}{2a};\,+\infty\right)" />, đạt giá trị lớn nhất tại đỉnh.</li>
        </ul>
      </Box>
      <BBTLab />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <Step n={1} tag="Ví dụ" t="Tìm parabol" fig={<ExFig a={1} b={-3} c={2} v={{ x0: -2, x1: 5, y0: -2, y1: 5 }} pts={[[1.5, -0.25, 'I(1,5; −0,25)'], [1, 0, 'A(1; 0)'], [0, 2, '(0; 2)']]} />}>
        <p>Xác định parabol <M t="y = ax^2 + bx + 2" />, biết parabol đi qua <M t="A(1;\,0)" /> và có trục đối xứng <M t="x = \dfrac{3}{2}" />.</p>
        <Reveal q="Xem lời giải">
          <p>Đi qua <M t="A" />: <M t="a + b + 2 = 0" />.</p>
          <p>Trục đối xứng: <M t="-\dfrac{b}{2a} = \dfrac{3}{2} \Rightarrow b = -3a" />.</p>
          <p>Thay vào: <M t="a - 3a + 2 = 0 \Rightarrow a = 1,\ b = -3" />.</p>
          <p>Vậy <M t="y = x^2 - 3x + 2" />.</p>
        </Reveal>
      </Step>
      <Step n={2} tag="Ví dụ" t="Giá trị nhỏ nhất" fig={<ExFig a={2} b={-8} c={5} v={{ x0: -1, x1: 5, y0: -4, y1: 6 }} pts={[[2, -3, 'I(2; −3)'], [0, 5, '(0; 5)']]} />}>
        <p>Tìm giá trị nhỏ nhất của hàm số <M t="y = 2x^2 - 8x + 5" />.</p>
        <Reveal q="Xem lời giải">
          <p><M t="a = 2 > 0" /> nên hàm số đạt giá trị nhỏ nhất tại đỉnh.</p>
          <p><M t="x_I = -\dfrac{-8}{2\cdot 2} = 2,\quad y_I = 2\cdot 4 - 16 + 5 = -3." /></p>
          <p>Giá trị nhỏ nhất là <M t="-3" />, đạt khi <M t="x = 2" />.</p>
        </Reveal>
      </Step>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: xe tải qua cổng parabol', el: <Gate /> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <h3 className="sub">Trò chơi: khớp đồ thị</h3>
      <Match />
      <h3 className="sub">Tìm đỉnh, câu mới vô hạn</h3>
      <VertexDrill />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <div className="sum">
      <div className="card"><b>Dạng</b><M t="y = ax^2 + bx + c,\ a \ne 0" /></div>
      <div className="card"><b>Đỉnh</b><M t="I\left(-\frac{b}{2a};\,-\frac{\Delta}{4a}\right)" /></div>
      <div className="card"><b>Trục đối xứng</b><M t="x = -\frac{b}{2a}" /></div>
      <div className="card"><b>Bề lõm</b><span><M t="a > 0" /> hướng lên, <M t="a < 0" /> hướng xuống</span></div>
      <div className="card"><b>Giao với Ox</b><span>theo dấu của <M t="\Delta = b^2 - 4ac" /></span></div>
      <div className="card"><b>Cực trị</b><span>giá trị nhỏ nhất (<M t="a>0" />) hoặc lớn nhất (<M t="a<0" />) bằng <M t="-\frac{\Delta}{4a}" /></span></div>
      <p className="muted next">Bài trước: <a href="#/bai/10-15">Bài 15. Hàm số</a>. Bài tiếp theo: <a href="#/bai/10-17">Bài 17. Dấu của tam thức bậc hai</a>.</p>
    </div> },
  ];
  return (
    <LessonShell
      crumbs={[['Ôn bài', '#/on-bai/10'], ['Lớp 10', '#/on-bai/10'], ['Chương VI. Hàm số, đồ thị và ứng dụng']]}
      title="Bài 16. Hàm số bậc hai"
      lead="Parabol xuất hiện ở đường bay quả bóng, vòm cầu, cổng chào. Trong bài này bạn tự điều khiển ba hệ số a, b, c để hiểu hình dạng parabol, rồi dùng nó giải bài toán thật."
      chips={['Toán 10 · Kết nối tri thức', 'Tập 2', 'Khoảng 45 phút', '11 phần']}
      parts={parts} jump={part} />
  );
}
