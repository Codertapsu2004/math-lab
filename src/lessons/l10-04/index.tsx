import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, type DrillQ } from '../../ui/kit';
import { ineqTex, type Ineq } from '../../ui/Half';
import { num } from '../../lib/fmt';
import { Shop, SysLab, OptLab, verts } from './lab';
import { Quiz15 } from './quiz';

function gen(): DrillQ {
  const p = rnd(3, 8), q = rnd(4, 10);
  const qs: Ineq[] = [{ a: 1, b: 1, c: p, s: '<=' }, { a: 1, b: 2, c: q, s: '<=' }, { a: 1, b: 0, c: 0, s: '>=' }, { a: 0, b: 1, c: 0, s: '>=' }];
  const fa = rnd(1, 5), fb = rnd(1, 5);
  const vs = verts(qs);
  const vals = vs.map(([x, y]) => fa * x + fb * y);
  const mx = Math.max(...vals);
  if (!Number.isInteger(mx * 2)) return gen();
  return {
    q: <>Tìm giá trị lớn nhất của <M t={`F = ${fa === 1 ? '' : fa}x + ${fb === 1 ? '' : fb}y`} /> với <M t={`\\begin{cases} ${qs.map(t => ineqTex(t)).join(' \\\\ ')} \\end{cases}`} /></>,
    ans: mx, tol: 0.01,
    why: <>Các đỉnh {vs.map(([x, y], i) => <span key={i}><M t={`(${num(x)};\\,${num(y)})`} />{i < vs.length - 1 ? ', ' : ''}</span>)} cho <M t={`F = ${vals.map(v => num(v)).join(';\\ ')}`} />. Lớn nhất là <M t={num(mx)} />.</>,
  };
}

