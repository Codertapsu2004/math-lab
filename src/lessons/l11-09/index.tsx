import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, type DrillQ } from '../../ui/kit';
import { GTable, gN, gMean, gQ, gMode, gEdge, gMid, ivl, tex, type G } from '../../ui/Group';
import { HalfGuess, QLab, CenterLab } from './lab';
import { Quiz15 } from './quiz';

function rg(): G {
  const h = pickOne([2, 5, 10]), a = h * rnd(1, 6);
  const c = [rnd(1, 5), rnd(4, 9), rnd(8, 14), rnd(4, 9), rnd(1, 5)];
  return { a, h, c };
}
function gen(): DrillQ {
  const k = rnd(0, 3), g = rg(), N = gN(g);
  const tb = <GTable g={g} />;
  if (k === 0) {
    const x = gMean(g);
    return { q: <>Cho bảng tần số ghép nhóm:{tb}Tính số trung bình (làm tròn đến hàng phần trăm).</>, ans: Math.round(x * 100) / 100, tol: 0.011, why: <>Dùng giá trị đại diện <M t={g.c.map((_, i) => tex(gMid(g, i))).join(';\\ ')} />: <M t={`\\bar x = \\dfrac{${g.c.map((k2, i) => `${k2}\\cdot ${tex(gMid(g, i))}`).join(' + ')}}{${N}} \\approx ${tex(x)}`} />.</> };
  }
  if (k === 1 || k === 2) {
    const p = k === 1 ? 0.5 : pickOne([0.25, 0.75]), q = gQ(g, p);
    const nm = p === 0.5 ? 'trung vị' : p === 0.25 ? 'tứ phân vị thứ nhất' : 'tứ phân vị thứ ba';
    return { q: <>Cho bảng tần số ghép nhóm:{tb}Tính {nm} (làm tròn đến hàng phần trăm).</>, ans: Math.round(q.v * 100) / 100, tol: 0.011, why: <><M t={`${tex(p * N)}`} /> rơi vào nhóm <M t={ivl(g, q.m)} />, trước nhóm có <M t={`C = ${q.C}`} />: <M t={`${gEdge(g, q.m)} + \\dfrac{${tex(p * N)} - ${q.C}}{${g.c[q.m]}}\\cdot ${g.h} \\approx ${tex(q.v)}`} />.</> };
  }
  const mo = gMode(g), m = mo.m;
  return { q: <>Cho bảng tần số ghép nhóm:{tb}Tính mốt (làm tròn đến hàng phần trăm).</>, ans: Math.round(mo.v * 100) / 100, tol: 0.011, why: <>Nhóm chứa mốt là <M t={ivl(g, m)} />: <M t={`M_o = ${gEdge(g, m)} + \\dfrac{${g.c[m]} - ${g.c[m - 1] ?? 0}}{(${g.c[m]} - ${g.c[m - 1] ?? 0}) + (${g.c[m]} - ${g.c[m + 1] ?? 0})}\\cdot ${g.h} \\approx ${tex(mo.v)}`} />.</> };
}

