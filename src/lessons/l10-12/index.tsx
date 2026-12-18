import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { Ruler, PiLab, RoundLab, unitFor, roundTo, rowName } from './lab';
import { Quiz15 } from './quiz';
import { num } from '../../lib/fmt';

const tx = (v: number, d = 6) => num(+v.toFixed(d), d).replace('−', '-').replace(',', '{,}');
function gen(): DrillQ {
  const k = rnd(0, 3);
  if (k === 0) {
    const dec = pickOne([1, 2, 3]), a = +(rnd(1000, 99999) / 10 ** (dec + 2)).toFixed(dec + 2), d = pickOne([3, 2, 4]) * 10 ** -(dec + 1);
    const u = unitFor(d), r = roundTo(a, u);
    return { q: <>Cho số gần đúng <M t={`a = ${tx(a, 6)}`} /> với độ chính xác <M t={`d = ${tx(d, 6)}`} />. Hãy quy tròn <M t="a" />.</>, ans: r, tol: 1e-9, why: <><M t={`d < ${tx(u, 6)}`} /> nên quy tròn đến {rowName(u)}: <M t={`a \\approx ${tx(r, 6)}`} />.</> };
  }
  if (k === 1) {
    const a = rnd(100000, 9999999), d = pickOne([30, 300, 3000, 50, 500]), u = unitFor(d), r = roundTo(a, u);
    return { q: <>Dân số một huyện ước tính <M t={`a = ${a}`} /> người với độ chính xác <M t={`d = ${d}`} />. Quy tròn <M t="a" /> (viết số, không cần dấu cách).</>, ans: r, tol: 0.5, why: <><M t={`d < ${u}`} /> nên quy tròn đến {rowName(u)}: <M t={`${r}`} />.</> };
  }
  if (k === 2) {
    const [a, d, unit] = pickOne<[number, number, string]>([[250, 0.5, 'm'], [12.5, 0.05, 'cm'], [80, 0.2, 'kg'], [400, 2, 'm'], [1.25, 0.01, 'kg'], [50, 0.1, 's'], [2000, 5, 'm']]);
    const p = d / a * 100;
    return { q: <>Một phép đo cho kết quả <M t={`${tx(a)} \\pm ${tx(d)}`} /> {unit}. Sai số tương đối không vượt quá bao nhiêu phần trăm?</>, ans: p, tol: 0.001, why: <><M t={`\\delta \\le \\frac{d}{|a|} = \\frac{${tx(d)}}{${tx(a)}} = ${tx(p, 4)}\\%`} />.</> };
  }
  const [x, dx, y, dy] = pickOne<[number, number, number, number]>([[152, 0.2, 15.2, 0.2], [1250, 1, 12.5, 0.1], [36, 0.5, 360, 1], [4.2, 0.01, 420, 2]]);
  const rx = dx / x, ry = dy / y, firstBetter = rx < ry;
  const [opts, ans] = mix([firstBetter ? 'Phép đo thứ nhất' : 'Phép đo thứ hai', firstBetter ? 'Phép đo thứ hai' : 'Phép đo thứ nhất', 'Hai phép đo chính xác như nhau', 'Không so sánh được vì khác đơn vị']);
  return { q: <>Phép đo thứ nhất: <M t={`${tx(x)} \\pm ${tx(dx)}`} />. Phép đo thứ hai: <M t={`${tx(y)} \\pm ${tx(dy)}`} />. Phép đo nào chính xác hơn?</>, opts, ans, why: <>So sai số tương đối: <M t={`\\tfrac{${tx(dx)}}{${tx(x)}} \\approx ${tx(rx * 100, 3)}\\%`} />, <M t={`\\tfrac{${tx(dy)}}{${tx(y)}} \\approx ${tx(ry * 100, 3)}\\%`} />. Sai số tương đối nhỏ hơn thì chính xác hơn.</> };
}

