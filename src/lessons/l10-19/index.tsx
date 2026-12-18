import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { Ship, LineLab, fracTex } from './lab';
import { Quiz15 } from './quiz';
import { byNormal, byTwo, eqTex, P } from '../../ui/Line';

const r0 = () => { let v = 0; while (v === 0) v = rnd(-5, 5); return v; };
function gen(): DrillQ {
  const k = rnd(0, 4);
  if (k === 0) {
    let A = [rnd(-4, 4), rnd(-4, 4)], B = [rnd(-4, 4), rnd(-4, 4)];
    while (A[0] === B[0] && A[1] === B[1]) B = [rnd(-4, 4), rnd(-4, 4)];
    const l = byTwo(A[0], A[1], B[0], B[1]), u = [B[0] - A[0], B[1] - A[1]];
    const w1 = byNormal(A[0], A[1], u[0], u[1]), w2: [number, number, number] = [l[0], l[1], -l[2] || l[2] + 1], w3 = byNormal(B[0], B[1], l[0], -l[1] || l[1] + 1);
    const cand = [eqTex(l), ...[w1, w2, w3].map(w => eqTex(w))].filter((c, i, a) => a.indexOf(c) === i);
    while (cand.length < 4) cand.push(eqTex([l[0] + cand.length, l[1], l[2]]));
    const [opts, ans] = mix(cand.slice(0, 4).map(c => <M t={c} />));
    return { q: <>Phương trình tổng quát của đường thẳng đi qua <M t={`A${P(A[0], A[1])}`} /> và <M t={`B${P(B[0], B[1])}`} /> là</>, opts, ans, why: <><M t={`\\overrightarrow{AB} = ${P(u[0], u[1])}`} /> là vectơ chỉ phương, nên <M t={`\\vec n = ${P(-u[1], u[0])}`} /> là vectơ pháp tuyến: <M t={eqTex(l)} />.</> };
  }
  if (k === 1) {
    const a = r0(), b = r0(), c = rnd(-6, 6), l: [number, number, number] = [a, b, c];
    const [opts, ans] = mix([P(a, b), P(b, a), P(a, -b), P(-b, -a)].filter((x, i, arr) => arr.indexOf(x) === i).concat([P(a + 1, b)]).slice(0, 4).map(x => <M t={x} />));
    return { q: <>Một vectơ pháp tuyến của đường thẳng <M t={eqTex(l)} /> là</>, opts, ans, why: <>Đường thẳng <M t="ax + by + c = 0" /> có vectơ pháp tuyến <M t="(a;\,b)" />, ở đây là <M t={P(a, b)} />.</> };
  }
  if (k === 2) {
    const a = pickOne([1, -1, 2, -2, 3]), b = r0(), m = rnd(-5, 5), y0 = rnd(-4, 4), c = -a * m - b * y0;
    return { q: <>Tìm <M t="m" /> để điểm <M t={`M(m;\\,${y0})`} /> thuộc đường thẳng <M t={eqTex([a, b, c])} />.</>, ans: m, tol: 1e-9, why: <>Thay tọa độ: <M t={`${a}m + ${b < 0 ? `(${b})` : b}\\cdot ${y0 < 0 ? `(${y0})` : y0} + ${c < 0 ? `(${c})` : c} = 0 \\Rightarrow m = ${m}`} />.</> };
  }
  if (k === 3) {
    let A = [rnd(-4, 4), rnd(-4, 4)], B = [rnd(-4, 4), rnd(-4, 4)];
    while (A[0] === B[0]) B = [rnd(-4, 4), rnd(-4, 4)];
    const s = (B[1] - A[1]) / (B[0] - A[0]);
    return { q: <>Tính hệ số góc của đường thẳng đi qua <M t={`A${P(A[0], A[1])}`} /> và <M t={`B${P(B[0], B[1])}`} /> (có thể viết số thập phân, làm tròn đến hàng phần trăm).</>, ans: Math.round(s * 100) / 100, tol: 0.006, why: <><M t={`k = \\frac{${B[1]} - ${A[1] < 0 ? `(${A[1]})` : A[1]}}{${B[0]} - ${A[0] < 0 ? `(${A[0]})` : A[0]}} = ${fracTex(B[1] - A[1], B[0] - A[0])}`} />.</> };
  }
  const x0 = rnd(-4, 4), y0 = rnd(-4, 4), a = pickOne([1, 2, 3, -1]), b = r0(), c = -a * x0 - b * y0;
  return { q: <>Đường thẳng đi qua <M t={`M${P(x0, y0)}`} /> và có vectơ pháp tuyến <M t={`\\vec n = ${P(a, b)}`} /> có phương trình <M t={`${a === 1 ? '' : a === -1 ? '-' : a}x ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y + c = 0`} />. Tìm <M t="c" />.</>, ans: c, tol: 1e-9, why: <><M t={`c = -a x_0 - b y_0 = ${c}`} />.</> };
}

