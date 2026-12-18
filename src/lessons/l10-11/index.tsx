import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { Work, DotLab } from './lab';
import { Quiz15 } from './quiz';

const P = (x: number, y: number) => `(${x};\\,${y})`;
const par = (v: number) => v < 0 ? `(${v})` : `${v}`;
function gen(): DrillQ {
  const k = rnd(0, 2);
  if (k === 0) {
    const a = [rnd(-5, 5), rnd(-5, 5)], b = [rnd(-5, 5), rnd(-5, 5)], d = a[0] * b[0] + a[1] * b[1];
    return { q: <>Cho <M t={`\\vec a = ${P(a[0], a[1])},\\ \\vec b = ${P(b[0], b[1])}`} />. Tính <M t="\vec a\cdot\vec b" />.</>, ans: d, why: <><M t={`${par(a[0])}\\cdot ${par(b[0])} + ${par(a[1])}\\cdot ${par(b[1])} = ${d}`} />.</> };
  }
  if (k === 1) {
    const [a, b, g] = pickOne<[number[], number[], number]>([[[1, 0], [1, 1], 45], [[1, 1], [-1, 1], 90], [[1, 0], [-1, 1], 135], [[2, 0], [0, 3], 90], [[1, 1], [2, 2], 0], [[1, 2], [-2, -4], 180], [[3, 1], [1, 2], 45], [[1, 0], [-2, 0], 180], [[2, 1], [1, 3], 45], [[1, 3], [2, -4], 135]]);
    const opts0 = [0, 45, 90, 135, 180];
    const [opts, ans] = mix([g, ...opts0.filter(x => x !== g).sort(() => Math.random() - .5).slice(0, 3)].map(x => <M t={`${x}^\\circ`} />));
    const d = a[0] * b[0] + a[1] * b[1];
    return { q: <>Góc giữa <M t={`\\vec a = ${P(a[0], a[1])}`} /> và <M t={`\\vec b = ${P(b[0], b[1])}`} /> là</>, opts, ans, why: <><M t={`\\cos = \\dfrac{${d}}{\\sqrt{${a[0] ** 2 + a[1] ** 2}}\\cdot\\sqrt{${b[0] ** 2 + b[1] ** 2}}}`} />, ứng với <M t={`${g}^\\circ`} />.</> };
  }
  const x = pickOne([1, 2, -1, 3]), y = pickOne([1, -1, 2, -3, 4]), t = pickOne([1, -1, 2, -2]);
  const c = x * t, m = -y * t;
  return { q: <>Tìm <M t="m" /> để <M t={`\\vec a = ${P(x, y)}`} /> vuông góc với <M t={`\\vec b = (m;\\,${c})`} />.</>, ans: m, why: <><M t={`${par(x)}\\cdot m + ${par(y)}\\cdot ${par(c)} = 0`} />, nên <M t={`m = ${m}`} />.</> };
}

