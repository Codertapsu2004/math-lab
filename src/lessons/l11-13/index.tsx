import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { Shelf, ThalesLab, PrismLab } from './lab';
import { Quiz15 } from './quiz';

const GON = ['', '', '', 'tam giác', 'tứ giác', 'ngũ giác', 'lục giác', 'thất giác', 'bát giác'];
function gen(): DrillQ {
  const k = rnd(0, 4);
  if (k === 0) {
    const ab = rnd(2, 8), bc = rnd(2, 8), ap = rnd(3, 12);
    const bp = (ap * bc) / ab;
    if (!Number.isInteger(bp * 2)) return gen();
    return { q: <>Ba mặt phẳng song song <M t="(P), (Q), (R)" /> cắt đường thẳng <M t="a" /> tại <M t="A, B, C" /> và cắt đường thẳng <M t="a'" /> tại <M t="A', B', C'" /> (theo thứ tự). Biết <M t={`AB = ${ab}`} />, <M t={`BC = ${bc}`} />, <M t={`A'B' = ${ap}`} />. Tính <M t="B'C'" />.</>, ans: bp, why: <>Theo Thalès: <M t={`\\dfrac{A'B'}{AB} = \\dfrac{B'C'}{BC}`} />, nên <M t={`B'C' = \\dfrac{${ap}\\cdot ${bc}}{${ab}} = ${String(bp).replace('.', '{,}')}`} />.</> };
  }
  if (k === 1) {
    const ab = rnd(2, 6), bc = rnd(2, 6), ac2 = (ab + bc) * rnd(1, 3);
    return { q: <>Ba mặt phẳng song song chắn trên đường thẳng <M t="a" /> các đoạn <M t={`AB = ${ab}`} />, <M t={`BC = ${bc}`} /> và chắn trên đường thẳng <M t="a'" /> đoạn <M t={`A'C' = ${ac2}`} />. Tính <M t="A'B'" />.</>, ans: (ab * ac2) / (ab + bc), why: <><M t={`\\dfrac{A'B'}{A'C'} = \\dfrac{AB}{AC} = \\dfrac{${ab}}{${ab + bc}}`} />, nên <M t={`A'B' = ${(ab * ac2) / (ab + bc)}`} />.</> };
  }
  if (k === 2) {
    const n = rnd(3, 8), what = pickOne(['đỉnh', 'cạnh', 'mặt']);
    const v = what === 'đỉnh' ? 2 * n : what === 'cạnh' ? 3 * n : n + 2;
    return { q: <>Hình lăng trụ có đáy là {GON[n]} có bao nhiêu {what}?</>, ans: v, why: <>Lăng trụ đáy <M t={`${n}`} />-giác: <M t={`${2 * n}`} /> đỉnh, <M t={`${3 * n}`} /> cạnh (<M t={`${n}`} /> cạnh ở mỗi đáy và <M t={`${n}`} /> cạnh bên), <M t={`${n + 2}`} /> mặt.</> };
  }
  if (k === 3) {
    const items: [React.ReactNode, React.ReactNode, React.ReactNode[]][] = [
      [<>Trong hình hộp <M t="ABCD.A'B'C'D'" />, mặt phẳng <M t="(ABB'A')" /> song song với</>, <M t="(DCC'D')" />, [<M t="(BCC'B')" />, <M t="(ABCD)" />, <M t="(ACC'A')" />]],
      [<>Trong hình hộp <M t="ABCD.A'B'C'D'" />, mặt phẳng <M t="(A'BD)" /> song song với</>, <M t="(CB'D')" />, [<M t="(ACC'A')" />, <M t="(ABCD)" />, <M t="(BCD')" />]],
      [<>Trong lăng trụ <M t="ABC.A'B'C'" />, gọi <M t="M, N, P" /> là trung điểm <M t="AA', BB', CC'" />. Mặt phẳng <M t="(MNP)" /> song song với</>, <M t="(ABC)" />, [<M t="(ABB'A')" />, <M t="(AB'C)" />, <M t="(A'BC)" />]],
      [<>Trong hình hộp <M t="ABCD.A'B'C'D'" />, mặt phẳng <M t="(BDA')" /> cắt hình hộp theo thiết diện là</>, <>tam giác</>, [<>hình bình hành</>, <>tứ giác</>, <>ngũ giác</>]],
    ];
    const [q, a, ws] = pickOne(items);
    const [opts, ans] = mix([a, ...ws]);
    return { q, opts, ans, why: <>Đáp án là {a}. Hai mặt phẳng song song khi mặt này chứa hai đường thẳng cắt nhau cùng song song với mặt kia.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Hai mặt phẳng phân biệt cùng song song với một mặt phẳng thứ ba thì song song với nhau.</>, true, <>Tính chất bắc cầu.</>],
    [<>Nếu <M t="(P)" /> chứa một đường thẳng song song với <M t="(Q)" /> thì <M t="(P)\parallel(Q)" />.</>, false, <>Cần hai đường thẳng cắt nhau cùng song song với <M t="(Q)" />.</>],
    [<>Nếu <M t="(P)\parallel(Q)" /> thì mọi đường thẳng nằm trong <M t="(P)" /> đều song song với <M t="(Q)" />.</>, true, <>Đường thẳng đó không có điểm chung với <M t="(Q)" />.</>],
    [<>Các mặt bên của hình lăng trụ là hình chữ nhật.</>, false, <>Chỉ là hình bình hành (hình chữ nhật khi lăng trụ đứng).</>],
    [<>Mặt phẳng cắt hai mặt phẳng song song thì cắt theo hai giao tuyến song song.</>, true, <>Hai giao tuyến đồng phẳng và không có điểm chung.</>],
    [<>Hình hộp có 6 mặt là hình bình hành.</>, true, <>Theo định nghĩa hình hộp.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L11_13({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: các tầng của kệ sách', el: <Shelf /> },
    { id: 'khai-niem', t: 'Hai mặt phẳng song song', el: <>
      <Box k="key" t="Định nghĩa"><p>Hai mặt phẳng <M t="(P)" />, <M t="(Q)" /> gọi là song song nếu chúng không có điểm chung. Kí hiệu <M t="(P)\parallel(Q)" />.</p></Box>
      <Box k="key" t="Điều kiện để hai mặt phẳng song song"><p>Nếu <M t="(P)" /> chứa hai đường thẳng cắt nhau <M t="a, b" /> và <M t="a, b" /> cùng song song với <M t="(Q)" /> thì <M t="(P)\parallel(Q)" />.</p></Box>
      <Box k="key" t="Tính chất">
        <p>1. Qua một điểm nằm ngoài <M t="(Q)" /> có duy nhất một mặt phẳng song song với <M t="(Q)" />.</p>
        <p>2. Nếu <M t="(P)\parallel(Q)" /> thì mọi mặt phẳng cắt <M t="(P)" /> đều cắt <M t="(Q)" />, và hai giao tuyến song song với nhau.</p>
        <p>3. Hai mặt phẳng phân biệt cùng song song với mặt phẳng thứ ba thì song song với nhau.</p>
      </Box>
      <Box k="key" t="Định lí Thalès trong không gian"><p>Ba mặt phẳng đôi một song song chắn trên hai cát tuyến bất kì những đoạn thẳng tương ứng tỉ lệ: <M t="\dfrac{AB}{A'B'} = \dfrac{BC}{B'C'} = \dfrac{AC}{A'C'}" />.</p></Box>
      <Box k="note" t="Hình lăng trụ và hình hộp"><p>Hình lăng trụ có hai đáy là hai đa giác bằng nhau nằm trên hai mặt phẳng song song, các cạnh bên song song và bằng nhau, các mặt bên là hình bình hành. Lăng trụ có đáy là hình bình hành gọi là <b>hình hộp</b>.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: lăng trụ và hình hộp', el: <>
      <ol className="todo"><li>Chọn loại lăng trụ, kéo thanh trượt để cạnh bên xiên đi. Hai đáy vẫn song song.</li><li>Xoay hình: các cạnh bên (xanh) luôn song song và dài bằng nhau.</li><li>Với hình hộp, quan sát ba cặp mặt đối diện song song.</li></ol>
      <PrismLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: định lí Thalès trong không gian', el: <>
      <ThalesLab />
      <Reveal q="Kết luận">
        <p>Dù hai cát tuyến chéo nhau, tỉ số các đoạn chắn bởi ba mặt phẳng song song vẫn bằng nhau. Lí do: nối <M t="A" /> với <M t="C'" />, mặt phẳng <M t="(ACC')" /> cắt <M t="(Q)" />, <M t="(R)" /> theo hai giao tuyến song song, rồi áp dụng Thalès phẳng hai lần.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Chứng minh hai mặt phẳng song song"><p>Chỉ ra trong <M t="(P)" /> hai đường thẳng cắt nhau, mỗi đường song song với một đường thẳng nằm trong <M t="(Q)" />.</p></Box>
      <Box k="note" t="Dựng thiết diện song song với một mặt phẳng"><p>Mặt cắt song song với <M t="(Q)" /> thì giao tuyến của nó với mỗi mặt của hình song song với giao tuyến của <M t="(Q)" /> với mặt đó.</p></Box>
      <Stepper title={<>Cho hình hộp <M t="ABCD.A'B'C'D'" />. Chứng minh <M t="(A'BD)\parallel(CB'D')" />.</>} steps={[
        <><M t="BDD'B'" /> là hình bình hành nên <M t="BD\parallel B'D'" />, suy ra <M t="BD\parallel(CB'D')" />.</>,
        <><M t="A'BCD'" /> là hình bình hành (<M t="A'D'" /> song song và bằng <M t="BC" />) nên <M t="A'B\parallel D'C" />, suy ra <M t="A'B\parallel(CB'D')" />.</>,
        <><M t="BD" /> và <M t="A'B" /> cắt nhau tại <M t="B" />, cùng nằm trong <M t="(A'BD)" />, nên <M t="(A'BD)\parallel(CB'D')" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Cho hình chóp <M t="S.ABCD" /> đáy hình bình hành, <M t="M, N" /> là trung điểm <M t="SA, SD" />. Chứng minh <M t="(OMN)\parallel(SBC)" /> với <M t="O" /> là tâm đáy.</p>
        <Reveal q="Xem lời giải"><p><M t="MN\parallel AD\parallel BC" /> nên <M t="MN\parallel(SBC)" />. <M t="OM" /> là đường trung bình tam giác <M t="SAC" /> nên <M t="OM\parallel SC" />, suy ra <M t="OM\parallel(SBC)" />. Hai đường cắt nhau tại <M t="M" />, nên <M t="(OMN)\parallel(SBC)" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Ba mặt phẳng song song cắt đường thẳng <M t="a" /> tại <M t="A, B, C" /> với <M t="AB = 3,\ BC = 5" /> và cắt <M t="a'" /> tại <M t="A', B', C'" /> với <M t="A'C' = 12" />. Tính <M t="A'B'" /> và <M t="B'C'" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\dfrac{A'B'}{AB} = \dfrac{B'C'}{BC} = \dfrac{A'C'}{AC} = \dfrac{12}{8}" />, nên <M t="A'B' = 4{,}5" /> và <M t="B'C' = 7{,}5" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Lăng trụ <M t="ABC.A'B'C'" /> có bao nhiêu cặp mặt song song?</p>
        <Reveal q="Xem lời giải"><p>Chỉ một cặp: hai đáy. Hai mặt bên bất kì có chung một cạnh bên nên cắt nhau.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: các tầng nhà và bậc thang', el: <>
      <p>Sàn các tầng của một tòa nhà là các mặt phẳng song song. Cầu thang thẳng nối các tầng là một cát tuyến, nên theo Thalès, nếu các tầng cao bằng nhau thì các đoạn cầu thang giữa hai tầng liên tiếp cũng dài bằng nhau, dù cầu thang đặt ở đâu.</p>
      <Judge items={[
        ['Nếu \\((P)\\parallel(Q)\\) và \\(a\\subset(P)\\), \\(b\\subset(Q)\\) thì \\(a\\parallel b\\).', false, '\\(a\\) và \\(b\\) có thể chéo nhau.'],
        ['Hình lăng trụ tứ giác có 12 cạnh.', true, '\\(3\\cdot 4 = 12\\).'],
        ['Hai mặt đối diện của hình hộp thì song song.', true, 'Mỗi mặt chứa hai cạnh cắt nhau song song với mặt đối diện.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Năm dạng: Thalès với hai đoạn, Thalès với cả đoạn, đếm đỉnh cạnh mặt của lăng trụ, nhận ra mặt phẳng song song, đúng hay sai.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-12" next="11-14" items={[
      ['Định nghĩa', 'Không có điểm chung'],
      ['Điều kiện', 'Hai đường cắt nhau trong (P) cùng song song với (Q)'],
      ['Giao tuyến', 'Mặt phẳng cắt hai mặt song song theo hai giao tuyến song song'],
      ['Thalès', <M t="\tfrac{AB}{A'B'} = \tfrac{BC}{B'C'} = \tfrac{AC}{A'C'}" />],
      ['Lăng trụ đáy n-giác', <><M t="2n" /> đỉnh, <M t="3n" /> cạnh, <M t="n + 2" /> mặt</>],
      ['Hình hộp', 'Lăng trụ đáy hình bình hành, 6 mặt là hình bình hành'],
    ]} /> },
  ];
  return <Page id="11-13" part={part} parts={parts} lead="Hai mặt phẳng không bao giờ gặp nhau: các tầng kệ, sàn các tầng nhà, hai đáy lăng trụ. Bài này cho điều kiện để hai mặt phẳng song song, định lí Thalès trong không gian và hình lăng trụ, hình hộp." />;
}