export default function L10_04({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: kế hoạch của xưởng bàn ghế', el: <Shop /> },
    { id: 'khai-niem', t: 'Hệ bất phương trình bậc nhất hai ẩn', el: <>
      <Box k="key" t="Định nghĩa">
        <p>Hệ bất phương trình bậc nhất hai ẩn gồm một số bất phương trình bậc nhất hai ẩn. Cặp số <M t="(x_0;\,y_0)" /> là <b>nghiệm của hệ</b> khi nó là nghiệm của <b>mọi</b> bất phương trình trong hệ.</p>
      </Box>
      <p>Trên mặt phẳng, miền nghiệm của hệ là <b>phần giao</b> các miền nghiệm của từng bất phương trình.</p>
      <Judge items={[
        ['\\((1;\\,1)\\) là nghiệm của hệ \\(\\begin{cases} x + y \\le 3 \\\\ x - y \\ge 1 \\end{cases}\\).', false, '\\(1 - 1 = 0 < 1\\), sai bất phương trình thứ hai.'],
        ['\\((2;\\,0)\\) là nghiệm của hệ trên.', true, '\\(2 \\le 3\\) và \\(2 \\ge 1\\).'],
        ['Thỏa một bất phương trình trong hệ là đủ để là nghiệm của hệ.', false, 'Phải thỏa tất cả bất phương trình.'],
        ['Miền nghiệm của một hệ có thể là tập rỗng.', true, 'Ví dụ \\(x + y \\le 1\\) và \\(x + y \\ge 3\\) không có điểm chung.'],
      ]} />
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: ghép từng miền nghiệm', el: <>
      <p>Chọn một hệ. Mỗi lần bấm <b>Thêm bất phương trình</b>, phần bị loại của bất phương trình mới được tô thêm. Khi đủ cả hệ, phần còn trắng là miền nghiệm, các đỉnh được đánh dấu.</p>
      <SysLab />
      <Reveal q="Bạn thấy gì?">
        <ul>
          <li>Mỗi bất phương trình mới chỉ có thể làm miền nghiệm nhỏ đi hoặc giữ nguyên.</li>
          <li>Hai điều kiện <M t="x \ge 0,\ y \ge 0" /> giữ miền nghiệm trong góc phần tư thứ nhất, rất hay gặp trong bài toán thực tế.</li>
          <li>Đỉnh của miền nghiệm là giao điểm của hai đường bờ, tìm bằng cách giải hệ hai phương trình.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'quan-sat', t: 'Quan sát: F = ax + by đạt lớn nhất ở đâu', el: <>
      <p>Miền nghiệm là của hệ <M t="2x + y \le 8,\ x + 2y \le 7,\ x \ge 0,\ y \ge 0" />. Kéo <M t="k" /> để trượt đường mức <M t="ax + by = k" />, rồi đổi <M t="a, b" />.</p>
      <OptLab />
      <Reveal q="Kết luận">
        <p>Nếu miền nghiệm là một đa giác (lồi), thì giá trị lớn nhất và nhỏ nhất của <M t="F = ax + by" /> trên miền đó đạt được tại các <b>đỉnh</b> của đa giác.</p>
        <p>Khi đường mức song song với một cạnh, <M t="F" /> có thể đạt lớn nhất tại cả hai đỉnh của cạnh đó (và mọi điểm trên cạnh).</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách giải bài toán tìm giá trị lớn nhất, nhỏ nhất', el: <>
      <Box k="note" t="Bốn bước">
        <ol className="tight"><li>Đặt ẩn, viết hệ bất phương trình (các ràng buộc) và biểu thức <M t="F" /> cần tối ưu.</li><li>Biểu diễn miền nghiệm, xác định các đỉnh.</li><li>Tính <M t="F" /> tại từng đỉnh.</li><li>So sánh, kết luận giá trị lớn nhất (nhỏ nhất) và phương án tương ứng.</li></ol>
      </Box>
      <Stepper title={<>Tìm giá trị nhỏ nhất của <M t="F = x + 2y" /> trên miền <M t="x + y \ge 2,\ x \le 4,\ y \le 3,\ x - 2y \le 0" />.</>} steps={[
        <>Vẽ bốn bờ, xác định miền nghiệm là tứ giác (Hệ 3 ở phần thao tác).</>,
        <>Giải từng cặp bờ để được các đỉnh <M t="\left(\tfrac43;\,\tfrac23\right),\ (4;\,2),\ (4;\,3),\ (-1;\,3)" />.</>,
        <>Tính <M t="F" />: <M t="\tfrac43 + \tfrac43 = \tfrac83" />; <M t="4 + 4 = 8" />; <M t="4 + 6 = 10" />; <M t="-1 + 6 = 5" />.</>,
        <>Nhỏ nhất <M t="F = \tfrac83" /> tại <M t="\left(\tfrac43;\,\tfrac23\right)" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ.</b> Biểu diễn miền nghiệm của hệ <M t="\begin{cases} x - y \le 1 \\ x + y \le 5 \\ x \ge 0,\ y \ge 0 \end{cases}" /> và tìm các đỉnh.</p>
        <Reveal q="Xem lời giải">
          <p>Vẽ bốn bờ. Thử <M t="O" />: thỏa cả hệ, nên miền nghiệm nằm phía chứa <M t="O" /> của hai bờ đầu, trong góc phần tư thứ nhất.</p>
          <p>Đỉnh: <M t="O(0;\,0)" />, <M t="(1;\,0)" /> (giao <M t="x - y = 1" /> với Ox), <M t="(3;\,2)" /> (giải <M t="x - y = 1,\ x + y = 5" />), <M t="(0;\,5)" />. Đây là Hệ 1 ở phần thao tác.</p>
        </Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: lãi lớn nhất của xưởng', el: <>
      <p>Trở lại xưởng ở phần khởi động: gỗ <M t="2x + y \le 10" />, công <M t="x + 2y \le 8" />. Mỗi bàn lãi 3 triệu, mỗi ghế lãi 2 triệu. Làm bao nhiêu bàn, ghế để lãi nhiều nhất?</p>
      <OptLab qs={[{ a: 2, b: 1, c: 10, s: '<=' }, { a: 1, b: 2, c: 8, s: '<=' }, { a: 1, b: 0, c: 0, s: '>=' }, { a: 0, b: 1, c: 0, s: '>=' }]} fa={3} fb={2} />
      <Reveal q="Xem lời giải">
        <p>Các đỉnh <M t="(0;0),\ (5;0),\ (4;2),\ (0;4)" />. Lãi <M t="F = 3x + 2y" /> lần lượt <M t="0,\ 15,\ 16,\ 8" /> triệu.</p>
        <MB t="\max F = 16 \text{ triệu khi làm 4 bàn và 2 ghế.}" />
      </Reveal>
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Mỗi câu là một hệ và một biểu thức mới. Tìm đỉnh, tính <M t="F" />, nhập giá trị lớn nhất.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-3" next="10-5" items={[
      ['Nghiệm của hệ', <>thỏa mọi bất phương trình trong hệ</>],
      ['Miền nghiệm', <>giao các miền nghiệm thành phần</>],
      ['Đỉnh', <>giao điểm hai bờ, giải hệ hai phương trình</>],
      ['Cực trị', <><M t="F = ax + by" /> lớn nhất, nhỏ nhất tại đỉnh của đa giác miền nghiệm</>],
      ['Bài toán thực tế', <>đặt ẩn, viết ràng buộc, vẽ miền, thử đỉnh</>],
      ['Thường gặp', <><M t="x \ge 0,\ y \ge 0" /> vì số lượng không âm</>],
    ]} /> },
  ];
  return <Page id="10-4" part={part} parts={parts} lead="Nhiều điều kiện cùng lúc tạo thành một hệ, miền nghiệm của nó là một đa giác. Bạn sẽ ghép từng miền, trượt đường mức để thấy vì sao lãi lớn nhất luôn rơi vào một đỉnh." />;
}
