import { Sol } from '../../ui/Open';
import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { Plane } from '../../ui/Plane';
import { Out, Line, ineqTex, flip, lhs, type Ineq, type Sign } from '../../ui/Half';
import { num } from '../../lib/fmt';
import { Budget, DrawHP, HalfLab } from './lab';
import { Quiz15 } from './quiz';
import { BamMien } from '../l10-04/nhieu';
import { BoThem } from '../../ui/CauHoi';

function gen(): DrillQ {
  let a = rnd(-3, 3), b = rnd(-3, 3);
  if (a === 0 && b === 0) { a = 1; b = 1; }
  const c = rnd(-4, 4);
  const s: Sign = pickOne(['<', '<=', '>', '>=']);
  const q: Ineq = { a, b, c, s };
  const strictSwap: Sign = ({ '<': '<=', '<=': '<', '>': '>=', '>=': '>' } as const)[s];
  const diem: [number, number] = a ? [Math.round(((c - 0) / a) * 100) / 100, 0] : [0, Math.round((c / b) * 100) / 100], ngat = s === '<' || s === '>';
  const o: [string, React.ReactNode][] = [[ineqTex(q), null],
    [ineqTex({ ...q, s: flip(strictSwap) }), <>Ngược phía. Lấy một điểm trong phần không tô thay vào bất phương trình em chọn thì được kết quả sai.</>],
    [ineqTex({ ...q, s: strictSwap }), <>Đúng phía nhưng nhầm bờ. Bờ trong hình vẽ nét {ngat ? 'đứt nên không có dấu bằng' : 'liền nên phải có dấu bằng'}.</>],
    [ineqTex({ ...q, c: c === 0 ? 2 : -c }), <>Sai bờ. Đường trong hình đi qua <M t={`(${num(diem[0])};\\,${num(diem[1])})`} />, còn đường <M t={`${lhs(a, b)} = ${num(c === 0 ? 2 : -c)}`} /> thì không.</>]];
  const [pa, ans] = mix(o.filter((x, i) => o.findIndex(y => y[0] === x[0]) === i)), opts = pa.map(x => <M t={x[0]} />);
  return {
    q: <><p style={{ margin: '0 0 6px' }}>Phần không bị tô là miền nghiệm (nét đứt: không kể bờ, nét liền: kể cả bờ). Đó là miền nghiệm của bất phương trình nào?</p>
      <div style={{ maxWidth: 420 }}><Plane v={{ x0: -5, x1: 5, y0: -4, y1: 4 }} H={300}><Out q={q} /><Line a={a} b={b} c={c} dash={s === '<' || s === '>'} /></Plane></div></>,
    opts, ans, sai: pa.map(x => x[1]), why: <>Lấy một điểm trong phần không tô (ví dụ gốc O nếu nó không nằm trên bờ) thay vào để chọn dấu, rồi nhìn nét của bờ: <M t={ineqTex(q)} />.</>,
  };
}

