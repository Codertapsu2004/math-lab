import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, mix, type DrillQ } from '../../ui/kit';
import { toIvs, ivTex } from '../../ui/NumLine';
import { IntervalLab, VennPaint, VennCount } from './lab';
import { Quiz15 } from './quiz';

const br = (c: boolean, l: boolean) => l ? (c ? '[' : '(') : (c ? ']' : ')');
function gen(): DrillQ {
  if (Math.random() < 0.35) {
    const n = rnd(30, 45), a = rnd(12, 25), b = rnd(10, 22), none = rnd(2, 6);
    const both = a + b - (n - none);
    if (both < 1 || both > Math.min(a, b)) return gen();
    return { q: <>Lớp có <M t={`${n}`} /> học sinh. Có <M t={`${a}`} /> bạn thích Toán, <M t={`${b}`} /> bạn thích Văn, <M t={`${none}`} /> bạn không thích môn nào trong hai môn. Có bao nhiêu bạn thích cả hai môn?</>, ans: both, why: <M t={`${a} + ${b} - (${n} - ${none}) = ${both}`} /> };
  }
  const a = rnd(-5, 1), b = a + rnd(2, 5), c = rnd(a, b - 1), d = c + rnd(2, 5);
  const ca = Math.random() < .5, cb = Math.random() < .5, cc = Math.random() < .5, cd = Math.random() < .5;
  const A = (x: number) => (x > a || (ca && x === a)) && (x < b || (cb && x === b));
  const B = (x: number) => (x > c || (cc && x === c)) && (x < d || (cd && x === d));
  const pts = [a, b, c, d];
  const op = rnd(0, 2);
  const f = [(x: number) => A(x) && B(x), (x: number) => A(x) || B(x), (x: number) => A(x) && !B(x)][op];
  const right = ivTex(toIvs(f, pts));
  const wrong = [(x: number) => A(x) && B(x), (x: number) => A(x) || B(x), (x: number) => A(x) && !B(x), (x: number) => B(x) && !A(x)].filter((_, i) => i !== op).map(g => ivTex(toIvs(g, pts)));
  const uniq = [...new Set([right, ...wrong])];
  if (uniq.length < 4) uniq.push(right.replace(/\[/, '(').replace(/\]$/, ')'));
  const o = [...new Set(uniq)].slice(0, 4);
  if (o.length < 3) return gen();
  const [opts, ans] = mix(o.map(t => <M t={t} />));
  const sym = ['A \\cap B', 'A \\cup B', 'A \\setminus B'][op];
  return { q: <>Cho <M t={`A = ${br(ca, true)}${a};\\,${b}${br(cb, false)}`} />, <M t={`B = ${br(cc, true)}${c};\\,${d}${br(cd, false)}`} />. Tìm <M t={sym} />.</>, opts, ans, why: <>Vẽ hai tập trên cùng một trục số rồi đọc phần cần tìm: <M t={`${sym} = ${right}`} />.</> };
}

