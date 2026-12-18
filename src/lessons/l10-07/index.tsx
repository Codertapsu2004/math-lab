import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { Plane } from '../../ui/Plane';
import { Arrow, type V } from '../../ui/Vec';
import { Wind, TwoVec, Hexa, rel } from './lab';
import { Quiz15 } from './quiz';

const NAMES = ['Bằng nhau', 'Cùng hướng, khác độ dài', 'Ngược hướng', 'Không cùng phương'];
function gen(): DrillQ {
  const nz = () => { let x = 0, y = 0; while (!x && !y) { x = rnd(-3, 3); y = rnd(-2, 2); } return [x, y] as V; };
  const k = rnd(0, 3);
  let u = nz(), v: V;
  if (k === 1 || k === 2) { do { u = [rnd(-2, 2), rnd(-1, 1)]; } while (!u[0] && !u[1]); }
  const m = k === 2 ? -pickOne([1, 2]) : 2;
  if (k === 0) v = u;
  else if (k === 3) { do { v = nz(); } while (rel(u, v).para); }
  else v = [u[0] * m, u[1] * m];
  const r = rel(u, v), want = r.equal ? 0 : r.para ? (r.same ? 1 : 2) : 3;
  const a: V = [-6, rnd(-2, 1)], c: V = [1, rnd(-2, 1)];
  const [opts, ans] = mix([NAMES[want], ...NAMES.filter((_, i) => i !== want)]);
  return {
    q: <>Quan sát hai vectơ trên lưới ô vuông. Quan hệ giữa <M t="\vec a" /> (xanh) và <M t="\vec b" /> (hồng) là gì?
      <Plane v={{ x0: -7, x1: 8, y0: -4, y1: 4 }} H={190} noAxes noNums><Arrow a={a} b={[a[0] + u[0], a[1] + u[1]]} cls="v1" /><Arrow a={c} b={[c[0] + v[0], c[1] + v[1]]} cls="v2" /></Plane></>,
    opts, ans,
    why: <>Đếm ô: <M t={`\\vec a`} /> đi <M t={`(${u[0]};\\,${u[1]})`} />, <M t={`\\vec b`} /> đi <M t={`(${v[0]};\\,${v[1]})`} />. {NAMES[want]}.</>,
  };
}

