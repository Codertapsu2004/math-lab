import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, mix, type DrillQ } from '../../ui/kit';
import { FlyLab, BoxRule, AngleCube } from './lab';
import { Quiz15 } from './quiz';

const opt = (t: string) => <M t={t} />;
const vv = (s: string) => `\\overrightarrow{${s}}`;

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  if (k === 0) {
    const items: [string, string, string[]][] = [
      [`${vv('AB')} + ${vv('AD')} + ${vv("AA'")}`, vv("AC'"), [vv('AC'), vv("BD'"), vv("CA'")]],
      [`${vv('AB')} + ${vv("BB'")} + ${vv("B'C'")}`, vv("AC'"), [vv("AB'"), vv('AC'), vv("A'C")]],
      [`${vv('AB')} - ${vv('AD')}`, vv('DB'), [vv('BD'), vv('AC'), vv('CA')]],
      [`${vv("AA'")} + ${vv("A'D'")}`, vv("AD'"), [vv("DA'"), vv('AD'), vv("A'D")]],
      [`${vv('AC')} + ${vv("CC'")}`, vv("AC'"), [vv("CA'"), vv("A'C"), vv("AA'")]],
    ];
    const [e, r, w] = pickOne(items);
    const [opts, ai] = mix([r, ...w]);
    return { q: <>Cho hình hộp <M t="ABCD.A'B'C'D'" />. Rút gọn <M t={e} />.</>, opts: opts.map(opt), ans: ai, why: <>Dùng quy tắc ba điểm, hình bình hành hoặc hình hộp: kết quả <M t={r} />.</> };
  }
  if (k === 1) {
    const a = pickOne([1, 2, 3, 4]);
    const [opts, ai] = mix([`${a === 1 ? '' : a}\\sqrt3`, `${a === 1 ? '' : a}\\sqrt2`, `${3 * a}`, `${2 * a}`]);
    return { q: <>Hình lập phương cạnh <M t={`${a}`} />. Độ dài <M t={`|${vv("AC'")}|`} /> bằng</>, opts: opts.map(opt), ans: ai, why: <>Đường chéo hình lập phương bằng cạnh nhân <M t="\sqrt3" />.</> };
  }
  if (k === 2) {
    const a = pickOne([1, 2, 3]), it = pickOne([
      [vv('AB'), vv("A'C'"), a * a, '45^\\circ'],
      [vv('AB'), vv("C'D'"), -a * a, '180^\\circ'],
      [vv('AC'), vv("B'D'"), 0, '90^\\circ'],
      [vv('AB'), vv("AC'"), a * a, '\\cos\\varphi = \\tfrac1{\\sqrt3}'],
    ] as [string, string, number, string][]);
    return { q: <>Hình lập phương <M t="ABCD.A'B'C'D'" /> cạnh <M t={`${a}`} />. Tính <M t={`${it[0]}\\cdot${it[1]}`} />.</>, ans: it[2], why: <>Góc giữa hai vectơ: <M t={it[3]} />, tích vô hướng <M t={`${it[2]}`} />.</> };
  }
  if (k === 3) {
    const [opts, ai] = mix(['90^\\circ', '45^\\circ', '60^\\circ', '0^\\circ']);
    return { q: <>Hình lập phương <M t="ABCD.A'B'C'D'" />. Góc giữa <M t={vv('AC')} /> và <M t={vv("B'D'")} /> là</>, opts: opts.map(opt), ans: ai, why: <><M t={`${vv("B'D'")} = ${vv('BD')}`} />, mà hai đường chéo hình vuông vuông góc.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Ba vectơ bất kì trong không gian luôn đồng phẳng.</>, false, <>Ba cạnh chung đỉnh hình hộp không đồng phẳng.</>],
    [<>Quy tắc ba điểm vẫn đúng trong không gian.</>, true, <>Với mọi <M t="A, B, C" />.</>],
    [<>Nếu <M t="\vec u\cdot\vec v = 0" /> (hai vectơ khác 0) thì chúng vuông góc.</>, true, <><M t="\cos\varphi = 0" />.</>],
    [<>Hai vectơ cùng hướng thì tích vô hướng âm.</>, false, <>Góc 0°, tích dương.</>],
    [<><M t={`${vv('AB')} + ${vv('AD')} + ${vv("AA'")} = ${vv("AC'")}`} /> trong mọi hình hộp.</>, true, <>Quy tắc hình hộp.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L12_6({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: flycam bay ba chặng', el: <FlyLab /> },
    { id: 'khai-niem', t: 'Vectơ trong không gian', el: <>
      <Box k="key" t="Định nghĩa"><p>Vectơ trong không gian là một đoạn thẳng có hướng. Các khái niệm độ dài, cùng phương, cùng hướng, bằng nhau, vectơ-không giống như trong mặt phẳng.</p></Box>
      <Box k="key" t="Phép toán"><p>Tổng, hiệu, tích với một số được định nghĩa như trong mặt phẳng. Thêm quy tắc hình hộp: <M t={`${vv('AB')} + ${vv('AD')} + ${vv("AA'")} = ${vv("AC'")}`} />.</p></Box>
      <Box k="key" t="Tích vô hướng"><p><M t="\vec u \cdot \vec v = |\vec u|\,|\vec v|\cos(\vec u, \vec v)" />. Để tìm góc giữa hai vectơ không chung gốc, dời một vectơ về cùng điểm đầu.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: quy tắc trong hình hộp', el: <>
      <ol className="todo"><li>Chọn từng quy tắc.</li><li>Xoay hình để nhìn rõ các vectơ.</li><li>Vectơ cam luôn là kết quả.</li></ol>
      <BoxRule />
    </> },
    { id: 'quan-sat', t: 'Quan sát: góc giữa hai vectơ', el: <>
      <AngleCube />
      <Reveal q="Kết luận"><p>Tích vô hướng dương khi góc nhọn, bằng 0 khi vuông góc, âm khi góc tù. Đây là cách nhanh nhất để kiểm tra hai đường thẳng trong không gian có vuông góc hay không.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm bài tập vectơ', el: <>
      <Box k="note" t="Mẹo"><p>Chọn ba vectơ gốc không đồng phẳng (thường là ba cạnh chung đỉnh), rồi biểu diễn mọi vectơ khác theo chúng. Tích vô hướng giữa các vectơ gốc đã biết (thường bằng 0 hoặc <M t="a^2" />).</p></Box>
      <Stepper title={<>Hình lập phương cạnh <M t="a" />. Chứng minh <M t="AC' \perp BD" />.</>} steps={[
        <>Đặt <M t={`\\vec x = ${vv('AB')},\\ \\vec y = ${vv('AD')},\\ \\vec z = ${vv("AA'")}`} />, đôi một vuông góc, cùng dài <M t="a" />.</>,
        <><M t={`${vv("AC'")} = \\vec x + \\vec y + \\vec z`} />, <M t={`${vv('BD')} = \\vec y - \\vec x`} />.</>,
        <>Tích vô hướng: <M t="(\vec x + \vec y + \vec z)(\vec y - \vec x) = \vec y^2 - \vec x^2 = a^2 - a^2 = 0" />. Vậy <M t="AC' \perp BD" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Cho tứ diện <M t="ABCD" />, <M t="M, N" /> là trung điểm <M t="AB, CD" />. Chứng minh <M t={`${vv('MN')} = \\tfrac12(${vv('AD')} + ${vv('BC')})`} />.</p>
        <Reveal q="Xem lời giải"><p><M t={`${vv('MN')} = ${vv('MA')} + ${vv('AD')} + ${vv('DN')}`} /> và <M t={`${vv('MN')} = ${vv('MB')} + ${vv('BC')} + ${vv('CN')}`} />. Cộng lại, các cặp <M t={`${vv('MA')} + ${vv('MB')}`} />, <M t={`${vv('DN')} + ${vv('CN')}`} /> bằng <M t="\vec 0" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Hình lập phương cạnh 1. Tính <M t={`${vv('AB')}\\cdot${vv("AC'")}`} />.</p>
        <Reveal q="Xem lời giải"><p><M t={`${vv("AC'")} = \\vec x + \\vec y + \\vec z`} />, nên tích bằng <M t="\vec x^2 = 1" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: lực trong không gian', el: <>
      <p>Một chiếc đèn treo bằng ba sợi dây buộc vào ba điểm trên trần. Đèn đứng yên khi tổng ba lực căng dây cân bằng với trọng lực: <M t="\vec T_1 + \vec T_2 + \vec T_3 + \vec P = \vec 0" />. Các kĩ sư tính lực từng dây bằng đúng phép cộng vectơ trong không gian.</p>
      <Judge items={[
        ['Ba lực căng dây có thể không cùng nằm trong một mặt phẳng.', true, 'Ba dây buộc ba điểm trên trần.'],
        ['Tổng ba lực căng hướng thẳng lên.', true, 'Ngược với trọng lực.'],
        ['Dây càng xiên thì lực căng càng nhỏ.', false, 'Càng xiên, thành phần thẳng đứng càng nhỏ nên lực phải lớn hơn.'],
        ['Có thể cộng ba vectơ lực bằng quy tắc hình hộp.', true, 'Khi chung điểm đặt.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: rút gọn tổng vectơ, độ dài đường chéo, tích vô hướng trong hình lập phương, góc giữa hai vectơ, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-5" next="12-7" items={[
      ['Ba điểm', <M t={`${vv('AB')} + ${vv('BC')} = ${vv('AC')}`} />],
      ['Hình hộp', <M t={`${vv('AB')} + ${vv('AD')} + ${vv("AA'")} = ${vv("AC'")}`} />],
      ['Tích vô hướng', <M t="|\vec u||\vec v|\cos\varphi" />],
      ['Vuông góc', <M t="\vec u\cdot\vec v = 0" />],
    ]} /> },
  ];
  return <Page id="12-6" part={part} parts={parts} lead="Vectơ không chỉ nằm trên trang giấy. Đường bay của flycam, lực căng của dây treo đều là vectơ trong không gian, cộng và nhân theo đúng các quy tắc quen thuộc." />;
}
