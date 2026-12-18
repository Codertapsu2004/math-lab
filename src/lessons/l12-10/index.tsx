import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, type DrillQ } from '../../ui/kit';
import { GTable, gMean, gVar, tex, type G } from '../../ui/Group';
import { PinLab, VarTable, SpreadLab, RiskLab } from './lab';
import { Quiz15 } from './quiz';

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 4);
  const a = pickOne([0, 10, 20]), h = pickOne([2, 4, 10]);
  const c = [rnd(1, 5), rnd(3, 8), rnd(4, 10), rnd(1, 6)];
  const g: G = { a, h, c }, m = gMean(g), v = gVar(g);
  const tbl = <GTable g={g} mid />;
  if (k === 0) return { q: <>Tính số trung bình của mẫu sau (làm tròn đến hàng phần trăm).{tbl}</>, ans: Math.round(m * 100) / 100, tol: 0.011, why: <>Nhân giá trị đại diện với tần số, cộng lại rồi chia cho cỡ mẫu.</> };
  if (k === 1) return { q: <>Tính phương sai của mẫu sau (làm tròn đến hàng phần trăm).{tbl}</>, ans: Math.round(v * 100) / 100, tol: 0.02, why: <><M t={`\\bar x \\approx ${tex(m)}`} />, <M t={`s^2 = \\tfrac1n\\sum n_i x_i^2 - \\bar x^2 \\approx ${tex(v)}`} />.</> };
  if (k === 2) return { q: <>Tính độ lệch chuẩn của mẫu sau (làm tròn đến hàng phần trăm).{tbl}</>, ans: Math.round(Math.sqrt(v) * 100) / 100, tol: 0.02, why: <><M t={`s = \\sqrt{s^2} \\approx \\sqrt{${tex(v)}} \\approx ${tex(Math.sqrt(v))}`} />.</> };
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    ['Phương sai luôn không âm.', true, 'Là trung bình của các bình phương.'],
    ['Độ lệch chuẩn có cùng đơn vị với số liệu.', true, 'Căn bậc hai của phương sai.'],
    ['Cộng thêm 5 vào mọi giá trị thì độ lệch chuẩn tăng 5.', false, 'Độ lệch chuẩn không đổi khi tịnh tiến số liệu.'],
    ['Nhân mọi giá trị với 2 thì phương sai tăng gấp 4.', true, 'Phương sai nhân với \\(2^2\\).'],
    ['Độ lệch chuẩn càng lớn, số liệu càng tập trung quanh trung bình.', false, 'Ngược lại: càng phân tán.'],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L12_10({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: chọn loại pin', el: <PinLab /> },
    { id: 'khai-niem', t: 'Phương sai và độ lệch chuẩn', el: <>
      <Box k="key" t="Công thức"><p>Mẫu ghép nhóm có giá trị đại diện <M t="x_i" />, tần số <M t="n_i" />, cỡ mẫu <M t="n" />: <M t="s^2 = \dfrac{1}{n}\sum n_i (x_i - \bar x)^2 = \dfrac1n\sum n_i x_i^2 - \bar x^2" />. Độ lệch chuẩn <M t="s = \sqrt{s^2}" />.</p></Box>
      <Box k="note" t="Ý nghĩa"><p>Độ lệch chuẩn cho biết các giá trị lệch khỏi trung bình bao xa, tính theo cùng đơn vị với số liệu. Càng lớn, số liệu càng phân tán.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: lập bảng tính', el: <>
      <ol className="todo"><li>Đổi tần số các nhóm bằng nút + và −.</li><li>Xem dòng <M t="n_i(x_i - \bar x)^2" />: nhóm xa trung bình đóng góp nhiều.</li><li>Dồn hết vào nhóm giữa và xem <M t="s" /> nhỏ đi.</li></ol>
      <VarTable />
    </> },
    { id: 'quan-sat', t: 'Quan sát: dồn lại hay trải ra', el: <>
      <SpreadLab />
      <Reveal q="Kết luận"><p>Hai mẫu có cùng trung bình vẫn có thể rất khác nhau. Độ lệch chuẩn phân biệt chúng: mẫu dồn quanh trung bình có <M t="s" /> nhỏ, mẫu trải rộng có <M t="s" /> lớn.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Các bước giải', el: <>
      <Box k="note" t="Dùng máy tính cầm tay hoặc bảng"><p>Lập cột <M t="x_i" />, <M t="n_i" />, <M t="n_ix_i" />, <M t="n_ix_i^2" />. Tính <M t="\bar x" />, rồi <M t="s^2 = \tfrac1n\sum n_ix_i^2 - \bar x^2" />. Công thức này ít phép trừ hơn, đỡ sai.</p></Box>
      <Stepper title={<>Mẫu: giá trị đại diện 5, 15, 25 với tần số 2, 5, 3. Tính <M t="s" />.</>} steps={[
        <><M t="n = 10" />, <M t="\bar x = \tfrac{10 + 75 + 75}{10} = 16" />.</>,
        <><M t="\sum n_ix_i^2 = 50 + 1125 + 1875 = 3050" />.</>,
        <><M t="s^2 = 305 - 256 = 49" />, <M t="s = 7" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Thời gian (phút) đi đến trường của 20 học sinh: <M t="[0;10): 5,\ [10;20): 10,\ [20;30): 5" />. Tính độ lệch chuẩn.</p>
        <Reveal q="Xem lời giải"><p>Giá trị đại diện 5, 15, 25; <M t="\bar x = 15" />. <M t="s^2 = \tfrac{5\cdot100 + 0 + 5\cdot100}{20} = 50" />, <M t="s \approx 7{,}07" /> phút.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Hai xạ thủ có điểm trung bình bằng nhau, độ lệch chuẩn lần lượt 0,8 và 1,5. Nên chọn ai thi đấu?</p>
        <Reveal q="Xem lời giải"><p>Chọn xạ thủ thứ nhất: kết quả ổn định hơn.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: đo rủi ro đầu tư', el: <>
      <RiskLab />
      <Judge items={[
        ['Khoản đầu tư có độ lệch chuẩn lợi nhuận lớn thì rủi ro lớn hơn.', true, 'Lợi nhuận dao động mạnh.'],
        ['Cùng lợi nhuận trung bình, người không thích rủi ro nên chọn khoản có s nhỏ.', true, 'Ổn định hơn.'],
        ['Độ lệch chuẩn lớn nghĩa là chắc chắn lỗ.', false, 'Chỉ nghĩa là dao động nhiều, có thể lãi nhiều hoặc lỗ.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Bốn dạng: số trung bình, phương sai, độ lệch chuẩn, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-9" next="12-11" items={[
      ['Phương sai', <M t="s^2 = \tfrac1n\sum n_i(x_i - \bar x)^2" />],
      ['Công thức gọn', <M t="s^2 = \tfrac1n\sum n_ix_i^2 - \bar x^2" />],
      ['Độ lệch chuẩn', <M t="s = \sqrt{s^2}" />],
      ['Ý nghĩa', <>Càng lớn càng phân tán, càng rủi ro</>],
    ]} /> },
  ];
  return <Page id="12-10" part={part} parts={parts} lead="Khoảng tứ phân vị chỉ nhìn nửa giữa của mẫu. Phương sai và độ lệch chuẩn dùng mọi giá trị để đo xem số liệu lệch khỏi trung bình bao nhiêu." />;
}
