import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, mix, rnd, type DrillQ } from '../../ui/kit';
import { CavLab, SplitLab, FrustLab } from './lab';
import { Quiz15 } from './quiz';

const opt = (t: string) => <M t={t} />;
const POOL = ['a^3', '\\tfrac{a^3}{3}', '\\tfrac{a^3}{6}', '\\tfrac{a^3\\sqrt2}{6}', '\\tfrac{a^3\\sqrt3}{4}', '\\tfrac{a^3\\sqrt3}{12}', '\\tfrac{a^3\\sqrt2}{12}', '\\tfrac{a^3\\sqrt3}{6}', 'a^3\\sqrt3'];
const four = (ok: string) => mix([ok, ...POOL.filter(x => x !== ok).sort(() => Math.random() - 0.5).slice(0, 3)]);
const f = (x: number) => String(+x.toFixed(2)).replace('.', '{,}');

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  if (k === 0) {
    const [d, a, w] = pickOne([
      ['Hình chóp S.ABCD có đáy là hình vuông cạnh a, SA vuông góc với đáy, SA = a.', '\\tfrac{a^3}{3}', '\\tfrac13\\cdot a^2\\cdot a'],
      ['Tứ diện đều cạnh a.', '\\tfrac{a^3\\sqrt2}{12}', 'h = \\tfrac{a\\sqrt6}{3},\\ V = \\tfrac13\\cdot\\tfrac{a^2\\sqrt3}{4}\\cdot\\tfrac{a\\sqrt6}{3}'],
      ['Hình chóp tứ giác đều có tất cả các cạnh bằng a.', '\\tfrac{a^3\\sqrt2}{6}', 'h = \\tfrac{a\\sqrt2}{2},\\ V = \\tfrac13 a^2\\cdot\\tfrac{a\\sqrt2}{2}'],
      ['Lăng trụ tam giác đều có tất cả các cạnh bằng a.', '\\tfrac{a^3\\sqrt3}{4}', 'V = \\tfrac{a^2\\sqrt3}{4}\\cdot a'],
      ['Tứ diện OABC có OA, OB, OC đôi một vuông góc và cùng bằng a.', '\\tfrac{a^3}{6}', 'V = \\tfrac16 OA\\cdot OB\\cdot OC'],
      ['Hình chóp S.ABC có đáy là tam giác đều cạnh a, SA vuông góc với đáy, SA = a.', '\\tfrac{a^3\\sqrt3}{12}', 'V = \\tfrac13\\cdot\\tfrac{a^2\\sqrt3}{4}\\cdot a'],
    ] as [string, string, string][]);
    const [opts, ans] = four(a);
    return { q: <>{d} Thể tích khối đó bằng</>, opts: opts.map(opt), ans, why: <><M t={w} />, kết quả <M t={a} />.</> };
  }
  if (k === 1) {
    const a = rnd(2, 6), b = rnd(2, 6), h = rnd(2, 9);
    return { q: <>Hình chóp có đáy là hình chữ nhật kích thước <M t={`${a}\\times ${b}`} />, chiều cao <M t={`${h}`} />. Tính thể tích.</>, ans: (a * b * h) / 3, tol: 0.01,
      why: <><M t={`V = \\tfrac13\\cdot ${a * b}\\cdot ${h} = ${f((a * b * h) / 3)}`} />.</> };
  }
  if (k === 2) {
    const a = rnd(2, 5), b = rnd(2, 5), h = rnd(2, 6);
    if (a === b) return gen();
    const [A, B] = a > b ? [a, b] : [b, a];
    const v = (h / 3) * (A * A + A * B + B * B);
    return { q: <>Khối chóp cụt tứ giác đều có cạnh hai đáy là <M t={`${A}`} /> và <M t={`${B}`} />, chiều cao <M t={`${h}`} />. Tính thể tích.</>, ans: v, tol: 0.01,
      why: <><M t={`V = \\tfrac{${h}}{3}\\big(${A * A} + \\sqrt{${A * A}\\cdot ${B * B}} + ${B * B}\\big) = ${f(v)}`} />.</> };
  }
  if (k === 3) {
    const [p, q] = pickOne([[2, 3], [1, 2], [1, 3], [2, 5], [3, 4]]);
    const r = pickOne([[1, 2], [2, 3], [1, 3]]);
    const num = p * r[0], den = q * r[1];
    const g = (x: number, y: number): number => (y ? g(y, x % y) : x), d = g(num, den);
    const fr: [number, number][] = [[num / d, den / d], [p, q], [r[0], r[1]], [1, 2], [1, 4], [1, 6], [1, 9], [2, 9]];
    const seen = new Set<number>(), cand: string[] = [];
    for (const [x, y] of fr) { const v = x / y; if (!seen.has(+v.toFixed(6))) { seen.add(+v.toFixed(6)); cand.push(`\\tfrac{${x}}{${y}}`); } }
    const [opts, ans] = mix(cand.slice(0, 4));
    return { q: <>Trên các cạnh <M t="SA" />, <M t="SB" /> của tứ diện <M t="SABC" /> lấy <M t="M" />, <M t="N" /> với <M t={`\\tfrac{SM}{SA} = \\tfrac{${p}}{${q}}`} />, <M t={`\\tfrac{SN}{SB} = \\tfrac{${r[0]}}{${r[1]}}`} />. Tỉ số <M t="\tfrac{V_{SMNC}}{V_{SABC}}" /> bằng</>, opts: opts.map(opt), ans,
      why: <><M t={`\\tfrac{SM}{SA}\\cdot\\tfrac{SN}{SB}\\cdot\\tfrac{SC}{SC} = \\tfrac{${p}}{${q}}\\cdot\\tfrac{${r[0]}}{${r[1]}} = \\tfrac{${num / d}}{${den / d}}`} />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Thể tích khối lăng trụ bằng ba lần thể tích khối chóp cùng đáy và cùng chiều cao.</>, true, <><M t="Sh = 3\cdot\tfrac13 Sh" />.</>],
    [<>Gấp đôi mọi cạnh của một khối chóp thì thể tích gấp đôi.</>, false, <>Thể tích gấp <M t="2^3 = 8" /> lần.</>],
    [<>Hai khối chóp có cùng đáy và cùng chiều cao thì có cùng thể tích.</>, true, <>Cùng bằng <M t="\tfrac13 Sh" />.</>],
    [<>Thể tích khối chóp cụt bằng trung bình cộng diện tích hai đáy nhân chiều cao.</>, false, <><M t="V = \tfrac h3(S + \sqrt{SS'} + S')" />.</>],
    [<>Thể tích khối hộp chữ nhật bằng tích ba kích thước.</>, true, <><M t="V = abc" />.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L11_27({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: chồng giấy xô lệch', el: <>
      <p>Một chồng giấy vuông bị xô lệch vẫn chứa đúng chừng ấy giấy. Hình chóp cũng vậy: đẩy đỉnh sang ngang mà giữ nguyên chiều cao thì thể tích có đổi không?</p>
      <CavLab />
    </> },
    { id: 'khai-niem', t: 'Các công thức thể tích', el: <>
      <Box k="key" t="Khối chóp"><p><M t="V = \tfrac13 S h" />, với <M t="S" /> là diện tích đáy, <M t="h" /> là chiều cao (khoảng cách từ đỉnh tới mặt đáy).</p></Box>
      <Box k="key" t="Khối lăng trụ, khối hộp"><p><M t="V = S h" />. Khối hộp chữ nhật: <M t="V = abc" />. Khối lập phương: <M t="V = a^3" />.</p></Box>
      <Box k="key" t="Khối chóp cụt"><p><M t="V = \tfrac h3\big(S + \sqrt{SS'} + S'\big)" />, với <M t="S, S'" /> là diện tích hai đáy, <M t="h" /> là chiều cao.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: vì sao có số 1/3', el: <>
      <ol className="todo"><li>Chọn lần lượt từng hình chóp tô màu.</li><li>Đọc lí do mỗi chóp có thể tích <M t="\tfrac13 Sh" />.</li><li>Chọn "Cả ba" để thấy chúng lấp đầy lăng trụ.</li></ol>
      <SplitLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: chóp cụt là chóp lớn bỏ chóp nhỏ', el: <>
      <FrustLab />
      <Reveal q="Kết luận"><p>Cắt hình chóp bằng một mặt phẳng song song với đáy, phần dưới là hình chóp cụt. Thể tích của nó bằng chóp lớn trừ chóp nhỏ, và kết quả trùng với công thức <M t="\tfrac h3(S + \sqrt{SS'} + S')" />. Khi mặt cắt lên tới đỉnh, <M t="S' = 0" /> và công thức trở về <M t="\tfrac13 Sh" />.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách tính thể tích', el: <>
      <Box k="note" t="Tìm chiều cao"><p>Cạnh bên vuông góc với đáy thì chính nó là chiều cao. Chóp đều: chân đường cao là tâm đáy. Mặt bên vuông góc với đáy: chiều cao là đường cao của mặt bên đó.</p></Box>
      <Box k="note" t="Tỉ số thể tích"><p>Với <M t="M, N, P" /> trên <M t="SA, SB, SC" />: <M t="\tfrac{V_{SMNP}}{V_{SABC}} = \tfrac{SM}{SA}\cdot\tfrac{SN}{SB}\cdot\tfrac{SP}{SC}" />. Công thức này chỉ dùng cho khối chóp tam giác.</p></Box>
      <Box k="note" t="Đổi đỉnh, đổi đáy"><p>Khi khó tìm chiều cao, chọn mặt khác làm đáy, hoặc dùng <M t="V = \tfrac13 S\cdot d" /> với <M t="d" /> là khoảng cách đã biết.</p></Box>
      <Stepper title={<>Hình chóp tứ giác đều có cạnh đáy <M t="a" />, cạnh bên <M t="a\sqrt2" />. Tính thể tích.</>} steps={[
        <>Tâm đáy <M t="O" />: <M t="OA = \tfrac{a\sqrt2}{2}" />.</>,
        <><M t="SO = \sqrt{2a^2 - \tfrac{a^2}{2}} = \tfrac{a\sqrt6}{2}" />.</>,
        <><M t="V = \tfrac13\cdot a^2\cdot\tfrac{a\sqrt6}{2} = \tfrac{a^3\sqrt6}{6}" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Hình chóp <M t="S.ABCD" /> có đáy là hình vuông cạnh <M t="a" />, <M t="SA\perp(ABCD)" />, góc giữa <M t="SC" /> và đáy bằng <M t="45^\circ" />. Tính thể tích.</p>
        <Reveal q="Xem lời giải"><p>Góc giữa <M t="SC" /> và đáy là <M t="\widehat{SCA} = 45^\circ" />, nên <M t="SA = AC = a\sqrt2" />. <M t="V = \tfrac13\cdot a^2\cdot a\sqrt2 = \tfrac{a^3\sqrt2}{3}" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Tứ diện <M t="SABC" /> có thể tích 24. Gọi <M t="M" /> là trung điểm <M t="SA" />, <M t="N" /> thuộc <M t="SB" /> với <M t="SN = 2NB" />. Tính thể tích khối <M t="SMNC" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\tfrac{V_{SMNC}}{V_{SABC}} = \tfrac12\cdot\tfrac23\cdot 1 = \tfrac13" />, nên <M t="V_{SMNC} = 8" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: thể tích kim tự tháp và chiếc xô', el: <>
      <p>Kim tự tháp Khufu ban đầu cao khoảng 146 m, đáy vuông cạnh khoảng 230 m, nên chứa chừng <M t="\tfrac13\cdot 230^2\cdot 146 \approx 2{,}57" /> triệu mét khối đá. Một chiếc xô hình chóp cụt có miệng và đáy khác nhau: dùng công thức chóp cụt sẽ chính xác hơn nhiều so với lấy trung bình hai đáy.</p>
      <Judge items={[
        ['Khối chóp và khối lăng trụ cùng đáy, cùng chiều cao thì thể tích chóp bằng một phần ba thể tích lăng trụ.', true, 'Ba khối chóp lấp đầy lăng trụ.'],
        ['Đẩy đỉnh hình chóp sang ngang, giữ chiều cao, thì thể tích tăng.', false, 'Diện tích đáy và chiều cao không đổi nên thể tích không đổi.'],
        ['Tăng gấp ba mọi cạnh thì thể tích tăng 27 lần.', true, '\\(3^3 = 27\\).'],
        ['Tỉ số thể tích \\(\\tfrac{SM}{SA}\\cdot\\tfrac{SN}{SB}\\cdot\\tfrac{SP}{SC}\\) dùng được cho mọi khối chóp tứ giác.', false, 'Chỉ dùng cho khối chóp tam giác; chóp tứ giác phải chia thành hai chóp tam giác.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: khối quen thuộc, chóp đáy chữ nhật, chóp cụt đều, tỉ số thể tích, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-26" next="11-28" items={[
      ['Khối chóp', <M t="V = \tfrac13 Sh" />],
      ['Lăng trụ', <M t="V = Sh" />],
      ['Chóp cụt', <M t="V = \tfrac h3(S + \sqrt{SS'} + S')" />],
      ['Tỉ số', <M t="\tfrac{V_{SMNP}}{V_{SABC}} = \tfrac{SM}{SA}\cdot\tfrac{SN}{SB}\cdot\tfrac{SP}{SC}" />],
      ['Phóng to k lần', <>thể tích nhân <M t="k^3" /></>],
    ]} /> },
  ];
  return <Page id="11-27" part={part} parts={parts} lead="Thể tích khối chóp chỉ bằng một phần ba khối lăng trụ cùng đáy và chiều cao. Bài này giải thích con số một phần ba ấy, rồi mở rộng sang chóp cụt và tỉ số thể tích." />;
}
