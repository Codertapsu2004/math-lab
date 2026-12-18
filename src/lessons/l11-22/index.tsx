import { Sol } from '../../ui/Open';
import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, mix, type DrillQ } from '../../ui/kit';
import { ShiftLab, CubeAngle, PyrLab } from './lab';
import { Quiz15 } from './quiz';

const deg = ['0^\\circ', '30^\\circ', '45^\\circ', '60^\\circ', '90^\\circ'];
const four = (ok: string) => mix([ok, ...deg.filter(d => d !== ok).sort(() => Math.random() - 0.5).slice(0, 3)]);

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 4);
  if (k === 0) {
    const items: [string, string, string, React.ReactNode][] = [
      ['AB', "C'D'", '0^\\circ', <><M t="C'D'\parallel CD\parallel AB" />.</>],
      ['AB', "CC'", '90^\\circ', <><M t="CC'\parallel BB'" /> và <M t="AB\perp BB'" />.</>],
      ['AC', "B'D'", '90^\\circ', <><M t="B'D'\parallel BD" /> và hai đường chéo hình vuông vuông góc.</>],
      ["AB'", "BC'", '60^\\circ', <><M t="BC'\parallel AD'" />, tam giác <M t="AB'D'" /> đều (ba cạnh là đường chéo mặt).</>],
      ['AC', "A'D", '60^\\circ', <><M t="A'D\parallel B'C" />, tam giác <M t="ACB'" /> đều.</>],
      ["A'C'", 'AD', '45^\\circ', <><M t="A'C'\parallel AC" />, góc <M t="\widehat{CAD} = 45^\circ" />.</>],
      ["AB'", "DC'", '0^\\circ', <><M t="AB'C'D" /> là hình chữ nhật nên <M t="AB'\parallel DC'" />.</>],
      ['BD', "AA'", '90^\\circ', <><M t="AA'" /> vuông góc với cả mặt đáy.</>],
    ];
    const [p, q, a, w] = pickOne(items);
    const [opts, ans] = four(a);
    return { q: <>Cho hình lập phương <M t="ABCD.A'B'C'D'" />. Góc giữa hai đường thẳng <M t={p} /> và <M t={q} /> bằng</>, opts: opts.map(t => <M t={t} />), ans, why: <>{w} Góc bằng <M t={a} />.</> };
  }
  if (k === 1) {
    const [mn, a] = pickOne([['m', '60^\\circ'], ['m\\sqrt3', '60^\\circ'], ['m\\sqrt2', '90^\\circ']] as [string, string][]);
    const [opts, ans] = four(a);
    return { q: <>Tứ diện <M t="ABCD" /> có <M t="AB = CD = 2m" />. Gọi <M t="M, N" /> lần lượt là trung điểm của <M t="BC" /> và <M t="AD" />, biết <M t={`MN = ${mn}`} />. Góc giữa <M t="AB" /> và <M t="CD" /> bằng</>, opts: opts.map(t => <M t={t} />), ans,
      why: <>Gọi <M t="P" /> là trung điểm <M t="AC" />: <M t="PM\parallel AB" />, <M t="PN\parallel CD" />, <M t="PM = PN = m" />. Từ <M t={`MN = ${mn}`} /> suy ra <M t="\widehat{MPN}" /> bằng {mn === 'm' ? '60°' : mn === 'm\\sqrt3' ? '120°' : '90°'}{mn === 'm\\sqrt3' ? ', nên góc giữa hai đường thẳng là 180° − 120° = 60°' : ''}.</> };
  }
  if (k === 2) {
    const items: [string, string, React.ReactNode][] = [
      ['SA', '60^\\circ', <>Mọi cạnh bằng nhau nên tam giác <M t="SAB" /> đều, và <M t="CD\parallel AB" />: góc <M t="\widehat{SAB} = 60^\circ" />.</>],
      ['SB', '60^\\circ', <><M t="CD\parallel AB" />, góc giữa <M t="SB" /> và <M t="AB" /> là <M t="\widehat{SBA} = 60^\circ" />.</>],
    ];
    const [e, a, w] = pickOne(items);
    const [opts, ans] = four(a);
    return { q: <>Hình chóp <M t="S.ABCD" /> có đáy là hình vuông và tất cả các cạnh đều bằng <M t="a" />. Góc giữa <M t={e} /> và <M t="CD" /> bằng</>, opts: opts.map(t => <M t={t} />), ans, why: w };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Hai đường thẳng vuông góc thì phải cắt nhau.</>, false, <>Hai đường thẳng chéo nhau vẫn có thể vuông góc, như <M t="AB" /> và <M t="CC'" /> của hình lập phương.</>],
    [<>Nếu <M t="a\perp b" /> và <M t="b\parallel c" /> thì <M t="a\perp c" />.</>, true, <>Góc giữa <M t="a" /> và <M t="c" /> bằng góc giữa <M t="a" /> và <M t="b" />.</>],
    [<>Hai đường thẳng cùng vuông góc với một đường thẳng thứ ba thì song song.</>, false, <>Trong không gian điều này sai: <M t="AB" /> và <M t="AD" /> cùng vuông góc với <M t="AA'" /> nhưng cắt nhau.</>],
    [<>Góc giữa hai đường thẳng luôn nằm trong đoạn <M t="[0^\circ;\ 90^\circ]" />.</>, true, <>Theo định nghĩa, ta lấy góc không tù.</>],
    [<>Góc giữa hai đường thẳng song song bằng <M t="0^\circ" />.</>, true, <>Quy ước như vậy.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L11_22({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: hai thanh xà không chạm nhau', el: <>
      <p>Một thanh xà ngang trên trần và một vạch kẻ dưới sàn không bao giờ gặp nhau, vậy mà ta vẫn muốn nói chúng "lệch nhau bao nhiêu độ".<Sol> Cách đo: dời một đường song song cho tới khi nó cắt đường kia.</Sol></p>
      <ShiftLab />
    </> },
    { id: 'khai-niem', t: 'Góc giữa hai đường thẳng', el: <>
      <Box k="key" t="Định nghĩa"><p>Góc giữa hai đường thẳng <M t="a" /> và <M t="b" /> trong không gian, kí hiệu <M t="(a, b)" />, là góc giữa hai đường thẳng <M t="a'" /> và <M t="b'" /> cùng đi qua một điểm và lần lượt song song (hoặc trùng) với <M t="a" /> và <M t="b" />.</p><p>Góc này không phụ thuộc vào điểm được chọn và luôn thỏa <M t="0^\circ \le (a, b) \le 90^\circ" />.</p></Box>
      <Box k="key" t="Hai đường thẳng vuông góc"><p><M t="a\perp b \iff (a, b) = 90^\circ" />. Hai đường thẳng vuông góc có thể cắt nhau hoặc chéo nhau.</p><p>Nếu <M t="a\perp b" /> và <M t="c\parallel b" /> thì <M t="a\perp c" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: đo góc trên hình lập phương', el: <>
      <ol className="todo"><li>Chọn một cặp đoạn thẳng. Đoạn màu cam là bản dời song song của đoạn xanh lá về một đầu của đoạn xanh dương.</li><li>Xoay hình để thấy rõ tam giác chứa góc cần tìm.</li><li>Dự đoán góc trước khi chọn cặp tiếp theo.</li></ol>
      <CubeAngle />
    </> },
    { id: 'quan-sat', t: 'Quan sát: chóp cao hay thấp', el: <>
      <PyrLab />
      <Reveal q="Kết luận"><p>Góc giữa <M t="SA" /> và <M t="CD" /> phụ thuộc hình dạng của chóp. Còn <M t="SA\perp BD" /> luôn đúng với chóp tứ giác đều: đó là quan hệ vuông góc "bền", ta sẽ giải thích đầy đủ ở bài sau.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách tính góc giữa hai đường thẳng', el: <>
      <Box k="note" t="Dời về một điểm"><p>Tìm một đường thẳng song song với một trong hai đường và cắt đường còn lại (thường là đường trung bình hoặc cạnh song song). Góc cần tìm là góc của một tam giác.</p></Box>
      <Box k="note" t="Tính trong tam giác"><p>Biết ba cạnh: dùng định lí côsin. Nhớ: nếu ra góc tù thì góc giữa hai đường thẳng là <M t="180^\circ" /> trừ góc đó.</p></Box>
      <Box k="note" t="Chứng minh vuông góc"><p>Chỉ ra góc bằng 90°, hoặc chỉ ra đường này vuông góc với một đường song song với đường kia.</p></Box>
      <Stepper title={<>Hình lập phương <M t="ABCD.A'B'C'D'" />. Tính góc giữa <M t="AB'" /> và <M t="BC'" />.</>} steps={[
        <><M t="BC'\parallel AD'" /> (vì <M t="ABC'D'" /> là hình chữ nhật), nên góc cần tìm là góc giữa <M t="AB'" /> và <M t="AD'" />.</>,
        <>Tam giác <M t="AB'D'" /> có ba cạnh là ba đường chéo của ba mặt, cùng bằng <M t="a\sqrt2" />: tam giác đều.</>,
        <>Vậy góc bằng <M t="60^\circ" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Tứ diện <M t="ABCD" /> có <M t="AB = CD = 2a" />, <M t="M, N" /> là trung điểm <M t="BC, AD" />, <M t="MN = a\sqrt3" />. Tính góc giữa <M t="AB" /> và <M t="CD" />.</p>
        <Reveal q="Xem lời giải"><p>Gọi <M t="P" /> là trung điểm <M t="AC" />: <M t="PM = PN = a" />. <M t="\cos\widehat{MPN} = \dfrac{a^2 + a^2 - 3a^2}{2a^2} = -\tfrac12" />, nên <M t="\widehat{MPN} = 120^\circ" />. Góc giữa <M t="AB" /> và <M t="CD" /> là <M t="60^\circ" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Tứ diện đều <M t="ABCD" />. Chứng minh <M t="AB\perp CD" />.</p>
        <Reveal q="Xem lời giải"><p>Gọi <M t="M" /> là trung điểm <M t="CD" />. Hai tam giác <M t="ACD" />, <M t="BCD" /> đều nên <M t="AM\perp CD" />, <M t="BM\perp CD" />. Vậy <M t="CD" /> vuông góc với mọi đường trong <M t="(ABM)" />, có <M t="AB" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: kiểm tra một khung nhà', el: <>
      <p>Thợ xây kiểm tra cột có vuông góc với dầm ngang không bằng thước êke đặt tại chỗ giao nhau. Với hai thanh không chạm nhau (cột ở góc này, dầm ở góc kia), họ đo qua một thanh song song: chính là cách dời song song trong bài.</p>
      <Judge items={[
        ['Hai đường thẳng chéo nhau có thể vuông góc.', true, 'Ví dụ \\(AB\\) và \\(CC\'\\) trên hình lập phương.'],
        ['Góc giữa hai đường thẳng có thể bằng \\(120^\\circ\\).', false, 'Góc giữa hai đường thẳng không vượt quá \\(90^\\circ\\).'],
        ['Hai đường thẳng cùng vuông góc với đường thẳng thứ ba thì song song.', false, 'Đúng trong mặt phẳng, sai trong không gian.'],
        ['Nếu \\(a\\parallel b\\) và \\(c\\perp a\\) thì \\(c\\perp b\\).', true, 'Góc được giữ khi dời song song.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Bốn dạng: góc trên hình lập phương, góc qua trung điểm, góc trên hình chóp, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-21" next="11-23" items={[
      ['Góc (a, b)', <>góc giữa hai đường cùng qua một điểm, song song với <M t="a, b" /></>],
      ['Phạm vi', <M t="0^\circ \le (a, b) \le 90^\circ" />],
      ['Vuông góc', <M t="(a, b) = 90^\circ" />],
      ['Dời song song', <><M t="a\perp b,\ c\parallel b \Rightarrow a\perp c" /></>],
      ['Cách tính', <>đưa về một tam giác, dùng định lí côsin</>],
    ]} /> },
  ];
  return <Page id="11-22" part={part} parts={parts} lead="Trong không gian, hai đường thẳng có thể không cắt nhau mà vẫn vuông góc. Bài này định nghĩa góc giữa hai đường thẳng bất kì và cách tính nó." />;
}
