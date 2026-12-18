import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { PenLab, MendLab, BisectLab } from './lab';
import { Quiz15 } from './quiz';

const sg = (b: number) => (b < 0 ? `- ${-b}` : `+ ${b}`);
const opt = (t: string) => <M t={t} />;

function gen(): DrillQ {
  const k = rnd(0, 4);
  if (k === 0) {
    const a = pickOne([-3, -2, -1, 1, 2, 3, 4, 5]);
    return { q: <>Cho <M t={`f(x) = \\dfrac{x^2 - ${a * a}}{x ${sg(-a)}}`} /> khi <M t={`x \\ne ${a}`} /> và <M t={`f(${a}) = m`} />. Tìm <M t="m" /> để <M t="f" /> liên tục tại <M t={`x = ${a}`} />.</>, ans: 2 * a,
      why: <><M t={`\\lim_{x \\to ${a}} f(x) = \\lim_{x \\to ${a}} (x ${sg(a)}) = ${2 * a}`} />, nên cần <M t={`m = ${2 * a}`} />.</> };
  }
  if (k === 1) {
    const p = rnd(-2, 2), b = rnd(-3, 3), c = pickOne([1, 2, 3, -1, -2]);
    const m = p * p + b - c * p;
    return { q: <>Tìm <M t="m" /> để hàm số <M t={`f(x) = \\begin{cases} x^2 ${b ? sg(b) : ''} & x \\le ${p}\\\\ ${c === 1 ? '' : c === -1 ? '-' : c}x + m & x > ${p}\\end{cases}`} /> liên tục trên <M t="\mathbb R" />.</>, ans: m,
      why: <>Chỉ cần liên tục tại <M t={`x = ${p}`} />: <M t={`f(${p}) = ${p * p + b}`} />, giới hạn phải bằng <M t={`${c * p} + m`} />. Cho bằng nhau: <M t={`m = ${m}`} />.</> };
  }
  if (k === 2) {
    const xs = [-2, -1, 0, 1, 2, 3];
    const vals = xs.map(() => pickOne([-4, -3, -2, -1, 1, 2, 3, 5]));
    let ch = 0; for (let i = 1; i < vals.length; i++) if (vals[i] * vals[i - 1] < 0) ch++;
    return { q: <>Hàm số <M t="f" /> liên tục trên <M t="\mathbb R" /> có <M t={xs.map((x, i) => `f(${x}) = ${vals[i]}`).join(',\\ ')} />. Theo các giá trị này, phương trình <M t="f(x) = 0" /> có ít nhất bao nhiêu nghiệm?</>, ans: ch,
      why: <>Đếm số lần đổi dấu giữa hai giá trị liền nhau: {ch} lần. Mỗi lần đổi dấu cho ít nhất một nghiệm trong khoảng đó.</> };
  }
  if (k === 3) {
    const v = pickOne([2, 2, 3, 1, 0]);
    const yes = v === 2;
    const [opts, ans] = mix(yes ? ['\\text{Có}', '\\text{Không}'] : ['\\text{Không}', '\\text{Có}']);
    return { q: <>Hàm số <M t={`f(x) = \\begin{cases} \\dfrac{x^2 - 1}{x - 1} & x \\ne 1\\\\ ${v} & x = 1\\end{cases}`} /> có liên tục tại <M t="x = 1" /> không?</>, opts: opts.map(opt), ans,
      why: <><M t="\lim_{x \to 1} f(x) = 2" />{yes ? <>, bằng <M t="f(1)" />, nên liên tục.</> : <>, khác <M t={`f(1) = ${v}`} />, nên gián đoạn.</>}</> };
  }
  const r = rnd(1, 3), s = r + rnd(1, 3), B = -(r + s), C = r * s;
  const ok = `(-\\infty;\\ ${r}),\\ (${r};\\ ${s}),\\ (${s};\\ +\\infty)`;
  const [opts, ans] = mix([ok, '\\mathbb R', `(${r};\\ ${s})`, `(-\\infty;\\ ${s})`]);
  return { q: <>Hàm số <M t={`f(x) = \\dfrac{x + 1}{x^2 ${sg(B)}x ${sg(C)}}`} /> liên tục trên các khoảng nào?</>, opts: opts.map(opt), ans,
    why: <>Phân thức liên tục trên từng khoảng của tập xác định. Mẫu bằng 0 khi <M t={`x = ${r}`} /> hoặc <M t={`x = ${s}`} />.</> };
}