export default function L10_02({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: chia nhóm bạn trong lớp', el: <>
      <p>Lớp bạn có người thích bóng đá, người thích cầu lông, có người thích cả hai. Muốn biết cả lớp có bao nhiêu người thích ít nhất một môn, cộng hai con số lại có đúng không? Kéo thử các thanh dưới đây.</p>
      <VennCount />
    </> },
    { id: 'khai-niem', t: 'Tập hợp, tập con, hai tập bằng nhau', el: <>
      <Box k="key" t="Tập hợp và phần tử">
        <p><M t="a \in A" />: <M t="a" /> là phần tử của <M t="A" />. <M t="a \notin A" />: <M t="a" /> không thuộc <M t="A" />. Tập không có phần tử nào là <b>tập rỗng</b> <M t="\varnothing" />.</p>
        <p>Hai cách viết tập hợp: <b>liệt kê</b> phần tử, ví dụ <M t="A = \{1;\,2;\,3\}" />, hoặc <b>chỉ ra tính chất đặc trưng</b>, ví dụ <M t="A = \{x \in \mathbb{N} \mid 1 \le x \le 3\}" />.</p>
      </Box>
      <Box k="key" t="Tập con">
        <p><M t="A \subset B" /> khi mọi phần tử của <M t="A" /> đều thuộc <M t="B" />. Hai tập bằng nhau <M t="A = B" /> khi <M t="A \subset B" /> và <M t="B \subset A" />.</p>
        <MB t="\mathbb{N}^* \subset \mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}" />
      </Box>
      <Judge items={[
        ['\\(\\varnothing \\subset A\\) với mọi tập \\(A\\).', true, 'Tập rỗng là tập con của mọi tập hợp.'],
        ['\\(\\{1\\} \\in \\{1;\\,2\\}\\).', false, '\\(\\{1\\}\\) là một tập, phải viết \\(\\{1\\} \\subset \\{1;\\,2\\}\\), còn \\(1 \\in \\{1;\\,2\\}\\).'],
        ['\\(\\{x \\in \\mathbb{Z} \\mid x^2 = 4\\} = \\{2\\}\\).', false, 'Còn \\(x = -2\\), tập đúng là \\(\\{-2;\\,2\\}\\).'],
        ['Tập \\(\\{a;\\,b\\}\\) có 4 tập con.', true, '\\(\\varnothing,\\ \\{a\\},\\ \\{b\\},\\ \\{a;\\,b\\}\\).'],
      ]} />
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: giao, hợp, hiệu, phần bù', el: <>
      <Box k="key" t="Định nghĩa">
        <ul className="tight">
          <li><M t="A \cap B = \{x \mid x \in A \text{ và } x \in B\}" /> (giao).</li>
          <li><M t="A \cup B = \{x \mid x \in A \text{ hoặc } x \in B\}" /> (hợp).</li>
          <li><M t="A \setminus B = \{x \mid x \in A \text{ và } x \notin B\}" /> (hiệu).</li>
          <li>Nếu <M t="A \subset U" /> thì <M t="C_U A = U \setminus A" /> (phần bù của <M t="A" /> trong <M t="U" />).</li>
        </ul>
      </Box>
      <p>Chọn từng phép toán ở hàng trên, tô đúng vùng trên biểu đồ Ven rồi bấm Kiểm tra.</p>
      <VennPaint />
      <Reveal q="Mẹo nhớ">
        <p>Giao là phần <b>chung</b>, hợp là <b>gộp tất cả</b>, hiệu <M t="A \setminus B" /> là <b>A bỏ đi phần dính B</b>, phần bù là <b>phần còn lại</b> trong tập lớn.</p>
      </Reveal>
    </> },
    { id: 'quan-sat', t: 'Quan sát: các tập con của R trên trục số', el: <>
      <Box k="key" t="Khoảng, đoạn, nửa khoảng">
        <p><M t="(a;\,b) = \{x \mid a < x < b\}" />, <M t="[a;\,b] = \{x \mid a \le x \le b\}" />, <M t="[a;\,b) = \{x \mid a \le x < b\}" />, <M t="(-\infty;\,a] = \{x \mid x \le a\}" />, <M t="(a;\,+\infty) = \{x \mid x > a\}" />.</p>
        <p>Trên trục số: chấm đặc là mút được lấy (dấu ngoặc vuông), chấm rỗng là mút bị bỏ (dấu ngoặc tròn). Phía vô cực luôn dùng ngoặc tròn.</p>
      </Box>
      <p>Kéo các mút và bật tắt dấu ngoặc của <b>A</b>, <b>B</b>. Chọn phép toán, hàng xanh lá <b>Kq</b> là kết quả. Các đường chấm dọc giúp bạn so vị trí mút.</p>
      <IntervalLab />
      <Reveal q="Bạn thấy gì?">
        <ul>
          <li>Giao: lấy phần mà cả hai hàng đều tô. Một mút thuộc giao khi nó thuộc cả hai tập.</li>
          <li>Hợp: lấy mọi chỗ có ít nhất một hàng tô. Một mút thuộc hợp khi nó thuộc ít nhất một tập.</li>
          <li>Hiệu <M t="A \setminus B" />: mút của <M t="B" /> mà <M t="B" /> lấy thì kết quả bỏ, và ngược lại.</li>
          <li>Khi hai tập rời nhau, giao là <M t="\varnothing" /> và hợp gồm hai khúc riêng.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm bài trên khoảng, đoạn', el: <>
      <Box k="note" t="Ba bước">
        <ol className="tight"><li>Vẽ các tập trên cùng một trục số, mỗi tập một hàng.</li><li>Đánh dấu các mút theo thứ tự trên trục.</li><li>Đọc kết quả, cẩn thận với từng mút: thuộc hay không thuộc.</li></ol>
      </Box>
      <Stepper title={<>Cho <M t="A = [-2;\,3)" />, <M t="B = (1;\,+\infty)" />. Tìm <M t="A \cap B" />, <M t="A \cup B" />, <M t="A \setminus B" />, <M t="C_{\mathbb{R}}B" />.</>} steps={[
        <>Thứ tự các mút trên trục: <M t="-2 < 1 < 3" />.</>,
        <>Phần chung bắt đầu sau 1 (B bỏ 1), kết thúc trước 3 (A bỏ 3): <M t="A \cap B = (1;\,3)" />.</>,
        <>Gộp lại từ <M t="-2" /> (lấy) tới vô cực: <M t="A \cup B = [-2;\,+\infty)" />.</>,
        <>Phần của A không thuộc B: từ <M t="-2" /> đến 1, lấy cả 1 vì <M t="1 \notin B" />: <M t="A \setminus B = [-2;\,1]" />.</>,
        <>Phần bù của B trong R: <M t="C_{\mathbb{R}}B = (-\infty;\,1]" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Cho <M t="A = \{x \in \mathbb{R} \mid x^2 - 3x + 2 = 0\}" />, <M t="B = \{x \in \mathbb{N} \mid x < 3\}" />. Tìm <M t="A \cap B" />, <M t="A \cup B" />, <M t="B \setminus A" />.</p>
        <Reveal q="Xem lời giải">
          <p><M t="x^2 - 3x + 2 = 0 \Leftrightarrow x = 1" /> hoặc <M t="x = 2" />, nên <M t="A = \{1;\,2\}" />. <M t="B = \{0;\,1;\,2\}" />.</p>
          <p><M t="A \cap B = \{1;\,2\}" />, <M t="A \cup B = \{0;\,1;\,2\}" />, <M t="B \setminus A = \{0\}" />. Để ý <M t="A \subset B" />.</p>
        </Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Tìm <M t="m" /> để <M t="[m;\,m + 2] \cap (1;\,4) = \varnothing" />.</p>
        <Reveal q="Xem lời giải">
          <p>Hai tập rời nhau khi đoạn nằm hẳn bên trái hoặc hẳn bên phải khoảng <M t="(1;\,4)" />.</p>
          <p>Bên trái: <M t="m + 2 \le 1 \Leftrightarrow m \le -1" /> (lấy dấu bằng vì 1 không thuộc khoảng). Bên phải: <M t="m \ge 4" />.</p>
          <p>Vậy <M t="m \le -1" /> hoặc <M t="m \ge 4" />.</p>
        </Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: đếm số phần tử', el: <>
      <Box k="key" t="Công thức đếm">
        <MB t="n(A \cup B) = n(A) + n(B) - n(A \cap B)" />
        <p>trong đó <M t="n(X)" /> là số phần tử của tập hữu hạn <M t="X" />.</p>
      </Box>
      <div className="card ex">
        <p><b>Bài toán.</b> Một câu lạc bộ có 35 bạn, mỗi bạn chơi ít nhất một trong hai môn cờ vua, cờ tướng. Có 20 bạn chơi cờ vua, 22 bạn chơi cờ tướng. Có bao nhiêu bạn chơi cả hai, bao nhiêu bạn chỉ chơi cờ tướng?</p>
        <Reveal q="Xem lời giải">
          <p><M t="n(V \cap T) = 20 + 22 - 35 = 7" />. Chỉ chơi cờ tướng: <M t="22 - 7 = 15" /> bạn.</p>
        </Reveal>
      </div>
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Hai dạng xen kẽ: phép toán trên khoảng và bài đếm. Bấm <b>Câu mới</b> để luyện tiếp.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-1" next="10-3" items={[
      ['Tập con', <><M t="A \subset B" />: mọi phần tử của A thuộc B</>],
      ['Giao', <><M t="A \cap B" />: thuộc cả hai</>],
      ['Hợp', <><M t="A \cup B" />: thuộc ít nhất một</>],
      ['Hiệu, phần bù', <><M t="A \setminus B" />: thuộc A, không thuộc B; <M t="C_U A = U \setminus A" /></>],
      ['Trục số', <>ngoặc vuông: lấy mút (chấm đặc); ngoặc tròn: bỏ mút (chấm rỗng)</>],
      ['Đếm', <><M t="n(A \cup B) = n(A) + n(B) - n(A \cap B)" /></>],
    ]} /> },
  ];
  return <Page id="10-2" part={part} parts={parts} lead="Tập hợp là ngôn ngữ chung của toán học. Bạn sẽ tô vùng trên biểu đồ Ven, kéo các khoảng trên trục số để thấy giao, hợp, hiệu, phần bù, rồi dùng chúng để đếm." />;
}
