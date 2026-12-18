import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, mix, type DrillQ } from '../../ui/kit';
import { RodLab, SALab, ThreeLab } from './lab';
import { Quiz15 } from './quiz';

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 4);
  if (k === 0) {
    const items: [string, string][] = [['BC', '(SAB)'], ['CD', '(SAD)'], ['BD', '(SAC)'], ['AB', '(SAD)'], ['AD', '(SAB)']];
    const [l, p] = pickOne(items);
    const [opts, ans] = mix([p, ...['(SAB)', '(SAD)', '(SAC)', '(SCD)', '(SBC)'].filter(x => x !== p).sort(() => Math.random() - 0.5).slice(0, 3)]);
    return { q: <>Hình chóp <M t="S.ABCD" /> có đáy là hình vuông, <M t="SA\perp(ABCD)" />. Đường thẳng <M t={l} /> vuông góc với mặt phẳng nào?</>, opts: opts.map(t => <M t={t} />), ans,
      why: <><M t={l} /> vuông góc với <M t="SA" /> và với một đường thẳng của đáy cắt <M t="SA" /> tại <M t="A" />{l === 'BD' ? <> (là <M t="AC" />)</> : null}, cả hai nằm trong <M t={p} />.</> };
  }
  if (k === 1) {
    const [a, b, c, d] = pickOne([[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9], [6, 6, 7, 11], [2, 10, 11, 15]]);
    return { q: <>Hình chóp <M t="S.ABC" /> có <M t="SA\perp(ABC)" />, tam giác <M t="ABC" /> vuông tại <M t="B" />, <M t={`SA = ${a}`} />, <M t={`AB = ${b}`} />, <M t={`BC = ${c}`} />. Tính <M t="SC" />.</>, ans: d,
      why: <><M t={`AC^2 = ${b}^2 + ${c}^2 = ${b * b + c * c}`} />. Vì <M t="SA\perp AC" />: <M t={`SC^2 = ${a * a} + ${b * b + c * c} = ${d * d}`} />, <M t={`SC = ${d}`} />.</> };
  }
  if (k === 2) {
    const [oa, so, sa] = pickOne([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [4, 3, 5], [12, 5, 13]]);
    return { q: <>Hình chóp tứ giác đều <M t="S.ABCD" /> có cạnh đáy <M t={`${oa}\\sqrt2`} /> và cạnh bên <M t={`${sa}`} />. Gọi <M t="O" /> là tâm đáy. Tính chiều cao <M t="SO" />.</>, ans: so,
      why: <>Chóp đều nên <M t="SO\perp(ABCD)" />. <M t={`OA = \\tfrac{AC}{2} = \\tfrac{${oa}\\sqrt2\\cdot\\sqrt2}{2} = ${oa}`} />, <M t={`SO = \\sqrt{${sa * sa} - ${oa * oa}} = ${so}`} />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Đường thẳng vuông góc với hai đường thẳng nằm trong <M t="(P)" /> thì vuông góc với <M t="(P)" />.</>, false, <>Hai đường đó phải cắt nhau; nếu chúng song song thì không đủ.</>],
    [<>Đường thẳng vuông góc với <M t="(P)" /> thì vuông góc với mọi đường thẳng nằm trong <M t="(P)" />.</>, true, <>Đó chính là định nghĩa.</>],
    [<>Hai mặt phẳng phân biệt cùng vuông góc với một đường thẳng thì song song.</>, true, <>Một tính chất liên hệ giữa song song và vuông góc.</>],
    [<>Hai đường thẳng phân biệt cùng vuông góc với một mặt phẳng thì song song.</>, true, <>Một tính chất liên hệ giữa song song và vuông góc.</>],
    [<>Qua một điểm có vô số đường thẳng vuông góc với một mặt phẳng cho trước.</>, false, <>Có duy nhất một đường thẳng như vậy.</>],
    [<>Tập hợp các điểm cách đều hai điểm <M t="A, B" /> là mặt phẳng trung trực của <M t="AB" />.</>, true, <>Mặt phẳng qua trung điểm và vuông góc với <M t="AB" />.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L11_23({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: dựng cột cờ cho thẳng', el: <>
      <p>Muốn cột cờ đứng thẳng, người ta không cần đo góc với mọi đường trên sân. Chỉ cần kiểm tra hai hướng. Hãy thử: chỉnh độ nghiêng của cột cho tới khi nó vuông góc với cả <M t="a" /> và <M t="b" />, rồi nhìn góc với <M t="c" />.</p>
      <RodLab />
    </> },
    { id: 'khai-niem', t: 'Đường thẳng vuông góc với mặt phẳng', el: <>
      <Box k="key" t="Định nghĩa"><p>Đường thẳng <M t="d" /> vuông góc với mặt phẳng <M t="(P)" /> nếu <M t="d" /> vuông góc với mọi đường thẳng nằm trong <M t="(P)" />. Kí hiệu <M t="d\perp(P)" />.</p></Box>
      <Box k="key" t="Điều kiện để vuông góc"><p>Nếu <M t="d" /> vuông góc với hai đường thẳng <b>cắt nhau</b> cùng nằm trong <M t="(P)" /> thì <M t="d\perp(P)" />.</p></Box>
      <Box k="key" t="Liên hệ song song và vuông góc"><p>Hai đường thẳng phân biệt cùng vuông góc với một mặt phẳng thì song song. Hai mặt phẳng phân biệt cùng vuông góc với một đường thẳng thì song song. Mặt phẳng trung trực của <M t="AB" /> là tập hợp các điểm cách đều <M t="A" /> và <M t="B" />.</p></Box>
      <Box k="key" t="Định lí ba đường vuông góc"><p><M t="SH\perp(P)" /> tại <M t="H" />, <M t="M\in(P)" />, <M t="a" /> nằm trong <M t="(P)" />. Khi đó <M t="a\perp SM \iff a\perp HM" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: tìm hai đường cắt nhau', el: <>
      <ol className="todo"><li>Chọn từng quan hệ vuông góc. Đường màu xanh dương vuông góc với mặt phẳng tô vàng.</li><li>Tìm hai đường cắt nhau trong mặt vàng có dấu góc vuông với đường xanh dương.</li><li>Ở trường hợp cuối, để ý ta dùng lại kết quả của trường hợp đầu.</li></ol>
      <SALab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: ba đường vuông góc', el: <>
      <ThreeLab />
      <Reveal q="Kết luận"><p>Đường <M t="a" /> trong mặt phẳng vuông góc với đường xiên <M t="SM" /> đúng khi nó vuông góc với hình chiếu <M t="HM" />. Định lí này giúp chứng minh vuông góc mà không cần ra khỏi mặt phẳng.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách chứng minh đường vuông góc với mặt', el: <>
      <Box k="note" t="Dạng 1: chứng minh d ⊥ (P)"><p>Tìm hai đường cắt nhau trong <M t="(P)" /> cùng vuông góc với <M t="d" />. Nguồn quen thuộc: một cạnh đáy vuông góc với đường cao của chóp, đường chéo hình vuông, đường trung tuyến của tam giác cân.</p></Box>
      <Box k="note" t="Dạng 2: chứng minh hai đường vuông góc"><p>Chứng minh một đường vuông góc với một mặt phẳng chứa đường kia.</p></Box>
      <Box k="note" t="Dạng 3: tính độ dài"><p>Đường vuông góc với mặt cho nhiều tam giác vuông. Dùng định lí Pythagore liên tiếp.</p></Box>
      <Stepper title={<>Chóp <M t="S.ABCD" /> đáy vuông, <M t="SA\perp(ABCD)" />, <M t="AH" /> là đường cao của tam giác <M t="SAB" />. Chứng minh <M t="AH\perp SC" />.</>} steps={[
        <><M t="BC\perp AB" />, <M t="BC\perp SA" /> nên <M t="BC\perp(SAB)" />, suy ra <M t="BC\perp AH" />.</>,
        <><M t="AH\perp SB" /> và <M t="AH\perp BC" />, hai đường cắt nhau trong <M t="(SBC)" />: <M t="AH\perp(SBC)" />.</>,
        <><M t="SC" /> nằm trong <M t="(SBC)" /> nên <M t="AH\perp SC" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Tứ diện <M t="ABCD" /> có <M t="AB = AC" />, <M t="DB = DC" />. Chứng minh <M t="BC\perp AD" />.</p>
        <Reveal q="Xem lời giải"><p>Gọi <M t="M" /> là trung điểm <M t="BC" />. Hai tam giác cân cho <M t="AM\perp BC" />, <M t="DM\perp BC" />. Vậy <M t="BC\perp(ADM)" />, nên <M t="BC\perp AD" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Chóp tứ giác đều có cạnh đáy <M t="2\sqrt2" />, cạnh bên <M t="\sqrt{13}" />. Tính chiều cao.</p>
        <Reveal q="Xem lời giải"><p><M t="OA = \tfrac{2\sqrt2\cdot\sqrt2}{2} = 2" />, <M t="SO = \sqrt{13 - 4} = 3" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: kiểm tra cột bằng dây dọi', el: <>
      <p>Thợ xây treo dây dọi (luôn theo phương thẳng đứng, vuông góc với mặt nước nằm ngang) và so cột theo hai hướng khác nhau. Nếu cột song song với dây dọi theo cả hai hướng, cột thẳng đứng: đó là điều kiện "hai đường cắt nhau" trong bài.</p>
      <Judge items={[
        ['Đường thẳng vuông góc với hai cạnh của một tam giác thì vuông góc với cạnh thứ ba.', true, 'Nó vuông góc với mặt phẳng chứa tam giác.'],
        ['Nếu \\(a\\perp(P)\\) và \\(b\\parallel(P)\\) thì \\(a\\perp b\\).', true, '\\(b\\) song song với một đường nằm trong \\((P)\\).'],
        ['Nếu \\(a\\perp(P)\\) và \\(b\\perp a\\) thì \\(b\\) nằm trong \\((P)\\).', false, '\\(b\\) có thể song song với \\((P)\\).'],
        ['Hai đường thẳng cùng vuông góc với một mặt phẳng thì song song hoặc trùng nhau.', true, 'Tính chất liên hệ.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Bốn dạng: nhận ra mặt vuông góc, tính độ dài cạnh xiên, chiều cao chóp đều, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-22" next="11-24" items={[
      ['Định nghĩa', <><M t="d\perp(P)" />: vuông góc với mọi đường trong <M t="(P)" /></>],
      ['Điều kiện', <>vuông góc với hai đường cắt nhau trong <M t="(P)" /></>],
      ['Song song', <>hai đường cùng vuông góc một mặt thì song song</>],
      ['Trung trực', <>mặt cách đều hai điểm</>],
      ['Ba đường vuông góc', <M t="a\perp SM \iff a\perp HM" />],
    ]} /> },
  ];
  return <Page id="11-23" part={part} parts={parts} lead="Một cái cột thẳng đứng vuông góc với mọi đường trên mặt sân. Bài này cho biết cách kiểm tra điều đó chỉ bằng hai đường, và những hệ quả quan trọng của nó." />;
}
