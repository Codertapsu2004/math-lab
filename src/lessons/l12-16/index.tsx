import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, mix, type DrillQ } from '../../ui/kit';
import { SlideLab, TwoLab, KindLab, SunLab } from './lab';
import { Quiz15 } from './quiz';

const P = (a: number[]) => `(${a.join(';\\ ')})`;
const r3 = () => [rnd(-2, 2), rnd(-2, 2), rnd(-2, 2)];
const nz = () => { let v = r3(); while (!v.some(x => x)) v = r3(); return v; };
const dt = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const L = (a: number[]) => Math.hypot(a[0], a[1], a[2]);
const deg = (x: number) => (Math.acos(Math.min(1, x)) * 180) / Math.PI;
const eqP = (n: number[], d: number) => `${n[0]}x ${n[1] < 0 ? '-' : '+'} ${Math.abs(n[1])}y ${n[2] < 0 ? '-' : '+'} ${Math.abs(n[2])}z ${d < 0 ? '-' : '+'} ${Math.abs(d)} = 0`;

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  const a = nz(), b = nz(), c = Math.abs(dt(a, b)) / (L(a) * L(b));
  if (k === 0) return { q: <>Góc giữa hai đường thẳng có chỉ phương <M t={`\\vec u = ${P(a)}`} /> và <M t={`\\vec v = ${P(b)}`} /> bằng bao nhiêu độ (làm tròn đến hàng đơn vị)?</>, ans: Math.round(deg(c)), tol: 1, why: <><M t={`\\cos\\varphi = \\tfrac{|${dt(a, b)}|}{|\\vec u||\\vec v|}`} />.</> };
  if (k === 1) {
    const s = Math.abs(dt(a, b)) / (L(a) * L(b));
    return { q: <>Đường thẳng có chỉ phương <M t={`\\vec u = ${P(a)}`} /> tạo với mặt phẳng <M t={eqP(b, rnd(-3, 3))} /> góc bao nhiêu độ (làm tròn đến hàng đơn vị)?</>, ans: Math.round((Math.asin(Math.min(1, s)) * 180) / Math.PI), tol: 1, why: <><M t={`\\sin\\varphi = \\tfrac{|\\vec u\\cdot\\vec n|}{|\\vec u||\\vec n|}`} />, <M t={`\\vec n = ${P(b)}`} />.</> };
  }
  if (k === 2) return { q: <>Góc giữa hai mặt phẳng <M t={eqP(a, 1)} /> và <M t={eqP(b, -2)} /> bằng bao nhiêu độ (làm tròn đến hàng đơn vị)?</>, ans: Math.round(deg(c)), tol: 1, why: <>Góc giữa hai pháp tuyến, lấy trị tuyệt đối của tích vô hướng.</> };
  if (k === 3) {
    const pairs: [string, string, string][] = [['(1;\\ 0;\\ 0)', '(0;\\ 1;\\ 0)', '90^\\circ'], ['(1;\\ 1;\\ 0)', '(1;\\ 0;\\ 0)', '45^\\circ'], ['(1;\\ 0;\\ 1)', '(0;\\ 1;\\ 1)', '60^\\circ'], ['(1;\\ 1;\\ 0)', '(-1;\\ -1;\\ 0)', '0^\\circ']];
    const [x, y, r] = pickOne(pairs);
    const [opts, ai] = mix([r, ...['0^\\circ', '30^\\circ', '45^\\circ', '60^\\circ', '90^\\circ', '120^\\circ'].filter(v => v !== r).slice(0, 3)]);
    return { q: <>Góc giữa hai đường thẳng có chỉ phương <M t={x} /> và <M t={y} /> là</>, opts: opts.map(o => <M t={o} />), ans: ai, why: <>Góc giữa hai đường thẳng lấy trong <M t="[0^\circ;\ 90^\circ]" />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Góc giữa hai đường thẳng có thể bằng <M t="120^\circ" />.</>, false, <>Luôn trong <M t="[0^\circ;\ 90^\circ]" />.</>],
    [<>Đường thẳng vuông góc mặt phẳng khi chỉ phương cùng phương pháp tuyến.</>, true, <>Khi đó <M t="\sin\varphi = 1" />.</>],
    [<>Góc giữa đường thẳng và mặt phẳng tính bằng cos của chỉ phương và pháp tuyến.</>, false, <>Dùng sin.</>],
    [<>Hai mặt phẳng vuông góc khi <M t="\vec n_1\cdot\vec n_2 = 0" />.</>, true, <>Pháp tuyến vuông góc.</>],
    [<>Đường thẳng song song mặt phẳng thì <M t="\vec u\cdot\vec n = 0" />.</>, true, <>Góc bằng 0.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? {s}</>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L12_16({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: con dốc của cầu trượt', el: <SlideLab /> },
    { id: 'khai-niem', t: 'Ba công thức tính góc', el: <>
      <Box k="key" t="Hai đường thẳng"><p>Chỉ phương <M t="\vec u, \vec v" />: <M t="\cos(\Delta_1, \Delta_2) = \dfrac{|\vec u\cdot\vec v|}{|\vec u|\,|\vec v|}" />.</p></Box>
      <Box k="key" t="Đường thẳng và mặt phẳng"><p>Chỉ phương <M t="\vec u" />, pháp tuyến <M t="\vec n" />: <M t="\sin(\Delta, (P)) = \dfrac{|\vec u\cdot\vec n|}{|\vec u|\,|\vec n|}" />.</p></Box>
      <Box k="key" t="Hai mặt phẳng"><p>Pháp tuyến <M t="\vec n_1, \vec n_2" />: <M t="\cos((P), (Q)) = \dfrac{|\vec n_1\cdot\vec n_2|}{|\vec n_1|\,|\vec n_2|}" />.</p></Box>
      <Box k="note" t="Lưu ý"><p>Cả ba góc đều nằm trong <M t="[0^\circ;\ 90^\circ]" />, nên luôn lấy trị tuyệt đối của tích vô hướng.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: góc giữa hai đường thẳng', el: <>
      <ol className="todo"><li>Kéo các tọa độ của <M t="\vec v" />.</li><li>Đọc <M t="\cos\varphi" /> và góc.</li><li>Cho <M t="b = c = 0" />: hai đường trùng phương, góc bằng 0.</li></ol>
      <TwoLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: ba loại góc', el: <>
      <KindLab />
      <Reveal q="Kết luận"><p>Mọi góc trong không gian đều quy về góc giữa hai vectơ: chỉ phương với chỉ phương, chỉ phương với pháp tuyến, pháp tuyến với pháp tuyến. Với đường thẳng và mặt phẳng, góc với pháp tuyến là phần bù nên dùng sin.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Các bước tính góc', el: <>
      <Box k="note" t="Ba bước"><p>Đọc các vectơ chỉ phương hoặc pháp tuyến. Tính tích vô hướng và độ dài. Chọn đúng sin hoặc cos rồi bấm máy.</p></Box>
      <Stepper title={<>Góc giữa <M t="\Delta: x = t,\ y = t,\ z = 2" /> và <M t="(P): z = 0" />.</>} steps={[
        <><M t="\vec u = (1;1;0)" />, <M t="\vec n = (0;0;1)" />.</>,
        <><M t="\vec u\cdot\vec n = 0" />, nên <M t="\sin\varphi = 0" />.</>,
        <><M t="\varphi = 0^\circ" />: đường thẳng song song hoặc nằm trong mặt phẳng.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Tính góc giữa <M t="(P): x - y = 0" /> và <M t="(Q): y - z = 0" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\vec n_1 = (1;-1;0)" />, <M t="\vec n_2 = (0;1;-1)" />, <M t="\cos\varphi = \tfrac{|-1|}{\sqrt2\cdot\sqrt2} = \tfrac12" />, <M t="\varphi = 60^\circ" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Hình lập phương cạnh 1, tính góc giữa đường chéo <M t="AC'" /> và mặt đáy.</p>
        <Reveal q="Xem lời giải"><p>Đặt <M t="A" /> là gốc: <M t="\vec u = (1;1;1)" />, <M t="\vec n = (0;0;1)" />, <M t="\sin\varphi = \tfrac{1}{\sqrt3}" />, <M t="\varphi \approx 35{,}3^\circ" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: nghiêng tấm pin mặt trời', el: <>
      <SunLab />
      <Judge items={[
        ['Tấm pin đạt công suất lớn nhất khi tia nắng song song với pháp tuyến.', true, 'Góc bằng 0, cos bằng 1.'],
        ['Mặt trời càng cao thì tấm pin nên nghiêng càng nhiều.', false, 'Ngược lại, nên nằm phẳng hơn.'],
        ['Góc giữa tia nắng và mặt tấm pin bằng 90° trừ góc với pháp tuyến.', true, 'Hai góc phụ nhau.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: góc hai đường thẳng, góc đường thẳng với mặt phẳng, góc hai mặt phẳng, góc đặc biệt, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-15" next="12-17" items={[
      ['Hai đường thẳng', <M t="\cos = \tfrac{|\vec u\cdot\vec v|}{|\vec u||\vec v|}" />],
      ['Đường và mặt', <M t="\sin = \tfrac{|\vec u\cdot\vec n|}{|\vec u||\vec n|}" />],
      ['Hai mặt phẳng', <M t="\cos = \tfrac{|\vec n_1\cdot\vec n_2|}{|\vec n_1||\vec n_2|}" />],
      ['Phạm vi', <M t="0^\circ \le \varphi \le 90^\circ" />],
    ]} /> },
  ];
  return <Page id="12-16" part={part} parts={parts} lead="Con dốc, mái nhà, tấm pin mặt trời: mọi góc nghiêng trong không gian đều tính được từ tọa độ, chỉ bằng tích vô hướng." />;
}
