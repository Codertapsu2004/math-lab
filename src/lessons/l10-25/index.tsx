import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, type DrillQ } from '../../ui/kit';
import { Square, PascalLab, ExpandLab } from './lab';
import { C } from '../l10-24/lab';
import { Quiz15 } from './quiz';

const nz = (a: number, b: number) => { let v = 0; while (v === 0) v = rnd(a, b); return v; };
const bin = (c: number) => `(x ${c < 0 ? '-' : '+'} ${Math.abs(c)})`;
function gen(): DrillQ {
  const k = rnd(0, 3), n = rnd(3, 5);
  if (k === 0) {
    const c = nz(-3, 3), e = rnd(0, n - 1), i = n - e, v = C(n, i) * c ** i;
    return { q: <>Tìm hệ số của <M t={e === 0 ? '\\text{số hạng không chứa } x' : e === 1 ? 'x' : `x^{${e}}`} /> trong khai triển <M t={`${bin(c)}^{${n}}`} />.</>, ans: v, tol: 1e-9, why: <>Số hạng chứa <M t={`x^{${e}}`} /> ứng với <M t={`k = ${i}`} />: <M t={`C_{${n}}^{${i}}\\cdot(${c})^{${i}} = ${C(n, i)}\\cdot ${c ** i < 0 ? `(${c ** i})` : c ** i} = ${v}`} />.</> };
  }
  if (k === 1) {
    const a = rnd(1, 3), c = nz(-2, 2);
    return { q: <>Tính tổng các hệ số trong khai triển <M t={`(${a === 1 ? '' : a}x ${c < 0 ? '-' : '+'} ${Math.abs(c)})^{${n}}`} />.</>, ans: (a + c) ** n, tol: 1e-9, why: <>Thay <M t="x = 1" />: <M t={`(${a} ${c < 0 ? '-' : '+'} ${Math.abs(c)})^{${n}} = ${(a + c) ** n}`} />.</> };
  }
  if (k === 2) {
    const i = rnd(0, n);
    return { q: <>Trong khai triển <M t={`(a + b)^{${n}}`} />, hệ số của <M t={`${n - i === 1 ? 'a' : `a^{${n - i}}`}${i === 1 ? 'b' : `b^{${i}}`}`} /> là</>, ans: C(n, i), tol: 1e-9, why: <><M t={`C_{${n}}^{${i}} = ${C(n, i)}`} />, cũng là số thứ {i + 1} ở hàng {n} của tam giác Pascal.</> };
  }
  const p = pickOne([[1.01, 5], [1.02, 4], [0.99, 5], [1.1, 4], [2.01, 3]] as const), base = Math.round(p[0]), d = +(p[0] - base).toFixed(2);
  const dd = `(${String(d).replace('.', '{,}')})`;
  const approx = base ** p[1] + C(p[1], 1) * base ** (p[1] - 1) * d + C(p[1], 2) * base ** (p[1] - 2) * d * d;
  return { q: <>Dùng ba số hạng đầu của khai triển <M t={`(${base} ${d < 0 ? '-' : '+'} ${String(Math.abs(d)).replace('.', '{,}')})^{${p[1]}}`} /> để tính gần đúng <M t={`${String(p[0]).replace('.', '{,}')}^{${p[1]}}`} /> (làm tròn đến hàng phần nghìn).</>, ans: Math.round(approx * 1000) / 1000, tol: 0.0011, why: <>Ba số hạng đầu: <M t={`${base}^{${p[1]}} + C_{${p[1]}}^1 ${base}^{${p[1] - 1}}${dd} + C_{${p[1]}}^2 ${base}^{${p[1] - 2}}${dd}^2 \\approx ${String(Math.round(approx * 1000) / 1000).replace('.', '{,}')}`} />.</> };
}

