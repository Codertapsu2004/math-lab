import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { Sorter, TruthLab, QuantLab } from './lab';
import { Quiz15 } from './quiz';
import { terms } from '../../lib/fmt';

const YN = [<>Đúng</>, <>Sai</>];
function gen(): DrillQ {
  const k = rnd(0, 2);
  if (k === 0) {
    const n = rnd(2, 60), sq = Number.isInteger(Math.sqrt(n));
    return { q: <>Mệnh đề <M t={`\\exists x \\in \\mathbb{N},\\ x^2 = ${n}`} /> đúng hay sai?</>, opts: YN, ans: sq ? 0 : 1, why: <>{sq ? <>Có <M t={`x = ${Math.sqrt(n)}`} />.</> : <>{n} không là số chính phương nên không có số tự nhiên nào thỏa mãn.</>}</> };
  }
  if (k === 1) {
    const b = rnd(-4, 4), c = rnd(-2, 6), d = b * b - 4 * c;
    const f = terms([[1, 'x^2'], [b, 'x'], [c, '']]);
    return { q: <>Mệnh đề <M t={`\\forall x \\in \\mathbb{R},\\ ${f} > 0`} /> đúng hay sai?</>, opts: YN, ans: d < 0 ? 0 : 1, why: <><M t={`\\Delta = ${b * b} - ${4 * c < 0 ? `(${4 * c})` : 4 * c} = ${d}`} />. {d < 0 ? 'Δ < 0 và a = 1 > 0 nên tam thức luôn dương.' : 'Δ ≥ 0 nên có x làm tam thức không dương, đó là phản ví dụ.'}</> };
  }
  const T: [string, string, string, string][] = [
    ['\\forall x \\in \\mathbb{R},\\ x^2 \\ge 0', '\\exists x \\in \\mathbb{R},\\ x^2 < 0', '\\forall x \\in \\mathbb{R},\\ x^2 < 0', '\\exists x \\in \\mathbb{R},\\ x^2 \\le 0'],
    ['\\exists n \\in \\mathbb{N},\\ n^2 = 2n', '\\forall n \\in \\mathbb{N},\\ n^2 \\ne 2n', '\\exists n \\in \\mathbb{N},\\ n^2 \\ne 2n', '\\forall n \\in \\mathbb{N},\\ n^2 = 2n'],
    ['\\forall x \\in \\mathbb{R},\\ x^2 + x + 1 > 0', '\\exists x \\in \\mathbb{R},\\ x^2 + x + 1 \\le 0', '\\exists x \\in \\mathbb{R},\\ x^2 + x + 1 < 0', '\\forall x \\in \\mathbb{R},\\ x^2 + x + 1 \\le 0'],
    ['\\exists x \\in \\mathbb{Q},\\ 2x + 1 = 0', '\\forall x \\in \\mathbb{Q},\\ 2x + 1 \\ne 0', '\\exists x \\in \\mathbb{Q},\\ 2x + 1 \\ne 0', '\\forall x \\notin \\mathbb{Q},\\ 2x + 1 \\ne 0'],
    ['\\forall n \\in \\mathbb{N},\\ n^2 + 1 \\text{ không chia hết cho } 3', '\\exists n \\in \\mathbb{N},\\ n^2 + 1 \\text{ chia hết cho } 3', '\\forall n \\in \\mathbb{N},\\ n^2 + 1 \\text{ chia hết cho } 3', '\\exists n \\in \\mathbb{N},\\ n^2 + 1 \\text{ không chia hết cho } 3'],
  ];
  const [s, ...o] = pickOne(T);
  const [opts, ans] = mix(o.map(t => <M t={t} />));
  return { q: <>Phủ định của mệnh đề <M t={s} /> là</>, opts, ans, why: <>Đổi <M t="\forall" /> thành <M t="\exists" /> (hoặc ngược lại) và phủ định phần tính chất phía sau.</> };
}

