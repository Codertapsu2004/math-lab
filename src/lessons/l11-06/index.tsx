import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, type DrillQ } from '../../ui/kit';
import { Seats, APLab, GaussLab } from './lab';
import { Quiz15 } from './quiz';

const sg = (v: number) => (v < 0 ? ` - ${-v}` : ` + ${v}`);
function gen(): DrillQ {
  const k = rnd(0, 5);
  const u1 = rnd(-8, 8), d = pickOne([-4, -3, -2, 2, 3, 4, 5]);
  if (k === 0) {
    const n = rnd(8, 30);
    return { q: <>Cấp số cộng có <M t={`u_1 = ${u1}`} />, <M t={`d = ${d}`} />. Tính <M t={`u_{${n}}`} />.</>, ans: u1 + (n - 1) * d, why: <><M t={`u_{${n}} = u_1 + ${n - 1}d = ${u1}${sg((n - 1) * d)} = ${u1 + (n - 1) * d}`} />.</> };
  }
  if (k === 1) {
    const n = rnd(8, 25);
    const S = n * (2 * u1 + (n - 1) * d) / 2;
    return { q: <>Cấp số cộng có <M t={`u_1 = ${u1}`} />, <M t={`d = ${d}`} />. Tính tổng <M t={`S_{${n}}`} /> của {n} số hạng đầu.</>, ans: S, why: <><M t={`S_{${n}} = \\dfrac{${n}\\,[2u_1 + ${n - 1}d]}{2} = \\dfrac{${n}\\,(${2 * u1}${sg((n - 1) * d)})}{2} = ${S}`} />.</> };
  }
  if (k === 2) {
    const a = rnd(2, 4), b = rnd(a + 3, a + 7);
    const ua = u1 + (a - 1) * d, ub = u1 + (b - 1) * d;
    return { q: <>Cấp số cộng có <M t={`u_{${a}} = ${ua}`} />, <M t={`u_{${b}} = ${ub}`} />. Tìm công sai <M t="d" />.</>, ans: d, why: <><M t={`u_{${b}} - u_{${a}} = ${b - a}d`} />, nên <M t={`d = \\dfrac{${ub}${sg(-ua)}}{${b - a}} = ${d}`} />.</> };
  }
  if (k === 3) {
    const a = rnd(-10, 10), c = a + 2 * rnd(-6, 6);
    return { q: <>Ba số <M t={`${a};\\ x;\\ ${c}`} /> theo thứ tự lập thành cấp số cộng. Tìm <M t="x" />.</>, ans: (a + c) / 2, why: <>Số hạng giữa là trung bình cộng hai số hạng kề bên: <M t={`x = \\dfrac{${a}${sg(c)}}{2} = ${(a + c) / 2}`} />.</> };
  }
  if (k === 4) {
    const dd = Math.abs(d), uu = Math.abs(u1) % 5 + 1, n = rnd(6, 20), last = uu + (n - 1) * dd;
    return { q: <>Số <M t={`${last}`} /> là số hạng thứ mấy của cấp số cộng <M t={`${uu};\\ ${uu + dd};\\ ${uu + 2 * dd};\\ \\ldots`} />?</>, ans: n, why: <><M t={`${uu} + (n - 1)\\cdot ${dd} = ${last} \\Rightarrow n - 1 = ${n - 1}`} />, nên <M t={`n = ${n}`} />.</> };
  }
  const n = rnd(10, 40);
  return { q: <>Tính tổng <M t={`1 + 2 + 3 + \\cdots + ${n}`} />.</>, ans: n * (n + 1) / 2, why: <><M t={`S = \\dfrac{${n}(1 + ${n})}{2} = ${n * (n + 1) / 2}`} />.</> };
}

