import { LessonShell, Step, Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Plane, type View } from '../../ui/Plane';
import { Profit, SignLab, SignedCurve, SignTable, IneqSteps, ParamM, BallAbove, type Tri } from './lab';
import { SignBuilder, IneqDrill } from './apps';
import { Quiz15 } from './quiz';
import '../../styles/lesson.css';

function ExFig({ t, v }: { t: Tri; v: View }) {
  return <div className="fig"><Plane v={v} step={1} label={1} H={440}><SignedCurve t={t} /></Plane><SignTable t={t} /></div>;
}

export default function L10_17({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: bán giá nào thì có lãi', el: <Profit /> },
    { id: 'khai-niem', t: 'Tam thức bậc hai', el: <>
      <Box k="key" t="Định nghĩa">
        <p>Tam thức bậc hai (đối với <M t="x" />) là biểu thức có dạng</p>
        <MB t="f(x) = ax^2 + bx + c,\qquad a \ne 0." />
        <p>Nghiệm của phương trình <M t="ax^2 + bx + c = 0" /> gọi là nghiệm của tam thức. <M t="\Delta = b^2 - 4ac" /> là biệt thức; khi <M t="b = 2b'" /> có thể dùng <M t="\Delta' = b'^2 - ac" />.</p>
      </Box>
      <p>Dấu của <M t="f(x)" /> tại một điểm chính là vị trí của đồ thị so với trục Ox: phía trên là dương, phía dưới là âm. Vì vậy ta sẽ đọc dấu của tam thức từ hình parabol.</p>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: dấu theo ba trường hợp của Δ', el: <>
      <p>Mỗi bước bắt đầu ở một trường hợp của <M t="\Delta" />. Kéo điểm trên trục Ox và đọc dấu của <M t="f(x)" /> ở dòng chữ dưới hình. Bảng xét dấu cập nhật theo.</p>
      <Step n={1} t="Δ < 0: tam thức không có nghiệm" fig={<SignLab init={[1, -2, 3]} />}>
        <ol className="todo"><li>Kéo điểm đi khắp trục Ox. <M t="f(x)" /> có lúc nào đổi dấu không?</li><li>Kéo <M t="a" /> sang số âm và làm lại.</li></ol>
        <Reveal q="Bạn thấy gì?"><p>Khi <M t="\Delta < 0" />, parabol không cắt Ox nên <M t="f(x)" /> luôn <b>cùng dấu với a</b> với mọi <M t="x" />.</p></Reveal>
      </Step>
      <Step n={2} t="Δ = 0: tam thức có nghiệm kép" fig={<SignLab init={[1, -2, 1]} />}>
        <ol className="todo"><li>Đặt điểm ở bên trái và bên phải nghiệm kép <M t="x = 1" />.</li><li>Đặt đúng <M t="x = 1" />.</li></ol>
        <Reveal q="Bạn thấy gì?"><p>Parabol chỉ chạm Ox tại <M t="x = -\dfrac{b}{2a}" />. <M t="f(x)" /> cùng dấu với <M t="a" /> với mọi <M t="x \ne -\dfrac{b}{2a}" />, và bằng 0 tại đó.</p></Reveal>
      </Step>
      <Step n={3} t="Δ > 0: tam thức có hai nghiệm" fig={<SignLab init={[1, -1, -6]} />}>
        <ol className="todo"><li>Đặt điểm ở bên trái <M t="x_1 = -2" />, giữa hai nghiệm, rồi bên phải <M t="x_2 = 3" />.</li><li>Kéo <M t="a" /> sang số âm và làm lại.</li></ol>
        <Reveal q="Bạn thấy gì?"><p>Ngoài khoảng hai nghiệm, <M t="f(x)" /> cùng dấu với <M t="a" />. Trong khoảng hai nghiệm, <M t="f(x)" /> trái dấu với <M t="a" />. Học sinh hay nhớ là <b>"trong trái, ngoài cùng"</b>.</p></Reveal>
      </Step>
    </> },
    { id: 'quan-sat', t: 'Định lí về dấu của tam thức bậc hai', el: <>
      <Box k="key" t="Định lí">
        <p>Cho <M t="f(x) = ax^2 + bx + c\ (a \ne 0)" />, <M t="\Delta = b^2 - 4ac" />.</p>
        <ul className="tight">
          <li>Nếu <M t="\Delta < 0" /> thì <M t="f(x)" /> cùng dấu với <M t="a" /> với mọi <M t="x \in \mathbb{R}" />.</li>
          <li>Nếu <M t="\Delta = 0" /> thì <M t="f(x)" /> cùng dấu với <M t="a" /> với mọi <M t="x \ne -\frac{b}{2a}" /> và <M t="f\left(-\frac{b}{2a}\right) = 0" />.</li>
          <li>Nếu <M t="\Delta > 0" /> thì <M t="f(x)" /> có hai nghiệm <M t="x_1 < x_2" />; <M t="f(x)" /> cùng dấu với <M t="a" /> khi <M t="x < x_1" /> hoặc <M t="x > x_2" />, trái dấu với <M t="a" /> khi <M t="x_1 < x < x_2" />.</li>
        </ul>
      </Box>
      <Step n="A" tag="Quan sát" t="Thử tự do" fig={<SignLab init={[-1, 2, 3]} />}>
        <p>Đổi cả ba hệ số. Mỗi lần dừng lại, hãy đoán bảng xét dấu trước rồi mới bật <b>Bảng xét dấu</b> để so.</p>
        <Reveal q="Mẹo"><p>Chỉ cần hai thông tin: dấu của <M t="a" /> và các nghiệm. Viết dấu của <M t="a" /> ở hai đầu bảng, rồi đổi dấu khi đi qua mỗi nghiệm đơn. Qua nghiệm kép thì không đổi dấu.</p></Reveal>
      </Step>
    </> },
    { id: 'cach-giai', t: 'Giải bất phương trình bậc hai một ẩn', el: <>
      <Box k="key" t="Cách giải">
        <p>Bất phương trình bậc hai một ẩn có dạng <M t="ax^2 + bx + c > 0" /> (hoặc <M t="<,\ \ge,\ \le" />), với <M t="a \ne 0" />.</p>
        <ol className="tight"><li>Tính <M t="\Delta" />, tìm nghiệm của tam thức (nếu có).</li><li>Lập bảng xét dấu theo định lí.</li><li>Chọn các khoảng có dấu đúng yêu cầu. Với dấu <M t="\ge" /> hoặc <M t="\le" />, lấy thêm các nghiệm.</li></ol>
      </Box>
      <p>Chọn một bất phương trình, rồi bấm <b>Bước tiếp</b>. Ở bước cuối, tập nghiệm được tô trên trục Ox.</p>
      <IneqSteps />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <Step n={1} tag="Ví dụ" t="Giải bất phương trình" fig={<ExFig t={[2, -3, -5]} v={{ x0: -3, x1: 5, y0: -8, y1: 6 }} />}>
        <p>Giải bất phương trình <M t="2x^2 - 3x - 5 \ge 0" />.</p>
        <Reveal q="Xem lời giải">
          <p><M t="\Delta = 9 + 40 = 49" />, tam thức có hai nghiệm <M t="x_1 = -1" />, <M t="x_2 = \dfrac{5}{2}" />. Hệ số <M t="a = 2 > 0" />.</p>
          <p>Từ bảng xét dấu, <M t="f(x) \ge 0" /> khi <M t="x \le -1" /> hoặc <M t="x \ge \dfrac{5}{2}" />.</p>
          <p>Tập nghiệm <M t="S = (-\infty;\,-1] \cup \left[\dfrac{5}{2};\,+\infty\right)" />.</p>
        </Reveal>
      </Step>
      <Step n={2} tag="Ví dụ" t="Bài toán có tham số" fig={<ParamM />}>
        <p>Tìm <M t="m" /> để <M t="x^2 - 2mx + 4 > 0" /> với mọi <M t="x \in \mathbb{R}" />. Kéo thanh <M t="m" /> để thử trước khi xem lời giải.</p>
        <Reveal q="Xem lời giải">
          <p>Hệ số <M t="a = 1 > 0" />. Tam thức dương với mọi <M t="x" /> khi và chỉ khi <M t="\Delta' < 0" />:</p>
          <MB t="\Delta' = m^2 - 4 < 0 \Leftrightarrow -2 < m < 2." />
        </Reveal>
      </Step>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: quả bóng ở trên cao bao lâu', el: <BallAbove /> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <h3 className="sub">Tự lập bảng xét dấu, câu mới vô hạn</h3>
      <SignBuilder />
      <h3 className="sub">Chọn đúng tập nghiệm</h3>
      <IneqDrill />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <div className="sum">
      <div className="card"><b>Tam thức</b><M t="f(x) = ax^2 + bx + c,\ a \ne 0" /></div>
      <div className="card"><b>Δ &lt; 0</b><span><M t="f(x)" /> cùng dấu với <M t="a" /> với mọi <M t="x" /></span></div>
      <div className="card"><b>Δ = 0</b><span>cùng dấu với <M t="a" /> với mọi <M t="x \ne -\frac{b}{2a}" /></span></div>
      <div className="card"><b>Δ &gt; 0</b><span>trong khoảng hai nghiệm trái dấu <M t="a" />, ngoài khoảng cùng dấu <M t="a" /></span></div>
      <div className="card"><b>Giải bất phương trình</b><span>tìm nghiệm, lập bảng xét dấu, chọn khoảng</span></div>
      <div className="card"><b>Luôn dương</b><span><M t="f(x) > 0\ \forall x \Leftrightarrow a > 0,\ \Delta < 0" /></span></div>
      <p className="muted next">Bài trước: <a href="#/bai/10-16">Bài 16. Hàm số bậc hai</a>. Bài tiếp theo: <a href="#/bai/10-18">Bài 18. Phương trình quy về phương trình bậc hai</a>.</p>
    </div> },
  ];
  return (
    <LessonShell
      crumbs={[['Ôn bài', '#/on-bai/10'], ['Lớp 10', '#/on-bai/10'], ['Chương VI. Hàm số, đồ thị và ứng dụng']]}
      title="Bài 17. Dấu của tam thức bậc hai"
      lead="Bán giá nào thì có lãi, quả bóng ở trên cao bao lâu: những câu hỏi này đều quy về việc xét xem một biểu thức bậc hai khi nào dương, khi nào âm. Bạn sẽ đọc dấu ngay trên parabol, rồi dùng nó để giải bất phương trình."
      chips={['Toán 10 · Kết nối tri thức', 'Tập 2', 'Khoảng 45 phút', '10 phần']}
      parts={parts} jump={part} />
  );
}