export default function L11_09({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: chia đôi lớp học', el: <HalfGuess /> },
    { id: 'khai-niem', t: 'Các số đặc trưng của mẫu ghép nhóm', el: <>
      <p>Với mẫu ghép nhóm có các nhóm <M t="[u_i;\ u_{i+1})" />, tần số <M t="n_i" />, giá trị đại diện <M t="c_i" />, cỡ mẫu <M t="n" />, độ dài nhóm <M t="h" />:</p>
      <Box k="key" t="Số trung bình">
        <MB t="\bar x = \frac{n_1c_1 + n_2c_2 + \cdots + n_kc_k}{n}." />
      </Box>
      <Box k="key" t="Trung vị">
        <p>Gọi <M t="[u_m;\ u_{m+1})" /> là nhóm chứa trung vị (nhóm đầu tiên có tần số tích lũy không nhỏ hơn <M t="\tfrac n2" />), <M t="C" /> là tổng tần số các nhóm đứng trước nó:</p>
        <MB t="M_e = u_m + \frac{\frac n2 - C}{n_m}\cdot h." />
      </Box>
      <Box k="key" t="Tứ phân vị">
        <p><M t="Q_2 = M_e" />. <M t="Q_1" /> và <M t="Q_3" /> tính giống trung vị, thay <M t="\tfrac n2" /> bằng <M t="\tfrac n4" /> và <M t="\tfrac{3n}{4}" />.</p>
      </Box>
      <Box k="key" t="Mốt">
        <p>Gọi <M t="[u_m;\ u_{m+1})" /> là nhóm có tần số lớn nhất, <M t="n_{m-1}, n_{m+1}" /> là tần số hai nhóm kề bên (bằng 0 nếu không có):</p>
        <MB t="M_o = u_m + \frac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})}\cdot h." />
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: tìm trung vị và tứ phân vị', el: <>
      <ol className="todo"><li>Chọn <M t="Q_1" />, <M t="M_e" /> hoặc <M t="Q_3" />.</li><li>Đọc dòng tần số tích lũy để tìm nhóm chứa nó (cột tô vàng).</li><li>Phần tô xanh có đúng <M t="\tfrac n4" />, <M t="\tfrac n2" /> hoặc <M t="\tfrac{3n}{4}" /> giá trị; công thức chỉ là cách tính chỗ dừng bên trong nhóm.</li></ol>
      <QLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: ba số đặc trưng di chuyển thế nào', el: <>
      <CenterLab />
      <Reveal q="Kết luận">
        <p>Số trung bình dùng mọi giá trị nên nhạy với giá trị lệch xa. Trung vị chỉ phụ thuộc vị trí giữa nên ổn định hơn. Mốt cho biết vùng giá trị tập trung nhiều nhất. Phân bố lệch phải thường có <M t="M_o < M_e < \bar x" />.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Trình tự"><p>Lập thêm dòng giá trị đại diện (để tính trung bình) và dòng tần số tích lũy (để tìm nhóm chứa trung vị, tứ phân vị). Nhóm chứa mốt là nhóm có tần số lớn nhất.</p></Box>
      <Stepper title={<>Tìm trung vị của mẫu: <M t="[0;10)" />: 5, <M t="[10;20)" />: 9, <M t="[20;30)" />: 12, <M t="[30;40)" />: 4.</>} steps={[
        <><M t="n = 30" />, <M t="\tfrac n2 = 15" />. Tần số tích lũy: 5, 14, 26, 30.</>,
        <>Nhóm chứa trung vị là <M t="[20;30)" /> (tích lũy 26 ≥ 15), <M t="C = 14" />, <M t="n_m = 12" />.</>,
        <><M t="M_e = 20 + \dfrac{15 - 14}{12}\cdot 10 \approx 20{,}83" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Tính số trung bình của mẫu trong phần Cách làm.</p>
        <Reveal q="Xem lời giải"><p><M t="\bar x = \dfrac{5\cdot 5 + 9\cdot 15 + 12\cdot 25 + 4\cdot 35}{30} = \dfrac{600}{30} = 20" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Tìm mốt của mẫu đó.</p>
        <Reveal q="Xem lời giải"><p>Nhóm <M t="[20;30)" /> có tần số lớn nhất 12, hai nhóm kề có 9 và 4: <M t="M_o = 20 + \dfrac{12 - 9}{(12 - 9) + (12 - 4)}\cdot 10 \approx 22{,}73" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Tìm <M t="Q_1" /> của mẫu đó.</p>
        <Reveal q="Xem lời giải"><p><M t="\tfrac n4 = 7{,}5" /> rơi vào <M t="[10;20)" />, <M t="C = 5" />: <M t="Q_1 = 10 + \dfrac{7{,}5 - 5}{9}\cdot 10 \approx 12{,}78" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: đọc báo cáo thu nhập', el: <>
      <p>Báo cáo thu nhập thường dùng trung vị thay cho trung bình: vài người thu nhập rất cao kéo trung bình lên, trong khi trung vị cho biết mức "người ở giữa" nhận được. Mốt cho biết mức thu nhập phổ biến nhất.</p>
      <Judge items={[
        ['Trung vị của mẫu ghép nhóm tính từ bảng là giá trị chính xác.', false, 'Đó là giá trị xấp xỉ, vì giả định số liệu trải đều trong nhóm.'],
        ['Nhóm chứa mốt là nhóm có tần số lớn nhất.', true, 'Đúng định nghĩa.'],
        ['\\(Q_2\\) bằng trung vị.', true, 'Tứ phân vị thứ hai chia đôi mẫu.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Bốn dạng trên bảng sinh ngẫu nhiên: số trung bình, trung vị, tứ phân vị, mốt.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-8" next="11-10" items={[
      ['Trung bình', <M t="\bar x = \tfrac{\sum n_ic_i}{n}" />],
      ['Trung vị', <M t="M_e = u_m + \tfrac{n/2 - C}{n_m}h" />],
      ['Tứ phân vị', <>thay <M t="\tfrac n2" /> bằng <M t="\tfrac n4,\ \tfrac{3n}{4}" /></>],
      ['Mốt', <M t="M_o = u_m + \tfrac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})}h" />],
      ['Nhóm chứa Me', <>tần số tích lũy đầu tiên <M t="\ge \tfrac n2" /></>],
      ['Lưu ý', <>mọi giá trị đều là xấp xỉ</>],
    ]} /> },
  ];
  return <Page id="11-9" part={part} parts={parts} lead="Khi chỉ còn bảng ghép nhóm, ta vẫn ước lượng được trung bình, trung vị, tứ phân vị và mốt, bằng cách coi các giá trị trải đều trong mỗi nhóm." />;
}
