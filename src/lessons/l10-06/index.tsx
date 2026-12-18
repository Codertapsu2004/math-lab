import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, type DrillQ } from '../../ui/kit';
import { Lake, TriLab, AreaLab } from './lab';
import { Quiz15 } from './quiz';

const r2 = (v: number) => Math.round(v * 100) / 100;
const vn = (v: number) => String(r2(v)).replace('.', '{,}');
function gen(): DrillQ {
  const k = rnd(0, 2), D = Math.PI / 180;
  if (k === 0) {
    const b = rnd(3, 9), c = rnd(3, 9), A = pickOne([30, 45, 60, 90, 120, 135, 150]);
    const a = Math.sqrt(b * b + c * c - 2 * b * c * Math.cos(A * D));
    return { q: <>Tam giác <M t="ABC" /> có <M t={`b = ${b},\\ c = ${c},\\ \\widehat{A} = ${A}^\\circ`} />. Tính <M t="a" /> (làm tròn đến hàng phần trăm).</>, ans: r2(a), tol: 0.011, why: <><M t={`a^2 = ${b * b} + ${c * c} - 2\\cdot ${b}\\cdot ${c}\\cos ${A}^\\circ \\approx ${vn(a * a)}`} />, nên <M t={`a \\approx ${vn(a)}`} />.</> };
  }
  if (k === 1) {
    const a = rnd(4, 12), B = pickOne([30, 40, 45, 50, 60, 70]), C = pickOne([40, 45, 60, 75, 80]);
    const A = 180 - B - C, b = a * Math.sin(B * D) / Math.sin(A * D);
    return { q: <>Tam giác <M t="ABC" /> có <M t={`a = ${a},\\ \\widehat{B} = ${B}^\\circ,\\ \\widehat{C} = ${C}^\\circ`} />. Tính <M t="b" /> (làm tròn đến hàng phần trăm).</>, ans: r2(b), tol: 0.011, why: <><M t={`\\widehat{A} = ${A}^\\circ`} />, <M t={`b = \\dfrac{a\\sin B}{\\sin A} = \\dfrac{${a}\\sin ${B}^\\circ}{\\sin ${A}^\\circ} \\approx ${vn(b)}`} />.</> };
  }
  const T = pickOne<[number, number, number]>([[3, 4, 5], [5, 12, 13], [6, 8, 10], [13, 14, 15], [5, 5, 6], [7, 8, 9], [4, 13, 15]]);
  const [a, b, c] = T, p = (a + b + c) / 2, S = Math.sqrt(p * (p - a) * (p - b) * (p - c));
  return { q: <>Tính diện tích tam giác có ba cạnh <M t={`${a},\\ ${b},\\ ${c}`} /> (làm tròn đến hàng phần trăm).</>, ans: r2(S), tol: 0.011, why: <><M t={`p = ${vn(p)},\\ S = \\sqrt{${vn(p)}\\cdot ${vn(p - a)}\\cdot ${vn(p - b)}\\cdot ${vn(p - c)}} \\approx ${vn(S)}`} />.</> };
}

