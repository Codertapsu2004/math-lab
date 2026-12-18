import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { Gardener, ConicLab } from './lab';
import { Quiz15 } from './quiz';

const ELL: [number, number, number][] = [[5, 3, 4], [5, 4, 3], [10, 6, 8], [10, 8, 6], [13, 5, 12], [13, 12, 5], [17, 8, 15]];
const HYP: [number, number, number][] = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17]];
function gen(): DrillQ {
  const k = rnd(0, 4);
  if (k === 0) {
    const [a, b, c] = pickOne(ELL);
    return { q: <>Elip <M t={`\\dfrac{x^2}{${a * a}} + \\dfrac{y^2}{${b * b}} = 1`} /> có tiêu cự <M t="2c" /> bằng bao nhiêu?</>, ans: 2 * c, tol: 1e-9, why: <><M t={`c^2 = a^2 - b^2 = ${a * a} - ${b * b} = ${c * c}`} />, <M t={`c = ${c}`} />, tiêu cự <M t={`2c = ${2 * c}`} />.</> };
  }
  if (k === 1) {
    const [a, b, c] = pickOne(ELL);
    return { q: <>Elip có độ dài trục lớn bằng <M t={`${2 * a}`} /> và tiêu cự bằng <M t={`${2 * c}`} />. Phương trình chính tắc là <M t={`\\dfrac{x^2}{${a * a}} + \\dfrac{y^2}{b^2} = 1`} />. Tìm <M t="b^2" />.</>, ans: b * b, tol: 1e-9, why: <><M t={`a = ${a},\\ c = ${c},\\ b^2 = a^2 - c^2 = ${b * b}`} />.</> };
  }
  if (k === 2) {
    const [a, b, c] = pickOne(HYP);
    return { q: <>Hypebol <M t={`\\dfrac{x^2}{${a * a}} - \\dfrac{y^2}{${b * b}} = 1`} /> có tiêu cự <M t="2c" /> bằng bao nhiêu?</>, ans: 2 * c, tol: 1e-9, why: <>Với hypebol <M t={`c^2 = a^2 + b^2 = ${a * a} + ${b * b} = ${c * c}`} />, nên <M t={`2c = ${2 * c}`} />.</> };
  }
  if (k === 3) {
    const q = rnd(1, 12) * 2, p = q / 2;
    return { q: <>Parabol <M t={`y^2 = ${q}x`} /> có tiêu điểm <M t="F(x_F;\,0)" />. Tìm <M t="x_F" />.</>, ans: p / 2, tol: 1e-9, why: <><M t={`2p = ${q}`} /> nên <M t={`p = ${p}`} />, tiêu điểm <M t={`F\\left(\\tfrac p2;\\,0\\right) = (${String(p / 2).replace('.', '{,}')};\\,0)`} />.</> };
  }
  const items: [string, string][] = [['\\dfrac{x^2}{9} + \\dfrac{y^2}{4} = 1', 'Elip'], ['\\dfrac{x^2}{9} - \\dfrac{y^2}{4} = 1', 'Hypebol'], ['y^2 = 6x', 'Parabol'], ['x^2 + y^2 = 9', 'Đường tròn']];
  const [eq, right] = pickOne(items);
  const [opts, ans] = mix([right, ...['Elip', 'Hypebol', 'Parabol', 'Đường tròn'].filter(x => x !== right)]);
  return { q: <>Phương trình <M t={eq} /> là phương trình chính tắc của đường nào?</>, opts, ans, why: <>Dấu cộng giữa hai phân số: elip; dấu trừ: hypebol; chỉ một bình phương: parabol; hai hệ số bằng nhau: đường tròn.</> };
}