export default function L11_06({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: đếm ghế trong khán phòng', el: <Seats /> },
    { id: 'khai-niem', t: 'Cấp số cộng', el: <>
      <p>Các hàng ghế ở trên tạo thành dãy <M t="6;\ 8;\ 10;\ 12;\ \ldots" />: mỗi số hạng bằng số hạng đứng trước cộng thêm cùng một số. Dãy như vậy gọi là cấp số cộng.</p>
      <Box k="key" t="Định nghĩa">
        <p>Dãy <M t="(u_n)" /> là <b>cấp số cộng</b> nếu <M t="u_{n+1} = u_n + d" /> với mọi <M t="n \ge 1" />, trong đó <M t="d" /> là một số không đổi gọi là <b>công sai</b>.</p>
      </Box>
      <Box k="key" t="Số hạng tổng quát">
        <MB t="u_n = u_1 + (n - 1)d\qquad (n \ge 2)." />
      </Box>
      <Box k="key" t="Tổng n số hạng đầu">
        <MB t="S_n = u_1 + u_2 + \cdots + u_n = \frac{n(u_1 + u_n)}{2} = \frac{n\,[2u_1 + (n - 1)d]}{2}." />
      </Box>
      <Box k="note" t="Tính chất ba số hạng liên tiếp"><p><M t="u_k = \dfrac{u_{k-1} + u_{k+1}}{2}" /> với <M t="k \ge 2" />: số hạng ở giữa là trung bình cộng của hai số hạng kề bên.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: mỗi bước cộng thêm d', el: <>
      <ol className="todo"><li>Chọn số hạng đầu <M t="u_1" /> và công sai <M t="d" />. Mỗi bậc thang có chiều ngang 1 (xanh lá) và chiều cao <M t="d" /> (xanh dương).</li><li>Kéo <M t="n" /> để xem <M t="u_n = u_1 + (n - 1)d" />: từ <M t="u_1" /> đi lên đúng <M t="n - 1" /> bậc.</li><li>Đổi dấu <M t="d" />: dãy chuyển từ tăng sang giảm, các điểm vẫn thẳng hàng.</li></ol>
      <APLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: ghép hai bản để tính tổng', el: <>
      <GaussLab />
      <Reveal q="Kết luận">
        <p>Viết tổng theo hai chiều rồi cộng từng cặp: <M t="u_1 + u_n = u_2 + u_{n-1} = \cdots" />, vì đi tới một bậc thì đi lùi một bậc. Có <M t="n" /> cặp như thế, nên <M t="2S_n = n(u_1 + u_n)" />.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Chứng minh một dãy là cấp số cộng"><p>Tính <M t="u_{n+1} - u_n" />. Nếu hiệu là hằng số thì dãy là cấp số cộng với công sai đó.</p></Box>
      <Box k="note" t="Tìm u₁ và d"><p>Đề cho hai điều kiện, viết mỗi điều kiện theo <M t="u_1" /> và <M t="d" />, giải hệ hai ẩn.</p></Box>
      <Stepper title={<>Tìm cấp số cộng biết <M t="u_3 + u_5 = 14" /> và <M t="S_{10} = 100" />.</>} steps={[
        <><M t="u_3 + u_5 = 2u_1 + 6d = 14" />, tức <M t="u_1 + 3d = 7" />.</>,
        <><M t="S_{10} = 5(2u_1 + 9d) = 100" />, tức <M t="2u_1 + 9d = 20" />.</>,
        <>Giải hệ: <M t="d = 2,\ u_1 = 1" />. Cấp số cộng là <M t="1;\ 3;\ 5;\ 7;\ \ldots" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Chứng minh dãy <M t="u_n = 5 - 3n" /> là cấp số cộng.</p>
        <Reveal q="Xem lời giải"><p><M t="u_{n+1} - u_n = 5 - 3(n + 1) - 5 + 3n = -3" />. Đây là cấp số cộng với <M t="u_1 = 2" />, <M t="d = -3" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Tính tổng các số lẻ từ 1 đến 99.</p>
        <Reveal q="Xem lời giải"><p>Cấp số cộng <M t="u_1 = 1,\ d = 2" />, <M t="u_n = 2n - 1 = 99 \Rightarrow n = 50" />. <M t="S_{50} = \dfrac{50(1 + 99)}{2} = 2500" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Ba góc của một tam giác lập thành cấp số cộng và góc nhỏ nhất bằng 30°. Tìm các góc.</p>
        <Reveal q="Xem lời giải"><p>Gọi các góc là <M t="30^\circ,\ 30^\circ + d,\ 30^\circ + 2d" />. Tổng <M t="90^\circ + 3d = 180^\circ" />, nên <M t="d = 30^\circ" />: các góc là 30°, 60°, 90°.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: lương tăng đều', el: <>
      <p>Một người nhận lương năm đầu 120 triệu đồng, mỗi năm sau tăng thêm 9 triệu. Lương năm thứ 10 là <M t="120 + 9\cdot 9 = 201" /> triệu, và tổng thu nhập 10 năm là <M t="\tfrac{10(120 + 201)}{2} = 1605" /> triệu đồng.</p>
      <Judge items={[
        ['Dãy \\(3;\\ 3;\\ 3;\\ \\ldots\\) là cấp số cộng.', true, 'Công sai \\(d = 0\\).'],
        ['Dãy \\(u_n = n^2\\) là cấp số cộng.', false, 'Hiệu \\(u_{n+1} - u_n = 2n + 1\\) thay đổi theo \\(n\\).'],
        ['Nếu \\(a;\\ b;\\ c\\) là cấp số cộng thì \\(a + c = 2b\\).', true, 'Số giữa là trung bình cộng.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Sáu dạng: tìm số hạng thứ n, tính tổng, tìm công sai, tìm số hạng giữa, tìm vị trí số hạng, tổng các số tự nhiên liên tiếp.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-5" next="11-7" items={[
      ['Định nghĩa', <M t="u_{n+1} = u_n + d" />],
      ['Số hạng tổng quát', <M t="u_n = u_1 + (n - 1)d" />],
      ['Ba số liên tiếp', <M t="u_{k-1} + u_{k+1} = 2u_k" />],
      ['Tổng', <M t="S_n = \tfrac{n(u_1 + u_n)}{2}" />],
      ['Tổng (dạng 2)', <M t="S_n = \tfrac{n[2u_1 + (n-1)d]}{2}" />],
      ['Nhận biết', <><M t="u_{n+1} - u_n" /> là hằng số</>],
    ]} /> },
  ];
  return <Page id="11-6" part={part} parts={parts} lead="Mỗi bước cộng thêm cùng một số: hàng ghế, bậc thang, lương tăng đều. Chỉ cần số hạng đầu và công sai là biết mọi số hạng, và tổng tính bằng mẹo ghép đôi của Gauss." />;
}