export default function L10_06({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: đo khoảng cách qua hồ', el: <Lake /> },
    { id: 'khai-niem', t: 'Kí hiệu và hai định lí', el: <>
      <p>Trong tam giác <M t="ABC" />, kí hiệu <M t="a = BC,\ b = CA,\ c = AB" />; <M t="R" />, <M t="r" /> là bán kính đường tròn ngoại tiếp, nội tiếp; <M t="p = \tfrac{a + b + c}{2}" /> là nửa chu vi; <M t="S" /> là diện tích.</p>
      <Box k="key" t="Định lí côsin">
        <MB t="a^2 = b^2 + c^2 - 2bc\cos A,\quad b^2 = c^2 + a^2 - 2ca\cos B,\quad c^2 = a^2 + b^2 - 2ab\cos C." />
        <p>Hệ quả: <M t="\cos A = \dfrac{b^2 + c^2 - a^2}{2bc}" />, tương tự cho <M t="B, C" />.</p>
      </Box>
      <Box k="key" t="Định lí sin">
        <MB t="\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R." />
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: kéo ba đỉnh tam giác', el: <>
      <ol className="todo"><li>Kéo các đỉnh <b>A</b>, <b>B</b>, <b>C</b>; bảng cho độ dài ba cạnh và ba góc.</li><li>Ở chế độ <b>Định lí côsin</b>, so hai dòng: <M t="a^2" /> và vế phải.</li><li>Chuyển sang <b>Định lí sin</b>: xem đường tròn ngoại tiếp và bốn tỉ số.</li></ol>
      <TriLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: bốn công thức diện tích', el: <>
      <p>Kéo tam giác dưới đây. Bốn công thức dùng bốn bộ dữ kiện khác nhau, nhưng luôn ra cùng một số. Vòng tròn màu xanh là đường tròn nội tiếp, bán kính <M t="r" />.</p>
      <AreaLab />
      <Reveal q="Chọn công thức nào?">
        <ul>
          <li>Biết hai cạnh và góc xen giữa: <M t="S = \tfrac12 bc\sin A" />.</li>
          <li>Biết ba cạnh: Heron.</li>
          <li>Cần <M t="R" /> hoặc <M t="r" />: tính <M t="S" /> trước, rồi <M t="R = \tfrac{abc}{4S}" />, <M t="r = \tfrac{S}{p}" />.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Giải tam giác: ba trường hợp', el: <>
      <p>Giải tam giác là tìm các cạnh, góc còn lại khi biết ba yếu tố (trong đó có ít nhất một cạnh).</p>
      <Box k="note" t="Biết hai cạnh và góc xen giữa (c.g.c)"><p>Định lí côsin tìm cạnh thứ ba, rồi hệ quả côsin tìm góc.</p></Box>
      <Box k="note" t="Biết ba cạnh (c.c.c)"><p>Hệ quả côsin tìm từng góc.</p></Box>
      <Box k="note" t="Biết một cạnh và hai góc (g.c.g)"><p>Góc thứ ba bằng <M t="180^\circ" /> trừ hai góc kia, rồi định lí sin tìm hai cạnh.</p></Box>
      <Stepper title={<>Giải tam giác <M t="ABC" /> biết <M t="b = 8,\ c = 5,\ \widehat{A} = 60^\circ" />.</>} steps={[
        <><M t="a^2 = 64 + 25 - 2\cdot 8\cdot 5\cdot \tfrac12 = 49" />, nên <M t="a = 7" />.</>,
        <><M t="\cos B = \dfrac{a^2 + c^2 - b^2}{2ac} = \dfrac{49 + 25 - 64}{70} = \dfrac17" />, nên <M t="\widehat{B} \approx 81{,}79^\circ" />.</>,
        <><M t="\widehat{C} = 180^\circ - 60^\circ - 81{,}79^\circ \approx 38{,}21^\circ" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Tam giác <M t="ABC" /> có <M t="a = 13,\ b = 14,\ c = 15" />. Tính <M t="S, R, r" />.</p>
        <Reveal q="Xem lời giải"><p><M t="p = 21" />, <M t="S = \sqrt{21\cdot 8\cdot 7\cdot 6} = 84" />. <M t="R = \dfrac{13\cdot 14\cdot 15}{4\cdot 84} = \dfrac{65}{8}" />, <M t="r = \dfrac{84}{21} = 4" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Tam giác <M t="ABC" /> có <M t="a = 10,\ \widehat{B} = 45^\circ,\ \widehat{C} = 75^\circ" />. Tính <M t="b" /> và <M t="R" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\widehat{A} = 60^\circ" />, <M t="2R = \dfrac{10}{\sin 60^\circ} = \dfrac{20}{\sqrt3}" />, nên <M t="R = \dfrac{10\sqrt3}{3} \approx 5{,}77" />. <M t="b = 2R\sin 45^\circ = \dfrac{20}{\sqrt3}\cdot\dfrac{\sqrt2}{2} = \dfrac{10\sqrt6}{3} \approx 8{,}16" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: đo đạc thực tế', el: <>
      <div className="card ex">
        <p><b>Đo chiều cao tháp.</b> Đứng ở <M t="A" /> nhìn đỉnh tháp với góc nâng <M t="30^\circ" />, tiến thêm <M t="40" /> m đến <M t="B" /> thì góc nâng là <M t="60^\circ" />. Tháp cao bao nhiêu?</p>
        <Reveal q="Xem lời giải"><p>Gọi <M t="T" /> là đỉnh tháp. Trong tam giác <M t="ABT" />: <M t="\widehat{A} = 30^\circ" />, <M t="\widehat{ABT} = 120^\circ" />, nên <M t="\widehat{T} = 30^\circ" />, tam giác cân và <M t="BT = AB = 40" />. Chiều cao <M t="h = BT\sin 60^\circ = 20\sqrt3 \approx 34{,}64" /> m.</p></Reveal>
      </div>
      <Judge items={[
        ['Biết ba góc của tam giác thì giải được tam giác.', false, 'Ba góc chỉ cho hình dạng, thiếu kích thước: cần ít nhất một cạnh.'],
        ['Tam giác có \\(a = 7,\\ b = 8,\\ c = 9\\) là tam giác nhọn.', true, 'Cạnh lớn nhất \\(c = 9\\): \\(81 < 49 + 64\\), góc lớn nhất nhọn.'],
        ['Nếu \\(\\widehat{A} = 90^\\circ\\) thì \\(a = 2R\\).', true, 'Định lí sin với \\(\\sin 90^\\circ = 1\\): cạnh huyền là đường kính.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Ba dạng xen kẽ: tìm cạnh bằng định lí côsin, bằng định lí sin, và diện tích theo Heron.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-5" next="10-7" items={[
      ['Định lí côsin', <><M t="a^2 = b^2 + c^2 - 2bc\cos A" /></>],
      ['Định lí sin', <><M t="\tfrac{a}{\sin A} = \tfrac{b}{\sin B} = \tfrac{c}{\sin C} = 2R" /></>],
      ['Diện tích', <><M t="\tfrac12 bc\sin A = \sqrt{p(p-a)(p-b)(p-c)} = \tfrac{abc}{4R} = pr" /></>],
      ['Nhận dạng góc', <><M t="a^2 > b^2 + c^2 \Leftrightarrow A" /> tù</>],
      ['Giải tam giác', <>c.g.c và c.c.c dùng côsin; g.c.g dùng sin</>],
      ['Ứng dụng', <>đo khoảng cách, chiều cao không tới được</>],
    ]} /> },
  ];
  return <Page id="10-6" part={part} parts={parts} lead="Ba đỉnh kéo được, ba cạnh và ba góc đổi theo. Bạn tự kiểm chứng định lí côsin, định lí sin và bốn công thức diện tích, rồi dùng chúng đo những khoảng cách không đo thẳng được." />;
}