export default function L10_22({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: vẽ vườn hoa bằng sợi dây', el: <Gardener /> },
    { id: 'khai-niem', t: 'Elip, hypebol, parabol', el: <>
      <Box k="key" t="Elip">
        <p>Cho hai điểm <M t="F_1, F_2" /> với <M t="F_1F_2 = 2c" /> và số <M t="a > c > 0" />. Elip là tập hợp các điểm <M t="M" /> sao cho <M t="MF_1 + MF_2 = 2a" />.</p>
        <MB t="\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1\quad(a > b > 0),\qquad b^2 = a^2 - c^2." />
      </Box>
      <Box k="key" t="Hypebol">
        <p>Với <M t="0 < a < c" />, hypebol là tập hợp các điểm <M t="M" /> sao cho <M t="|MF_1 - MF_2| = 2a" />.</p>
        <MB t="\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1\quad(a, b > 0),\qquad b^2 = c^2 - a^2." />
      </Box>
      <Box k="key" t="Parabol">
        <p>Cho điểm <M t="F" /> và đường thẳng <M t="\Delta" /> không đi qua <M t="F" />. Parabol là tập hợp các điểm <M t="M" /> cách đều <M t="F" /> và <M t="\Delta" />.</p>
        <MB t="y^2 = 2px\quad(p > 0),\qquad F\left(\tfrac p2;\,0\right),\quad \Delta: x = -\tfrac p2." />
      </Box>
      <p>Trong cả ba trường hợp, tiêu điểm nằm trên trục <M t="Ox" />.</p>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: ba đường trong một hình', el: <>
      <ol className="todo"><li>Chọn Elip, đổi <M t="a, b" />, trượt điểm <M t="M" /> và đọc tổng <M t="MF_1 + MF_2" />.</li><li>Chuyển sang Hypebol: lần này hiệu nào không đổi?</li><li>Chuyển sang Parabol: so <M t="MF" /> với khoảng cách từ <M t="M" /> tới đường chuẩn.</li></ol>
      <ConicLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: so sánh ba đường', el: <>
      <p>Thử đẩy <M t="b" /> của elip gần bằng <M t="a" />, rồi kéo <M t="b" /> nhỏ hẳn so với <M t="a" />.</p>
      <Reveal q="Kết luận">
        <ul>
          <li>Elip: <M t="b" /> càng gần <M t="a" /> thì <M t="c" /> càng nhỏ, hai tiêu điểm sát nhau và elip càng tròn. Khi <M t="a = b" /> ta được đường tròn.</li>
          <li>Hypebol có hai nhánh rời nhau và hai tiệm cận <M t="y = \pm\tfrac ba x" />.</li>
          <li>Parabol chỉ có một tiêu điểm và một đường chuẩn; <M t="p" /> càng lớn, parabol càng mở rộng.</li>
          <li>Cách nhớ dấu: elip <M t="c^2 = a^2 - b^2" /> (c nhỏ nhất), hypebol <M t="c^2 = a^2 + b^2" /> (c lớn nhất).</li>
        </ul>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Đọc các yếu tố từ phương trình"><p>Đưa về dạng chính tắc, đọc <M t="a^2, b^2" /> (hoặc <M t="2p" />), tính <M t="c" /> theo đúng công thức của từng đường.</p></Box>
      <Box k="note" t="Viết phương trình chính tắc"><p>Dịch dữ kiện: trục lớn <M t="= 2a" />, trục nhỏ <M t="= 2b" />, tiêu cự <M t="= 2c" />. Nếu biết một điểm thuộc đường, thay tọa độ vào phương trình để được thêm một phương trình.</p></Box>
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Tìm tiêu điểm và độ dài các trục của elip <M t="\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1" />.</p>
        <Reveal q="Xem lời giải"><p><M t="a = 5,\ b = 3,\ c = 4" />. Tiêu điểm <M t="F_1(-4;\,0),\ F_2(4;\,0)" />, trục lớn 10, trục nhỏ 6.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Viết phương trình chính tắc của hypebol có <M t="a = 3" /> và một tiêu điểm <M t="F_2(5;\,0)" />.</p>
        <Reveal q="Xem lời giải"><p><M t="b^2 = c^2 - a^2 = 16" />, nên <M t="\dfrac{x^2}{9} - \dfrac{y^2}{16} = 1" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Viết phương trình parabol có tiêu điểm <M t="F(3;\,0)" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\tfrac p2 = 3" /> nên <M t="p = 6" />, phương trình <M t="y^2 = 12x" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: quỹ đạo, chảo ăng-ten, định vị', el: <>
      <p>Các hành tinh chuyển động theo quỹ đạo elip với Mặt Trời ở một tiêu điểm. Chảo ăng-ten và đèn pha ô tô có mặt cắt parabol: tia song song với trục phản xạ về đúng tiêu điểm. Hệ định vị dùng hiệu thời gian tín hiệu tới hai trạm, tức hiệu khoảng cách không đổi, nên vị trí nằm trên một nhánh hypebol.</p>
      <Judge items={[
        ['Elip \\(\\tfrac{x^2}{16} + \\tfrac{y^2}{16} = 1\\) thực chất là đường tròn.', true, 'Khi \\(a = b\\), elip trở thành đường tròn bán kính 4.'],
        ['Với hypebol, \\(c^2 = a^2 - b^2\\).', false, 'Hypebol có \\(c^2 = a^2 + b^2\\).'],
        ['Parabol \\(y^2 = 8x\\) có đường chuẩn \\(x = -2\\).', true, '\\(p = 4\\), \\(-\\tfrac p2 = -2\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Năm dạng: tiêu cự elip, tìm <M t="b^2" />, tiêu cự hypebol, tiêu điểm parabol, nhận dạng đường.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-21" next="10-23" items={[
      ['Elip', <><M t="MF_1 + MF_2 = 2a" />, <M t="b^2 = a^2 - c^2" /></>],
      ['Hypebol', <><M t="|MF_1 - MF_2| = 2a" />, <M t="b^2 = c^2 - a^2" /></>],
      ['Parabol', <><M t="MF = d(M, \Delta)" />, <M t="y^2 = 2px" /></>],
      ['Tiêu điểm', <><M t="(\pm c;\,0)" /> hoặc <M t="\left(\tfrac p2;\,0\right)" /></>],
      ['Tiệm cận hypebol', <M t="y = \pm\tfrac ba x" />],
    ]} /> },
  ];
  return <Page id="10-22" part={part} parts={parts} lead="Một sợi dây và hai cái cọc đủ để vẽ elip. Đổi tổng thành hiệu bạn được hypebol, đổi một cọc thành một đường thẳng bạn được parabol." />;
}