export default function L11_17({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: vẽ không nhấc bút', el: <PenLab /> },
    { id: 'khai-niem', t: 'Hàm số liên tục', el: <>
      <Box k="key" t="Liên tục tại một điểm">
        <p>Cho <M t="f" /> xác định trên khoảng <M t="K" /> chứa <M t="x_0" />. Hàm số <M t="f" /> <b>liên tục tại <M t="x_0" /></b> nếu</p>
        <MB t="\lim_{x \to x_0} f(x) = f(x_0)." />
        <p>Ngược lại, <M t="f" /> <b>gián đoạn</b> tại <M t="x_0" />.</p>
      </Box>
      <Box k="key" t="Liên tục trên khoảng, đoạn">
        <p><M t="f" /> liên tục trên khoảng nếu liên tục tại mọi điểm của khoảng đó. <M t="f" /> liên tục trên <M t="[a;\ b]" /> nếu liên tục trên <M t="(a;\ b)" /> và <M t="\lim_{x \to a^+} f(x) = f(a)" />, <M t="\lim_{x \to b^-} f(x) = f(b)" />.</p>
      </Box>
      <Box k="key" t="Các hàm liên tục quen thuộc">
        <p>Đa thức, hàm phân thức, hàm căn thức, hàm lượng giác liên tục trên từng khoảng của tập xác định. Tổng, hiệu, tích, thương (mẫu khác 0) của hai hàm liên tục tại <M t="x_0" /> cũng liên tục tại <M t="x_0" />.</p>
      </Box>
      <Box k="key" t="Tính chất giá trị trung gian">
        <p>Nếu <M t="f" /> liên tục trên <M t="[a;\ b]" /> và <M t="f(a)\cdot f(b) < 0" /> thì phương trình <M t="f(x) = 0" /> có ít nhất một nghiệm trong <M t="(a;\ b)" />.</p>
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: vá chỗ đứt', el: <>
      <ol className="todo"><li>Ở thẻ "Vá lỗ thủng", kéo <M t="f(2)" /> tới khi điểm đặc lấp đúng lỗ.</li><li>Ở thẻ "Nối hai đoạn", kéo <M t="m" /> tới khi hai đầu đồ thị gặp nhau tại <M t="x = 1" />.</li><li>Viết lại điều kiện bằng giới hạn: giới hạn hai bên bằng giá trị tại điểm.</li></ol>
      <MendLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: chia đôi để tìm nghiệm', el: <>
      <BisectLab />
      <Reveal q="Kết luận">
        <p>Mỗi lần chia đôi, ta giữ lại nửa có hai đầu trái dấu, nên theo tính chất giá trị trung gian nghiệm vẫn nằm trong đó. Sau 10 lần, khoảng chỉ còn dài <M t="\tfrac{1}{1024}" />: nghiệm xấp xỉ <M t="0{,}682" />. Máy tính giải phương trình cũng dùng cách tương tự.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Xét tính liên tục tại x₀"><p>Tính <M t="f(x_0)" />, tính <M t="\lim_{x \to x_0} f(x)" /> (hàm cho nhiều công thức thì tính hai giới hạn một bên), rồi so sánh.</p></Box>
      <Box k="note" t="Tìm tham số"><p>Cho giới hạn bằng giá trị tại điểm nối, giải phương trình theo tham số.</p></Box>
      <Box k="note" t="Chứng minh phương trình có nghiệm"><p>Chọn hai số <M t="a" />, <M t="b" /> sao cho <M t="f(a)" />, <M t="f(b)" /> trái dấu, nêu rõ <M t="f" /> liên tục trên <M t="[a;\ b]" />.</p></Box>
      <Stepper title={<>Chứng minh <M t="x^3 - 3x + 1 = 0" /> có ba nghiệm phân biệt.</>} steps={[
        <><M t="f(x) = x^3 - 3x + 1" /> là đa thức nên liên tục trên <M t="\mathbb R" />.</>,
        <><M t="f(-2) = -1" />, <M t="f(0) = 1" />, <M t="f(1) = -1" />, <M t="f(2) = 3" />.</>,
        <>Đổi dấu trên <M t="(-2;\ 0)" />, <M t="(0;\ 1)" />, <M t="(1;\ 2)" />: mỗi khoảng có ít nhất một nghiệm.</>,
        <>Phương trình bậc ba có không quá ba nghiệm, nên có đúng ba nghiệm phân biệt.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Xét tính liên tục của <M t="f(x) = \begin{cases} \dfrac{x^2 - 9}{x - 3} & x \ne 3\\ 5 & x = 3\end{cases}" /> tại <M t="x = 3" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\lim_{x \to 3} f(x) = \lim_{x \to 3} (x + 3) = 6 \ne f(3) = 5" />. Hàm gián đoạn tại 3.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Tìm <M t="a" /> để <M t="f(x) = \begin{cases} 2x + a & x < 1\\ x^2 + 3 & x \ge 1\end{cases}" /> liên tục trên <M t="\mathbb R" />.</p>
        <Reveal q="Xem lời giải"><p>Trên mỗi khoảng, <M t="f" /> là đa thức nên liên tục. Tại 1: <M t="f(1) = 4" />, giới hạn trái bằng <M t="2 + a" />. Cần <M t="2 + a = 4" />, tức <M t="a = 2" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Chứng minh <M t="\cos x = x" /> có nghiệm.</p>
        <Reveal q="Xem lời giải"><p>Xét <M t="g(x) = \cos x - x" />, liên tục trên <M t="\mathbb R" />. <M t="g(0) = 1 > 0" />, <M t="g\left(\tfrac\pi2\right) = -\tfrac\pi2 < 0" />. Vậy có nghiệm trong <M t="\left(0;\ \tfrac\pi2\right)" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: lên núi và xuống núi', el: <>
      <p>Một người leo núi từ 6 giờ sáng tới 6 giờ chiều, hôm sau xuống núi theo đúng đường đó trong cùng khung giờ. Gọi <M t="d(t)" /> là hiệu độ cao giữa hôm lên và hôm xuống tại cùng giờ <M t="t" />. Lúc 6 giờ sáng <M t="d < 0" />, lúc 6 giờ chiều <M t="d > 0" />, và <M t="d" /> liên tục. Vậy có một thời điểm cả hai hôm người đó ở cùng một chỗ, dù đi nhanh hay chậm thế nào.</p>
      <Judge items={[
        ['Hàm \\(f(x) = \\tfrac{1}{x}\\) liên tục trên \\(\\mathbb R\\).', false, 'Không xác định tại 0; chỉ liên tục trên \\((-\\infty;\\ 0)\\) và \\((0;\\ +\\infty)\\).'],
        ['Mọi đa thức đều liên tục trên \\(\\mathbb R\\).', true, 'Đa thức xác định và liên tục tại mọi điểm.'],
        ['Nếu \\(f(a)f(b) > 0\\) thì \\(f(x) = 0\\) vô nghiệm trên \\((a;\\ b)\\).', false, 'Có thể có số chẵn nghiệm, ví dụ \\(x^2 - 1\\) trên \\((-2;\\ 2)\\).'],
        ['\\(\\sqrt x\\) liên tục trên \\([0;\\ +\\infty)\\).', true, 'Hàm căn liên tục trên tập xác định.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Năm dạng: vá lỗ thủng, nối hai đoạn, đếm số nghiệm tối thiểu, xét liên tục tại một điểm, khoảng liên tục của phân thức.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-16" next="11-18" items={[
      ['Liên tục tại x₀', <M t="\lim_{x \to x_0} f(x) = f(x_0)" />],
      ['Trên đoạn', <>liên tục trong khoảng và liên tục một bên ở hai đầu</>],
      ['Hàm sơ cấp', <>liên tục trên từng khoảng của tập xác định</>],
      ['Tìm tham số', <>cho giới hạn bằng giá trị tại điểm nối</>],
      ['Giá trị trung gian', <M t="f(a)f(b) < 0 \Rightarrow" />],
      ['Kết luận', <>có nghiệm trong <M t="(a;\ b)" /></>],
    ]} /> },
  ];
  return <Page id="11-17" part={part} parts={parts} lead="Đồ thị vẽ được một nét liền mà không nhấc bút: đó là hàm số liên tục. Từ ý đơn giản ấy ta chứng minh được phương trình có nghiệm mà không cần giải nó." />;
}
