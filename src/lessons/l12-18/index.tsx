import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, type DrillQ } from '../../ui/kit';
import { fopts } from '../../ui/Prob';
import { ClassLab, TableLab, AreaLab, DrawLab } from './lab';
import { Quiz15 } from './quiz';

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  if (k === 0) {
    const ab = rnd(2, 12), b = ab + rnd(2, 12), N = b + rnd(5, 20);
    const [opts, ai] = fopts([ab, b], [[ab, N], [b, N], [ab, b + ab]]);
    return { q: <>Trong {N} người có {b} người thuộc nhóm <M t="B" />, trong đó {ab} người thuộc cả <M t="A" />. Tính <M t="P(A \mid B)" />.</>, opts, ans: ai, why: <><M t={`\\tfrac{n(AB)}{n(B)} = \\tfrac{${ab}}{${b}}`} />.</> };
  }
  if (k === 1) {
    const pa = rnd(2, 8) / 10, pba = rnd(1, 9) / 10;
    return { q: <><M t={`P(A) = ${String(pa).replace('.', '{,}')}`} />, <M t={`P(B \\mid A) = ${String(pba).replace('.', '{,}')}`} />. Tính <M t="P(AB)" /> (làm tròn đến hàng phần trăm).</>, ans: Math.round(pa * pba * 100) / 100, tol: 0.006, why: <>Quy tắc nhân: <M t="P(AB) = P(A)P(B \mid A)" />.</> };
  }
  if (k === 2) {
    const r = rnd(3, 7), b = rnd(2, 6), n = r + b;
    const [opts, ai] = fopts([r * (r - 1), n * (n - 1)], [[r * r, n * n], [r - 1, n - 1], [r, n]]);
    return { q: <>Hộp có {r} bi đỏ, {b} bi xanh. Lấy lần lượt 2 bi không hoàn lại. Xác suất cả hai bi đỏ là</>, opts, ans: ai, why: <><M t={`\\tfrac{${r}}{${n}}\\cdot\\tfrac{${r - 1}}{${n - 1}}`} />.</> };
  }
  if (k === 3) {
    const pab = rnd(1, 4) / 10, pb = pab + rnd(1, 4) / 10;
    return { q: <><M t={`P(AB) = ${String(pab).replace('.', '{,}')}`} />, <M t={`P(B) = ${String(Math.round(pb * 10) / 10).replace('.', '{,}')}`} />. Tính <M t="P(A \mid B)" /> (làm tròn đến hàng phần trăm).</>, ans: Math.round((pab / pb) * 100) / 100, tol: 0.006, why: <><M t="P(A \mid B) = \tfrac{P(AB)}{P(B)}" />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Luôn có <M t="P(A \mid B) = P(B \mid A)" />.</>, false, <>Mẫu số khác nhau: <M t="P(B)" /> và <M t="P(A)" />.</>],
    [<>Nếu <M t="A, B" /> độc lập thì <M t="P(A \mid B) = P(A)" />.</>, true, <>Biết <M t="B" /> không đổi gì.</>],
    [<><M t="P(A \mid B) + P(\overline A \mid B) = 1" />.</>, true, <>Trong không gian mẫu thu hẹp <M t="B" />.</>],
    [<><M t="P(AB) = P(B)\cdot P(A \mid B)" />.</>, true, <>Quy tắc nhân.</>],
    [<>Rút hai thẻ có hoàn lại thì lần hai phụ thuộc lần một.</>, false, <>Có hoàn lại thì độc lập.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? {s}</>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L12_18({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: biết thêm, đoán khác đi', el: <ClassLab /> },
    { id: 'khai-niem', t: 'Xác suất có điều kiện', el: <>
      <Box k="key" t="Định nghĩa"><p>Xác suất của <M t="A" /> khi biết <M t="B" /> đã xảy ra, với <M t="P(B) > 0" />: <M t="P(A \mid B) = \dfrac{P(AB)}{P(B)}" />. Khi các kết quả đồng khả năng: <M t="P(A \mid B) = \dfrac{n(AB)}{n(B)}" />.</p></Box>
      <Box k="key" t="Công thức nhân"><p><M t="P(AB) = P(A)\cdot P(B \mid A) = P(B)\cdot P(A \mid B)" />.</p></Box>
      <Box k="note" t="Độc lập"><p><M t="A, B" /> độc lập khi và chỉ khi <M t="P(A \mid B) = P(A)" />: biết <M t="B" /> không làm đổi khả năng của <M t="A" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: bảng hai chiều', el: <>
      <ol className="todo"><li>Đổi số người ở các ô bằng nút + và −.</li><li>Đọc <M t="P(A \mid B)" /> theo cột <M t="B" />.</li><li>So với <M t="P(B \mid A)" /> theo hàng <M t="A" />.</li></ol>
      <TableLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: mô hình diện tích', el: <>
      <AreaLab />
      <Reveal q="Kết luận"><p><M t="P(B \mid A)" /> là tỉ lệ của <M t="B" /> bên trong <M t="A" />, không phải trong cả hình vuông. Nhân với độ rộng <M t="P(A)" /> được diện tích <M t="P(AB)" />. Khi hai cột cao bằng nhau, hai biến cố độc lập.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Các bước giải', el: <>
      <Box k="note" t="Ba cách tính"><p>Đếm trong không gian mẫu thu hẹp. Dùng công thức <M t="P(AB)/P(B)" />. Hoặc đọc trên sơ đồ cây: nhánh thứ hai chính là xác suất có điều kiện.</p></Box>
      <Stepper title={<>Gieo hai con xúc xắc. Biết tổng bằng 8, tính xác suất có một mặt 6 chấm.</>} steps={[
        <>Tổng 8: <M t="(2;\,6),\ (3;\,5),\ (4;\,4),\ (5;\,3),\ (6;\,2)" />, có 5 kết quả.</>,
        <>Có mặt 6: <M t="(2;\,6),\ (6;\,2)" />, có 2 kết quả.</>,
        <><M t="P = \tfrac25" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> <M t="P(A) = 0{,}5" />, <M t="P(B) = 0{,}4" />, <M t="P(AB) = 0{,}2" />. Tính <M t="P(A \mid B)" /> và xét tính độc lập.</p>
        <Reveal q="Xem lời giải"><p><M t="P(A \mid B) = \tfrac{0{,}2}{0{,}4} = 0{,}5 = P(A)" />, nên <M t="A, B" /> độc lập.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> 70% khách mua áo; trong số đó 40% mua thêm quần. Tính xác suất một khách mua cả áo và quần.</p>
        <Reveal q="Xem lời giải"><p><M t="0{,}7\cdot 0{,}4 = 0{,}28" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: rút thẻ không hoàn lại', el: <>
      <DrawLab />
      <Judge items={[
        ['Khi rút không hoàn lại, xác suất lần hai ra đỏ phụ thuộc lần một.', true, 'Số thẻ đã đổi.'],
        ['Rút không hoàn lại, xác suất lần hai ra đỏ (chưa biết lần một) bằng tỉ lệ đỏ ban đầu.', true, 'Cộng hai nhánh, ra đúng r/n.'],
        ['Rút 2 thẻ cùng lúc và rút lần lượt không hoàn lại cho cùng xác suất cả hai đỏ.', true, 'Hai cách mô tả cùng một phép thử.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: đếm trong bảng, quy tắc nhân, rút không hoàn lại, công thức định nghĩa, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-17" next="12-19" items={[
      ['Định nghĩa', <M t="P(A \mid B) = \tfrac{P(AB)}{P(B)}" />],
      ['Đếm', <M t="\tfrac{n(AB)}{n(B)}" />],
      ['Quy tắc nhân', <M t="P(AB) = P(A)P(B \mid A)" />],
      ['Độc lập', <M t="P(A \mid B) = P(A)" />],
    ]} /> },
  ];
  return <Page id="12-18" part={part} parts={parts} lead="Khi biết thêm một thông tin, khả năng xảy ra của một sự việc có thể thay đổi. Xác suất có điều kiện đo đúng sự thay đổi đó." />;
}
