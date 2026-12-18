import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { ShadowLab, RatioLab } from './lab';
import { Quiz15 } from './quiz';

function gen(): DrillQ {
  const k = rnd(0, 3);
  if (k === 0) {
    const p = rnd(1, 4), q = rnd(1, 4), ab2 = (p + q) * rnd(1, 4);
    return { q: <>Điểm <M t="C" /> nằm trên đoạn <M t="AB" /> với <M t={`AC : CB = ${p} : ${q}`} />. Qua phép chiếu song song, <M t="A, B, C" /> có hình chiếu <M t="A', B', C'" /> và <M t={`A'B' = ${ab2}`} />. Tính <M t="A'C'" />.</>, ans: (p * ab2) / (p + q), why: <>Phép chiếu song song giữ tỉ số trên một đường thẳng: <M t={`A'C' = \\tfrac{${p}}{${p + q}}\\cdot ${ab2} = ${(p * ab2) / (p + q)}`} />.</> };
  }
  if (k === 1) {
    const ab = rnd(2, 6), cd = rnd(2, 9), ab2 = ab * rnd(1, 3);
    const cd2 = (cd * ab2) / ab;
    return { q: <>Hai đoạn thẳng song song <M t="AB" /> và <M t="CD" /> có <M t={`AB = ${ab}`} />, <M t={`CD = ${cd}`} />. Hình chiếu song song của chúng là <M t="A'B'" /> và <M t="C'D'" /> với <M t={`A'B' = ${ab2}`} />. Tính <M t="C'D'" />.</>, ans: cd2, why: <>Hai đoạn song song có tỉ số độ dài được giữ nguyên: <M t={`C'D' = \\tfrac{${cd}}{${ab}}\\cdot ${ab2} = ${String(cd2).replace('.', '{,}')}`} />.</> };
  }
  if (k === 2) {
    const items: [React.ReactNode, React.ReactNode, React.ReactNode[]][] = [
      [<>Hình biểu diễn của một hình vuông là</>, <>hình bình hành</>, [<>hình thang cân</>, <>tam giác</>, <>hình tròn</>]],
      [<>Hình biểu diễn của một đường tròn là</>, <>đường elip</>, [<>hình vuông</>, <>đường parabol</>, <>tam giác</>]],
      [<>Hình biểu diễn của một tam giác đều là</>, <>một tam giác bất kì</>, [<>luôn là tam giác đều</>, <>luôn là tam giác vuông</>, <>hình bình hành</>]],
      [<>Hình biểu diễn của một hình thang <M t="ABCD" /> có <M t="AB = 2CD" /> (<M t="AB\parallel CD" />) là</>, <>hình thang <M t="A'B'C'D'" /> với <M t="A'B' = 2C'D'" /></>, [<>hình bình hành</>, <>hình thang bất kì</>, <>hình thang cân</>]],
      [<>Phép chiếu song song biến trung điểm của đoạn thẳng thành</>, <>trung điểm của đoạn hình chiếu</>, [<>một điểm bất kì của đoạn hình chiếu</>, <>đầu mút của đoạn hình chiếu</>, <>điểm chia đoạn hình chiếu theo tỉ số 1 : 2</>]],
    ];
    const [q, a, ws] = pickOne(items);
    const [opts, ans] = mix([a, ...ws]);
    return { q, opts, ans, why: <>Đáp án là {a}. Phép chiếu song song giữ tính song song và tỉ số của các đoạn thẳng song song hoặc cùng nằm trên một đường thẳng.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Phép chiếu song song biến hai đường thẳng song song thành hai đường thẳng song song hoặc trùng nhau.</>, true, <>Đó là một tính chất của phép chiếu song song.</>],
    [<>Phép chiếu song song giữ nguyên độ dài đoạn thẳng.</>, false, <>Độ dài có thể thay đổi; chỉ tỉ số trên cùng đường thẳng hoặc trên hai đường song song được giữ.</>],
    [<>Phép chiếu song song giữ nguyên độ lớn của góc.</>, false, <>Góc vuông có thể biến thành góc nhọn hoặc tù.</>],
    [<>Phép chiếu song song biến ba điểm thẳng hàng thành ba điểm thẳng hàng.</>, true, <>Đường thẳng (không song song với phương chiếu) biến thành đường thẳng.</>],
    [<>Hình chiếu song song của một đường thẳng luôn là một đường thẳng.</>, false, <>Nếu đường thẳng song song hoặc trùng với phương chiếu thì hình chiếu là một điểm.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L11_14({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: bóng nắng của một tấm biển', el: <>
      <p>Tia nắng đi theo các đường thẳng song song. Bóng của một tấm biển trên mặt đất là hình chiếu song song của nó. Đổi hướng nắng và độ nghiêng của tấm biển: bóng thay đổi thế nào, cái gì không đổi?</p>
      <ShadowLab />
    </> },
    { id: 'khai-niem', t: 'Phép chiếu song song', el: <>
      <Box k="key" t="Định nghĩa"><p>Cho mặt phẳng <M t="(P)" /> và đường thẳng <M t="l" /> cắt <M t="(P)" />. Với mỗi điểm <M t="M" />, đường thẳng qua <M t="M" /> song song (hoặc trùng) với <M t="l" /> cắt <M t="(P)" /> tại <M t="M'" />. Phép cho tương ứng <M t="M" /> với <M t="M'" /> gọi là <b>phép chiếu song song</b> lên <M t="(P)" /> theo phương <M t="l" />. <M t="(P)" /> là mặt phẳng chiếu, <M t="M'" /> là hình chiếu của <M t="M" />.</p></Box>
      <Box k="key" t="Tính chất (với các đường thẳng không song song với l)">
        <p>1. Biến ba điểm thẳng hàng thành ba điểm thẳng hàng và không làm thay đổi thứ tự.</p>
        <p>2. Biến đường thẳng thành đường thẳng, đoạn thẳng thành đoạn thẳng.</p>
        <p>3. Biến hai đường thẳng song song thành hai đường thẳng song song hoặc trùng nhau.</p>
        <p>4. Giữ nguyên tỉ số độ dài của hai đoạn thẳng nằm trên hai đường thẳng song song hoặc cùng nằm trên một đường thẳng.</p>
      </Box>
      <Box k="note" t="Hình biểu diễn"><p>Hình biểu diễn của một hình trong không gian là hình chiếu song song của nó (hoặc hình đồng dạng với hình chiếu). Tam giác bất kì biểu diễn cho tam giác bất kì; hình bình hành biểu diễn hình vuông, hình chữ nhật, hình thoi; hình thang biểu diễn hình thang có cùng tỉ số hai đáy; elip biểu diễn đường tròn.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: tỉ số không đổi', el: <>
      <ol className="todo"><li>Kéo <M t="C" /> dọc đoạn <M t="AB" />. Hình chiếu <M t="C'" /> chạy dọc <M t="A'B'" />.</li><li>Đổi phương chiếu: độ dài <M t="A'B'" /> thay đổi, nhưng hai tỉ số ở dòng dưới luôn bằng nhau.</li><li>Xoay hình để thấy các tia chiếu (nét đứt) song song với nhau.</li></ol>
      <RatioLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: hình tròn thành elip, hình vuông thành hình bình hành', el: <>
      <ShadowLab start="tron" />
      <Reveal q="Kết luận">
        <p>Phép chiếu song song không giữ độ dài và góc, nên hình vuông chỉ còn là hình bình hành và hình tròn thành elip. Nó giữ quan hệ song song và tỉ số trên một đường thẳng, nên trung điểm vẫn là trung điểm và trọng tâm vẫn là trọng tâm. Đó là lí do khi vẽ hình không gian, ta vẽ đáy vuông của hình chóp thành hình bình hành.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách vẽ hình biểu diễn', el: <>
      <Box k="note" t="Nguyên tắc"><p>Giữ nguyên: song song, thẳng hàng, tỉ số trên một đường thẳng và trên hai đường song song. Được phép thay đổi: độ dài, góc, hình dạng tam giác.</p></Box>
      <Stepper title={<>Vẽ hình biểu diễn của một lục giác đều <M t="ABCDEF" />.</>} steps={[
        <>Lục giác đều có tâm <M t="O" />, và <M t="OABC" />, <M t="OCDE" />, <M t="OEFA" /> là các hình thoi.</>,
        <>Vẽ hình bình hành <M t="O'A'B'C'" /> tùy ý để biểu diễn hình thoi <M t="OABC" />.</>,
        <>Lấy <M t="D', E', F'" /> đối xứng với <M t="A', B', C'" /> qua <M t="O'" />. Lục giác <M t="A'B'C'D'E'F'" /> là hình biểu diễn cần vẽ.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Qua phép chiếu song song, tam giác <M t="ABC" /> biến thành tam giác <M t="A'B'C'" />. Trọng tâm <M t="G" /> của <M t="ABC" /> biến thành điểm nào?</p>
        <Reveal q="Xem lời giải"><p>Trung điểm <M t="M" /> của <M t="BC" /> biến thành trung điểm <M t="M'" /> của <M t="B'C'" />. <M t="G" /> nằm trên <M t="AM" /> với <M t="AG = \tfrac23 AM" />, nên <M t="G'" /> nằm trên <M t="A'M'" /> với <M t="A'G' = \tfrac23 A'M'" />: <M t="G'" /> là trọng tâm của <M t="A'B'C'" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Có thể biểu diễn một hình chữ nhật bằng một hình thang không phải hình bình hành được không?</p>
        <Reveal q="Xem lời giải"><p>Không. Hình chữ nhật có hai cặp cạnh song song, nên hình chiếu cũng có hai cặp cạnh song song, tức là hình bình hành.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Điểm <M t="M" /> chia <M t="AB" /> theo tỉ số <M t="AM : MB = 1 : 3" />. Hình chiếu <M t="A'B' = 8" />. Tính <M t="A'M'" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\tfrac{A'M'}{A'B'} = \tfrac{AM}{AB} = \tfrac14" />, nên <M t="A'M' = 2" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: bản vẽ kĩ thuật và đồng hồ mặt trời', el: <>
      <p>Bản vẽ phối cảnh song song (hình chiếu trục đo) trong kĩ thuật giữ nguyên tỉ lệ các cạnh song song, nên người thợ đo trực tiếp được trên bản vẽ. Đồng hồ mặt trời dùng bóng của một cây kim: ánh nắng gần như song song nên vị trí bóng chỉ phụ thuộc hướng mặt trời.</p>
      <Judge items={[
        ['Hình chiếu song song của một hình vuông có thể là một hình chữ nhật.', true, 'Hình chữ nhật là một hình bình hành.'],
        ['Hình chiếu song song của một hình thang có thể là một hình bình hành.', false, 'Hai đáy có độ dài khác nhau nên tỉ số giữ nguyên, không bằng 1.'],
        ['Bóng của một cái que thẳng dưới nắng luôn là một đoạn thẳng.', false, 'Que dựng theo đúng phương tia nắng có bóng là một điểm.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Bốn dạng: tỉ số trên một đường thẳng, tỉ số hai đoạn song song, hình biểu diễn, đúng hay sai.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-13" next="11-15" items={[
      ['Phép chiếu song song', 'Chiếu theo phương l lên mặt phẳng (P)'],
      ['Giữ nguyên', 'Thẳng hàng, thứ tự, song song'],
      ['Giữ tỉ số', 'Trên một đường thẳng hoặc hai đường song song'],
      ['Không giữ', 'Độ dài, góc'],
      ['Hình vuông, chữ nhật, thoi', 'Biểu diễn bằng hình bình hành'],
      ['Đường tròn', 'Biểu diễn bằng elip'],
    ]} /> },
  ];
  return <Page id="11-14" part={part} parts={parts} lead="Bóng nắng là một phép chiếu song song. Nó làm méo độ dài và góc, nhưng giữ quan hệ song song và tỉ số. Đó là lí do ta vẽ được hình không gian lên trang giấy." />;
}