export default function L10_03({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: đi chợ với 200 nghìn', el: <>
      <Budget />
      <Sol><Reveal q="Điều gì đang xảy ra?">
        <p>Mỗi cách mua là một cặp số <M t="(x;\,y)" />. Cách mua đủ tiền khi <M t="20x + 40y \le 200" />. Các cặp như vậy lấp đầy một <b>vùng</b> trên mặt phẳng, chứ không chỉ một điểm. Bài này học cách vẽ vùng đó.</p>
      </Reveal></Sol>
    </> },
    { id: 'khai-niem', t: 'Bất phương trình bậc nhất hai ẩn', el: <>
      <Box k="key" t="Định nghĩa">
        <p>Bất phương trình bậc nhất hai ẩn <M t="x, y" /> có một trong các dạng</p>
        <MB t="ax + by < c,\quad ax + by > c,\quad ax + by \le c,\quad ax + by \ge c," />
        <p>trong đó <M t="a, b, c" /> là các số thực cho trước, <M t="a" /> và <M t="b" /> không đồng thời bằng 0. Cặp số <M t="(x_0;\,y_0)" /> làm bất đẳng thức đúng là một <b>nghiệm</b>.</p>
      </Box>
      <Judge items={[
        ['\\(3x - y \\ge 2\\) là bất phương trình bậc nhất hai ẩn.', true, 'Có dạng \\(ax + by \\ge c\\) với \\(a = 3,\\ b = -1\\).'],
        ['\\(x^2 + y \\le 1\\) là bất phương trình bậc nhất hai ẩn.', false, 'Có \\(x^2\\) nên không bậc nhất.'],
        ['\\((1;\\,1)\\) là nghiệm của \\(2x + 3y < 5\\).', false, '\\(2 + 3 = 5\\), không nhỏ hơn 5.'],
        ['Bất phương trình bậc nhất hai ẩn thường có vô số nghiệm.', true, 'Tập nghiệm là cả một nửa mặt phẳng.'],
      ]} />
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: biểu diễn miền nghiệm', el: <>
      <Box k="key" t="Định lí">
        <p>Đường thẳng <M t="d: ax + by = c" /> chia mặt phẳng thành hai nửa. Một nửa (không kể <M t="d" />) gồm các điểm thỏa <M t="ax + by < c" />, nửa kia gồm các điểm thỏa <M t="ax + by > c" />.</p>
      </Box>
      <p>Chọn một bất phương trình, bấm <b>Bước tiếp</b> để đi qua ba bước vẽ.</p>
      <DrawHP />
      <Reveal q="Vì sao chỉ cần thử một điểm?">
        <p>Mọi điểm cùng một phía của <M t="d" /> cho cùng một dấu của <M t="ax + by - c" />. Vì vậy một điểm thử đúng thì cả nửa mặt phẳng chứa nó đúng. Gốc <M t="O" /> tính nhanh nhất, chỉ đổi điểm khác khi <M t="O" /> nằm trên <M t="d" />.</p>
      </Reveal>
    </> },
    { id: 'quan-sat', t: 'Quan sát: hệ số, dấu và điểm thử', el: <>
      <p>Đổi dấu, kéo các hệ số và kéo điểm <b>M</b>. Phần xám là phần bị loại.</p>
      <ol className="todo"><li>Giữ nguyên <M t="a, b, c" />, đổi <M t="\le" /> thành <M t="\ge" />.</li><li>Đổi <M t="\le" /> thành <M t="<" />, nhìn bờ.</li><li>Đặt <M t="b = 0" />, rồi <M t="a = 0" />.</li><li>Kéo M lên đúng bờ khi dấu là <M t="<" />.</li></ol>
      <HalfLab />
      <Reveal q="Bạn thấy gì?">
        <ul>
          <li>Đổi chiều bất đẳng thức thì phần tô đổi sang nửa bên kia.</li>
          <li>Dấu ngặt (<M t="<, >" />) vẽ bờ nét đứt, điểm trên bờ không thuộc miền nghiệm.</li>
          <li><M t="b = 0" />: bờ thẳng đứng <M t="x = \frac{c}{a}" />. <M t="a = 0" />: bờ nằm ngang <M t="y = \frac{c}{b}" />.</li>
          <li>Thay <M t="c" /> chỉ làm bờ trượt song song, phương của bờ không đổi.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm', el: <>
      <Box k="note" t="Biểu diễn miền nghiệm của ax + by ≤ c">
        <ol className="tight"><li>Vẽ <M t="d: ax + by = c" /> (nét liền nếu có dấu bằng, nét đứt nếu dấu ngặt).</li><li>Lấy điểm <M t="M_0(x_0;\,y_0) \notin d" />, tính <M t="ax_0 + by_0" /> rồi so với <M t="c" />.</li><li>Nếu đúng, nửa mặt phẳng chứa <M t="M_0" /> là miền nghiệm. Nếu sai, miền nghiệm là nửa kia.</li><li>Tô phần bị loại, để trống miền nghiệm.</li></ol>
      </Box>
      <Box k="warn" t="Lỗi hay gặp">
        <p>Quên đổi điểm thử khi bờ đi qua gốc tọa độ, ví dụ <M t="x - 2y \le 0" />. Khi đó dùng <M t="(1;\,0)" /> hoặc <M t="(0;\,1)" />.</p>
      </Box>
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Biểu diễn miền nghiệm của <M t="2x - y \le 2" />.</p>
        <Reveal q="Xem lời giải">
          <p>Vẽ <M t="d: 2x - y = 2" /> qua <M t="(1;\,0)" /> và <M t="(0;\,-2)" />, nét liền. Thử <M t="O" />: <M t="0 \le 2" /> đúng. Miền nghiệm là nửa mặt phẳng bờ <M t="d" /> chứa <M t="O" />, kể cả bờ.</p>
          <div style={{ maxWidth: 420 }}><Plane v={{ x0: -4, x1: 5, y0: -4, y1: 4 }} H={300}><Out q={{ a: 2, b: -1, c: 2, s: '<=' }} /><Line a={2} b={-1} c={2} label="d" /></Plane></div>
        </Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Một xưởng may áo và quần. May một áo mất 2 giờ, một quần mất 3 giờ. Mỗi tuần xưởng có tối đa 120 giờ công. Viết bất phương trình và chỉ ra hai phương án sản xuất được.</p>
        <Reveal q="Xem lời giải">
          <p>Gọi <M t="x, y" /> là số áo, số quần (<M t="x, y \ge 0" />): <M t="2x + 3y \le 120" />.</p>
          <p>Ví dụ <M t="(30;\,20)" />: <M t="60 + 60 = 120" /> đúng. <M t="(45;\,10)" />: <M t="90 + 30 = 120" /> đúng.</p>
        </Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: chế độ ăn', el: <>
      <p>Một bữa ăn dùng <M t="x" /> lạng thịt (mỗi lạng 20 g đạm) và <M t="y" /> lạng đậu phụ (mỗi lạng 10 g đạm). Cần ít nhất 60 g đạm.</p>
      <Judge items={[
        ['Điều kiện là \\(20x + 10y \\ge 60\\), tức \\(2x + y \\ge 6\\).', true, 'Lượng đạm \\(20x + 10y\\) phải không nhỏ hơn 60.'],
        ['Ăn 2 lạng thịt và 1 lạng đậu là đủ đạm.', false, '\\(2\\cdot 2 + 1 = 5 < 6\\).'],
        ['Ăn 6 lạng đậu, không ăn thịt là đủ đạm.', true, '\\(2\\cdot 0 + 6 = 6 \\ge 6\\).'],
        ['Gốc O thuộc miền nghiệm của \\(2x + y \\ge 6\\).', false, '\\(0 \\ge 6\\) sai, đúng như thực tế: không ăn gì thì không đủ đạm.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập: đọc miền nghiệm từ hình', el: <>
      <p>Mỗi câu là một hình mới do máy vẽ. Chọn bất phương trình đúng.</p>
      <Drill gen={gen} />
    </> },
    { id: 'nhieu-bo', t: 'Nhiều đường thẳng trên cùng một hình', el: <>
      <p>Trong đề, hình thường có nhiều đường thẳng cùng lúc. Mỗi đường chia mặt phẳng làm hai phía, em xét lần lượt từng đường rồi lấy phần chung.</p>
      <BamMien hai />
      <BoThem id="10-3" />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-2" next="10-4" items={[
      ['Dạng', <><M t="ax + by \le c" /> (hoặc <M t="<, >, \ge" />), <M t="a, b" /> không cùng bằng 0</>],
      ['Nghiệm', <>cặp số <M t="(x_0;\,y_0)" /> làm bất đẳng thức đúng</>],
      ['Miền nghiệm', <>một nửa mặt phẳng bờ <M t="ax + by = c" /></>],
      ['Bờ', <>nét liền khi có dấu bằng, nét đứt khi dấu ngặt</>],
      ['Điểm thử', <>thường là <M t="O(0;\,0)" />, đổi điểm khác khi O nằm trên bờ</>],
      ['Quy ước tô', <>tô phần bị loại, miền nghiệm là phần để trống</>],
    ]} /> },
  ];
  return <Page id="10-3" part={part} parts={parts} lead="Một bất phương trình hai ẩn có cả một vùng nghiệm. Bạn sẽ kéo điểm, đổi dấu, đổi hệ số để thấy vùng đó hiện ra, rồi dùng nó cho bài toán đi chợ, sản xuất và ăn uống." />;
}
