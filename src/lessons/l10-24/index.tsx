import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { Podium, OrderLab, fact, A, C } from './lab';
import { Quiz15 } from './quiz';

function gen(): DrillQ {
  const k = rnd(0, 4);
  if (k === 0) { const n = rnd(3, 7); return { q: <>Có bao nhiêu cách xếp {n} bạn ngồi thành một hàng ngang?</>, ans: fact(n), tol: 1e-9, why: <>Hoán vị của {n} phần tử: <M t={`P_{${n}} = ${n}! = ${fact(n)}`} />.</> }; }
  if (k === 1) { const n = rnd(5, 12), r = rnd(2, 3); return { q: <>Lớp có {n} bạn ứng cử. Bầu {r === 2 ? 'một lớp trưởng và một lớp phó' : 'một lớp trưởng, một lớp phó và một thủ quỹ'} (mỗi bạn giữ nhiều nhất một chức). Có bao nhiêu cách?</>, ans: A(n, r), tol: 1e-9, why: <>Các chức vụ khác nhau nên có thứ tự: <M t={`A_{${n}}^{${r}} = ${A(n, r)}`} />.</> }; }
  if (k === 2) { const n = rnd(5, 12), r = rnd(2, 4); return { q: <>Chọn {r} bạn từ {n} bạn để đi trực nhật (không phân biệt vai trò). Có bao nhiêu cách?</>, ans: C(n, r), tol: 1e-9, why: <>Chỉ chọn nhóm, không xếp thứ tự: <M t={`C_{${n}}^{${r}} = \\frac{${n}!}{${r}!\\,${n - r}!} = ${C(n, r)}`} />.</> }; }
  if (k === 3) {
    const n = rnd(4, 9), r = rnd(2, 3);
    const [s, right] = pickOne<[React.ReactNode, number]>([
      [<>xếp {n} cuốn sách khác nhau lên một kệ</>, 0],
      [<>chọn {r} bông hoa từ {n} bông khác nhau để cắm vào một bình</>, 2],
      [<>chọn {r} trong {n} bạn rồi xếp họ vào {r} ghế đánh số</>, 1],
      [<>chia {n} đội thi đấu vòng tròn, mỗi cặp đội đấu một trận; đếm số trận</>, 2],
    ]);
    const labs = [`P_{${n}}`, `A_{${n}}^{${r}}`, `C_{${n}}^{${r}}`, `${n}^{${r}}`];
    const [opts, ans] = mix([labs[right], ...labs.filter((_, i) => i !== right)].map(t => <M t={t} />));
    return { q: <>Số cách {s} là</>, opts, ans, why: right === 0 ? <>Sắp xếp toàn bộ <M t="n" /> phần tử: hoán vị.</> : right === 1 ? <>Chọn rồi xếp thứ tự: chỉnh hợp.</> : <>Chỉ chọn, thứ tự không quan trọng (trận An gặp Bình cũng là trận Bình gặp An): tổ hợp.</> };
  }
  const n = rnd(6, 10), r = pickOne([2, 3]);
  return { q: <>Tính <M t={`C_{${n}}^{${r}} + A_{${n}}^{${r - 1}}`} />.</>, ans: C(n, r) + A(n, r - 1), tol: 1e-9, why: <><M t={`C_{${n}}^{${r}} = ${C(n, r)},\\ A_{${n}}^{${r - 1}} = ${A(n, r - 1)}`} />, tổng <M t={`${C(n, r) + A(n, r - 1)}`} />.</> };
}