export default function L10_11({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: công của lực kéo', el: <Work /> },
    { id: 'khai-niem', t: 'Góc giữa hai vectơ và tích vô hướng', el: <>
      <Box k="key" t="Góc giữa hai vectơ">
        <p>Cho <M t="\vec a, \vec b" /> khác <M t="\vec 0" />. Từ một điểm <M t="O" /> vẽ <M t="\overrightarrow{OA} = \vec a" />, <M t="\overrightarrow{OB} = \vec b" />. Góc <M t="\widehat{AOB}" /> (từ <M t="0^\circ" /> đến <M t="180^\circ" />) là góc giữa hai vectơ, kí hiệu <M t="(\vec a, \vec b)" />.</p>
      </Box>
      <Box k="key" t="Tích vô hướng">
        <MB t="\vec a\cdot\vec b = |\vec a|\,|\vec b|\cos(\vec a, \vec b)." />
        <p>Biểu thức tọa độ: với <M t="\vec a = (x;\,y),\ \vec b = (x';\,y')" />,</p>
        <MB t="\vec a\cdot\vec b = xx' + yy',\qquad \cos(\vec a, \vec b) = \frac{xx' + yy'}{\sqrt{x^2 + y^2}\,\sqrt{x'^2 + y'^2}},\qquad \vec a \perp \vec b \iff xx' + yy' = 0." />
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: kéo hai vectơ', el: <>
      <ol className="todo"><li>Kéo <M t="\vec v" /> quanh gốc, theo dõi dấu của tích.</li><li>Tìm vị trí để tích bằng 0, ví dụ <M t="\vec u = (4;\,1)" />, <M t="\vec v = (-1;\,4)" />.</li><li>So hai dòng: công thức theo góc và công thức tọa độ luôn cho cùng một số.</li></ol>
      <DotLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: tích vô hướng và hình chiếu', el: <>
      <p>Bật <b>Hiện hình chiếu</b> ở hình trên. Đoạn màu cam là hình chiếu của <M t="\vec v" /> lên giá của <M t="\vec u" />.</p>
      <Reveal q="Kết luận">
        <ul>
          <li><M t="\vec u\cdot\vec v = |\vec u|\cdot" /> (độ dài đại số của hình chiếu <M t="\vec v" /> lên <M t="\vec u" />).</li>
          <li>Hình chiếu cùng hướng <M t="\vec u" />: tích dương. Ngược hướng: tích âm. Suy biến thành một điểm: tích bằng 0.</li>
          <li>Tính chất: giao hoán, phân phối với phép cộng, <M t="\vec a^2 = |\vec a|^2" />.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Tính tích vô hướng trong hình"><p>Tìm độ dài và góc giữa hai vectơ (đưa về chung điểm đầu), hoặc chèn điểm để tách thành các tích dễ tính.</p></Box>
      <Box k="note" t="Tính góc, chứng minh vuông góc"><p>Dùng công thức tọa độ; vuông góc khi tích bằng 0.</p></Box>
      <Box k="note" t="Tính độ dài"><p><M t="|\vec a + \vec b|^2 = |\vec a|^2 + 2\vec a\cdot\vec b + |\vec b|^2" />.</p></Box>
      <Stepper title={<>Cho <M t="|\vec a| = 2,\ |\vec b| = 3,\ (\vec a, \vec b) = 120^\circ" />. Tính <M t="|\vec a + \vec b|" />.</>} steps={[
        <><M t="\vec a\cdot\vec b = 2\cdot 3\cdot\left(-\tfrac12\right) = -3" />.</>,
        <><M t="|\vec a + \vec b|^2 = 4 + 2\cdot(-3) + 9 = 7" />.</>,
        <><M t="|\vec a + \vec b| = \sqrt7" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Cho <M t="A(1;\,2),\ B(4;\,3),\ C(2;\,5)" />. Tính góc <M t="\widehat{BAC}" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\overrightarrow{AB} = (3;\,1)" />, <M t="\overrightarrow{AC} = (1;\,3)" />. <M t="\cos A = \dfrac{3 + 3}{\sqrt{10}\cdot\sqrt{10}} = \dfrac35" />, nên <M t="\widehat{BAC} \approx 53{,}13^\circ" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Hình vuông <M t="ABCD" /> cạnh <M t="a" />. Tính <M t="\overrightarrow{AB}\cdot\overrightarrow{AC}" /> và <M t="\overrightarrow{AC}\cdot\overrightarrow{BD}" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\overrightarrow{AB}\cdot\overrightarrow{AC} = a\cdot a\sqrt2\cdot\cos 45^\circ = a^2" />. Hai đường chéo vuông góc nên <M t="\overrightarrow{AC}\cdot\overrightarrow{BD} = 0" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: công cơ học và kiểm tra vuông góc', el: <>
      <p>Công của lực <M t="\vec F" /> làm vật dời <M t="\vec d" /> là <M t="A = \vec F\cdot\vec d" />. Kĩ sư xây dựng dùng tích vô hướng bằng 0 để kiểm tra hai bức tường, hai thanh dầm có vuông góc không.</p>
      <Judge items={[
        ['Lực vuông góc với hướng dịch chuyển thì không sinh công.', true, '\\(\\cos 90^\\circ = 0\\).'],
        ['Người xách túi đi ngang trên sàn phẳng sinh công lên túi bằng 0 (bỏ qua lúc nhấc lên).', true, 'Lực giữ túi thẳng đứng, dịch chuyển nằm ngang.'],
        ['Nếu \\(\\vec a\\cdot\\vec b = \\vec a\\cdot\\vec c\\) thì \\(\\vec b = \\vec c\\).', false, 'Chỉ suy ra \\(\\vec a \\perp (\\vec b - \\vec c)\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Ba dạng: tích vô hướng từ tọa độ, góc giữa hai vectơ, điều kiện vuông góc.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-10" next="10-12" items={[
      ['Định nghĩa', <><M t="\vec a\cdot\vec b = |\vec a||\vec b|\cos(\vec a, \vec b)" /></>],
      ['Tọa độ', <><M t="xx' + yy'" /></>],
      ['Vuông góc', <><M t="\vec a\cdot\vec b = 0" /></>],
      ['Góc', <><M t="\cos = \tfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}" /></>],
      ['Bình phương', <><M t="\vec a^2 = |\vec a|^2" /></>],
      ['Dấu', <>dương: góc nhọn; âm: góc tù</>],
    ]} /> },
  ];
  return <Page id="10-11" part={part} parts={parts} lead="Một con số gói cả độ dài lẫn góc giữa hai vectơ. Bạn kéo hai vectơ trên hệ trục và thấy tích vô hướng đổi dấu đúng lúc góc vượt qua 90°." />;
}