export default function L10_19({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: con tàu đi thẳng', el: <Ship /> },
    { id: 'khai-niem', t: 'Vectơ chỉ phương, vectơ pháp tuyến, hai dạng phương trình', el: <>
      <Box k="key" t="Hai loại vectơ của đường thẳng">
        <p>Vectơ <M t="\vec u \ne \vec 0" /> có giá song song hoặc trùng với <M t="\Delta" /> là <b>vectơ chỉ phương</b>. Vectơ <M t="\vec n \ne \vec 0" /> có giá vuông góc với <M t="\Delta" /> là <b>vectơ pháp tuyến</b>. Nếu <M t="\vec n = (a;\,b)" /> thì <M t="\vec u = (-b;\,a)" /> (hoặc <M t="(b;\,-a)" />).</p>
      </Box>
      <Box k="key" t="Phương trình tham số">
        <p>Đường thẳng qua <M t="M_0(x_0;\,y_0)" />, vectơ chỉ phương <M t="\vec u = (u_1;\,u_2)" />:</p>
        <MB t="\begin{cases} x = x_0 + u_1 t \\ y = y_0 + u_2 t \end{cases} \quad (t \in \mathbb R)." />
      </Box>
      <Box k="key" t="Phương trình tổng quát">
        <p>Đường thẳng qua <M t="M_0(x_0;\,y_0)" />, vectơ pháp tuyến <M t="\vec n = (a;\,b)" />:</p>
        <MB t="a(x - x_0) + b(y - y_0) = 0 \iff ax + by + c = 0 \quad (a^2 + b^2 \ne 0)." />
        <p>Ngược lại, mọi phương trình <M t="ax + by + c = 0" /> với <M t="a, b" /> không đồng thời bằng 0 đều là một đường thẳng có vectơ pháp tuyến <M t="(a;\,b)" />.</p>
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: viết phương trình theo dữ kiện', el: <>
      <ol className="todo"><li>Chọn cách cho đường thẳng ở hàng nút trên cùng.</li><li>Kéo hai điểm, đọc vectơ chỉ phương, vectơ pháp tuyến và hai dạng phương trình.</li><li>Thử kéo cho đường thẳng nằm ngang, rồi thẳng đứng: hệ số nào bằng 0?</li></ol>
      <LineLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: các trường hợp đặc biệt', el: <>
      <p>Dùng hình trên để kiểm tra các nhận xét sau.</p>
      <Reveal q="Kết luận">
        <ul>
          <li><M t="b = 0" />: đường thẳng <M t="ax + c = 0" /> song song hoặc trùng <M t="Oy" />, không có hệ số góc.</li>
          <li><M t="a = 0" />: đường thẳng <M t="by + c = 0" /> song song hoặc trùng <M t="Ox" />, hệ số góc bằng 0.</li>
          <li><M t="c = 0" />: đường thẳng đi qua gốc tọa độ.</li>
          <li>Nếu <M t="b \ne 0" />, viết được <M t="y = kx + m" /> với <M t="k = -\tfrac ab" />. Nhân cả hai vectơ với cùng một số khác 0 không làm đổi đường thẳng.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Biết một điểm và vectơ chỉ phương"><p>Viết ngay phương trình tham số. Muốn có dạng tổng quát thì đổi <M t="\vec u = (u_1;\,u_2)" /> thành <M t="\vec n = (-u_2;\,u_1)" />.</p></Box>
      <Box k="note" t="Qua hai điểm A, B"><p>Lấy <M t="\vec u = \overrightarrow{AB}" />, rồi làm như trên.</p></Box>
      <Box k="note" t="Song song, vuông góc với đường thẳng cho trước"><p>Song song: giữ nguyên vectơ pháp tuyến. Vuông góc: vectơ pháp tuyến của đường này là vectơ chỉ phương của đường kia.</p></Box>
      <Stepper title={<>Viết phương trình tổng quát của đường thẳng qua <M t="A(1;\,2)" /> và <M t="B(4;\,-1)" />.</>} steps={[
        <><M t="\overrightarrow{AB} = (3;\,-3)" />, chọn <M t="\vec u = (1;\,-1)" />.</>,
        <>Vectơ pháp tuyến <M t="\vec n = (1;\,1)" />.</>,
        <><M t="1(x - 1) + 1(y - 2) = 0 \iff x + y - 3 = 0" />.</>,
        <>Kiểm tra với <M t="B" />: <M t="4 + (-1) - 3 = 0" />. Đúng.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Cho tam giác <M t="ABC" /> với <M t="A(1;\,4),\ B(3;\,-2),\ C(-3;\,0)" />. Viết phương trình đường cao kẻ từ <M t="A" />.</p>
        <Reveal q="Xem lời giải"><p>Đường cao vuông góc với <M t="BC" /> nên nhận <M t="\overrightarrow{BC} = (-6;\,2)" />, hay <M t="(3;\,-1)" />, làm vectơ pháp tuyến: <M t="3(x - 1) - (y - 4) = 0 \iff 3x - y + 1 = 0" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Viết phương trình đường thẳng qua <M t="M(2;\,-1)" /> và song song với <M t="d: 2x - 5y + 7 = 0" />.</p>
        <Reveal q="Xem lời giải"><p>Đường cần tìm có vectơ pháp tuyến <M t="(2;\,-5)" />: <M t="2(x - 2) - 5(y + 1) = 0 \iff 2x - 5y - 9 = 0" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: chuyển động thẳng đều và chi phí tuyến tính', el: <>
      <p>Vị trí vật chuyển động thẳng đều theo thời gian chính là phương trình tham số. Cước taxi "mở cửa 12 nghìn, mỗi km 15 nghìn" là đường thẳng <M t="y = 15x + 12" /> với hệ số góc 15.</p>
      <Judge items={[
        ['Một đường thẳng có vô số vectơ chỉ phương.', true, 'Nhân một vectơ chỉ phương với số khác 0 được vectơ chỉ phương khác.'],
        ['Đường thẳng \\(x = 3\\) có hệ số góc bằng 0.', false, 'Đường thẳng đứng không có hệ số góc. Đường nằm ngang \\(y = 3\\) mới có hệ số góc 0.'],
        ['Hai đường \\(2x + y - 1 = 0\\) và \\(4x + 2y + 5 = 0\\) có cùng vectơ pháp tuyến (sai khác một hệ số).', true, '\\((4;\\,2) = 2(2;\\,1)\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Năm dạng: phương trình qua hai điểm, đọc vectơ pháp tuyến, điểm thuộc đường thẳng, hệ số góc, tìm hệ số <M t="c" />.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-18" next="10-20" items={[
      ['Vectơ chỉ phương', <><M t="\vec u" /> dọc theo đường thẳng</>],
      ['Vectơ pháp tuyến', <><M t="\vec n \perp \vec u" />, <M t="(a;\,b) \to (-b;\,a)" /></>],
      ['Tham số', <><M t="x = x_0 + u_1t,\ y = y_0 + u_2t" /></>],
      ['Tổng quát', <><M t="a(x - x_0) + b(y - y_0) = 0" /></>],
      ['Hệ số góc', <><M t="k = \tfrac{u_2}{u_1} = -\tfrac ab" /></>],
      ['Song song, vuông góc', <>giữ <M t="\vec n" />; đổi <M t="\vec n" /> thành <M t="\vec u" /></>],
    ]} /> },
  ];
  return <Page id="10-19" part={part} parts={parts} lead="Một điểm và một hướng là đủ để xác định đường thẳng. Bạn kéo điểm, xoay vectơ, và thấy hai dạng phương trình tự viết ra." />;
}