export default function L10_07({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: gió đẩy thuyền', el: <Wind /> },
    { id: 'khai-niem', t: 'Vectơ, độ dài, phương và hướng', el: <>
      <Box k="key" t="Định nghĩa">
        <p><b>Vectơ</b> là một đoạn thẳng có hướng. Vectơ có điểm đầu <M t="A" />, điểm cuối <M t="B" /> kí hiệu <M t="\overrightarrow{AB}" />; cũng viết gọn <M t="\vec a,\ \vec u" />.</p>
        <p><b>Độ dài</b> <M t="|\overrightarrow{AB}| = AB" />. Đường thẳng đi qua <M t="A, B" /> gọi là <b>giá</b> của vectơ.</p>
      </Box>
      <Box k="key" t="Cùng phương, cùng hướng, bằng nhau">
        <p>Hai vectơ <b>cùng phương</b> nếu giá song song hoặc trùng nhau. Cùng phương thì hoặc <b>cùng hướng</b>, hoặc <b>ngược hướng</b>.</p>
        <MB t="\vec a = \vec b \iff \vec a,\ \vec b \text{ cùng hướng và } |\vec a| = |\vec b|." />
        <p><b>Vectơ-không</b> <M t="\vec 0 = \overrightarrow{AA}" /> có độ dài 0, cùng phương, cùng hướng với mọi vectơ.</p>
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: kéo bốn đầu mút', el: <>
      <ol className="todo"><li>Kéo <b>C</b>, <b>D</b> sao cho <M t="\overrightarrow{CD}" /> song song với <M t="\overrightarrow{AB}" />: dòng “cùng phương” sáng lên.</li><li>Đổi chỗ <b>C</b>, <b>D</b>: vẫn cùng phương nhưng hết cùng hướng.</li><li>Chỉnh để cả bốn dòng đều đúng: hai vectơ bằng nhau.</li></ol>
      <TwoVec />
      <Reveal q="Bạn thấy gì?">
        <ul>
          <li>Hai vectơ bằng nhau có thể nằm ở hai chỗ khác nhau: vectơ được phép “tịnh tiến”.</li>
          <li>Cùng độ dài chưa đủ để bằng nhau; cùng phương cũng chưa đủ.</li>
          <li>Khi <M t="\overrightarrow{AB} = \overrightarrow{CD}" /> và bốn điểm không thẳng hàng, <M t="ABDC" /> là hình bình hành.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'quan-sat', t: 'Quan sát: vectơ trong lục giác đều', el: <Hexa /> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Chứng minh hai vectơ bằng nhau">
        <p>Chỉ ra một hình bình hành: <M t="ABCD" /> là hình bình hành <M t="\iff \overrightarrow{AB} = \overrightarrow{DC}" />.</p>
      </Box>
      <Box k="note" t="Đếm vectơ">
        <p>Với <M t="n" /> điểm, mỗi cặp có thứ tự cho một vectơ khác <M t="\vec 0" />: có <M t="n(n - 1)" /> vectơ.</p>
      </Box>
      <Box k="note" t="Chứng minh ba điểm thẳng hàng">
        <p><M t="A, B, C" /> thẳng hàng <M t="\iff \overrightarrow{AB},\ \overrightarrow{AC}" /> cùng phương.</p>
      </Box>
      <Stepper title={<>Cho tứ giác <M t="ABCD" />, <M t="M, N, P, Q" /> là trung điểm <M t="AB, BC, CD, DA" />. Chứng minh <M t="\overrightarrow{MN} = \overrightarrow{QP}" />.</>} steps={[
        <>Trong tam giác <M t="ABC" />, <M t="MN" /> là đường trung bình: <M t="MN \parallel AC" />, <M t="MN = \tfrac12 AC" />.</>,
        <>Trong tam giác <M t="ADC" />, <M t="QP \parallel AC" />, <M t="QP = \tfrac12 AC" />.</>,
        <>Vậy <M t="\overrightarrow{MN}, \overrightarrow{QP}" /> cùng hướng với <M t="\overrightarrow{AC}" /> và cùng độ dài: <M t="\overrightarrow{MN} = \overrightarrow{QP}" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Cho tam giác <M t="ABC" />. Có bao nhiêu vectơ khác <M t="\vec 0" /> có điểm đầu, điểm cuối là các đỉnh?</p>
        <Reveal q="Xem lời giải"><p><M t="3\cdot 2 = 6" /> vectơ: <M t="\overrightarrow{AB}, \overrightarrow{BA}, \overrightarrow{AC}, \overrightarrow{CA}, \overrightarrow{BC}, \overrightarrow{CB}" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Hình vuông <M t="ABCD" /> cạnh 2. Tính <M t="|\overrightarrow{AC}|" /> và tìm vectơ bằng <M t="\overrightarrow{AD}" />.</p>
        <Reveal q="Xem lời giải"><p><M t="|\overrightarrow{AC}| = AC = 2\sqrt2" />. Vectơ bằng <M t="\overrightarrow{AD}" /> là <M t="\overrightarrow{BC}" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: đại lượng vô hướng và có hướng', el: <>
      <p>Trong Vật lí, lực, vận tốc, độ dịch chuyển là đại lượng có hướng, biểu diễn bằng vectơ. Khối lượng, nhiệt độ, thời gian chỉ cần một con số.</p>
      <Judge items={[
        ['Vận tốc gió 20 km/h hướng Đông Bắc là một vectơ.', true, 'Có cả độ lớn và hướng.'],
        ['Nhiệt độ 30°C cần biểu diễn bằng vectơ.', false, 'Nhiệt độ chỉ có độ lớn, là đại lượng vô hướng.'],
        ['Hai lực cùng độ lớn 5 N thì bằng nhau.', false, 'Còn phải cùng hướng. Hai lực 5 N ngược hướng triệt tiêu nhau.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Đếm ô trên lưới để nhận ra quan hệ giữa hai vectơ.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-6" next="10-8" items={[
      ['Vectơ', <>đoạn thẳng có hướng <M t="\overrightarrow{AB}" />, độ dài <M t="AB" /></>],
      ['Cùng phương', <>giá song song hoặc trùng nhau</>],
      ['Bằng nhau', <>cùng hướng và cùng độ dài</>],
      ['Vectơ-không', <><M t="\vec 0" />, cùng hướng với mọi vectơ</>],
      ['Hình bình hành', <><M t="ABCD \iff \overrightarrow{AB} = \overrightarrow{DC}" /></>],
      ['Thẳng hàng', <><M t="\overrightarrow{AB}, \overrightarrow{AC}" /> cùng phương</>],
    ]} /> },
  ];
  return <Page id="10-7" part={part} parts={parts} lead="Có những đại lượng một con số không tả hết: gió, lực, vận tốc. Bạn kéo các mũi tên trên lưới để thấy thế nào là cùng phương, cùng hướng và bằng nhau." />;
}
