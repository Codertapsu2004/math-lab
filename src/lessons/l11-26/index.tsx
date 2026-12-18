import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, mix, type DrillQ } from '../../ui/kit';
import { ShortLab, DistLab, SkewLab } from './lab';
import { Quiz15 } from './quiz';

const opt = (t: string) => <M t={t} />;
const POOL = ['a', 'a\\sqrt2', '\\tfrac{a\\sqrt2}{2}', '\\tfrac{a\\sqrt3}{3}', '\\tfrac{a\\sqrt3}{2}', 'a\\sqrt3', '\\tfrac a2'];
const four = (ok: string) => mix([ok, ...POOL.filter(x => x !== ok).sort(() => Math.random() - 0.5).slice(0, 3)]);

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 4);
  if (k === 0) {
    const items: [string, string, React.ReactNode][] = [
      ["d(A', (ABCD))", 'a', <><M t="A'A\perp(ABCD)" />.</>],
      ["d(A, (BDD'B'))", '\\tfrac{a\\sqrt2}{2}', <><M t="AO\perp(BDD'B')" />, <M t="AO = \tfrac{AC}{2}" />.</>],
      ["d(AA', BD)", '\\tfrac{a\\sqrt2}{2}', <><M t="AO" /> là đoạn vuông góc chung.</>],
      ["d(AB, C'D')", 'a\\sqrt2', <>Hai đường song song nằm trong hình chữ nhật <M t="ABC'D'" />, cách nhau <M t="BC' = a\sqrt2" />.</>],
      ["d(A, (A'BD))", '\\tfrac{a\\sqrt3}{3}', <><M t="\tfrac1{h^2} = \tfrac1{a^2} + \tfrac1{a^2} + \tfrac1{a^2}" />.</>],
      ["d(AB, CC')", 'a', <><M t="BC" /> là đoạn vuông góc chung.</>],
      ["d((ABB'A'), (DCC'D'))", 'a', <>Hai mặt song song, cách nhau <M t="AD = a" />.</>],
    ];
    const [d, a, w] = pickOne(items);
    const [opts, ans] = four(a);
    return { q: <>Hình lập phương <M t="ABCD.A'B'C'D'" /> cạnh <M t="a" />. Tính <M t={d} />.</>, opts: opts.map(opt), ans, why: <>{w} Kết quả <M t={a} />.</> };
  }
  if (k === 1) {
    const [sa, a, w] = pickOne([['a', '\\tfrac{a\\sqrt2}{2}', '\\tfrac1{a^2} + \\tfrac1{a^2} = \\tfrac2{a^2}'], ['a\\sqrt3', '\\tfrac{a\\sqrt3}{2}', '\\tfrac1{3a^2} + \\tfrac1{a^2} = \\tfrac4{3a^2}'], ['\\tfrac{a\\sqrt3}{3}', '\\tfrac a2', '\\tfrac3{a^2} + \\tfrac1{a^2} = \\tfrac4{a^2}']] as [string, string, string][]);
    const [opts, ans] = four(a);
    return { q: <>Hình chóp <M t="S.ABCD" /> có đáy là hình vuông cạnh <M t="a" />, <M t="SA\perp(ABCD)" />, <M t={`SA = ${sa}`} />. Khoảng cách từ <M t="A" /> đến <M t="(SBC)" /> bằng</>, opts: opts.map(opt), ans,
      why: <>Kẻ <M t="AH\perp SB" />: vì <M t="BC\perp(SAB)" /> nên <M t="AH\perp(SBC)" />. Trong tam giác vuông <M t="SAB" />: <M t={`\\tfrac1{AH^2} = ${w}`} />, <M t={`AH = ${a}`} />.</> };
  }
  if (k === 2) {
    const [so, om] = pickOne([[3, 4], [4, 3], [6, 8], [8, 6], [9, 12], [12, 9]]);
    const d = (so * om) / Math.hypot(so, om);
    return { q: <>Hình chóp tứ giác đều <M t="S.ABCD" /> có tâm đáy <M t="O" />, chiều cao <M t={`SO = ${so}`} />, cạnh đáy <M t={`${2 * om}`} />. Tính khoảng cách từ <M t="O" /> đến mặt <M t="(SCD)" />.</>, ans: d, tol: 0.01,
      why: <>Gọi <M t="M" /> là trung điểm <M t="CD" />, <M t={`OM = ${om}`} />. Kẻ <M t="OH\perp SM" /> thì <M t="OH\perp(SCD)" />. <M t={`OH = \\tfrac{SO\\cdot OM}{SM} = \\tfrac{${so}\\cdot ${om}}{${Math.hypot(so, om)}} = ${String(d).replace('.', '{,}')}`} />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Khoảng cách từ một điểm tới một mặt phẳng là độ dài đoạn ngắn nhất nối điểm đó với một điểm của mặt phẳng.</>, true, <>Đường vuông góc ngắn hơn mọi đường xiên.</>],
    [<>Hai đường thẳng chéo nhau có vô số đường vuông góc chung.</>, false, <>Có duy nhất một đường vuông góc chung.</>],
    [<>Khoảng cách giữa đường thẳng và mặt phẳng song song bằng khoảng cách từ một điểm bất kì của đường thẳng tới mặt phẳng.</>, true, <>Mọi điểm của đường thẳng cách mặt phẳng như nhau.</>],
    [<>Khoảng cách giữa hai đường chéo nhau bằng khoảng cách từ một đường tới mặt phẳng chứa đường kia và song song với nó.</>, true, <>Một cách tính thường dùng.</>],
    [<>Khoảng cách giữa hai mặt phẳng song song có thể khác nhau tùy điểm chọn.</>, false, <>Mọi điểm của mặt này cách mặt kia như nhau.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L11_26({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: lối ngắn nhất xuống mặt đất', el: <>
      <p>Một quả bóng treo ở độ cao 1,8 m. Từ quả bóng tới các điểm trên sàn, đoạn nào ngắn nhất? Di chuyển <M t="M" /> trên mặt sàn và theo dõi độ dài <M t="SM" />.</p>
      <ShortLab />
    </> },
    { id: 'khai-niem', t: 'Các loại khoảng cách', el: <>
      <Box k="key" t="Từ điểm tới đường thẳng, tới mặt phẳng"><p><M t="d(M, \Delta) = MH" /> với <M t="H" /> là hình chiếu của <M t="M" /> trên <M t="\Delta" />. <M t="d(M, (P)) = MH" /> với <M t="H" /> là hình chiếu vuông góc của <M t="M" /> trên <M t="(P)" />.</p></Box>
      <Box k="key" t="Giữa các đối tượng song song"><p>Đường thẳng song song với mặt phẳng: khoảng cách từ một điểm bất kì của đường tới mặt. Hai mặt phẳng song song: khoảng cách từ một điểm bất kì của mặt này tới mặt kia.</p></Box>
      <Box k="key" t="Giữa hai đường thẳng chéo nhau"><p>Có duy nhất một đường thẳng cắt và vuông góc với cả hai, gọi là đường vuông góc chung. Đoạn nối hai giao điểm là đoạn vuông góc chung; độ dài của nó là khoảng cách giữa hai đường. Cũng bằng khoảng cách từ một đường tới mặt phẳng chứa đường kia và song song với nó.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: đọc khoảng cách trên hình lập phương', el: <>
      <ol className="todo"><li>Chọn từng loại khoảng cách. Đoạn xanh lá là đoạn vuông góc cần đo.</li><li>Xoay hình để kiểm tra đoạn đó vuông góc với những gì.</li><li>So sánh kết quả với cạnh bằng 2.</li></ol>
      <DistLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: đoạn vuông góc chung', el: <>
      <SkewLab />
      <Reveal q="Kết luận"><p>Dù góc giữa hai đường là bao nhiêu, đoạn ngắn nhất nối chúng luôn vuông góc với cả hai. Nó cũng bằng khoảng cách giữa hai mặt phẳng song song lần lượt chứa hai đường.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách tính khoảng cách', el: <>
      <Box k="note" t="Điểm tới mặt: dựng hình chiếu"><p>Tìm một mặt phẳng chứa điểm và vuông góc với mặt cần đo; kẻ đường vuông góc với giao tuyến. Công thức đường cao trong tam giác vuông: <M t="\tfrac1{h^2} = \tfrac1{b^2} + \tfrac1{c^2}" />.</p></Box>
      <Box k="note" t="Đổi điểm"><p>Nếu <M t="AB\parallel(P)" /> thì <M t="d(A, (P)) = d(B, (P))" />. Nếu <M t="AB" /> cắt <M t="(P)" /> tại <M t="I" /> thì <M t="\tfrac{d(A, (P))}{d(B, (P))} = \tfrac{IA}{IB}" />.</p></Box>
      <Box k="note" t="Tứ diện vuông"><p>Ba cạnh tại <M t="O" /> đôi một vuông góc, dài <M t="a, b, c" />: <M t="\tfrac1{h^2} = \tfrac1{a^2} + \tfrac1{b^2} + \tfrac1{c^2}" />.</p></Box>
      <Stepper title={<>Chóp <M t="S.ABCD" /> đáy vuông cạnh <M t="a" />, <M t="SA\perp(ABCD)" />, <M t="SA = a" />. Tính <M t="d(A, (SBC))" />.</>} steps={[
        <><M t="BC\perp(SAB)" /> nên <M t="(SBC)\perp(SAB)" /> theo giao tuyến <M t="SB" />.</>,
        <>Kẻ <M t="AH\perp SB" /> thì <M t="AH\perp(SBC)" />.</>,
        <><M t="\tfrac1{AH^2} = \tfrac1{a^2} + \tfrac1{a^2}" />, <M t="AH = \tfrac{a\sqrt2}{2}" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Hình lập phương <M t="ABCD.A'B'C'D'" /> cạnh <M t="a" />. Tính khoảng cách giữa hai đường chéo nhau <M t="BD" /> và <M t="A'C'" />.</p>
        <Reveal q="Xem lời giải"><p><M t="BD" /> nằm trong đáy dưới, <M t="A'C'" /> nằm trong đáy trên, hai đáy song song. Khoảng cách bằng <M t="d((ABCD), (A'B'C'D')) = a" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Chóp tứ giác đều có <M t="SO = 3" />, cạnh đáy 8. Tính <M t="d(O, (SCD))" /> và <M t="d(A, (SCD))" />.</p>
        <Reveal q="Xem lời giải"><p><M t="OM = 4" />, <M t="SM = 5" />, <M t="d(O, (SCD)) = \tfrac{3\cdot 4}{5} = 2{,}4" />. Đường <M t="AO" /> cắt <M t="(SCD)" /> tại <M t="C" /> với <M t="CA = 2CO" />, nên <M t="d(A, (SCD)) = 4{,}8" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: khoảng cách an toàn giữa hai đường dây', el: <>
      <p>Hai đường dây điện chạy chéo nhau ở hai độ cao khác nhau. Khoảng cách an toàn giữa chúng là độ dài đoạn vuông góc chung, chứ không phải khoảng cách giữa hai cột điện. Kĩ sư tính nó bằng chênh lệch độ cao của hai mặt phẳng song song chứa hai dây.</p>
      <Judge items={[
        ['Đường vuông góc ngắn hơn mọi đường xiên kẻ từ cùng một điểm.', true, 'Định lí Pythagore.'],
        ['Hai đường thẳng chéo nhau có đúng một đường vuông góc chung.', true, 'Tính chất.'],
        ['Khoảng cách giữa hai mặt phẳng song song phụ thuộc điểm được chọn.', false, 'Mọi điểm đều cho cùng một khoảng cách.'],
        ['Nếu \\(AB\\parallel(P)\\) thì \\(A\\) và \\(B\\) cách \\((P)\\) bằng nhau.', true, 'Đổi điểm song song.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Bốn dạng: khoảng cách trên hình lập phương, từ chân đường cao tới mặt bên, từ tâm đáy chóp đều tới mặt bên, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-25" next="11-27" items={[
      ['Điểm tới mặt', <>độ dài đường vuông góc</>],
      ['Song song', <>đổi về khoảng cách từ một điểm</>],
      ['Chéo nhau', <>đoạn vuông góc chung</>],
      ['Tam giác vuông', <M t="\tfrac1{h^2} = \tfrac1{b^2} + \tfrac1{c^2}" />],
      ['Đổi điểm', <M t="\tfrac{d(A, (P))}{d(B, (P))} = \tfrac{IA}{IB}" />],
    ]} /> },
  ];
  return <Page id="11-26" part={part} parts={parts} lead="Khoảng cách luôn là đường ngắn nhất. Trong không gian, đường ngắn nhất ấy luôn là một đoạn vuông góc, dù ta đo từ điểm tới mặt hay giữa hai đường không cắt nhau." />;
}
