import { Sol } from '../../ui/Open';
import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, mix, type DrillQ } from '../../ui/kit';
import { DoorLab, DihLab, PerpLab } from './lab';
import { Quiz15 } from './quiz';

const deg = ['30^\\circ', '45^\\circ', '60^\\circ', '90^\\circ', '0^\\circ'];
const four = (ok: string) => mix([ok, ...deg.filter(d => d !== ok).slice(0, 3)]);
const opt = (t: string) => <M t={t} />;

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 4);
  if (k === 0) {
    const [h, a, w] = pickOne([['\\tfrac{a}{2}', '45', '1'], ['\\tfrac{a\\sqrt3}{2}', '60', '\\sqrt3'], ['\\tfrac{a\\sqrt3}{6}', '30', '\\tfrac{\\sqrt3}{3}']] as [string, string, string][]);
    const [opts, ans] = four(a + '^\\circ');
    return { q: <>Hình chóp tứ giác đều <M t="S.ABCD" /> có cạnh đáy <M t="a" /> và chiều cao <M t={h} />. Góc giữa mặt bên <M t="(SCD)" /> và mặt đáy bằng</>, opts: opts.map(opt), ans,
      why: <>Gọi <M t="M" /> là trung điểm <M t="CD" />: góc cần tìm là <M t="\widehat{SMO}" />, <M t={`\\tan\\widehat{SMO} = \\tfrac{SO}{OM} = \\tfrac{${h}}{a/2} = ${w}`} />.</> };
  }
  if (k === 1) {
    const items: [string, string, string, string, string][] = [
      ['a', '(SBC)', '45', '\\widehat{SBA}', '\\tan = \\tfrac{SA}{AB} = 1'],
      ['a\\sqrt3', '(SBC)', '60', '\\widehat{SBA}', '\\tan = \\sqrt3'],
      ['\\tfrac{a\\sqrt3}{3}', '(SCD)', '30', '\\widehat{SDA}', '\\tan = \\tfrac{\\sqrt3}{3}'],
      ['\\tfrac{a\\sqrt2}{2}', '(SBD)', '45', '\\widehat{SOA}', '\\tan = \\tfrac{SA}{AO} = \\tfrac{a\\sqrt2/2}{a\\sqrt2/2} = 1'],
      ['\\tfrac{a\\sqrt6}{2}', '(SBD)', '60', '\\widehat{SOA}', '\\tan = \\tfrac{a\\sqrt6/2}{a\\sqrt2/2} = \\sqrt3'],
    ];
    const [sa, f, a, ang, w] = pickOne(items);
    const [opts, ans] = four(a + '^\\circ');
    return { q: <>Hình chóp <M t="S.ABCD" /> có đáy là hình vuông cạnh <M t="a" />, <M t="SA\perp(ABCD)" />, <M t={`SA = ${sa}`} />. Góc giữa <M t={f} /> và mặt đáy bằng</>, opts: opts.map(opt), ans,
      why: <>Góc phẳng nhị diện là <M t={ang} /> (<M t="O" /> là tâm đáy), với <M t={w} />. Góc bằng <M t={`${a}^\\circ`} />.</> };
  }
  if (k === 2) {
    const items: [string, string, string, React.ReactNode][] = [
      ['(ABCD)', "(ABC'D')", '45^\\circ', <>Giao tuyến <M t="AB" />; <M t="AD\perp AB" />, <M t="AD'\perp AB" />, góc <M t="\widehat{DAD'} = 45^\circ" />.</>],
      ["(BDD'B')", "(ACC'A')", '90^\\circ', <><M t="AC\perp(BDD'B')" />.</>],
      ["(ABB'A')", "(ADD'A')", '90^\\circ', <><M t="AB\perp(ADD'A')" />.</>],
      ['(ABCD)', "(A'B'C'D')", '0^\\circ', <>Hai mặt song song.</>],
      ["(ABB'A')", "(ACC'A')", '45^\\circ', <>Giao tuyến <M t="AA'" />; <M t="AB" /> và <M t="AC" /> cùng vuông góc với <M t="AA'" />, góc <M t="\widehat{BAC} = 45^\circ" />.</>],
    ];
    const [p, q, a, w] = pickOne(items);
    const [opts, ans] = four(a);
    return { q: <>Hình lập phương <M t="ABCD.A'B'C'D'" />. Góc giữa hai mặt phẳng <M t={p} /> và <M t={q} /> bằng</>, opts: opts.map(opt), ans, why: w };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Nếu <M t="(Q)" /> chứa một đường thẳng vuông góc với <M t="(P)" /> thì <M t="(Q)\perp(P)" />.</>, true, <>Điều kiện để hai mặt phẳng vuông góc.</>],
    [<>Hai mặt phẳng cùng vuông góc với mặt phẳng thứ ba thì song song.</>, false, <>Hai bức tường kề nhau cùng vuông góc với sàn nhưng cắt nhau.</>],
    [<>Hai mặt phẳng cắt nhau cùng vuông góc với <M t="(P)" /> thì giao tuyến của chúng vuông góc với <M t="(P)" />.</>, true, <>Tính chất quen thuộc (giao tuyến hai bức tường là đường thẳng đứng).</>],
    [<>Hình chóp đều có các mặt bên tạo với đáy những góc bằng nhau.</>, true, <>Các trung đoạn bằng nhau và cách tâm đáy bằng nhau.</>],
    [<>Lăng trụ đứng có các mặt bên vuông góc với mặt đáy.</>, true, <>Các cạnh bên vuông góc với đáy.</>],
    [<>Góc nhị diện có số đo trong đoạn <M t="[0^\circ;\ 90^\circ]" />.</>, false, <>Góc nhị diện đo từ <M t="0^\circ" /> đến <M t="180^\circ" />; còn góc giữa hai mặt phẳng mới không vượt quá <M t="90^\circ" />.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L11_25({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: cửa mở bao nhiêu độ', el: <>
      <p>Cánh cửa và bức tường là hai mặt phẳng chung một bờ là bản lề. Ta hay nói "cửa mở 90 độ", nhưng góc đó nằm ở đâu?<Sol> Muốn đo cửa mở bao nhiêu, ta đo góc giữa hai tia vuông góc với bản lề tại cùng một điểm.</Sol></p>
      <DoorLab />
    </> },
    { id: 'khai-niem', t: 'Góc giữa hai mặt phẳng, góc nhị diện', el: <>
      <Box k="key" t="Góc giữa hai mặt phẳng"><p>Góc giữa <M t="(P)" /> và <M t="(Q)" /> là góc giữa hai đường thẳng lần lượt vuông góc với hai mặt phẳng đó. Khi hai mặt cắt nhau theo giao tuyến <M t="c" />: lấy điểm <M t="I" /> trên <M t="c" />, kẻ <M t="a" /> trong <M t="(P)" /> và <M t="b" /> trong <M t="(Q)" /> cùng vuông góc với <M t="c" /> tại <M t="I" />; góc giữa <M t="a" /> và <M t="b" /> là góc cần tìm. Luôn có <M t="0^\circ\le((P),(Q))\le 90^\circ" />.</p></Box>
      <Box k="key" t="Hai mặt phẳng vuông góc"><p><M t="(P)\perp(Q)" /> khi góc giữa chúng bằng <M t="90^\circ" />. Điều kiện: một mặt chứa một đường thẳng vuông góc với mặt kia.</p><p>Nếu <M t="(P)\perp(Q)" /> thì đường thẳng nằm trong <M t="(P)" /> và vuông góc với giao tuyến sẽ vuông góc với <M t="(Q)" />. Hai mặt cắt nhau cùng vuông góc với mặt thứ ba thì giao tuyến của chúng vuông góc với mặt thứ ba.</p></Box>
      <Box k="key" t="Góc nhị diện"><p>Hình gồm hai nửa mặt phẳng chung bờ <M t="d" /> là một góc nhị diện. Góc phẳng nhị diện tạo bởi hai tia vuông góc với <M t="d" /> tại cùng một điểm, mỗi tia nằm trên một nửa mặt. Số đo góc nhị diện từ <M t="0^\circ" /> đến <M t="180^\circ" />.</p></Box>
      <Box k="note" t="Một số hình đặc biệt"><p>Lăng trụ đứng: cạnh bên vuông góc với đáy. Lăng trụ đều: lăng trụ đứng có đáy là đa giác đều. Hình hộp chữ nhật, hình lập phương là lăng trụ đứng. Hình chóp đều: đáy là đa giác đều, chân đường cao trùng tâm đáy. Hình chóp cụt đều: phần của chóp đều nằm giữa đáy và một thiết diện song song với đáy.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: tìm góc phẳng nhị diện', el: <>
      <ol className="todo"><li>Ở mỗi trường hợp, xác định giao tuyến của mặt tô vàng với đáy.</li><li>Tìm hai đoạn vuông góc với giao tuyến tại cùng một điểm: đoạn xanh dương trong mặt bên, đoạn xanh lá trong đáy.</li><li>Kéo chiều cao: góc thay đổi thế nào?</li></ol>
      <DihLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: xoay mặt phẳng quanh một đường vuông góc', el: <>
      <PerpLab />
      <Reveal q="Kết luận"><p>Chỉ cần một đường thẳng của <M t="(Q)" /> vuông góc với <M t="(P)" /> là đủ để <M t="(Q)\perp(P)" />. Bức tường nào chứa một cây cột thẳng đứng cũng vuông góc với sàn.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Tính góc giữa hai mặt phẳng"><p>Tìm giao tuyến <M t="c" />. Từ một điểm <M t="S" /> của mặt này, hạ <M t="SH" /> vuông góc với mặt kia và <M t="SM\perp c" />. Khi đó <M t="HM\perp c" /> (ba đường vuông góc) và góc cần tìm là <M t="\widehat{SMH}" />.</p></Box>
      <Box k="note" t="Chứng minh hai mặt vuông góc"><p>Chỉ ra một đường thẳng nằm trong mặt này mà vuông góc với mặt kia.</p></Box>
      <Stepper title={<>Chóp tứ giác đều cạnh đáy <M t="a" />, chiều cao <M t="\tfrac{a\sqrt3}{2}" />. Tính góc giữa mặt bên và đáy.</>} steps={[
        <>Gọi <M t="O" /> là tâm đáy, <M t="M" /> là trung điểm <M t="CD" />: <M t="OM\perp CD" />, <M t="SM\perp CD" />.</>,
        <>Góc cần tìm là <M t="\widehat{SMO}" />, với <M t="OM = \tfrac a2" />.</>,
        <><M t="\tan\widehat{SMO} = \dfrac{a\sqrt3/2}{a/2} = \sqrt3" />, góc bằng <M t="60^\circ" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Chóp <M t="S.ABCD" /> đáy vuông, <M t="SA\perp(ABCD)" />. Chứng minh <M t="(SAC)\perp(SBD)" />.</p>
        <Reveal q="Xem lời giải"><p><M t="BD\perp AC" />, <M t="BD\perp SA" /> nên <M t="BD\perp(SAC)" />. Mặt <M t="(SBD)" /> chứa <M t="BD" /> nên <M t="(SBD)\perp(SAC)" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Hình lập phương <M t="ABCD.A'B'C'D'" />. Tính góc giữa <M t="(ABCD)" /> và <M t="(ABC'D')" />.</p>
        <Reveal q="Xem lời giải"><p>Giao tuyến <M t="AB" />. <M t="AD\perp AB" /> và <M t="AD'\perp AB" /> (vì <M t="AB\perp(ADD'A')" />). Góc bằng <M t="\widehat{DAD'} = 45^\circ" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: góc nghiêng của tấm pin mặt trời', el: <>
      <p>Ở Việt Nam, tấm pin mặt trời thường được đặt nghiêng so với mặt đất một góc gần bằng vĩ độ nơi lắp, khoảng <M t="10^\circ" /> đến <M t="20^\circ" />. Góc đó là góc nhị diện giữa mặt tấm pin và mặt đất, đo bằng hai đường vuông góc với mép chung.</p>
      <Judge items={[
        ['Góc giữa hai mặt phẳng có thể bằng \\(120^\\circ\\).', false, 'Góc giữa hai mặt phẳng không quá \\(90^\\circ\\); góc nhị diện thì có thể.'],
        ['Hai mặt phẳng cùng vuông góc với một mặt phẳng thứ ba thì song song.', false, 'Hai bức tường kề nhau là phản ví dụ.'],
        ['Mặt phẳng chứa một đường vuông góc với \\((P)\\) thì vuông góc với \\((P)\\).', true, 'Điều kiện vuông góc.'],
        ['Hình hộp chữ nhật là một lăng trụ đứng.', true, 'Cạnh bên vuông góc với đáy.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Bốn dạng: chóp đều, chóp có cạnh bên vuông góc đáy, hình lập phương, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-24" next="11-26" items={[
      ['Góc hai mặt', <>hai đường vuông góc với giao tuyến tại một điểm</>],
      ['Vuông góc', <>một mặt chứa đường vuông góc với mặt kia</>],
      ['Góc nhị diện', <>số đo từ <M t="0^\circ" /> đến <M t="180^\circ" /></>],
      ['Chóp đều', <>góc mặt bên với đáy là <M t="\widehat{SMO}" /></>],
      ['Lăng trụ đứng', <>mặt bên vuông góc với đáy</>],
    ]} /> },
  ];
  return <Page id="11-25" part={part} parts={parts} lead="Cánh cửa mở bao nhiêu độ, mái nhà dốc bao nhiêu độ: đó là góc giữa hai mặt phẳng. Bài này đo góc ấy và nói khi nào hai mặt phẳng vuông góc." />;
}