export default function L10_24({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: trao huy chương', el: <Podium /> },
    { id: 'khai-niem', t: 'Hoán vị, chỉnh hợp, tổ hợp', el: <>
      <Box k="key" t="Hoán vị">
        <p>Mỗi cách sắp xếp <M t="n" /> phần tử khác nhau theo một thứ tự là một hoán vị. Số hoán vị:</p>
        <MB t="P_n = n! = n(n - 1)\cdots 2\cdot 1,\qquad 0! = 1." />
      </Box>
      <Box k="key" t="Chỉnh hợp">
        <p>Lấy <M t="k" /> phần tử từ <M t="n" /> phần tử rồi <b>sắp thứ tự</b> chúng: một chỉnh hợp chập <M t="k" /> của <M t="n" />.</p>
        <MB t="A_n^k = n(n - 1)\cdots(n - k + 1) = \frac{n!}{(n - k)!}\quad(1 \le k \le n)." />
      </Box>
      <Box k="key" t="Tổ hợp">
        <p>Mỗi tập con gồm <M t="k" /> phần tử của tập <M t="n" /> phần tử là một tổ hợp chập <M t="k" /> của <M t="n" /> (không quan tâm thứ tự).</p>
        <MB t="C_n^k = \frac{A_n^k}{k!} = \frac{n!}{k!\,(n - k)!}\quad(0 \le k \le n)." />
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: liệt kê rồi gom nhóm', el: <>
      <ol className="todo"><li>Chọn <M t="n" /> và <M t="k" />, đếm các cách xếp có thứ tự hiện ra.</li><li>Bật "bỏ qua thứ tự" và quan sát mỗi nhóm có bao nhiêu phần tử.</li><li>Đặt <M t="k = n" />: số chỉnh hợp trở thành số nào quen thuộc?</li></ol>
      <OrderLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: câu hỏi quyết định', el: <>
      <p>Đổi chỗ hai phần tử đã chọn, ta có được một kết quả <b>mới</b> không?</p>
      <Reveal q="Kết luận">
        <ul>
          <li>Có (vàng và bạc khác nhau, ghế đánh số khác nhau): dùng chỉnh hợp, hoặc hoán vị nếu lấy hết.</li>
          <li>Không (một nhóm, một bó hoa, một trận đấu): dùng tổ hợp.</li>
          <li><M t="A_n^n = P_n" />, và <M t="C_n^k = C_n^{n - k}" /> vì chọn <M t="k" /> phần tử mang đi cũng là chọn <M t="n - k" /> phần tử ở lại.</li>
          <li>Công thức Pascal: <M t="C_{n}^{k} + C_{n}^{k + 1} = C_{n + 1}^{k + 1}" />.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm bài toán chọn có điều kiện', el: <>
      <Box k="note" t="Chọn theo từng nhóm rồi nhân"><p>Khi đề yêu cầu số lượng từ mỗi nhóm (bao nhiêu nam, bao nhiêu nữ), chọn riêng từng nhóm bằng tổ hợp rồi nhân. Với "ít nhất", chia trường hợp hoặc lấy tổng trừ phần bù.</p></Box>
      <Stepper title={<>Từ 6 nam, 4 nữ chọn 3 bạn sao cho có ít nhất 1 nữ. Có bao nhiêu cách?</>} steps={[
        <>Không điều kiện: <M t="C_{10}^3 = 120" />.</>,
        <>Không có nữ nào (toàn nam): <M t="C_6^3 = 20" />.</>,
        <>Ít nhất 1 nữ: <M t="120 - 20 = 100" /> cách.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Có bao nhiêu cách xếp 5 bạn trong đó An và Bình luôn ngồi cạnh nhau trên một hàng ghế?</p>
        <Reveal q="Xem lời giải"><p>Buộc An và Bình thành một khối: xếp 4 "người" có <M t="4!" /> cách, trong khối có <M t="2!" /> cách. Tổng <M t="4! \cdot 2! = 48" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Một đa giác lồi 10 cạnh có bao nhiêu đường chéo?</p>
        <Reveal q="Xem lời giải"><p>Mỗi cặp đỉnh cho một đoạn: <M t="C_{10}^2 = 45" />, trừ 10 cạnh còn <M t="35" /> đường chéo.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: xổ số và giải đấu', el: <>
      <p>Vé Vietlott 6/45 chọn 6 số trong 45 số, không kể thứ tự: có <M t="C_{45}^6 = 8\,145\,060" /> bộ số. Mua một vé, khả năng trúng giải độc đắc chỉ khoảng 1 phần 8 triệu.</p>
      <Judge items={[
        ['Số trận của giải đấu vòng tròn một lượt 10 đội là \\(A_{10}^2 = 90\\).', false, 'Mỗi trận là một cặp không thứ tự: \\(C_{10}^2 = 45\\).'],
        ['\\(C_n^k = C_n^{n-k}\\).', true, 'Chọn k phần tử đi cũng là chọn n − k phần tử ở lại.'],
        ['\\(0! = 0\\).', false, 'Quy ước \\(0! = 1\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Năm dạng: hoán vị, chỉnh hợp, tổ hợp, nhận dạng, tính giá trị.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-23" next="10-25" items={[
      ['Hoán vị', <M t="P_n = n!" />],
      ['Chỉnh hợp', <M t="A_n^k = \tfrac{n!}{(n - k)!}" />],
      ['Tổ hợp', <M t="C_n^k = \tfrac{n!}{k!(n - k)!}" />],
      ['Có thứ tự?', <>có: chỉnh hợp; không: tổ hợp</>],
      ['Tính chất', <M t="C_n^k = C_n^{n-k}" />],
      ['Ít nhất', <>lấy tổng trừ phần bù</>],
    ]} /> },
  ];
  return <Page id="10-24" part={part} parts={parts} lead="Xếp hàng, bầu ban cán sự, chọn nhóm: ba bài toán nghe giống nhau nhưng đếm khác nhau. Mấu chốt là thứ tự có quan trọng hay không." />;
}
