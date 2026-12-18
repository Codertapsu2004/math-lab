import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { GTable, gN, gMid, gEdge, ivl, tex, type G } from '../../ui/Group';
import { RawVsGroup, GroupLab, BinLab } from './lab';
import { Quiz15 } from './quiz';

function rg(): G {
  const h = pickOne([2, 5, 10]), a = h * rnd(2, 8);
  return { a, h, c: Array.from({ length: 5 }, () => rnd(2, 12)) };
}
function gen(): DrillQ {
  const k = rnd(0, 4), g = rg(), N = gN(g), i = rnd(0, 4);
  const tb = <GTable g={g} />;
  if (k === 0) return { q: <>Cho bảng tần số ghép nhóm:{tb}Cỡ mẫu <M t="n" /> bằng bao nhiêu?</>, ans: N, why: <>Cộng các tần số: <M t={`n = ${g.c.join(' + ')} = ${N}`} />.</> };
  if (k === 1) return { q: <>Cho bảng tần số ghép nhóm:{tb}Giá trị đại diện của nhóm <M t={ivl(g, i)} /> là bao nhiêu?</>, ans: gMid(g, i), tol: 1e-9, why: <>Trung điểm: <M t={`\\dfrac{${gEdge(g, i)} + ${gEdge(g, i + 1)}}{2} = ${tex(gMid(g, i))}`} />.</> };
  if (k === 2) {
    const j = rnd(1, 4), C = g.c.slice(0, j).reduce((s, x) => s + x, 0);
    return { q: <>Cho bảng tần số ghép nhóm:{tb}Có bao nhiêu giá trị nhỏ hơn <M t={`${gEdge(g, j)}`} />?</>, ans: C, why: <>Cộng tần số các nhóm đứng trước mốc <M t={`${gEdge(g, j)}`} />: <M t={`${g.c.slice(0, j).join(' + ')} = ${C}`} /> (tần số tích lũy).</> };
  }
  if (k === 3) {
    const g2 = { ...g, c: [...g.c] }, m = rnd(0, 4); g2.c[m] = Math.max(...g.c) + rnd(1, 3);
    const others = [0, 1, 2, 3, 4].filter(x => x !== m).sort(() => Math.random() - 0.5).slice(0, 3);
    const [opts, ans] = mix([m, ...others].map(x => <M t={ivl(g2, x)} />));
    return { q: <>Cho bảng tần số ghép nhóm:<GTable g={g2} />Nhóm nào có nhiều giá trị nhất?</>, opts, ans, why: <>Nhóm có tần số lớn nhất là <M t={ivl(g2, m)} /> với tần số {g2.c[m]}.</> };
  }
  const n = pickOne([20, 25, 40, 50]), c = rnd(2, n / 4);
  return { q: <>Một mẫu có {n} giá trị, nhóm <M t="[10;\ 20)" /> có tần số {c}. Tần số tương đối của nhóm này là bao nhiêu phần trăm?</>, ans: (100 * c) / n, tol: 0.01, why: <><M t={`\\dfrac{${c}}{${n}}\\cdot 100\\% = ${tex((100 * c) / n)}\\%`} />.</> };
}

