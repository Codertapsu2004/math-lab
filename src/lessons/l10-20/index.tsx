import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { House, TwoLines, relate } from './lab';
import { Quiz15 } from './quiz';
import { eqTex, P, dist, type L3 } from '../../ui/Line';

const r0 = () => { let v = 0; while (v === 0) v = rnd(-4, 4); return v; };
const p = (v: number) => v < 0 ? `(${v})` : `${v}`;
function gen(): DrillQ {
  const k = rnd(0, 3);
  if (k === 0) {
    const a = r0(), b = r0(), c = rnd(-5, 5), t = rnd(0, 2), m = pickOne([2, -2, 3, -1]);
    const l2: L3 = t === 0 ? [m * a, m * b, m * c] : t === 1 ? [m * a, m * b, m * c + pickOne([1, 2, -3])] : [r0(), r0(), rnd(-5, 5)];
    const r = relate([a, b, c], l2), right = r.kind === 'same' ? 'Trùng nhau' : r.kind === 'par' ? 'Song song' : Math.abs(r.ang - 90) < 1e-9 ? 'Vuông góc' : 'Cắt nhau nhưng không vuông góc';
    const [opts, ans] = mix([right, ...['Trùng nhau', 'Song song', 'Vuông góc', 'Cắt nhau nhưng không vuông góc'].filter(x => x !== right)]);
    return { q: <>Vị trí tương đối của <M t={`\\Delta_1: ${eqTex([a, b, c])}`} /> và <M t={`\\Delta_2: ${eqTex(l2)}`} /> là</>, opts, ans, why: <>So hai vectơ pháp tuyến <M t={`${P(a, b)}`} /> và <M t={`${P(l2[0], l2[1])}`} />: {r.kind === 'cut' ? <>không cùng phương nên cắt nhau{Math.abs(r.ang - 90) < 1e-9 ? <>, tích vô hướng bằng 0 nên vuông góc</> : null}.</> : <>cùng phương; {r.kind === 'same' ? 'hệ số c cũng tỉ lệ nên trùng nhau' : 'hệ số c không cùng tỉ lệ nên song song'}.</>}</> };
  }
  if (k === 1) {
    const [n1, n2, g] = pickOne<[[number, number], [number, number], number]>([[[1, 0], [1, 1], 45], [[1, 1], [1, -1], 90], [[1, 0], [1, Math.sqrt(3)], 60], [[2, -1], [1, 3], 45], [[1, 2], [3, 1], 45], [[1, 3], [2, -1], 45], [[3, 1], [1, 2], 45], [[1, -1], [0, 1], 45]]);
    const c1 = rnd(-4, 4), c2 = rnd(-4, 4);
    const t = (v: number) => Math.abs(v - Math.sqrt(3)) < 1e-9 ? '\\sqrt3' : `${v}`;
    const eq = (n: [number, number], c: number) => n[1] === Math.sqrt(3) ? `x + \\sqrt3\\,y${c === 0 ? '' : ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}`} = 0` : eqTex([n[0], n[1], c]);
    const [opts, ans] = mix([g, ...[30, 45, 60, 90].filter(x => x !== g)].map(x => <M t={`${x}^\\circ`} />));
    return { q: <>Góc giữa hai đường thẳng <M t={eq(n1, c1)} /> và <M t={eq(n2, c2)} /> bằng</>, opts, ans, why: <><M t={`\\cos\\varphi = \\frac{|${t(n1[0])}\\cdot ${t(n2[0])} + ${p(n1[1])}\\cdot ${t(n2[1]) === '\\sqrt3' ? '\\sqrt3' : p(n2[1])}|}{\\sqrt{${n1[0] ** 2 + n1[1] ** 2}}\\cdot\\sqrt{${Math.round(n2[0] ** 2 + n2[1] ** 2)}}}`} />, ứng với <M t={`${g}^\\circ`} />.</> };
  }
  if (k === 2) {
    const [a, b] = pickOne([[3, 4], [4, -3], [1, 0], [0, 1], [5, 12], [6, 8], [1, 1], [2, 1]]), c = rnd(-8, 8), x = rnd(-4, 4), y = rnd(-4, 4), d = dist([a, b, c], x, y);
    return { q: <>Tính khoảng cách từ <M t={`M${P(x, y)}`} /> đến đường thẳng <M t={eqTex([a, b, c])} /> (làm tròn đến hàng phần trăm).</>, ans: Math.round(d * 100) / 100, tol: 0.006, why: <><M t={`d = \\frac{|${a}\\cdot ${p(x)} + ${p(b)}\\cdot ${p(y)} + ${p(c)}|}{\\sqrt{${a * a} + ${b * b}}} = \\frac{${Math.abs(a * x + b * y + c)}}{\\sqrt{${a * a + b * b}}} \\approx ${(Math.round(d * 100) / 100).toString().replace('.', '{,}')}`} />.</> };
  }
  const x0 = rnd(-3, 3), y0 = rnd(-3, 3), a1 = r0(), b1 = r0();
  let a2 = r0(), b2 = r0(); while (a1 * b2 - a2 * b1 === 0) { a2 = r0(); b2 = r0(); }
  const l1: L3 = [a1, b1, -a1 * x0 - b1 * y0], l2: L3 = [a2, b2, -a2 * x0 - b2 * y0], w = rnd(0, 1);
  return { q: <>Hai đường thẳng <M t={eqTex(l1)} /> và <M t={eqTex(l2)} /> cắt nhau tại <M t="I" />. Tìm {w ? 'tung độ' : 'hoành độ'} của <M t="I" />.</>, ans: w ? y0 : x0, tol: 1e-9, why: <>Giải hệ hai phương trình được <M t={`I${P(x0, y0)}`} />.</> };
}

export default function L10_20({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: đường ngắn nhất ra đường lớn', el: <House /> },
    { id: 'khai-niem', t: 'Vị trí tương đối, góc, khoảng cách', el: <>
      <Box k="key" t="Vị trí tương đối">
        <p>Cho <M t="\Delta_1: a_1x + b_1y + c_1 = 0" /> và <M t="\Delta_2: a_2x + b_2y + c_2 = 0" />. Số giao điểm bằng số nghiệm của hệ hai phương trình.</p>
        <ul>
          <li>Hai vectơ pháp tuyến không cùng phương (<M t="a_1b_2 - a_2b_1 \ne 0" />): cắt nhau.</li>
          <li>Cùng phương, hệ vô nghiệm: song song. Cùng phương, hệ vô số nghiệm: trùng nhau.</li>
        </ul>
      </Box>
      <Box k="key" t="Góc giữa hai đường thẳng">
        <MB t="\cos(\Delta_1, \Delta_2) = \frac{|\vec n_1\cdot\vec n_2|}{|\vec n_1|\,|\vec n_2|} = \frac{|a_1a_2 + b_1b_2|}{\sqrt{a_1^2 + b_1^2}\,\sqrt{a_2^2 + b_2^2}}." />
        <p>Góc giữa hai đường thẳng luôn từ <M t="0^\circ" /> đến <M t="90^\circ" />. <M t="\Delta_1 \perp \Delta_2 \iff a_1a_2 + b_1b_2 = 0" />.</p>
      </Box>
      <Box k="key" t="Khoảng cách từ một điểm đến một đường thẳng">
        <MB t="d(M_0, \Delta) = \frac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}." />
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: hai đường thẳng kéo được', el: <>
      <ol className="todo"><li>Kéo <M t="A, B" /> (đường cam) và <M t="C, D" /> (đường tím).</li><li>Theo dõi số <M t="a_1b_2 - a_2b_1" />: khi nào nó bằng 0?</li><li>Làm theo gợi ý dưới hình để tạo ba trường hợp: song song, trùng nhau, vuông góc.</li></ol>
      <TwoLines />
    </> },
    { id: 'quan-sat', t: 'Quan sát: vì sao lấy giá trị tuyệt đối?', el: <>
      <p>Hai đường thẳng cắt nhau tạo ra bốn góc, từng cặp bằng nhau và bù nhau. Ta chọn góc không tù làm góc giữa hai đường thẳng.</p>
      <Reveal q="Kết luận">
        <ul>
          <li>Góc giữa hai vectơ pháp tuyến có thể tù, nhưng góc giữa hai đường thẳng thì không. Dấu giá trị tuyệt đối biến cos âm thành cos của góc bù.</li>
          <li>Có thể dùng vectơ chỉ phương thay cho vectơ pháp tuyến, công thức giữ nguyên.</li>
          <li>Hai đường song song có góc <M t="0^\circ" />. Khoảng cách giữa chúng bằng khoảng cách từ một điểm bất kì trên đường này đến đường kia.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Xét vị trí tương đối"><p>So hai vectơ pháp tuyến; nếu cùng phương thì thử một điểm của đường này có nằm trên đường kia không.</p></Box>
      <Box k="note" t="Tìm điểm cách đường thẳng một khoảng cho trước"><p>Viết tọa độ điểm theo một ẩn (thường là điểm trên một đường khác), thay vào công thức khoảng cách, giải phương trình chứa dấu giá trị tuyệt đối.</p></Box>
      <Stepper title={<>Tính khoảng cách giữa hai đường song song <M t="\Delta_1: 3x - 4y + 2 = 0" /> và <M t="\Delta_2: 3x - 4y - 8 = 0" />.</>} steps={[
        <>Lấy điểm <M t="M(0;\,-2) \in \Delta_2" /> (vì <M t="0 + 8 - 8 = 0" />).</>,
        <><M t="d(M, \Delta_1) = \dfrac{|0 + 8 + 2|}{\sqrt{9 + 16}} = \dfrac{10}{5} = 2" />.</>,
        <>Vậy khoảng cách giữa hai đường bằng 2.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Tính góc giữa <M t="\Delta_1: 2x - y + 1 = 0" /> và <M t="\Delta_2: x - 3y + 4 = 0" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\cos\varphi = \dfrac{|2 + 3|}{\sqrt5\cdot\sqrt{10}} = \dfrac{5}{5\sqrt2} = \dfrac{\sqrt2}{2}" />, nên <M t="\varphi = 45^\circ" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Tam giác <M t="ABC" /> có <M t="A(1;\,2)" />, cạnh <M t="BC" /> nằm trên <M t="3x + 4y - 1 = 0" />. Tính độ dài đường cao kẻ từ <M t="A" />.</p>
        <Reveal q="Xem lời giải"><p><M t="AH = d(A, BC) = \dfrac{|3 + 8 - 1|}{5} = 2" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: quy hoạch và bản đồ', el: <>
      <p>Khi quy hoạch, kĩ sư cần biết một ngôi nhà cách đường cao tốc bao xa (vùng an toàn), hai tuyến đường có cắt nhau không và cắt dưới góc bao nhiêu (để thiết kế nút giao).</p>
      <Judge items={[
        ['Đường ngắn nhất từ một điểm tới một đường thẳng là đoạn vuông góc.', true, 'Mọi đường xiên đều dài hơn đường vuông góc.'],
        ['Góc giữa hai đường thẳng có thể bằng \\(120^\\circ\\).', false, 'Ta lấy góc không tù, tức là \\(60^\\circ\\).'],
        ['Khoảng cách từ gốc tọa độ tới \\(3x + 4y - 10 = 0\\) bằng 2.', true, '\\(\\tfrac{|-10|}{5} = 2\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Bốn dạng: vị trí tương đối, góc, khoảng cách, giao điểm.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-19" next="10-21" items={[
      ['Cắt nhau', <><M t="a_1b_2 - a_2b_1 \ne 0" /></>],
      ['Song song, trùng', <>pháp tuyến cùng phương</>],
      ['Vuông góc', <><M t="a_1a_2 + b_1b_2 = 0" /></>],
      ['Góc', <><M t="\cos\varphi = \tfrac{|\vec n_1\cdot\vec n_2|}{|\vec n_1||\vec n_2|}" /></>],
      ['Khoảng cách', <><M t="\tfrac{|ax_0 + by_0 + c|}{\sqrt{a^2 + b^2}}" /></>],
      ['Hai đường song song', <>lấy một điểm trên đường này</>],
    ]} /> },
  ];
  return <Page id="10-20" part={part} parts={parts} lead="Hai đường thẳng trên mặt phẳng hoặc cắt, hoặc song song, hoặc trùng. Bạn kéo chúng xoay quanh nhau, đo góc và khoảng cách bằng đúng hai công thức." />;
}
