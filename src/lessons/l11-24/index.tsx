import { Sol } from '../../ui/Open';
import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, mix, type DrillQ } from '../../ui/kit';
import { SunLab, AngLab, MinLab } from './lab';
import { Quiz15 } from './quiz';

const deg = ['30^\\circ', '45^\\circ', '60^\\circ', '90^\\circ', '0^\\circ'];
const four = (ok: string) => mix([ok, ...deg.filter(d => d !== ok).slice(0, 3)]);
const opt = (t: string) => <M t={t} />;

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 4);
  if (k === 0) {
    const items: [string, string, string, string, string][] = [
      ['a', 'SB', '45', 'AB', '\\tan = \\tfrac{a}{a} = 1'],
      ['a\\sqrt2', 'SC', '45', 'AC', '\\tan = \\tfrac{a\\sqrt2}{a\\sqrt2} = 1'],
      ['a\\sqrt6', 'SC', '60', 'AC', '\\tan = \\tfrac{a\\sqrt6}{a\\sqrt2} = \\sqrt3'],
      ['\\tfrac{a\\sqrt6}{3}', 'SC', '30', 'AC', '\\tan = \\tfrac{a\\sqrt6}{3a\\sqrt2} = \\tfrac{\\sqrt3}{3}'],
      ['a\\sqrt3', 'SB', '60', 'AB', '\\tan = \\tfrac{a\\sqrt3}{a} = \\sqrt3'],
      ['a\\sqrt3', 'SD', '60', 'AD', '\\tan = \\sqrt3'],
      ['\\tfrac{a\\sqrt3}{3}', 'SD', '30', 'AD', '\\tan = \\tfrac{\\sqrt3}{3}'],
    ];
    const [sa, e, a, pr, w] = pickOne(items);
    const [opts, ans] = four(a + '^\\circ');
    return { q: <>Hình chóp <M t="S.ABCD" /> có đáy là hình vuông cạnh <M t="a" />, <M t="SA\perp(ABCD)" />, <M t={`SA = ${sa}`} />. Góc giữa <M t={e} /> và mặt đáy bằng</>, opts: opts.map(opt), ans,
      why: <>Hình chiếu của <M t={e} /> lên đáy là <M t={pr} />, góc cần tìm là <M t={`\\widehat{S${e[1]}A}`} /> với <M t={w} />, bằng <M t={`${a}^\\circ`} />.</> };
  }
  if (k === 1) {
    const [p, c, a] = pickOne([['\\tfrac{L}{2}', '\\tfrac12', '60^\\circ'], ['\\tfrac{L\\sqrt3}{2}', '\\tfrac{\\sqrt3}{2}', '30^\\circ'], ['\\tfrac{L\\sqrt2}{2}', '\\tfrac{\\sqrt2}{2}', '45^\\circ'], ['L', '1', '0^\\circ']] as [string, string, string][]);
    const [opts, ans] = four(a);
    return { q: <>Đoạn thẳng <M t="AB" /> dài <M t="L" /> có hình chiếu vuông góc trên mặt phẳng <M t="(P)" /> dài <M t={p} />. Góc giữa <M t="AB" /> và <M t="(P)" /> bằng</>, opts: opts.map(opt), ans,
      why: <>Độ dài hình chiếu bằng <M t="L\cos\varphi" />, với <M t="\varphi" /> là góc cần tìm. Từ <M t={`\\cos\\varphi = ${c}`} /> suy ra <M t={`\\varphi = ${a}`} />.</> };
  }
  if (k === 2) {
    const items: [React.ReactNode, string, React.ReactNode][] = [
      [<>Hình chóp tứ giác đều <M t="S.ABCD" /> có tất cả các cạnh bằng <M t="a" />. Góc giữa cạnh bên <M t="SA" /> và mặt đáy bằng</>, '45^\\circ', <><M t="\cos\widehat{SAO} = \tfrac{OA}{SA} = \tfrac{a\sqrt2/2}{a} = \tfrac{\sqrt2}{2}" />.</>],
      [<>Hình lập phương <M t="ABCD.A'B'C'D'" />. Góc giữa <M t="A'B" /> và mặt <M t="(ABCD)" /> bằng</>, '45^\\circ', <>Hình chiếu là <M t="AB" />, tam giác <M t="AA'B" /> vuông cân.</>],
      [<>Hình lập phương <M t="ABCD.A'B'C'D'" />. Góc giữa <M t="AA'" /> và mặt <M t="(ABCD)" /> bằng</>, '90^\\circ', <><M t="AA'\perp(ABCD)" />.</>],
      [<>Hình lập phương <M t="ABCD.A'B'C'D'" />. Góc giữa <M t="A'C'" /> và mặt <M t="(ABCD)" /> bằng</>, '0^\\circ', <><M t="A'C'\parallel(ABCD)" />.</>],
      [<>Hình chóp <M t="S.ABC" /> có <M t="SA\perp(ABC)" />, tam giác <M t="ABC" /> đều cạnh <M t="a" />, <M t="SA = a" />. Góc giữa <M t="SB" /> và <M t="(ABC)" /> bằng</>, '45^\\circ', <>Hình chiếu là <M t="AB" />, tam giác <M t="SAB" /> vuông cân tại <M t="A" />.</>],
    ];
    const [q, a, w] = pickOne(items);
    const [opts, ans] = four(a);
    return { q, opts: opts.map(opt), ans, why: <>{w} Góc bằng <M t={a} />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Góc giữa đường thẳng và mặt phẳng có thể bằng <M t="120^\circ" />.</>, false, <>Góc này luôn nằm trong <M t="[0^\circ;\ 90^\circ]" />.</>],
    [<>Nếu <M t="d\perp(P)" /> thì góc giữa <M t="d" /> và <M t="(P)" /> bằng <M t="90^\circ" />.</>, true, <>Quy ước như vậy.</>],
    [<>Hình chiếu vuông góc của một đoạn thẳng không dài hơn đoạn thẳng đó.</>, true, <>Độ dài hình chiếu bằng <M t="L\cos\varphi \le L" />.</>],
    [<>Góc giữa đường thẳng và mặt phẳng là góc lớn nhất giữa đường thẳng đó và các đường trong mặt phẳng.</>, false, <>Đó là góc nhỏ nhất.</>],
    [<>Phép chiếu vuông góc là phép chiếu song song có phương chiếu vuông góc với mặt phẳng chiếu.</>, true, <>Đúng định nghĩa.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L11_24({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: bóng nắng giữa trưa', el: <>
      <p>Giữa trưa, nắng chiếu gần như thẳng đứng. Cắm một cây gậy nghiêng xuống đất rồi nhìn bóng của nó.<Sol> Bóng là hình chiếu vuông góc của gậy lên mặt đất.</Sol></p>
      <SunLab />
    </> },
    { id: 'khai-niem', t: 'Phép chiếu vuông góc và góc với mặt phẳng', el: <>
      <Box k="key" t="Phép chiếu vuông góc"><p>Phép chiếu song song lên <M t="(P)" /> theo phương vuông góc với <M t="(P)" /> gọi là phép chiếu vuông góc lên <M t="(P)" />. Hình chiếu của <M t="M" /> là chân đường vuông góc hạ từ <M t="M" /> xuống <M t="(P)" />.</p></Box>
      <Box k="key" t="Góc giữa đường thẳng và mặt phẳng">
        <p>Nếu <M t="d\perp(P)" />: góc bằng <M t="90^\circ" />. Nếu <M t="d" /> song song hoặc nằm trong <M t="(P)" />: góc bằng <M t="0^\circ" />.</p>
        <p>Còn lại: góc giữa <M t="d" /> và <M t="(P)" /> là góc giữa <M t="d" /> và hình chiếu <M t="d'" /> của nó trên <M t="(P)" />. Luôn có <M t="0^\circ \le (d, (P)) \le 90^\circ" />.</p>
      </Box>
      <Box k="note" t="Độ dài hình chiếu"><p>Đoạn thẳng dài <M t="L" /> tạo với <M t="(P)" /> góc <M t="\varphi" /> thì hình chiếu dài <M t="L\cos\varphi" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: tìm hình chiếu trước, góc sau', el: <>
      <ol className="todo"><li>Chọn một cặp. Xác định điểm nào đã nằm trên mặt tô vàng, điểm nào cần chiếu.</li><li>Đoạn xanh lá là hình chiếu; góc cần tìm có đỉnh tại giao điểm.</li><li>Kéo <M t="SA" /> để xem góc đổi theo chiều cao.</li></ol>
      <AngLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: góc nhỏ nhất', el: <>
      <MinLab />
      <Reveal q="Kết luận"><p>Trong mọi đường thẳng của <M t="(P)" /> đi qua <M t="M" />, hình chiếu <M t="HM" /> là đường "gần" <M t="SM" /> nhất. Vì vậy góc giữa đường thẳng và mặt phẳng được định nghĩa qua hình chiếu.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách xác định góc giữa đường thẳng và mặt phẳng', el: <>
      <Box k="note" t="Ba bước"><p>1. Tìm giao điểm <M t="M" /> của <M t="d" /> với <M t="(P)" />. 2. Lấy một điểm <M t="S" /> khác trên <M t="d" />, tìm hình chiếu <M t="H" /> của nó trên <M t="(P)" />. 3. Góc cần tìm là <M t="\widehat{SMH}" />, tính trong tam giác vuông <M t="SHM" />.</p></Box>
      <Box k="note" t="Khi nào tìm H dễ"><p>Khi đã có sẵn đường vuông góc với mặt (cạnh <M t="SA\perp" /> đáy, đường cao chóp đều đi qua tâm đáy) hoặc khi chứng minh được một cạnh vuông góc với một mặt.</p></Box>
      <Stepper title={<>Chóp <M t="S.ABCD" /> đáy vuông cạnh <M t="a" />, <M t="SA\perp(ABCD)" />, <M t="SA = a\sqrt6" />. Tính góc giữa <M t="SC" /> và đáy.</>} steps={[
        <><M t="SA\perp" /> đáy nên hình chiếu của <M t="SC" /> lên đáy là <M t="AC" />. Góc cần tìm là <M t="\widehat{SCA}" />.</>,
        <><M t="AC = a\sqrt2" />, <M t="\tan\widehat{SCA} = \dfrac{a\sqrt6}{a\sqrt2} = \sqrt3" />.</>,
        <>Vậy góc bằng <M t="60^\circ" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Hình lập phương <M t="ABCD.A'B'C'D'" />. Tính <M t="\tan" /> của góc giữa <M t="A'C" /> và mặt <M t="(ABCD)" />.</p>
        <Reveal q="Xem lời giải"><p>Hình chiếu của <M t="A'C" /> là <M t="AC" />. <M t="\tan\widehat{A'CA} = \dfrac{AA'}{AC} = \dfrac{a}{a\sqrt2} = \dfrac{\sqrt2}{2}" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Chóp <M t="S.ABCD" /> đáy vuông cạnh <M t="a" />, <M t="SA\perp(ABCD)" />, <M t="SA = a" />. Tính góc giữa <M t="SC" /> và mặt <M t="(SAB)" />.</p>
        <Reveal q="Xem lời giải"><p><M t="CB\perp(SAB)" /> nên hình chiếu của <M t="SC" /> là <M t="SB" />. <M t="\tan\widehat{CSB} = \dfrac{CB}{SB} = \dfrac{a}{a\sqrt2}" />, góc xấp xỉ <M t="35{,}3^\circ" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: độ dốc của mái nhà và đường dốc', el: <>
      <p>Lối đi cho xe lăn thường có góc dốc không quá khoảng <M t="5^\circ" />. Một dốc dài 6 m nghiêng <M t="5^\circ" /> thì hình chiếu trên mặt đất dài <M t="6\cos 5^\circ \approx 5{,}98" /> m và nâng cao <M t="6\sin 5^\circ \approx 0{,}52" /> m. Góc giữa mặt dốc và mặt đất chính là góc trong bài.</p>
      <Judge items={[
        ['Góc giữa đường thẳng và mặt phẳng luôn không vượt quá \\(90^\\circ\\).', true, 'Theo định nghĩa.'],
        ['Hình chiếu vuông góc của một đường thẳng luôn là một đường thẳng.', false, 'Nếu đường vuông góc với mặt, hình chiếu là một điểm.'],
        ['Nếu \\(d\\parallel(P)\\) thì góc giữa \\(d\\) và \\((P)\\) bằng \\(0^\\circ\\).', true, 'Quy ước.'],
        ['Đoạn thẳng dài 4 tạo với mặt phẳng góc \\(60^\\circ\\) có hình chiếu dài 2.', true, '\\(4\\cos 60^\\circ = 2\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Bốn dạng: góc của cạnh bên với đáy, góc từ độ dài hình chiếu, góc trên các hình quen thuộc, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-23" next="11-25" items={[
      ['Chiếu vuông góc', <>chiếu theo phương vuông góc với mặt</>],
      ['Góc (d, (P))', <>góc giữa <M t="d" /> và hình chiếu <M t="d'" /></>],
      ['Trường hợp riêng', <><M t="90^\circ" /> khi vuông góc, <M t="0^\circ" /> khi song song</>],
      ['Hình chiếu', <>dài <M t="L\cos\varphi" /></>],
      ['Cách làm', <>giao điểm, chân đường vuông góc, tam giác vuông</>],
    ]} /> },
  ];
  return <Page id="11-24" part={part} parts={parts} lead="Một đường thẳng nghiêng với mặt đất bao nhiêu độ? Ta đo bằng góc giữa nó và cái bóng của nó khi nắng chiếu thẳng đứng." />;
}
