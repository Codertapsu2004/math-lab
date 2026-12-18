import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { SEGS, cv, rel, REL_NAME, segTex, type Rel } from '../../ui/Cube';
import { EdgePair, RelLab, ThreeLab } from './lab';
import { Quiz15 } from './quiz';

const R3: Rel[] = ['cat', 'song-song', 'cheo'];
function gen(): DrillQ {
  const k = rnd(0, 3);
  if (k === 0) {
    let a = pickOne(SEGS), b = pickOne(SEGS);
    while (a === b || rel(cv(a[0]), cv(a[1]), cv(b[0]), cv(b[1])) === 'trung') b = pickOne(SEGS);
    const r = rel(cv(a[0]), cv(a[1]), cv(b[0]), cv(b[1]));
    const ans = R3.indexOf(r);
    return { q: <>Cho hình lập phương <M t="ABCD.A'B'C'D'" />. Hai đường thẳng <M t={segTex(a)} /> và <M t={segTex(b)} /> ở vị trí nào?</>, opts: R3.map(x => REL_NAME[x]), ans, why: <>Hai đường thẳng {REL_NAME[r]}. {r === 'cheo' ? 'Không có mặt phẳng nào chứa cả hai.' : r === 'song-song' ? 'Chúng nằm trong một mặt phẳng (mặt hoặc mặt chéo của hình lập phương) và không cắt nhau.' : 'Chúng cùng nằm trong một mặt phẳng và có điểm chung.'}</> };
  }
  if (k === 1) {
    const e = pickOne(SEGS.slice(0, 12)), r = pickOne(R3);
    const n = SEGS.slice(0, 12).filter(f => f !== e && rel(cv(e[0]), cv(e[1]), cv(f[0]), cv(f[1])) === r).length;
    return { q: <>Hình lập phương <M t="ABCD.A'B'C'D'" /> có bao nhiêu cạnh {REL_NAME[r]} với đường thẳng <M t={segTex(e)} />?</>, ans: n, why: <>Mỗi cạnh của hình lập phương có 3 cạnh song song, 4 cạnh cắt nó (2 ở mỗi đầu mút) và 4 cạnh chéo nhau với nó (11 = 3 + 4 + 4).</> };
  }
  if (k === 2) {
    const pairs: [string, string][] = [['AB', 'CD'], ['AC', 'BD'], ['AD', 'BC']];
    const [e, f] = pickOne(pairs), others = ['AB', 'AC', 'AD', 'BC', 'BD', 'CD'].filter(x => x !== e && x !== f).slice(0, 3);
    const [opts, ans] = mix([<M t={f} />, ...others.map(x => <M t={x} />)]);
    return { q: <>Trong tứ diện <M t="ABCD" />, cạnh nào chéo nhau với cạnh <M t={e} />?</>, opts, ans, why: <>Cạnh chéo với <M t={e} /> là cạnh không có đỉnh chung với nó: <M t={f} />. Tứ diện có đúng 3 cặp cạnh đối chéo nhau.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Hai đường thẳng không có điểm chung thì song song.</>, false, <>Còn có thể chéo nhau.</>],
    [<>Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau.</>, true, <>Đây là tính chất bắc cầu của quan hệ song song.</>],
    [<>Hai đường thẳng chéo nhau thì không có điểm chung.</>, true, <>Nếu có điểm chung thì chúng cùng nằm trong một mặt phẳng.</>],
    [<>Qua một điểm nằm ngoài đường thẳng <M t="a" /> có vô số đường thẳng song song với <M t="a" />.</>, false, <>Có đúng một đường thẳng như vậy.</>],
    [<>Ba mặt phẳng đôi một cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến đó đồng quy hoặc đôi một song song.</>, true, <>Đó là định lí về giao tuyến của ba mặt phẳng.</>],
    [<>Hai đường thẳng cùng nằm trong một mặt phẳng thì cắt nhau.</>, false, <>Chúng có thể song song hoặc trùng nhau.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L11_11({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: hai cạnh hình lập phương', el: <EdgePair /> },
    { id: 'khai-niem', t: 'Vị trí tương đối của hai đường thẳng', el: <>
      <p>Trên mặt phẳng, hai đường thẳng chỉ có thể cắt nhau, song song hoặc trùng nhau. Trong không gian có thêm một khả năng: hai đường thẳng không cùng nằm trong một mặt phẳng nào.</p>
      <Box k="key" t="Định nghĩa">
        <p>Hai đường thẳng gọi là <b>đồng phẳng</b> nếu chúng cùng nằm trong một mặt phẳng, và <b>chéo nhau</b> nếu không đồng phẳng.</p>
        <p>Hai đường thẳng <b>song song</b> nếu chúng đồng phẳng và không có điểm chung. Kí hiệu <M t="a\parallel b" />.</p>
      </Box>
      <Box k="key" t="Tính chất">
        <p>1. Qua một điểm không nằm trên đường thẳng <M t="a" />, có đúng một đường thẳng song song với <M t="a" />.</p>
        <p>2. Hai đường thẳng phân biệt cùng song song với đường thẳng thứ ba thì song song với nhau.</p>
      </Box>
      <Box k="key" t="Định lí về giao tuyến của ba mặt phẳng">
        <p>Nếu ba mặt phẳng đôi một cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến ấy hoặc đồng quy, hoặc đôi một song song.</p>
      </Box>
      <Box k="note" t="Hệ quả"><p>Nếu hai mặt phẳng phân biệt lần lượt chứa hai đường thẳng song song thì giao tuyến của chúng (nếu có) song song với hai đường thẳng đó hoặc trùng với một trong hai đường thẳng đó.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: tách đường thẳng khỏi mặt phẳng', el: <>
      <ol className="todo"><li>Ban đầu <M t="b" /> nằm cao hơn mặt phẳng <M t="(P)" /> chứa <M t="a" />. Đổi góc giữa hai hướng: dù góc bao nhiêu, hai đường không bao giờ gặp nhau.</li><li>Đưa góc về 0°: <M t="b" /> cùng hướng với <M t="a" />, hai đường song song.</li><li>Kéo độ cao về 0: <M t="b" /> nằm trong <M t="(P)" />, và với góc khác 0° thì hai đường cắt nhau.</li></ol>
      <RelLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: ba mặt phẳng, ba giao tuyến', el: <>
      <ThreeLab />
      <Reveal q="Kết luận">
        <p>Khi hai mặt phẳng <M t="(SAB)" /> và <M t="(SCD)" /> chứa hai đường thẳng song song <M t="AB" />, <M t="CD" />, giao tuyến của chúng là đường thẳng qua điểm chung <M t="S" /> và song song với <M t="AB" />. Khi <M t="AB" /> cắt <M t="CD" /> tại <M t="E" />, giao tuyến là <M t="SE" />.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Chứng minh hai đường thẳng song song"><p>Cách 1: chỉ ra chúng cùng nằm trong một mặt phẳng rồi dùng hình học phẳng (đường trung bình, định lí Thalès, hình bình hành). Cách 2: chỉ ra chúng cùng song song với đường thẳng thứ ba. Cách 3: dùng hệ quả của định lí ba giao tuyến.</p></Box>
      <Box k="note" t="Tìm giao tuyến khi chỉ có một điểm chung"><p>Nếu hai mặt phẳng chứa hai đường thẳng song song <M t="a\parallel b" />, giao tuyến là đường thẳng qua điểm chung và song song với <M t="a" />.</p></Box>
      <Stepper title={<>Cho hình chóp <M t="S.ABCD" /> có đáy là hình bình hành. Tìm giao tuyến của <M t="(SAB)" /> và <M t="(SCD)" />.</>} steps={[
        <><M t="S" /> là một điểm chung của hai mặt phẳng.</>,
        <><M t="ABCD" /> là hình bình hành nên <M t="AB\parallel CD" />, với <M t="AB\subset(SAB)" />, <M t="CD\subset(SCD)" />.</>,
        <>Theo hệ quả, giao tuyến là đường thẳng <M t="d" /> qua <M t="S" /> và song song với <M t="AB" /> (và <M t="CD" />).</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Cho tứ diện <M t="ABCD" />, gọi <M t="M, N, P, Q" /> lần lượt là trung điểm của <M t="AB, BC, CD, DA" />. Chứng minh <M t="MNPQ" /> là hình bình hành.</p>
        <Reveal q="Xem lời giải"><p>Trong tam giác <M t="ABC" />, <M t="MN" /> là đường trung bình nên <M t="MN\parallel AC" /> và <M t="MN = \tfrac12 AC" />. Tương tự trong tam giác <M t="ACD" />, <M t="QP\parallel AC" />, <M t="QP = \tfrac12 AC" />. Vậy <M t="MN\parallel QP" /> và <M t="MN = QP" />, nên <M t="MNPQ" /> là hình bình hành.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Cho hình chóp <M t="S.ABCD" /> đáy là hình thang, <M t="AD\parallel BC" />. Tìm giao tuyến của <M t="(SAD)" /> và <M t="(SBC)" />.</p>
        <Reveal q="Xem lời giải"><p>Hai mặt phẳng có điểm chung <M t="S" /> và lần lượt chứa <M t="AD\parallel BC" />. Giao tuyến là đường thẳng qua <M t="S" /> song song với <M t="AD" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Trong hình lập phương <M t="ABCD.A'B'C'D'" />, hai đường thẳng <M t="AB" /> và <M t="CC'" /> ở vị trí nào?</p>
        <Reveal q="Xem lời giải"><p>Giả sử chúng đồng phẳng. Mặt phẳng đó chứa <M t="A, B, C" /> nên là <M t="(ABCD)" />, nhưng <M t="C'" /> không thuộc <M t="(ABCD)" />. Vô lí, nên <M t="AB" /> và <M t="CC'" /> chéo nhau.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: đường dây điện và cầu vượt', el: <>
      <p>Đường ray tàu và đường ô tô chạy bên dưới cầu vượt là hai đường thẳng chéo nhau: hướng khác nhau nhưng không bao giờ gặp nhau. Các dây cáp song song trên cột điện giúp khoảng cách giữa chúng luôn giữ nguyên, tránh chạm chập.</p>
      <Judge items={[
        ['Hai đường thẳng chéo nhau có thể cùng song song với một mặt phẳng.', true, 'Ví dụ cạnh \\(AB\\) và \\(B\'C\'\\) của hình lập phương cùng song song với mặt phẳng ở giữa.'],
        ['Nếu \\(a\\parallel b\\) và \\(b\\) cắt \\(c\\) thì \\(a\\) cắt \\(c\\).', false, '\\(a\\) và \\(c\\) có thể chéo nhau.'],
        ['Tứ diện có ba cặp cạnh đối chéo nhau.', true, '\\(AB\\) và \\(CD\\), \\(AC\\) và \\(BD\\), \\(AD\\) và \\(BC\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Bốn dạng: xác định vị trí hai đường thẳng trên hình lập phương, đếm cạnh theo vị trí, cạnh chéo nhau trong tứ diện, đúng hay sai.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-10" next="11-12" items={[
      ['Đồng phẳng', 'Cắt nhau, song song hoặc trùng nhau'],
      ['Chéo nhau', 'Không cùng nằm trong một mặt phẳng nào'],
      ['Tiên đề song song', 'Qua điểm ngoài a có đúng một đường song song với a'],
      ['Bắc cầu', <><M t="a\parallel c,\ b\parallel c \Rightarrow a\parallel b" /></>],
      ['Ba giao tuyến', 'Đồng quy hoặc đôi một song song'],
      ['Giao tuyến qua một điểm', 'Song song với hai đường thẳng song song nằm trong hai mặt'],
    ]} /> },
  ];
  return <Page id="11-11" part={part} parts={parts} lead="Trong không gian, hai đường thẳng không gặp nhau chưa chắc đã song song: chúng có thể chéo nhau. Bài này phân loại vị trí hai đường thẳng và dùng quan hệ song song để tìm giao tuyến." />;
}