export default function L10_12({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: đo chiếc bút chì', el: <Ruler /> },
    { id: 'khai-niem', t: 'Số gần đúng, sai số tuyệt đối, độ chính xác', el: <>
      <p>Trong đo đạc và tính toán, ta thường chỉ có <b>số gần đúng</b> <M t="a" /> của một số đúng <M t="\bar a" /> mà ta không biết chính xác.</p>
      <Box k="key" t="Sai số tuyệt đối và độ chính xác">
        <MB t="\Delta_a = |\bar a - a|." />
        <p>Nếu biết <M t="\Delta_a \le d" /> thì <M t="d" /> gọi là <b>độ chính xác</b> của số gần đúng <M t="a" />. Khi đó <M t="a - d \le \bar a \le a + d" />, và ta viết gọn <M t="\bar a = a \pm d" />.</p>
      </Box>
      <Box k="key" t="Sai số tương đối">
        <MB t="\delta_a = \frac{\Delta_a}{|a|} \le \frac{d}{|a|}." />
        <p>Sai số tương đối thường viết dưới dạng phần trăm. Nó cho biết phép đo <b>tốt</b> đến đâu, kể cả khi hai phép đo có đơn vị hay độ lớn rất khác nhau.</p>
      </Box>
      <Box k="key" t="Quy tròn số gần đúng">
        <p>Quy tròn đến một hàng: chữ số ngay sau hàng đó từ 5 trở lên thì cộng 1 vào chữ số của hàng, nhỏ hơn 5 thì giữ nguyên; bỏ các chữ số sau (phần nguyên thì thay bằng 0).</p>
        <p>Cho số gần đúng <M t="a" /> với độ chính xác <M t="d" />: ta quy tròn <M t="a" /> đến <b>hàng thấp nhất mà <M t="d" /> nhỏ hơn một đơn vị của hàng đó</b>.</p>
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: quy tròn theo độ chính xác', el: <>
      <ol className="todo"><li>Chọn một số <M t="a" />.</li><li>Đổi độ chính xác <M t="d" />, xem hàng được quy tròn dịch sang trái hay phải.</li><li>Kiểm tra lại: kết quả có bao nhiêu chữ số sau dấu phẩy?</li></ol>
      <RoundLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: số π và sai số tương đối', el: <>
      <p>Chọn lần lượt từng giá trị gần đúng của <M t="\pi" />. Theo dõi sai số tuyệt đối và sai số tương đối.</p>
      <PiLab />
      <Reveal q="Kết luận">
        <ul>
          <li>Số chữ số đúng càng nhiều thì sai số càng nhỏ. Phân số <M t="\tfrac{355}{113}" /> chỉ dùng sáu chữ số mà sai số cỡ <M t="3\cdot 10^{-7}" />.</li>
          <li>Ta thường không biết <M t="\Delta_a" /> chính xác (vì không biết <M t="\bar a" />), mà chỉ biết một cận trên <M t="d" />.</li>
          <li><M t="d" /> càng nhỏ thì quy tròn càng giữ được nhiều chữ số.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Tìm độ chính xác"><p>Biết <M t="\bar a" /> nằm trong đoạn <M t="[\alpha;\,\beta]" /> thì lấy <M t="a = \tfrac{\alpha + \beta}{2}" />, <M t="d = \tfrac{\beta - \alpha}{2}" />.</p></Box>
      <Box k="note" t="Quy tròn khi biết độ chính xác"><p>Tìm đơn vị nhỏ nhất (1; 10; 100; hay 0,1; 0,01; …) còn lớn hơn <M t="d" />, rồi quy tròn đến hàng của đơn vị đó.</p></Box>
      <Box k="note" t="So sánh độ chính xác của hai phép đo"><p>So hai tỉ số <M t="\tfrac{d}{|a|}" />. Tỉ số nhỏ hơn thì phép đo chính xác hơn.</p></Box>
      <Stepper title={<>Quy tròn số <M t="a = 1{,}7320508" /> biết độ chính xác <M t="d = 0{,}003" />.</>} steps={[
        <>Đơn vị 0,001 không lớn hơn 0,003; đơn vị 0,01 thì lớn hơn.</>,
        <>Vậy quy tròn đến hàng phần trăm.</>,
        <>Chữ số hàng phần nghìn là 2, nhỏ hơn 5, nên <M t="a \approx 1{,}73" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Biết <M t="\sqrt5 = 2{,}2360679\ldots" />. Lấy <M t="a = 2{,}24" /> làm giá trị gần đúng. Hãy ước lượng sai số tuyệt đối và sai số tương đối.</p>
        <Reveal q="Xem lời giải"><p>Vì <M t="2{,}236 < \sqrt5 < 2{,}237" /> nên <M t="\Delta_a = |\sqrt5 - 2{,}24| < 2{,}24 - 2{,}236 = 0{,}004" />. Vậy <M t="d = 0{,}004" /> và <M t="\delta_a < \tfrac{0{,}004}{2{,}24} \approx 0{,}18\%" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Một mảnh vườn hình chữ nhật đo được chiều dài <M t="20 \pm 0{,}1" /> m, chiều rộng <M t="12 \pm 0{,}1" /> m. Diện tích thật nằm trong khoảng nào? Tính độ chính xác của số đo diện tích <M t="S = 240\ \text{m}^2" />.</p>
        <Reveal q="Xem lời giải"><p>Diện tích nhỏ nhất <M t="19{,}9\cdot 11{,}9 = 236{,}81" />, lớn nhất <M t="20{,}1\cdot 12{,}1 = 243{,}21" />. Vì <M t="240 - 236{,}81 = 3{,}19" /> và <M t="243{,}21 - 240 = 3{,}21" />, ta có <M t="\bar S = 240 \pm 3{,}21" /> m². Sai số của mỗi cạnh chỉ 0,1 m nhưng sai số diện tích lên tới khoảng 3 m².</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: đọc đúng các con số trong đời sống', el: <>
      <p>Cân điện tử ghi "độ chính xác 0,1 g", nhiệt kế y tế sai lệch <M t="\pm 0{,}1^\circ" />C, GPS điện thoại sai vài mét. Biết độ chính xác giúp bạn không tin vào những chữ số "vô nghĩa" do máy tính in ra.</p>
      <Judge items={[
        ['Cân ghi 52,4 kg với độ chính xác 0,1 kg thì khối lượng thật nằm trong đoạn [52,3; 52,5] kg.', true, '\\(52{,}4 \\pm 0{,}1\\).'],
        ['Đo chiều dài sân bóng 105 m ± 1 m kém chính xác hơn đo cây bút 15 cm ± 0,5 cm.', false, 'Sai số tương đối: \\(1/105 \\approx 0{,}95\\%\\) so với \\(0{,}5/15 \\approx 3{,}3\\%\\). Phép đo sân bóng chính xác hơn.'],
        ['Chia 10 cho 3 bằng máy tính được 3,333333333. Nếu số 10 chỉ đúng tới hàng đơn vị thì giữ hết các chữ số này là vô ích.', true, 'Kết quả không thể chính xác hơn dữ liệu ban đầu.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Bốn dạng: quy tròn số thập phân theo <M t="d" />, quy tròn số lớn, sai số tương đối, so sánh hai phép đo. Đáp số thập phân viết bằng dấu phẩy hoặc dấu chấm đều được.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-11" next="10-13" items={[
      ['Sai số tuyệt đối', <><M t="\Delta_a = |\bar a - a|" /></>],
      ['Độ chính xác', <><M t="\Delta_a \le d" />, viết <M t="\bar a = a \pm d" /></>],
      ['Sai số tương đối', <><M t="\delta_a = \tfrac{\Delta_a}{|a|} \le \tfrac{d}{|a|}" /></>],
      ['Quy tròn', <>chữ số sau từ 5 trở lên thì cộng 1</>],
      ['Quy tròn theo d', <>đến hàng thấp nhất có đơn vị lớn hơn <M t="d" /></>],
      ['So sánh phép đo', <>sai số tương đối nhỏ hơn thì tốt hơn</>],
    ]} /> },
  ];
  return <Page id="10-12" part={part} parts={parts} lead="Mọi phép đo đều sai một chút. Bài này dạy bạn nói rõ sai bao nhiêu, quy tròn cho đúng, và biết phép đo nào đáng tin hơn." />;
}