export default function L10_25({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: mảnh vườn hình vuông', el: <Square /> },
    { id: 'khai-niem', t: 'Công thức nhị thức Newton', el: <>
      <p>Khi nhân <M t="(a + b)(a + b)\cdots(a + b)" /> (n thừa số), mỗi số hạng được tạo bằng cách chọn <M t="a" /> hoặc <M t="b" /> từ mỗi thừa số. Số cách chọn đúng <M t="k" /> lần <M t="b" /> là <M t="C_n^k" />, nên:</p>
      <Box k="key" t="Nhị thức Newton">
        <MB t="(a + b)^n = C_n^0 a^n + C_n^1 a^{n-1}b + \cdots + C_n^k a^{n-k}b^k + \cdots + C_n^n b^n." />
        <p>Số hạng tổng quát (thứ <M t="k + 1" />): <M t="T_{k+1} = C_n^k\,a^{n-k}\,b^k" />. Khai triển có <M t="n + 1" /> số hạng.</p>
      </Box>
      <Box k="key" t="Hai trường hợp ghi nhớ (chương trình lớp 10)">
        <MB t="(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4" />
        <MB t="(a + b)^5 = a^5 + 5a^4b + 10a^3b^2 + 10a^2b^3 + 5ab^4 + b^5" />
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: tam giác Pascal', el: <>
      <ol className="todo"><li>Bấm vào hàng 4, rồi hàng 5, đọc khai triển hiện ra bên dưới.</li><li>Bấm vào một ô ở giữa và xem hai ô nối với nó ở hàng trên.</li><li>Xem dãy hệ số có tính chất đối xứng không.</li></ol>
      <PascalLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: khai triển có dấu và có hệ số', el: <>
      <p>Đổi <M t="n" /> và <M t="c" /> trong <M t="(x + c)^n" />.</p>
      <ExpandLab />
      <Reveal q="Kết luận">
        <ul>
          <li>Hệ số đối xứng: <M t="C_n^k = C_n^{n-k}" />.</li>
          <li>Với <M t="(a - b)^n" />, các số hạng đổi dấu xen kẽ vì <M t="(-b)^k" />.</li>
          <li>Tổng các hệ số của <M t="(a + b)^n" /> là <M t="2^n" /> (thay <M t="a = b = 1" />).</li>
        </ul>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách tìm một hệ số cụ thể', el: <>
      <Box k="note" t="Ba bước"><p>Viết số hạng tổng quát, gom lũy thừa của <M t="x" />, cho số mũ bằng số mũ cần tìm để tìm <M t="k" />, rồi thay vào hệ số. Nhớ đưa cả hệ số và dấu của số hạng thứ hai vào lũy thừa.</p></Box>
      <Stepper title={<>Tìm hệ số của <M t="x^3" /> trong khai triển <M t="(2x - 1)^5" />.</>} steps={[
        <><M t="T_{k+1} = C_5^k (2x)^{5-k}(-1)^k = C_5^k 2^{5-k}(-1)^k x^{5-k}" />.</>,
        <><M t="5 - k = 3 \Rightarrow k = 2" />.</>,
        <>Hệ số: <M t="C_5^2 \cdot 2^3 \cdot (-1)^2 = 10 \cdot 8 = 80" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Khai triển <M t="(x - 2)^4" />.</p>
        <Reveal q="Xem lời giải"><p><M t="x^4 - 8x^3 + 24x^2 - 32x + 16" /> (hệ số <M t="1, 4, 6, 4, 1" /> nhân với <M t="(-2)^k" />).</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Tính gần đúng <M t="1{,}02^5" /> bằng hai số hạng đầu.</p>
        <Reveal q="Xem lời giải"><p><M t="(1 + 0{,}02)^5 \approx 1 + 5\cdot 0{,}02 = 1{,}1" /> (giá trị đúng khoảng <M t="1{,}104" />).</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: lãi kép và ước lượng nhanh', el: <>
      <p>Gửi tiết kiệm lãi 1% mỗi tháng trong 5 tháng, số tiền nhân lên <M t="1{,}01^5" />. Hai số hạng đầu cho <M t="1 + 5\cdot 0{,}01 = 1{,}05" />: lãi gần 5%, phần lãi nhập gốc chỉ thêm rất ít. Ngân hàng và kĩ sư hay dùng cách ước lượng này.</p>
      <Judge items={[
        ['Khai triển \\((a + b)^5\\) có 5 số hạng.', false, 'Có \\(n + 1 = 6\\) số hạng.'],
        ['Tổng các hệ số của \\((x + 1)^5\\) bằng 32.', true, '\\(2^5 = 32\\).'],
        ['Hệ số của \\(a^2b^2\\) trong \\((a + b)^4\\) là 6.', true, '\\(C_4^2 = 6\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Bốn dạng: hệ số của một lũy thừa, tổng các hệ số, hệ số của <M t="a^ib^j" />, tính gần đúng.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-24" next="10-26" items={[
      ['Công thức', <M t="(a + b)^n = \sum C_n^k a^{n-k}b^k" />],
      ['Số hạng tổng quát', <M t="T_{k+1} = C_n^k a^{n-k}b^k" />],
      ['Số số hạng', <M t="n + 1" />],
      ['Hệ số bậc 4', <>1, 4, 6, 4, 1</>],
      ['Hệ số bậc 5', <>1, 5, 10, 10, 5, 1</>],
      ['Tổng hệ số', <>thay <M t="x = 1" /></>],
    ]} /> },
  ];
  return <Page id="10-25" part={part} parts={parts} lead="Bình phương của một tổng bạn đã thuộc. Lũy thừa bậc bốn, bậc năm cũng có công thức, và các hệ số nằm sẵn trong tam giác Pascal." />;
}
