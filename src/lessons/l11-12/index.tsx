import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { SEGS, FACES, lineFace, segTex } from '../../ui/Cube';
import { LinePlane, TraceLab, CutLab } from './lab';
import { Quiz15 } from './quiz';

const fr = (p: number, q: number) => `\\tfrac{${p}}{${q}}`;
const vn = (x: number) => String(+x.toFixed(2)).replace('.', '{,}');
function gen(): DrillQ {
  const k = rnd(0, 3);
  if (k === 0) {
    const q = pickOne([3, 4, 5]), p = rnd(1, q - 1), bc = q * rnd(2, 5);
    return { q: <>Cho tứ diện <M t="ABCD" />, <M t={`BC = ${bc}`} />. Điểm <M t="M" /> thuộc cạnh <M t="AB" /> với <M t={`AM = ${fr(p, q)}AB`} />. Mặt phẳng qua <M t="M" /> song song với <M t="BC" /> cắt <M t="AC" /> tại <M t="N" />. Tính <M t="MN" />.</>, ans: (p * bc) / q, why: <>Giao tuyến của mặt phẳng đó với <M t="(ABC)" /> song song với <M t="BC" />, nên <M t="MN\parallel BC" />. Theo Thalès, <M t={`MN = ${fr(p, q)}\\cdot ${bc} = ${(p * bc) / q}`} />.</> };
  }
  if (k === 1) {
    const q = pickOne([2, 3, 4]), p = rnd(1, q - 1), a = q * rnd(2, 4), b = q * rnd(2, 4);
    const P = 2 * (((q - p) * a) / q + (p * b) / q);
    return { q: <>Tứ diện <M t="ABCD" /> có <M t={`AC = ${a}`} />, <M t={`BD = ${b}`} />. Mặt phẳng qua <M t="M\in AB" /> với <M t={`AM = ${fr(p, q)}AB`} /> và song song với <M t="AC" />, <M t="BD" /> cắt tứ diện theo một hình bình hành. Tính chu vi hình bình hành đó.</>, ans: P, why: <>Cạnh song song với <M t="AC" /> dài <M t={`\\tfrac{BM}{BA}AC = ${fr(q - p, q)}\\cdot ${a} = ${vn(((q - p) * a) / q)}`} />, cạnh song song với <M t="BD" /> dài <M t={`\\tfrac{AM}{AB}BD = ${fr(p, q)}\\cdot ${b} = ${vn((p * b) / q)}`} />. Chu vi <M t={`= 2(${vn(((q - p) * a) / q)} + ${vn((p * b) / q)}) = ${vn(P)}`} />.</> };
  }
  if (k === 2) {
    const e = pickOne(SEGS);
    const par = FACES.filter(f => lineFace(e[0], e[1], f) === 'song-song'), not = FACES.filter(f => lineFace(e[0], e[1], f) !== 'song-song');
    const good = pickOne(par), bad = not.sort(() => Math.random() - 0.5).slice(0, 3);
    const [opts, ans] = mix([good, ...bad].map(f => <M t={f.name} />));
    return { q: <>Cho hình lập phương <M t="ABCD.A'B'C'D'" />. Đường thẳng <M t={segTex(e)} /> song song với mặt phẳng nào?</>, opts, ans, why: <><M t={segTex(e)} /> không nằm trong <M t={good.name} /> và song song với một đường thẳng nằm trong mặt đó, nên <M t={`${segTex(e)}\\parallel ${good.name}`} />. Các mặt còn lại hoặc chứa nó, hoặc cắt nó.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Nếu <M t="d\parallel(P)" /> thì <M t="d" /> song song với mọi đường thẳng nằm trong <M t="(P)" />.</>, false, <>Có những đường thẳng trong <M t="(P)" /> chéo nhau với <M t="d" />.</>],
    [<>Nếu <M t="d" /> không nằm trong <M t="(P)" /> và <M t="d" /> song song với một đường thẳng nằm trong <M t="(P)" /> thì <M t="d\parallel(P)" />.</>, true, <>Đó là điều kiện để đường thẳng song song với mặt phẳng.</>],
    [<>Nếu <M t="d\parallel(P)" /> và <M t="(Q)" /> chứa <M t="d" />, cắt <M t="(P)" /> theo giao tuyến <M t="a" /> thì <M t="a\parallel d" />.</>, true, <>Hai đường đồng phẳng trong <M t="(Q)" /> và không có điểm chung.</>],
    [<>Hai đường thẳng cùng song song với một mặt phẳng thì song song với nhau.</>, false, <>Chúng có thể cắt nhau hoặc chéo nhau.</>],
    [<>Cho hai đường thẳng chéo nhau, có đúng một mặt phẳng chứa đường này và song song với đường kia.</>, true, <>Đó là một tính chất trong bài.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L11_12({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: cây bút và mặt bàn', el: <>
      <p>Đặt một cây bút trên mặt bàn, nâng nó lên hoặc nghiêng nó đi. Có bao nhiêu kiểu vị trí giữa cây bút (đường thẳng <M t="d" />) và mặt bàn (mặt phẳng <M t="(P)" />)?</p>
      <LinePlane />
    </> },
    { id: 'khai-niem', t: 'Đường thẳng song song với mặt phẳng', el: <>
      <Box k="key" t="Ba vị trí tương đối">
        <p><M t="d" /> nằm trong <M t="(P)" /> (vô số điểm chung), <M t="d" /> cắt <M t="(P)" /> (đúng một điểm chung), <M t="d" /> song song với <M t="(P)" /> (không có điểm chung), kí hiệu <M t="d\parallel(P)" />.</p>
      </Box>
      <Box k="key" t="Điều kiện để đường thẳng song song với mặt phẳng">
        <p>Nếu <M t="d" /> không nằm trong <M t="(P)" /> và <M t="d" /> song song với một đường thẳng <M t="d'" /> nằm trong <M t="(P)" /> thì <M t="d\parallel(P)" />.</p>
      </Box>
      <Box k="key" t="Tính chất">
        <p>1. Nếu <M t="d\parallel(P)" /> thì mọi mặt phẳng <M t="(Q)" /> chứa <M t="d" /> mà cắt <M t="(P)" /> đều cắt theo giao tuyến song song với <M t="d" />.</p>
        <p>2. Nếu hai mặt phẳng cắt nhau cùng song song với một đường thẳng thì giao tuyến của chúng song song với đường thẳng đó.</p>
        <p>3. Cho hai đường thẳng chéo nhau, có duy nhất một mặt phẳng chứa đường thẳng này và song song với đường thẳng kia.</p>
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: cắt tứ diện', el: <>
      <ol className="todo"><li>Mặt phẳng vàng đi qua <M t="M" /> trên cạnh <M t="AB" /> và song song với hai cạnh <M t="AC" />, <M t="BD" />.</li><li>Kéo <M t="M" /> dọc <M t="AB" /> và xoay hình. Thiết diện luôn là một hình bình hành.</li><li>Đối chiếu: mặt <M t="(ABC)" /> chứa <M t="AC" /> nên cắt mặt vàng theo một đường song song với <M t="AC" /> (tính chất 1).</li></ol>
      <CutLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: xoay mặt phẳng quanh d', el: <>
      <TraceLab />
      <Reveal q="Kết luận">
        <p>Giao tuyến <M t="a" /> và <M t="d" /> cùng nằm trong <M t="(Q)" />. Nếu chúng cắt nhau tại một điểm thì điểm đó thuộc <M t="(P)" />, trái với <M t="d\parallel(P)" />. Vậy <M t="a\parallel d" />, với mọi vị trí của <M t="(Q)" />.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Chứng minh d song song với (P)"><p>Tìm trong <M t="(P)" /> một đường thẳng <M t="d'\parallel d" /> (thường dùng đường trung bình, Thalès, hình bình hành), rồi nêu <M t="d\not\subset(P)" />.</p></Box>
      <Box k="note" t="Tìm giao tuyến, dựng thiết diện"><p>Khi mặt phẳng cắt song song với một đường thẳng <M t="d" />, giao tuyến của nó với mỗi mặt chứa <M t="d" /> là đường đi qua một điểm chung và song song với <M t="d" />. Nối các giao tuyến trên từng mặt của hình để được thiết diện.</p></Box>
      <Stepper title={<>Cho tứ diện <M t="ABCD" />, <M t="M" /> và <M t="N" /> là trọng tâm các tam giác <M t="ABC" />, <M t="ABD" />. Chứng minh <M t="MN\parallel(BCD)" />.</>} steps={[
        <>Gọi <M t="E" /> là trung điểm <M t="AB" />. Trọng tâm nằm trên trung tuyến nên <M t="M\in CE" />, <M t="N\in DE" />.</>,
        <><M t="\tfrac{EM}{EC} = \tfrac{EN}{ED} = \tfrac13" />, theo Thalès đảo trong tam giác <M t="ECD" />: <M t="MN\parallel CD" />.</>,
        <><M t="CD\subset(BCD)" /> và <M t="MN\not\subset(BCD)" />, nên <M t="MN\parallel(BCD)" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Cho hình chóp <M t="S.ABCD" /> có đáy là hình bình hành, <M t="M" /> là trung điểm <M t="SA" />. Chứng minh <M t="SC\parallel(MBD)" />.</p>
        <Reveal q="Xem lời giải"><p>Gọi <M t="O = AC\cap BD" />, <M t="O" /> là trung điểm <M t="AC" />. Trong tam giác <M t="SAC" />, <M t="MO" /> là đường trung bình nên <M t="MO\parallel SC" />. Vì <M t="MO\subset(MBD)" /> và <M t="SC\not\subset(MBD)" /> nên <M t="SC\parallel(MBD)" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Cho tứ diện <M t="ABCD" />, <M t="M" /> là trung điểm <M t="AB" />. Mặt phẳng <M t="(\alpha)" /> qua <M t="M" /> và song song với <M t="AC" />, <M t="BD" />. Xác định thiết diện.</p>
        <Reveal q="Xem lời giải"><p>Trong <M t="(ABC)" /> kẻ <M t="MN\parallel AC" /> (<M t="N\in BC" />); trong <M t="(BCD)" /> kẻ <M t="NP\parallel BD" /> (<M t="P\in CD" />); trong <M t="(ABD)" /> kẻ <M t="MQ\parallel BD" /> (<M t="Q\in AD" />). Thiết diện <M t="MNPQ" /> có <M t="MQ\parallel NP" /> (cùng song song <M t="BD" />) và <M t="MQ = NP = \tfrac12 BD" />, nên là hình bình hành.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Trong hình lập phương <M t="ABCD.A'B'C'D'" />, đường thẳng <M t="AC" /> song song với mặt phẳng nào chứa các đỉnh của mặt trên?</p>
        <Reveal q="Xem lời giải"><p><M t="AC\parallel A'C'" /> (vì <M t="ACC'A'" /> là hình chữ nhật) và <M t="A'C'\subset(A'B'C'D')" />, <M t="AC" /> không nằm trong mặt đó, nên <M t="AC\parallel(A'B'C'D')" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: thanh treo rèm và trần nhà', el: <>
      <p>Thanh treo rèm được lắp song song với trần nhà. Mặt phẳng của tấm rèm chứa thanh treo, nên theo tính chất 1, nếu kéo dài mặt rèm lên tới trần thì giao tuyến của nó với trần song song với thanh treo. Thợ cắt kính dùng tính chất này để cắt tấm kính theo một mặt phẳng song song với hai cạnh của khung.</p>
      <Judge items={[
        ['Nếu \\(a\\parallel(P)\\) và \\(b\\parallel a\\) thì \\(b\\parallel(P)\\).', false, '\\(b\\) có thể nằm trong \\((P)\\).'],
        ['Trong hình lập phương, \\(AB\\parallel(CDD\'C\')\\).', true, '\\(AB\\parallel CD\\subset(CDD\'C\')\\).'],
        ['Một đường thẳng song song với hai mặt phẳng cắt nhau thì song song với giao tuyến của chúng.', true, 'Đó là tính chất 2.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Bốn dạng: tính đoạn giao tuyến bằng Thalès, chu vi thiết diện, mặt song song với cạnh hình lập phương, đúng hay sai.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-11" next="11-13" items={[
      ['Ba vị trí', 'Nằm trong, cắt, song song'],
      ['Điều kiện', <><M t="d\not\subset(P),\ d\parallel d'\subset(P) \Rightarrow d\parallel(P)" /></>],
      ['Giao tuyến', <><M t="d\parallel(P),\ d\subset(Q)" />: giao tuyến song song với <M t="d" /></>],
      ['Hai mặt cùng song song d', 'Giao tuyến song song với d'],
      ['Thiết diện', 'Dựng giao tuyến song song trên từng mặt'],
      ['Hai đường chéo nhau', 'Duy nhất một mặt chứa đường này, song song đường kia'],
    ]} /> },
  ];
  return <Page id="11-12" part={part} parts={parts} lead="Một đường thẳng và một mặt phẳng có thể không bao giờ gặp nhau. Bài này cho điều kiện để chúng song song, và cách dùng nó để tìm giao tuyến và cắt khối đa diện." />;
}
