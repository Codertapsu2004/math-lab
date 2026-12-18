import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, type DrillQ } from '../../ui/kit';
import { GTable, gQ, gN, tex, type G } from '../../ui/Group';
import { ShopLab, IqrLab, OutLab, gRange } from './lab';
import { Quiz15 } from './quiz';

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 4);
  const a = pickOne([0, 10, 20, 40, 150]), h = pickOne([2, 5, 10]);
  const c = [rnd(1, 6), rnd(4, 10), rnd(8, 16), rnd(4, 10), rnd(1, 6)];
  while (gN({ a, h, c }) % 4) c[2] += 1;
  const g: G = { a, h, c }, N = gN(g);
  const tbl = <GTable g={g} cum />;
  if (k === 0) {
    if (Math.random() < 0.5) c[0] = 0;
    const r = gRange(g);
    return { q: <>Tính khoảng biến thiên của mẫu số liệu ghép nhóm sau.{tbl}</>, ans: r.R, why: <>Lấy mút phải của nhóm cuối có tần số khác 0 trừ mút trái của nhóm đầu có tần số khác 0: <M t={`${r.hi} - ${r.lo}`} />.</> };
  }
  if (k === 1) {
    const q = gQ(g, 0.25);
    return { q: <>Tính tứ phân vị thứ nhất <M t="Q_1" /> (làm tròn đến hàng phần trăm).{tbl}</>, ans: Math.round(q.v * 100) / 100, tol: 0.011, why: <><M t={`\\tfrac{n}{4} = ${N / 4}`} />, nhóm chứa <M t="Q_1" /> bắt đầu ở <M t={`${a + q.m * h}`} />: <M t={`Q_1 = ${a + q.m * h} + \\dfrac{${N / 4} - ${q.C}}{${c[q.m]}}\\cdot ${h} \\approx ${tex(q.v)}`} />.</> };
  }
  if (k === 2) {
    const d = gQ(g, 0.75).v - gQ(g, 0.25).v;
    return { q: <>Tính khoảng tứ phân vị <M t="\Delta_Q" /> (làm tròn đến hàng phần trăm).{tbl}</>, ans: Math.round(d * 100) / 100, tol: 0.02, why: <><M t={`Q_1 \\approx ${tex(gQ(g, 0.25).v)}`} />, <M t={`Q_3 \\approx ${tex(gQ(g, 0.75).v)}`} />, hiệu bằng <M t={tex(d)} />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    ['Khoảng tứ phân vị ít bị ảnh hưởng bởi giá trị bất thường hơn khoảng biến thiên.', true, 'Nó chỉ dùng nửa giữa của mẫu.'],
    ['Khoảng biến thiên của mẫu ghép nhóm luôn bằng đúng khoảng biến thiên của mẫu gốc.', false, 'Mẫu ghép nhóm chỉ cho giá trị xấp xỉ, thường lớn hơn.'],
    ['Khoảng tứ phân vị bằng 0 khi mẫu không có giá trị nào.', false, 'Mẫu ghép nhóm luôn có ít nhất một nhóm có tần số dương.'],
    ['Khoảng tứ phân vị càng lớn, nửa giữa của mẫu càng phân tán.', true, 'Đúng ý nghĩa của \\(\\Delta_Q\\).'],
    ['Giá trị x là bất thường nếu x lớn hơn Q₃ + 1,5ΔQ.', true, 'Quy tắc thường dùng.'],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L12_9({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: chọn cửa hàng giao cơm', el: <ShopLab /> },
    { id: 'khai-niem', t: 'Hai số đo độ phân tán', el: <>
      <Box k="key" t="Khoảng biến thiên"><p>Với mẫu ghép nhóm có các nhóm <M t="[a_1; a_2), \dots, [a_k; a_{k+1})" />: <M t="R = a_{k+1} - a_1" />, lấy nhóm đầu và nhóm cuối có tần số khác 0.</p></Box>
      <Box k="key" t="Khoảng tứ phân vị"><p><M t="\Delta_Q = Q_3 - Q_1" />, với tứ phân vị tính như lớp 11: <M t="Q_1 = u_m + \dfrac{\tfrac n4 - C}{n_m}\cdot(u_{m+1} - u_m)" />, <M t="Q_3" /> tương tự với <M t="\tfrac{3n}{4}" />.</p></Box>
      <Box k="note" t="Giá trị bất thường"><p>Giá trị <M t="x" /> được xem là bất thường nếu <M t="x < Q_1 - 1{,}5\Delta_Q" /> hoặc <M t="x > Q_3 + 1{,}5\Delta_Q" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: tính R và ΔQ', el: <>
      <ol className="todo"><li>Chọn một bộ số liệu.</li><li>Đọc dòng tần số tích lũy để tìm nhóm chứa <M t="Q_1, Q_3" /> (tô vàng).</li><li>Theo dõi từng bước tính bên dưới.</li></ol>
      <IqrLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: vài ngày đột biến', el: <>
      <OutLab />
      <Reveal q="Kết luận"><p>Khoảng biến thiên chỉ dựa vào hai đầu mút nên rất nhạy với giá trị bất thường. Khoảng tứ phân vị dựa vào nửa giữa nên ổn định hơn, phù hợp để so sánh độ phân tán khi dữ liệu có ngoại lệ.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Các bước giải', el: <>
      <Box k="note" t="Quy trình"><p>Lập cột tần số tích lũy. Tìm nhóm chứa <M t="Q_1" /> (tích lũy vừa vượt <M t="\tfrac n4" />) và <M t="Q_3" /> (vừa vượt <M t="\tfrac{3n}4" />). Áp dụng công thức nội suy. Lấy hiệu.</p></Box>
      <Stepper title={<>Tần số <M t="[0;10): 4,\ [10;20): 6,\ [20;30): 10" />. Tính <M t="Q_3" />.</>} steps={[
        <><M t="n = 20" />, <M t="\tfrac{3n}{4} = 15" />.</>,
        <>Tích lũy: 4, 10, 20. Nhóm chứa <M t="Q_3" /> là <M t="[20; 30)" />, <M t="C = 10" />.</>,
        <><M t="Q_3 = 20 + \dfrac{15 - 10}{10}\cdot 10 = 25" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Thời gian luyện tập (phút) của 40 vận động viên: <M t="[20;25): 6,\ [25;30): 14,\ [30;35): 12,\ [35;40): 8" />. Tính <M t="R" /> và <M t="\Delta_Q" />.</p>
        <Reveal q="Xem lời giải"><p><M t="R = 40 - 20 = 20" />. <M t="Q_1 = 25 + \tfrac{10 - 6}{14}\cdot 5 \approx 26{,}43" />; <M t="Q_3 = 30 + \tfrac{30 - 20}{12}\cdot 5 \approx 34{,}17" />. <M t="\Delta_Q \approx 7{,}74" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Với <M t="Q_1 = 26{,}43" />, <M t="Q_3 = 34{,}17" />, một vận động viên tập 48 phút có là giá trị bất thường không?</p>
        <Reveal q="Xem lời giải"><p><M t="Q_3 + 1{,}5\Delta_Q \approx 45{,}78 < 48" />, nên đó là giá trị bất thường.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: chọn nhà cung cấp', el: <>
      <p>Một xưởng may cần vải giao đúng hẹn. Nhà cung cấp có <M t="\Delta_Q" /> thời gian giao nhỏ thì kế hoạch sản xuất dễ dự đoán hơn, kể cả khi thời gian trung bình hơi dài.</p>
      <Judge items={[
        ['Hai nhà cung cấp cùng trung bình, nên chọn bên có khoảng tứ phân vị nhỏ hơn.', true, 'Ổn định hơn.'],
        ['Chỉ cần nhìn khoảng biến thiên là đủ.', false, 'Một lần trễ bất thường làm R rất lớn.'],
        ['Khoảng tứ phân vị cho biết độ trải của 50% số đơn ở giữa.', true, 'Từ \\(Q_1\\) đến \\(Q_3\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Bốn dạng: khoảng biến thiên, tứ phân vị thứ nhất, khoảng tứ phân vị, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-8" next="12-10" items={[
      ['Khoảng biến thiên', <M t="R = a_{k+1} - a_1" />],
      ['Khoảng tứ phân vị', <M t="\Delta_Q = Q_3 - Q_1" />],
      ['Bất thường', <M t="x > Q_3 + 1{,}5\Delta_Q" />],
      ['Ý nghĩa', <>Càng lớn càng phân tán</>],
    ]} /> },
  ];
  return <Page id="12-9" part={part} parts={parts} lead="Trung bình cho biết dữ liệu ở đâu, nhưng chưa cho biết dữ liệu trải rộng hay dồn lại. Bài này đo độ phân tán của mẫu ghép nhóm bằng hai con số đơn giản." />;
}
