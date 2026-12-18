import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, mix, type DrillQ } from '../../ui/kit';
import { CoffeeLab, RatLab, ObliqueLab } from './lab';
import { Quiz15 } from './quiz';

const opt = (t: string) => <M t={t} />;
const sg = (n: number, v = 'x') => (n === 0 ? '' : `${n < 0 ? '-' : '+'} ${Math.abs(n) === 1 && v ? '' : Math.abs(n)}${v}`);

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  if (k === 0 || k === 1) {
    const a = pickOne([1, 2, 3, -1, -2]), c = pickOne([1, 2]), d = rnd(-4, 4) * (c === 2 ? 1 : 1), b = rnd(-5, 5);
    if (a * d === b * c || d === 0) return gen();
    const vert = k === 0, val = vert ? -d / c : a / c;
    const fr = (p: number, q: number) => (p % q === 0 ? `${p / q}` : `${p * q < 0 ? '-' : ''}\\tfrac{${Math.abs(p)}}{${Math.abs(q)}}`);
    const right = vert ? `x = ${fr(-d, c)}` : `y = ${fr(a, c)}`;
    const wrong = vert ? [`x = ${fr(d, c)}`, `x = ${fr(a, c)}`, `y = ${fr(-d, c)}`] : [`y = ${fr(b, d)}`, `x = ${fr(-d, c)}`, `y = ${fr(-a, c)}`];
    const all = [right, ...wrong].filter((v, i, s) => s.indexOf(v) === i);
    if (all.length < 4) return gen();
    const [opts, ai] = mix(all);
    void val;
    return { q: <>Tiệm cận {vert ? 'đứng' : 'ngang'} của đồ thị <M t={`y = \\dfrac{${a === 1 ? '' : a === -1 ? '-' : a}x ${sg(b, '')}}{${c === 1 ? '' : c}x ${sg(d, '')}}`} /> là</>, opts: opts.map(opt), ans: ai,
      why: vert ? <>Mẫu bằng 0 khi <M t={right} />, còn tử khác 0 tại đó.</> : <>Khi <M t="x \to \pm\infty" />, <M t="y \to \tfrac ac" />, nên <M t={right} />.</> };
  }
  if (k === 2) {
    const p = rnd(-3, 3), r = pickOne([1, 2, -1, -2]), q = rnd(-3, 4);
    if (r * r + p * r + q === 0) return gen();
    const s = p + r;
    const [opts, ai] = mix([`y = x ${sg(s, '')}`, `y = x ${sg(p, '')}`, `y = x ${sg(s + 1, '')}`, `x = ${r}`]);
    return { q: <>Tiệm cận xiên của đồ thị <M t={`y = \\dfrac{x^2 ${sg(p)} ${sg(q, '')}}{x ${sg(-r, '')}}`} /> là</>, opts: opts.map(opt), ans: ai,
      why: <>Chia tử cho mẫu: thương là <M t={`x ${sg(s, '')}`} />, phần dư chia mẫu dần về 0.</> };
  }
  if (k === 3) {
    const r1 = rnd(-3, 0), r2 = rnd(1, 3), z = pickOne([r1, 5]);
    const cnt = (z === r1 ? 1 : 2) + 1;
    return { q: <>Đồ thị <M t={`y = \\dfrac{x ${sg(-z, '')}}{(x ${sg(-r1, '')})(x ${sg(-r2, '')})}`} /> có bao nhiêu đường tiệm cận (đứng và ngang)?</>, ans: cnt,
      why: <>Tiệm cận ngang <M t="y = 0" /> (bậc tử nhỏ hơn bậc mẫu). {z === r1 ? <>Tại <M t={`x = ${r1}`} /> rút gọn được nên chỉ có một tiệm cận đứng <M t={`x = ${r2}`} />.</> : <>Hai tiệm cận đứng <M t={`x = ${r1}`} />, <M t={`x = ${r2}`} />.</>}</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Đồ thị có thể cắt tiệm cận ngang của nó.</>, true, <>Ví dụ <M t="y = \tfrac{x}{x^2+1}" /> cắt <M t="y = 0" /> tại gốc.</>],
    [<>Mỗi nghiệm của mẫu đều cho một tiệm cận đứng.</>, false, <>Nếu tử cũng bằng 0 ở đó, có thể rút gọn.</>],
    [<>Đồ thị <M t="y = \tfrac{2x+1}{x-3}" /> có tiệm cận ngang <M t="y = 2" />.</>, true, <>Tỉ số hệ số của <M t="x" />.</>],
    [<>Hàm bậc ba có tiệm cận ngang.</>, false, <>Nó dần ra vô cực.</>],
    [<>Đồ thị <M t="y = e^x" /> có tiệm cận ngang <M t="y = 0" />.</>, true, <>Khi <M t="x \to -\infty" />.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L12_3({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: cà phê nguội tới đâu', el: <CoffeeLab /> },
    { id: 'khai-niem', t: 'Ba loại tiệm cận', el: <>
      <Box k="key" t="Tiệm cận ngang"><p>Đường <M t="y = y_0" /> là tiệm cận ngang nếu <M t="\lim_{x\to+\infty} f(x) = y_0" /> hoặc <M t="\lim_{x\to-\infty} f(x) = y_0" />.</p></Box>
      <Box k="key" t="Tiệm cận đứng"><p>Đường <M t="x = x_0" /> là tiệm cận đứng nếu ít nhất một trong các giới hạn <M t="\lim_{x\to x_0^\pm} f(x)" /> bằng <M t="+\infty" /> hoặc <M t="-\infty" />.</p></Box>
      <Box k="key" t="Tiệm cận xiên"><p>Đường <M t="y = ax + b" /> (<M t="a \ne 0" />) là tiệm cận xiên nếu <M t="\lim [f(x) - (ax + b)] = 0" /> khi <M t="x \to +\infty" /> hoặc <M t="x \to -\infty" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: hàm phân thức bậc nhất', el: <>
      <ol className="todo"><li>Đổi <M t="a" />: đường ngang dời theo.</li><li>Đổi <M t="d" />: đường đứng dời theo.</li><li>Thử <M t="b = ad" /> để thấy tiệm cận biến mất.</li></ol>
      <RatLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: đường thẳng xiên', el: <>
      <ObliqueLab />
      <Reveal q="Kết luận"><p>Với phân thức có bậc tử hơn bậc mẫu đúng 1, chia đa thức để được <M t="f(x) = ax + b + \tfrac{r(x)}{q(x)}" />; phần dư dần về 0 nên <M t="y = ax + b" /> là tiệm cận xiên.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách tìm tiệm cận', el: <>
      <Box k="note" t="Hàm phân thức"><p>Đứng: nghiệm của mẫu mà không là nghiệm của tử (sau khi rút gọn). Ngang: bậc tử ≤ bậc mẫu, lấy giới hạn tại vô cực. Xiên: bậc tử lớn hơn bậc mẫu 1, chia đa thức. Công thức nhanh cho <M t="y = \tfrac{ax+b}{cx+d}" />: <M t="x = -\tfrac dc" />, <M t="y = \tfrac ac" />.</p></Box>
      <Stepper title={<>Tìm tiệm cận của <M t="y = \dfrac{x^2 - x - 1}{x - 2}" />.</>} steps={[
        <>Mẫu bằng 0 tại <M t="x = 2" />; tử tại 2 bằng <M t="1 \ne 0" />. Tiệm cận đứng <M t="x = 2" />.</>,
        <>Chia: <M t="x^2 - x - 1 = (x - 2)(x + 1) + 1" />, nên <M t="y = x + 1 + \tfrac{1}{x - 2}" />.</>,
        <>Tiệm cận xiên <M t="y = x + 1" />, không có tiệm cận ngang.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Tìm tiệm cận của <M t="y = \dfrac{3x - 1}{x + 2}" />.</p>
        <Reveal q="Xem lời giải"><p>Tiệm cận đứng <M t="x = -2" />, tiệm cận ngang <M t="y = 3" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Đồ thị <M t="y = \dfrac{x - 1}{x^2 - 1}" /> có mấy tiệm cận đứng?</p>
        <Reveal q="Xem lời giải"><p><M t="y = \tfrac{1}{x + 1}" /> với <M t="x \ne 1" />. Chỉ có một tiệm cận đứng <M t="x = -1" />; tại <M t="x = 1" /> đồ thị chỉ bị khuyết một điểm.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: chi phí trung bình', el: <>
      <p>Một xưởng in áo bỏ 2 triệu đồng tiền khuôn, mỗi áo thêm 50 nghìn. Chi phí trung bình mỗi áo khi in <M t="x" /> áo là <M t="C(x) = \tfrac{50x + 2000}{x}" /> (nghìn đồng). Khi <M t="x" /> rất lớn, <M t="C(x) \to 50" />: tiền khuôn chia ra gần như không đáng kể.</p>
      <Judge items={[
        ['Chi phí trung bình không bao giờ dưới 50 nghìn.', true, '\\(C(x) = 50 + \\tfrac{2000}{x} > 50\\).'],
        ['Đường \\(y = 50\\) là tiệm cận ngang.', true, 'Giới hạn tại vô cực.'],
        ['In 100 áo thì trung bình 70 nghìn mỗi áo.', true, '\\(50 + 20\\).'],
        ['Đồ thị có tiệm cận xiên.', false, 'Bậc tử bằng bậc mẫu.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: tiệm cận đứng, tiệm cận ngang, tiệm cận xiên, đếm số tiệm cận, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-2" next="12-4" items={[
      ['Ngang', <M t="\lim_{x\to\pm\infty} f = y_0" />],
      ['Đứng', <M t="\lim_{x\to x_0} f = \pm\infty" />],
      ['Xiên', <M t="f - (ax + b) \to 0" />],
      ['Phân thức bậc nhất', <M t="x = -\tfrac dc,\ y = \tfrac ac" />],
    ]} /> },
  ];
  return <Page id="12-3" part={part} parts={parts} lead="Có những đường thẳng mà đồ thị cứ tiến lại gần mãi khi đi ra xa, như nhiệt độ cốc cà phê dần về nhiệt độ phòng. Đó là các đường tiệm cận." />;
}
