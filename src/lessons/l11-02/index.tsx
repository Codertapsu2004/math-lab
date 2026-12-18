import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, type DrillQ } from '../../ui/kit';
import { opts4 } from '../../ui/Trig';
import { gcd } from '../../ui/Line';
import { Guess, AddLab, IdLab } from './lab';
import { Quiz15 } from './quiz';

/** Phân số có dấu, tối giản. */
const sf = (a: number, b: number) => { if (b < 0) { a = -a; b = -b; } if (a === 0) return '0'; const g = gcd(Math.abs(a), b); a /= g; b /= g; return b === 1 ? `${a}` : `${a < 0 ? '-' : ''}\\dfrac{${Math.abs(a)}}{${b}}`; };
const S6 = '\\dfrac{\\sqrt6 + \\sqrt2}{4}', D6 = '\\dfrac{\\sqrt6 - \\sqrt2}{4}';
const V15: Record<string, string> = {
  'sin 15': D6, 'cos 15': S6, 'tan 15': '2 - \\sqrt3', 'sin 75': S6, 'cos 75': D6, 'tan 75': '2 + \\sqrt3',
  'sin 105': S6, 'cos 105': '-' + D6, 'tan 105': '-2 - \\sqrt3', 'sin 165': D6, 'cos 165': '-' + S6, 'tan 165': '\\sqrt3 - 2',
};
const SPLIT: Record<number, string> = { 15: '45^\\circ - 30^\\circ', 75: '45^\\circ + 30^\\circ', 105: '60^\\circ + 45^\\circ', 165: '120^\\circ + 45^\\circ' };
const PROD: [string, string, string[]][] = [
  ['\\sin 75^\\circ\\cos 15^\\circ', '\\dfrac{2 + \\sqrt3}{4}', ['\\dfrac{2 - \\sqrt3}{4}', '\\dfrac{1 + \\sqrt3}{4}', '\\dfrac{\\sqrt3}{4}']],
  ['\\cos 75^\\circ\\cos 15^\\circ', '\\dfrac14', ['\\dfrac12', '\\dfrac{\\sqrt3}{4}', '\\dfrac{2 + \\sqrt3}{4}']],
  ['\\sin 75^\\circ\\sin 15^\\circ', '\\dfrac14', ['\\dfrac{\\sqrt3}{4}', '\\dfrac12', '-\\dfrac14']],
  ['\\cos 105^\\circ\\cos 15^\\circ', '-\\dfrac14', ['\\dfrac14', '-\\dfrac{\\sqrt3}{4}', '-\\dfrac12']],
  ['\\sin 105^\\circ\\cos 15^\\circ', '\\dfrac{2 + \\sqrt3}{4}', ['\\dfrac{2 - \\sqrt3}{4}', '\\dfrac{\\sqrt3}{4}', '\\dfrac14']],
];
function gen(): DrillQ {
  const k = rnd(0, 4);
  if (k === 0) {
    const d = pickOne([15, 75, 105, 165]), f = pickOne(['sin', 'cos', 'tan']), right = V15[`${f} ${d}`];
    const pool = Object.values(V15).concat(['\\dfrac{\\sqrt3 + 1}{2}', '\\dfrac{\\sqrt3 - 1}{2}']).sort(() => Math.random() - 0.5);
    const [opts, ans] = opts4(right, pool);
    return { q: <>Tính <M t={`\\${f} ${d}^\\circ`} />.</>, opts, ans, why: <>Viết <M t={`${d}^\\circ = ${SPLIT[d]}`} /> rồi dùng công thức cộng.</> };
  }
  if (k === 1 || k === 2) {
    const [a, b, c] = pickOne([[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17]]), q = pickOne([1, 2, 3, 4]);
    const s = q <= 2 ? a : -a, co = q === 1 || q === 4 ? b : -b;
    const lo = ['', '0 < \\alpha < \\tfrac{\\pi}{2}', '\\tfrac{\\pi}{2} < \\alpha < \\pi', '\\pi < \\alpha < \\tfrac{3\\pi}{2}', '\\tfrac{3\\pi}{2} < \\alpha < 2\\pi'][q];
    if (k === 1) {
      const right = sf(2 * s * co, c * c);
      const [opts, ans] = opts4(right, [sf(-2 * s * co, c * c), sf(2 * s, c), sf(s * co, c * c), sf(2 * a * a, c * c)]);
      return { q: <>Cho <M t={`\\sin\\alpha = ${sf(s, c)}`} />, <M t={lo} />. Tính <M t="\sin 2\alpha" />.</>, opts, ans, why: <><M t={`\\cos\\alpha = ${sf(co, c)}`} /> (theo góc phần tư), nên <M t={`\\sin 2\\alpha = 2\\cdot ${sf(s, c)}\\cdot ${sf(co, c)} = ${right}`} />.</> };
    }
    const right = sf(c * c - 2 * a * a, c * c);
    const [opts, ans] = opts4(right, [sf(2 * a * a - c * c, c * c), sf(c * c - a * a, c * c), sf(2 * s, c), sf(1 * c * c - 2 * b * b, c * c)]);
    return { q: <>Cho <M t={`\\sin\\alpha = ${sf(s, c)}`} />. Tính <M t="\cos 2\alpha" />.</>, opts, ans, why: <><M t={`\\cos 2\\alpha = 1 - 2\\sin^2\\alpha = 1 - ${sf(2 * a * a, c * c)} = ${right}`} />. Không cần biết dấu của <M t="\cos\alpha" />.</> };
  }
  if (k === 3) {
    let p = 0, q = 0; while (p * q === 1 || p === 0 || q === 0) { p = rnd(-4, 4); q = rnd(-4, 4); }
    const right = sf(p + q, 1 - p * q);
    const [opts, ans] = opts4(right, [sf(p + q, 1 + p * q), sf(p - q, 1 + p * q), sf(p + q, 1), sf(p * q, 1)]);
    return { q: <>Cho <M t={`\\tan a = ${p}`} />, <M t={`\\tan b = ${q}`} />. Tính <M t="\tan(a + b)" />.</>, opts, ans, why: <><M t={`\\tan(a + b) = \\dfrac{\\tan a + \\tan b}{1 - \\tan a\\tan b} = \\dfrac{${p + q}}{${1 - p * q}} = ${right}`} />.</> };
  }
  const [e, right, wrong] = pickOne(PROD);
  const [opts, ans] = opts4(right, wrong);
  return { q: <>Tính <M t={e} /> bằng công thức biến đổi tích thành tổng.</>, opts, ans, why: <>Dùng <M t="\sin a\cos b = \tfrac12[\sin(a - b) + \sin(a + b)]" />, <M t="\cos a\cos b = \tfrac12[\cos(a - b) + \cos(a + b)]" />, <M t="\sin a\sin b = \tfrac12[\cos(a - b) - \cos(a + b)]" />.</> };
}