export default function L11_08({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: 40 con số, một bức tranh', el: <RawVsGroup /> },
    { id: 'khai-niem', t: 'Mẫu số liệu ghép nhóm', el: <>
      <p>Khi dữ liệu có nhiều giá trị khác nhau, ta chia khoảng giá trị thành các nhóm liền nhau và chỉ đếm số giá trị rơi vào mỗi nhóm.</p>
      <Box k="key" t="Bảng tần số ghép nhóm">
        <p>Mẫu số liệu ghép nhóm được cho dưới dạng bảng gồm các nhóm <M t="[u_1;\ u_2),\ [u_2;\ u_3),\ \ldots,\ [u_k;\ u_{k+1})" /> và <b>tần số</b> <M t="n_i" /> của mỗi nhóm (số giá trị thuộc nhóm đó). Cỡ mẫu <M t="n = n_1 + n_2 + \cdots + n_k" />.</p>
      </Box>
      <Box k="key" t="Giá trị đại diện và độ dài nhóm">
        <p>Nhóm <M t="[u_i;\ u_{i+1})" /> có <b>độ dài</b> <M t="h = u_{i+1} - u_i" /> và <b>giá trị đại diện</b> là trung điểm <M t="c_i = \dfrac{u_i + u_{i+1}}{2}" />.</p>
      </Box>
      <Box k="note" t="Khi nào cần ghép nhóm"><p>Khi số liệu nhận rất nhiều giá trị (chiều cao, thời gian, thu nhập), hoặc chỉ biết số liệu nằm trong khoảng nào (ví dụ người trả lời chọn mức lương "từ 10 đến 15 triệu").</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: tự chọn cách ghép nhóm', el: <>
      <ol className="todo"><li>Chọn độ dài nhóm. Cùng 40 số liệu, các cách ghép cho biểu đồ khác nhau.</li><li>So sánh: nhóm quá hẹp làm biểu đồ lởm chởm; nhóm quá rộng làm mất hình dạng.</li><li>Bật giá trị đại diện và tần số tích lũy để đọc thêm hai dòng của bảng.</li></ol>
      <GroupLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: ghép nhóm làm mất gì?', el: <>
      <BinLab />
      <Reveal q="Kết luận">
        <p>Bảng ghép nhóm không còn cho biết từng giá trị cụ thể. Mọi giá trị trong nhóm được coi như bằng giá trị đại diện, nên các số đặc trưng tính từ bảng ghép nhóm (Bài 9) chỉ là giá trị xấp xỉ.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Ghép nhóm một mẫu số liệu"><p>Thường chia thành 5 đến 20 nhóm có cùng độ dài, nhóm đầu chứa giá trị nhỏ nhất, nhóm cuối chứa giá trị lớn nhất. Đếm số giá trị trong từng nhóm (nhớ: mút phải không thuộc nhóm).</p></Box>
      <Box k="note" t="Số liệu là số nguyên"><p>Nếu đề cho nhóm dạng <M t="[40;\ 49],\ [50;\ 59],\ \ldots" />, đổi thành <M t="[39{,}5;\ 49{,}5),\ [49{,}5;\ 59{,}5),\ \ldots" /> để các nhóm liền nhau trước khi tính toán.</p></Box>
      <Stepper title={<>Ghép nhóm mẫu <M t="3;\ 7;\ 8;\ 12;\ 13;\ 14;\ 18;\ 21;\ 22;\ 29" /> thành 3 nhóm độ dài 10 bắt đầu từ 0.</>} steps={[
        <>Các nhóm: <M t="[0;\ 10),\ [10;\ 20),\ [20;\ 30)" />.</>,
        <>Đếm: <M t="[0;10)" /> có 3, 7, 8; <M t="[10;20)" /> có 12, 13, 14, 18; <M t="[20;30)" /> có 21, 22, 29.</>,
        <>Tần số lần lượt 3, 4, 3; cỡ mẫu 10.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Thời gian (phút) đi từ nhà tới trường của 30 bạn: nhóm <M t="[0;10)" /> có 8 bạn, <M t="[10;20)" /> có 14 bạn, <M t="[20;30)" /> có 6 bạn, <M t="[30;40)" /> có 2 bạn. Bao nhiêu phần trăm số bạn đi mất dưới 20 phút?</p>
        <Reveal q="Xem lời giải"><p><M t="\dfrac{8 + 14}{30} \approx 73{,}3\%" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Giá trị đại diện của các nhóm trong Ví dụ 1 là gì?</p>
        <Reveal q="Xem lời giải"><p><M t="5;\ 15;\ 25;\ 35" /> phút.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: khảo sát và báo cáo', el: <>
      <p>Các phiếu khảo sát thường hỏi theo khoảng (thu nhập, độ tuổi, thời gian dùng điện thoại) để người trả lời dễ chọn và để bảo vệ thông tin riêng. Kết quả thu được chính là một mẫu số liệu ghép nhóm.</p>
      <Judge items={[
        ['Giá trị \\(165\\) thuộc nhóm \\([160;\\ 165)\\).', false, 'Mút phải không thuộc nhóm; \\(165\\) thuộc \\([165;\\ 170)\\).'],
        ['Giá trị đại diện của nhóm \\([20;\\ 30)\\) là \\(25\\).', true, 'Trung điểm của nhóm.'],
        ['Từ bảng ghép nhóm có thể tìm lại chính xác các giá trị ban đầu.', false, 'Ghép nhóm làm mất thông tin chi tiết.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Năm dạng: cỡ mẫu, giá trị đại diện, đếm giá trị nhỏ hơn một mốc, nhóm đông nhất, tần số tương đối.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-7" next="11-9" items={[
      ['Nhóm', <M t="[u_i;\ u_{i+1})" />],
      ['Tần số', <>số giá trị thuộc nhóm, <M t="n_i" /></>],
      ['Cỡ mẫu', <M t="n = n_1 + \cdots + n_k" />],
      ['Giá trị đại diện', <M t="c_i = \tfrac{u_i + u_{i+1}}{2}" />],
      ['Tần số tích lũy', <>tổng tần số tới hết nhóm đó</>],
      ['Lưu ý', <>số liệu ghép nhóm cho giá trị xấp xỉ</>],
    ]} /> },
  ];
  return <Page id="11-8" part={part} parts={parts} lead="Bốn mươi con số lẻ tẻ khó đọc; năm cột liền nhau cho thấy ngay phần đông nằm ở đâu. Ghép nhóm là cách làm gọn dữ liệu, với cái giá là mất đi chi tiết." />;
}
