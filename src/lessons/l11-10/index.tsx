import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { Stool, PyrLab, MeetLab, HitLab } from './lab';
import { Quiz15 } from './quiz';

const C = (n: number, k: number) => { let r = 1; for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1); return r; };
const GON = ['', '', '', 'tam giác', 'tứ giác', 'ngũ giác', 'lục giác', 'thất giác', 'bát giác'];
function gen(): DrillQ {
  const k = rnd(0, 4);
  if (k === 0) {
    const n = rnd(4, 8);
    return { q: <>Cho {n} điểm phân biệt trong không gian, không có bốn điểm nào cùng thuộc một mặt phẳng. Có bao nhiêu mặt phẳng đi qua ba trong {n} điểm đó?</>, ans: C(n, 3), why: <>Mỗi bộ ba điểm (không thẳng hàng) xác định đúng một mặt phẳng, và hai bộ khác nhau cho hai mặt phẳng khác nhau: <M t={`C_{${n}}^3 = ${C(n, 3)}`} />.</> };
  }
  if (k === 1) {
    const n = rnd(3, 8), what = pickOne(['cạnh', 'mặt', 'đỉnh']);
    const v = what === 'cạnh' ? 2 * n : n + 1;
    return { q: <>Hình chóp có đáy là {GON[n]} có bao nhiêu {what}?</>, ans: v, why: <>Chóp có đáy {n} cạnh: {n + 1} đỉnh, {n} cạnh đáy cộng {n} cạnh bên là {2 * n} cạnh, {n} mặt bên cộng 1 đáy là {n + 1} mặt.</> };
  }
  if (k === 2) {
    const e = 2 * rnd(3, 9), n = e / 2;
    return { q: <>Một hình chóp có tất cả {e} cạnh. Đáy của nó có bao nhiêu cạnh?</>, ans: n, why: <>Chóp đáy <M t="n" />-giác có <M t="2n" /> cạnh, nên <M t={`2n = ${e}`} />, <M t={`n = ${n}`} />.</> };
  }
  if (k === 3) {
    const items: [React.ReactNode, React.ReactNode, React.ReactNode[]][] = [
      [<>Cho hình chóp <M t="S.ABCD" /> có đáy là tứ giác lồi, <M t="O = AC\cap BD" />. Giao tuyến của <M t="(SAC)" /> và <M t="(SBD)" /> là</>, <M t="SO" />, [<M t="SA" />, <M t="SB" />, <M t="AC" />]],
      [<>Cho tứ diện <M t="ABCD" />, <M t="M" /> là trung điểm <M t="AB" />. Giao tuyến của <M t="(MCD)" /> và <M t="(ABC)" /> là</>, <M t="MC" />, [<M t="MD" />, <M t="CD" />, <M t="AB" />]],
      [<>Cho hình chóp <M t="S.ABCD" />, <M t="AB" /> cắt <M t="CD" /> tại <M t="E" />. Giao tuyến của <M t="(SAB)" /> và <M t="(SCD)" /> là</>, <M t="SE" />, [<M t="SA" />, <M t="SC" />, <M t="AD" />]],
      [<>Cho tứ diện <M t="ABCD" />, <M t="M\in AB" />, <M t="N\in AC" />. Giao tuyến của <M t="(DMN)" /> và <M t="(DBC)" /> đi qua điểm nào?</>, <M t="D" />, [<M t="A" />, <M t="M" />, <M t="N" />]],
      [<>Cho tứ diện <M t="ABCD" />, <M t="I, J" /> lần lượt là trung điểm của <M t="AC, BC" />. Giao tuyến của <M t="(DIJ)" /> và <M t="(ABD)" /> chắc chắn đi qua</>, <M t="D" />, [<M t="I" />, <M t="J" />, <M t="C" />]],
    ];
    const [q, a, ws] = pickOne(items);
    const [opts, ans] = mix([a, ...ws]);
    return { q, opts, ans, why: <>Giao tuyến đi qua mọi điểm chung của hai mặt phẳng. Hãy tìm hai điểm vừa thuộc mặt này vừa thuộc mặt kia.</> };
  }
  const items: [React.ReactNode, boolean][] = [
    [<>Qua ba điểm phân biệt luôn có đúng một mặt phẳng.</>, false],
    [<>Qua ba điểm không thẳng hàng có đúng một mặt phẳng.</>, true],
    [<>Hai mặt phẳng phân biệt có một điểm chung thì có vô số điểm chung.</>, true],
    [<>Một đường thẳng và một điểm luôn xác định một mặt phẳng.</>, false],
    [<>Hai đường thẳng cắt nhau xác định một mặt phẳng.</>, true],
    [<>Bốn điểm bất kì luôn cùng thuộc một mặt phẳng.</>, false],
    [<>Hình chóp tứ giác có 8 cạnh.</>, true],
  ];
  const [s, ok] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why: ok ? <>Mệnh đề đúng theo các tính chất thừa nhận.</> : <>Mệnh đề sai: cần thêm điều kiện (ba điểm không thẳng hàng, điểm không thuộc đường thẳng, hoặc bốn điểm có thể không đồng phẳng).</> };
}