export default function L11_02({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: cộng góc có phải cộng giá trị?', el: <Guess /> },
    { id: 'khai-niem', t: 'Các công thức lượng giác', el: <>
      <Box k="key" t="Công thức cộng">
        <MB t="\begin{aligned}\cos(a \pm b) &= \cos a\cos b \mp \sin a\sin b,\\ \sin(a \pm b) &= \sin a\cos b \pm \cos a\sin b,\\ \tan(a \pm b) &= \frac{\tan a \pm \tan b}{1 \mp \tan a\tan b}.\end{aligned}" />
      </Box>
      <Box k="key" t="Công thức nhân đôi và hạ bậc">
        <MB t="\sin 2a = 2\sin a\cos a,\qquad \cos 2a = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a,\qquad \tan 2a = \frac{2\tan a}{1 - \tan^2 a}." />
        <MB t="\cos^2 a = \frac{1 + \cos 2a}{2},\qquad \sin^2 a = \frac{1 - \cos 2a}{2}." />
      </Box>
      <Box k="key" t="Biến đổi tích thành tổng">
        <MB t="\cos a\cos b = \tfrac12[\cos(a - b) + \cos(a + b)],\quad \sin a\sin b = \tfrac12[\cos(a - b) - \cos(a + b)],\quad \sin a\cos b = \tfrac12[\sin(a - b) + \sin(a + b)]." />
      </Box>
      <Box k="key" t="Biến đổi tổng thành tích">
        <MB t="\begin{aligned}\cos u + \cos v &= 2\cos\tfrac{u + v}{2}\cos\tfrac{u - v}{2}, & \cos u - \cos v &= -2\sin\tfrac{u + v}{2}\sin\tfrac{u - v}{2},\\ \sin u + \sin v &= 2\sin\tfrac{u + v}{2}\cos\tfrac{u - v}{2}, & \sin u - \sin v &= 2\cos\tfrac{u + v}{2}\sin\tfrac{u - v}{2}.\end{aligned}" />
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: công thức cộng trên đường tròn', el: <>
      <ol className="todo"><li>Chọn góc <M t="a" /> rồi quay tiếp thêm góc <M t="b" />: điểm <M t="C" /> là điểm cuối của góc <M t="a + b" />.</li><li>So tọa độ của <M t="C" /> với giá trị hai công thức tính ra.</li><li>Bật Quay ngược lại để kiểm tra công thức hiệu.</li></ol>
      <AddLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: hai vế trùng đồ thị', el: <>
      <p>Một đẳng thức lượng giác đúng thì đồ thị hai vế trùng nhau hoàn toàn. Chọn từng công thức và xem.</p>
      <IdLab />
      <Reveal q="Kết luận">
        <p>Nhân đôi góc làm đồ thị co lại theo chiều ngang (chu kì giảm một nửa), không làm giá trị gấp đôi. Công thức hạ bậc đổi bình phương thành góc nhân đôi: rất tiện khi cần bỏ lũy thừa.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Tính giá trị góc không đặc biệt"><p>Tách góc thành tổng hoặc hiệu của hai góc đặc biệt: <M t="15^\circ = 45^\circ - 30^\circ" />, <M t="75^\circ = 45^\circ + 30^\circ" />, <M t="\tfrac{\pi}{12} = \tfrac{\pi}{3} - \tfrac{\pi}{4}" />.</p></Box>
      <Box k="note" t="Rút gọn, chứng minh"><p>Đưa về cùng một góc bằng nhân đôi hoặc hạ bậc; gặp tổng hai sin hoặc hai cos thì thử đổi thành tích để đặt nhân tử chung.</p></Box>
      <Stepper title={<>Tính <M t="\cos\tfrac{\pi}{12}" />.</>} steps={[
        <><M t="\tfrac{\pi}{12} = \tfrac{\pi}{3} - \tfrac{\pi}{4}" />.</>,
        <><M t="\cos\tfrac{\pi}{12} = \cos\tfrac{\pi}{3}\cos\tfrac{\pi}{4} + \sin\tfrac{\pi}{3}\sin\tfrac{\pi}{4} = \tfrac12\cdot\tfrac{\sqrt2}{2} + \tfrac{\sqrt3}{2}\cdot\tfrac{\sqrt2}{2}" />.</>,
        <><M t="= \dfrac{\sqrt2 + \sqrt6}{4}" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Cho <M t="\cos a = \tfrac13" />. Tính <M t="\cos 2a" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\cos 2a = 2\cos^2 a - 1 = \tfrac29 - 1 = -\tfrac79" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Chứng minh <M t="\sin^4 x - \cos^4 x = -\cos 2x" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\sin^4 x - \cos^4 x = (\sin^2 x - \cos^2 x)(\sin^2 x + \cos^2 x) = \sin^2 x - \cos^2 x = -\cos 2x" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Biến đổi thành tích: <M t="\cos 5x + \cos 3x" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\cos 5x + \cos 3x = 2\cos 4x\cos x" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: sóng âm chồng lên nhau', el: <>
      <p>Hai âm thoa có tần số gần nhau phát ra cùng lúc, tai nghe thấy tiếng to nhỏ đều đặn (hiện tượng phách). Công thức tổng thành tích giải thích điều đó: <M t="\sin u + \sin v = 2\sin\tfrac{u + v}{2}\cos\tfrac{u - v}{2}" />, trong đó thừa số <M t="\cos\tfrac{u - v}{2}" /> biến đổi chậm, làm biên độ phồng lên xẹp xuống.</p>
      <Judge items={[
        ['\\(\\sin 2a = 2\\sin a\\) với mọi \\(a\\).', false, 'Đúng là \\(\\sin 2a = 2\\sin a\\cos a\\).'],
        ['\\(\\cos^2 a - \\sin^2 a = \\cos 2a\\).', true, 'Đây là một dạng của công thức nhân đôi.'],
        ['\\(\\cos(a - b) = \\cos a\\cos b - \\sin a\\sin b\\).', false, 'Dấu phải là cộng.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Năm dạng: góc không đặc biệt, <M t="\sin 2\alpha" />, <M t="\cos 2\alpha" />, <M t="\tan(a + b)" />, tích thành tổng.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-1" next="11-3" items={[
      ['Cộng (cos)', <M t="\cos(a \pm b) = \cos a\cos b \mp \sin a\sin b" />],
      ['Cộng (sin)', <M t="\sin(a \pm b) = \sin a\cos b \pm \cos a\sin b" />],
      ['Nhân đôi', <M t="\sin 2a = 2\sin a\cos a" />],
      ['Hạ bậc', <M t="\sin^2 a = \tfrac{1 - \cos 2a}{2}" />],
      ['Tích thành tổng', <M t="\cos a\cos b = \tfrac12[\cos(a - b) + \cos(a + b)]" />],
      ['Tổng thành tích', <M t="\sin u + \sin v = 2\sin\tfrac{u + v}{2}\cos\tfrac{u - v}{2}" />],
    ]} /> },
  ];
  return <Page id="11-2" part={part} parts={parts} lead="Góc 75° không có trong bảng, nhưng 75° = 45° + 30°. Công thức cộng, nhân đôi và biến đổi tổng tích cho bạn tính và rút gọn mọi biểu thức lượng giác." />;
}