export default function L10_01({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: câu nào là mệnh đề', el: <Sorter /> },
    { id: 'khai-niem', t: 'Mệnh đề và mệnh đề chứa biến', el: <>
      <Box k="key" t="Mệnh đề">
        <p>Mệnh đề là một câu khẳng định <b>đúng</b> hoặc <b>sai</b>. Một mệnh đề không thể vừa đúng vừa sai. Mệnh đề toán học là mệnh đề khẳng định một sự kiện trong toán học.</p>
      </Box>
      <p>Câu hỏi, câu cảm thán, câu cầu khiến không phải mệnh đề. Có những câu là mệnh đề nhưng ta chưa biết nó đúng hay sai, ví dụ "Có sự sống ngoài Trái Đất". Câu đó vẫn chỉ có thể đúng hoặc sai.</p>
      <Box k="key" t="Mệnh đề chứa biến">
        <p>Câu <M t="P(n)" />: "<M t="n" /> chia hết cho 5" chưa phải mệnh đề, vì đúng sai phụ thuộc <M t="n" />. Thay <M t="n" /> bằng một giá trị cụ thể ta được mệnh đề: <M t="P(10)" /> đúng, <M t="P(7)" /> sai. Câu như vậy gọi là <b>mệnh đề chứa biến</b>.</p>
      </Box>
      <Judge items={[
        ['"\\(x^2 - 1 = 0\\)" là mệnh đề.', false, 'Đúng sai còn phụ thuộc \\(x\\), đây là mệnh đề chứa biến.'],
        ['"Mọi số nguyên tố đều lẻ" là mệnh đề.', true, 'Là câu khẳng định có tính đúng sai, và nó sai vì \\(2\\) là số nguyên tố chẵn.'],
        ['Với \\(P(x)\\): "\\(x > 3\\)", mệnh đề \\(P(\\pi)\\) đúng.', true, '\\(\\pi \\approx 3{,}14 > 3\\).'],
        ['"Hãy mở sách trang 7." là mệnh đề sai.', false, 'Câu cầu khiến không phải mệnh đề.'],
      ]} />
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: phủ định, kéo theo, tương đương', el: <>
      <Box k="key" t="Ba phép toán trên mệnh đề">
        <ul className="tight">
          <li><b>Phủ định</b> của <M t="P" />, kí hiệu <M t="\overline{P}" />, đúng khi <M t="P" /> sai và sai khi <M t="P" /> đúng.</li>
          <li><b>Kéo theo</b> <M t="P \Rightarrow Q" /> ("nếu P thì Q") chỉ sai khi <M t="P" /> đúng và <M t="Q" /> sai. Mệnh đề <M t="Q \Rightarrow P" /> là <b>mệnh đề đảo</b> của nó.</li>
          <li><b>Tương đương</b> <M t="P \Leftrightarrow Q" /> ("P khi và chỉ khi Q") đúng khi <M t="P" /> và <M t="Q" /> cùng đúng hoặc cùng sai.</li>
        </ul>
      </Box>
      <p>Chọn một cặp mệnh đề, rồi bật tắt <b>P</b> và <b>Q</b>. Dòng tô vàng trong bảng là tình huống bạn đang chọn.</p>
      <ol className="todo"><li>Tìm dòng duy nhất làm <M t="P \Rightarrow Q" /> sai.</li><li>Tìm dòng mà <M t="P \Rightarrow Q" /> đúng nhưng <M t="Q \Rightarrow P" /> sai.</li><li>So cột <M t="P \Leftrightarrow Q" /> với hai cột kéo theo.</li></ol>
      <TruthLab />
      <Reveal q="Bạn thấy gì?">
        <ul>
          <li><M t="P \Rightarrow Q" /> chỉ sai ở dòng P đúng, Q sai. Khi P sai, mệnh đề kéo theo luôn đúng.</li>
          <li>Một mệnh đề đúng không kéo theo mệnh đề đảo của nó đúng.</li>
          <li><M t="P \Leftrightarrow Q" /> đúng khi và chỉ khi cả <M t="P \Rightarrow Q" /> và <M t="Q \Rightarrow P" /> đều đúng.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'quan-sat', t: 'Quan sát: với mọi và tồn tại', el: <>
      <Box k="key" t="Kí hiệu">
        <p><M t="\forall x \in X,\ P(x)" /> đọc là "với mọi <M t="x" /> thuộc <M t="X" />, <M t="P(x)" />". Nó đúng khi <M t="P(x)" /> đúng với <b>mọi</b> phần tử của <M t="X" />.</p>
        <p><M t="\exists x \in X,\ P(x)" /> đọc là "tồn tại <M t="x" /> thuộc <M t="X" />, <M t="P(x)" />". Nó đúng khi có <b>ít nhất một</b> phần tử làm <M t="P(x)" /> đúng.</p>
      </Box>
      <p>Trên tập nhỏ <M t="X" /> gồm các số nguyên từ <M t="-5" /> đến <M t="5" />, máy kiểm tra từng số. Chọn tính chất, đổi giữa <M t="\forall" /> và <M t="\exists" />, rồi bật <b>Lấy phủ định</b>.</p>
      <QuantLab />
      <Reveal q="Kết luận">
        <MB t="\overline{\forall x \in X,\ P(x)} \ \text{ là }\ \exists x \in X,\ \overline{P(x)};\qquad \overline{\exists x \in X,\ P(x)} \ \text{ là }\ \forall x \in X,\ \overline{P(x)}." />
        <p>Muốn bác bỏ một mệnh đề "với mọi", chỉ cần một phản ví dụ. Muốn chứng minh mệnh đề "tồn tại", chỉ cần một ví dụ.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Lập mệnh đề phủ định">
        <ol className="tight"><li>Đổi <M t="\forall" /> thành <M t="\exists" />, <M t="\exists" /> thành <M t="\forall" />.</li><li>Giữ nguyên tập hợp <M t="X" />.</li><li>Phủ định tính chất: <M t="=" /> thành <M t="\ne" />, <M t=">" /> thành <M t="\le" />, <M t="<" /> thành <M t="\ge" />, "chia hết" thành "không chia hết".</li></ol>
      </Box>
      <Box k="warn" t="Lỗi hay gặp">
        <p>Phủ định của <M t="x > 2" /> là <M t="x \le 2" />, không phải <M t="x < 2" />. Phủ định của "mọi học sinh đều giỏi" là "có học sinh không giỏi", không phải "mọi học sinh đều không giỏi".</p>
      </Box>
      <Stepper title={<>Lập phủ định và xét tính đúng sai của <M t="P" />: "<M t="\forall x \in \mathbb{R},\ x^2 - 2x + 2 > 0" />".</>} steps={[
        <>Đổi lượng từ: <M t="\forall" /> thành <M t="\exists" />.</>,
        <>Phủ định tính chất: <M t=">" /> thành <M t="\le" />. Được <M t="\overline{P}: \exists x \in \mathbb{R},\ x^2 - 2x + 2 \le 0" />.</>,
        <>Xét <M t="P" />: <M t="x^2 - 2x + 2 = (x - 1)^2 + 1 \ge 1 > 0" /> với mọi <M t="x" />.</>,
        <>Vậy <M t="P" /> đúng, nên <M t="\overline{P}" /> sai.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Cho <M t="P" />: "Tứ giác ABCD là hình chữ nhật", <M t="Q" />: "Tứ giác ABCD có hai đường chéo bằng nhau". Phát biểu <M t="P \Rightarrow Q" /> và <M t="Q \Rightarrow P" />, xét tính đúng sai.</p>
        <Reveal q="Xem lời giải">
          <p><M t="P \Rightarrow Q" />: "Nếu ABCD là hình chữ nhật thì hai đường chéo của nó bằng nhau". Đúng.</p>
          <p><M t="Q \Rightarrow P" />: "Nếu ABCD có hai đường chéo bằng nhau thì nó là hình chữ nhật". Sai, ví dụ hình thang cân.</p>
        </Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Xét tính đúng sai và lập phủ định của <M t="Q" />: "<M t="\exists n \in \mathbb{N},\ n^2 + 1 \ \vdots\ 4" />".</p>
        <Reveal q="Xem lời giải">
          <p>Nếu <M t="n" /> chẵn thì <M t="n^2 \ \vdots\ 4" />, nên <M t="n^2 + 1" /> chia 4 dư 1. Nếu <M t="n" /> lẻ thì <M t="n^2" /> chia 4 dư 1, nên <M t="n^2 + 1" /> chia 4 dư 2. Không có <M t="n" /> nào thỏa mãn, vậy <M t="Q" /> sai.</p>
          <p><M t="\overline{Q}: \forall n \in \mathbb{N},\ n^2 + 1" /> không chia hết cho 4. Mệnh đề này đúng.</p>
        </Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: điều kiện cần, điều kiện đủ', el: <>
      <Box k="key" t="Cách đọc định lí">
        <p>Với định lí <M t="P \Rightarrow Q" /> (đúng), ta nói <M t="P" /> là <b>điều kiện đủ</b> để có <M t="Q" />, và <M t="Q" /> là <b>điều kiện cần</b> để có <M t="P" />. Nếu cả <M t="Q \Rightarrow P" /> cũng đúng thì <M t="P" /> là <b>điều kiện cần và đủ</b> để có <M t="Q" />.</p>
      </Box>
      <p>Trong đời sống: "Có vé là điều kiện cần để vào rạp" nghĩa là không có vé thì chắc chắn không vào được, nhưng có vé chưa chắc đã vào (còn phải đúng giờ, đúng phòng). Thử phán đoán các câu sau:</p>
      <Judge items={[
        ['"Số tự nhiên chia hết cho 6" là điều kiện đủ để "nó chia hết cho 3".', true, 'Định lí \\(n \\ \\vdots\\ 6 \\Rightarrow n \\ \\vdots\\ 3\\) đúng.'],
        ['"Số tự nhiên chia hết cho 3" là điều kiện đủ để "nó chia hết cho 6".', false, 'Phản ví dụ \\(n = 9\\).'],
        ['"Tam giác có một góc bằng 60°" là điều kiện cần để "tam giác đều".', true, 'Tam giác đều thì mọi góc bằng 60°, nên có một góc 60° là điều cần có.'],
        ['"\\(x^2 = 4\\)" là điều kiện cần và đủ để "\\(x = 2\\)".', false, '\\(x = 2 \\Rightarrow x^2 = 4\\) đúng, nhưng đảo sai vì \\(x = -2\\) cũng có \\(x^2 = 4\\).'],
        ['"Tứ giác có bốn cạnh bằng nhau" là điều kiện cần và đủ để "tứ giác là hình thoi".', true, 'Đây chính là định nghĩa hình thoi, nên hai chiều đều đúng.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Câu hỏi do máy sinh ngẫu nhiên, bấm <b>Câu mới</b> để luyện tiếp bao lâu tùy bạn.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary next="10-2" items={[
      ['Mệnh đề', <>câu khẳng định đúng hoặc sai, không vừa đúng vừa sai</>],
      ['Phủ định', <><M t="\overline{P}" /> có giá trị ngược với <M t="P" /></>],
      ['Kéo theo', <><M t="P \Rightarrow Q" /> chỉ sai khi P đúng, Q sai</>],
      ['Tương đương', <><M t="P \Leftrightarrow Q" /> đúng khi P, Q cùng đúng hoặc cùng sai</>],
      ['Lượng từ', <><M t="\overline{\forall x, P(x)} = \exists x, \overline{P(x)}" /></>],
      ['Điều kiện', <>định lí <M t="P \Rightarrow Q" />: P đủ cho Q, Q cần cho P</>],
    ]} /> },
  ];
  return <Page id="10-1" part={part} parts={parts} lead="Toán học nói bằng những câu khẳng định đúng hoặc sai. Bài này giúp bạn nhận ra mệnh đề, lập phủ định, đọc đúng các câu nếu thì, khi và chỉ khi, và hai kí hiệu với mọi, tồn tại." />;
}