export default function L11_10({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: vì sao ghế ba chân không bao giờ kênh?', el: <Stool /> },
    { id: 'khai-niem', t: 'Điểm, đường thẳng, mặt phẳng', el: <>
      <p>Mặt bàn, mặt sàn, tấm kính cho ta hình ảnh một phần của mặt phẳng. Mặt phẳng không có bề dày và không có giới hạn. Ta vẽ nó bằng một hình bình hành và kí hiệu <M t="(P)" />, <M t="(\alpha)" /> hay <M t="mp(ABC)" />. Điểm <M t="A" /> thuộc mặt phẳng viết <M t="A\in(P)" />.</p>
      <Box k="key" t="Các tính chất được thừa nhận">
        <p>1. Có một và chỉ một đường thẳng đi qua hai điểm phân biệt.</p>
        <p>2. Có một và chỉ một mặt phẳng đi qua ba điểm không thẳng hàng.</p>
        <p>3. Nếu một đường thẳng có hai điểm phân biệt thuộc một mặt phẳng thì mọi điểm của đường thẳng đều thuộc mặt phẳng đó.</p>
        <p>4. Tồn tại bốn điểm không cùng thuộc một mặt phẳng.</p>
        <p>5. Nếu hai mặt phẳng phân biệt có một điểm chung thì chúng có một đường thẳng chung duy nhất chứa tất cả điểm chung, gọi là <b>giao tuyến</b>.</p>
        <p>6. Trong mỗi mặt phẳng, các kết quả của hình học phẳng đều đúng.</p>
      </Box>
      <Box k="key" t="Ba cách xác định một mặt phẳng">
        <p>Qua ba điểm không thẳng hàng; qua một đường thẳng và một điểm không thuộc nó; qua hai đường thẳng cắt nhau.</p>
      </Box>
      <Box k="note" t="Hình chóp và tứ diện"><p>Hình chóp <M t="S.A_1A_2\ldots A_n" /> gồm đáy là đa giác <M t="A_1A_2\ldots A_n" /> và <M t="n" /> mặt bên là các tam giác <M t="SA_1A_2,\ \ldots,\ SA_nA_1" />. Hình chóp tam giác còn gọi là <b>tứ diện</b>. Tứ diện có bốn mặt là tam giác đều gọi là tứ diện đều.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: xoay hình chóp', el: <>
      <ol className="todo"><li>Chọn loại hình chóp. Kéo hình để xoay và nhìn từ nhiều phía.</li><li>Cạnh nào bị các mặt khác che khuất sẽ chuyển sang nét đứt. Đây là quy ước khi vẽ hình không gian.</li><li>Đếm số đỉnh, cạnh, mặt và so với dòng kết quả.</li></ol>
      <PyrLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: tìm giao tuyến bằng hai điểm chung', el: <>
      <MeetLab />
      <Reveal q="Kết luận">
        <p>Muốn tìm giao tuyến của hai mặt phẳng, ta tìm hai điểm chung phân biệt rồi nối lại. Điểm chung thứ hai thường là giao của hai đường thẳng nằm trong cùng một mặt phẳng (ở đây là mặt đáy), mỗi đường thuộc một trong hai mặt phẳng đang xét.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Tìm giao tuyến của hai mặt phẳng"><p>Tìm hai điểm chung. Điểm chung có sẵn (đỉnh chung) hoặc là giao của hai đường thẳng đồng phẳng, mỗi đường thuộc một mặt phẳng.</p></Box>
      <Box k="note" t="Tìm giao điểm của đường thẳng d và mặt phẳng (P)"><p>Chọn một mặt phẳng phụ <M t="(Q)" /> chứa <M t="d" />. Tìm giao tuyến <M t="\Delta" /> của <M t="(Q)" /> và <M t="(P)" />. Giao điểm của <M t="d" /> với <M t="\Delta" /> chính là giao điểm cần tìm.</p></Box>
      <Box k="note" t="Chứng minh ba điểm thẳng hàng"><p>Chỉ ra ba điểm cùng thuộc hai mặt phẳng phân biệt, khi đó chúng nằm trên giao tuyến.</p></Box>
      <HitLab />
      <Stepper title={<>Cho hình chóp <M t="S.ABCD" />, <M t="M" /> thuộc cạnh <M t="SC" />. Tìm giao điểm của <M t="AM" /> với <M t="(SBD)" />.</>} steps={[
        <>Chọn mặt phẳng phụ chứa <M t="AM" />: đó là <M t="(SAC)" />.</>,
        <>Gọi <M t="O = AC\cap BD" />. Giao tuyến của <M t="(SAC)" /> và <M t="(SBD)" /> là <M t="SO" />.</>,
        <>Trong <M t="(SAC)" />, gọi <M t="I = AM\cap SO" />. Vì <M t="I\in SO\subset(SBD)" /> nên <M t="I = AM\cap(SBD)" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Cho tứ diện <M t="ABCD" />, <M t="M, N" /> lần lượt là trung điểm của <M t="AC" /> và <M t="BC" />. Tìm giao tuyến của <M t="(DMN)" /> với <M t="(ABC)" /> và với <M t="(ABD)" />.</p>
        <Reveal q="Xem lời giải"><p><M t="M, N" /> đều thuộc cả <M t="(DMN)" /> và <M t="(ABC)" />, nên giao tuyến thứ hai là <M t="MN" />. Với <M t="(ABD)" />: <M t="D" /> là một điểm chung. Trong <M t="(ABC)" />, <M t="MN \parallel AB" /> (đường trung bình) nên chúng không cắt nhau; giao tuyến là đường qua <M t="D" /> song song với <M t="AB" /> (sẽ chứng minh ở Bài 11).</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Cho hình chóp <M t="S.ABCD" /> có <M t="AB" /> cắt <M t="CD" /> tại <M t="E" />, <M t="AD" /> cắt <M t="BC" /> tại <M t="F" />. Tìm giao tuyến của <M t="(SAB)" /> và <M t="(SCD)" />, của <M t="(SAD)" /> và <M t="(SBC)" />.</p>
        <Reveal q="Xem lời giải"><p><M t="S" /> là điểm chung. <M t="E\in AB\subset(SAB)" /> và <M t="E\in CD\subset(SCD)" />, nên <M t="(SAB)\cap(SCD) = SE" />. Tương tự <M t="(SAD)\cap(SBC) = SF" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Cho tứ diện <M t="ABCD" />, các điểm <M t="M\in AB" />, <M t="N\in AC" />, <M t="P\in AD" /> sao cho <M t="MN" /> cắt <M t="BC" /> tại <M t="I" />, <M t="NP" /> cắt <M t="CD" /> tại <M t="J" />, <M t="MP" /> cắt <M t="BD" /> tại <M t="K" />. Chứng minh <M t="I, J, K" /> thẳng hàng.</p>
        <Reveal q="Xem lời giải"><p>Ba điểm <M t="I, J, K" /> cùng thuộc <M t="(MNP)" /> (vì nằm trên các đường <M t="MN, NP, MP" />) và cùng thuộc <M t="(BCD)" /> (vì nằm trên <M t="BC, CD, BD" />). Hai mặt phẳng này phân biệt nên <M t="I, J, K" /> nằm trên giao tuyến của chúng, tức thẳng hàng.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: chân máy ảnh và bản lề cửa', el: <>
      <p>Chân máy ảnh, giá vẽ hay bếp kiềng đều có ba chân, vì ba điểm không thẳng hàng luôn xác định một mặt phẳng nên cả ba đầu chân luôn chạm đất, kể cả khi đất gồ ghề. Cánh cửa cần hai bản lề (xác định một đường thẳng) và thêm một chốt khóa (một điểm ngoài đường thẳng đó) mới đứng yên.</p>
      <Judge items={[
        ['Hai mặt phẳng phân biệt có thể có đúng hai điểm chung.', false, 'Đã có hai điểm chung thì có cả một đường thẳng chung.'],
        ['Nếu ba điểm cùng thuộc hai mặt phẳng phân biệt thì ba điểm đó thẳng hàng.', true, 'Chúng cùng nằm trên giao tuyến.'],
        ['Hình chóp ngũ giác có 6 mặt.', true, '5 mặt bên và 1 mặt đáy.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Năm dạng: đếm số mặt phẳng, đếm đỉnh cạnh mặt của hình chóp, tìm số cạnh đáy, nhận ra giao tuyến, đúng hay sai.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-9" next="11-11" items={[
      ['Xác định mặt phẳng', 'Ba điểm không thẳng hàng; đường thẳng và điểm ngoài; hai đường cắt nhau'],
      ['Giao tuyến', 'Đường thẳng chung của hai mặt phẳng phân biệt có điểm chung'],
      ['Tìm giao tuyến', 'Tìm hai điểm chung rồi nối lại'],
      ['Giao điểm d và (P)', 'Mặt phẳng phụ chứa d, lấy giao tuyến, cắt d'],
      ['Ba điểm thẳng hàng', 'Cùng thuộc hai mặt phẳng phân biệt'],
      ['Chóp đáy n-giác', <><M t="n + 1" /> đỉnh, <M t="2n" /> cạnh, <M t="n + 1" /> mặt</>],
    ]} /> },
  ];
  return <Page id="11-10" part={part} parts={parts} lead="Bước ra khỏi trang giấy: điểm, đường thẳng, mặt phẳng trong không gian. Ba điểm xác định một mặt phẳng, hai mặt phẳng gặp nhau theo một giao tuyến, và hình chóp xoay được để nhìn từ mọi phía." />;
}
