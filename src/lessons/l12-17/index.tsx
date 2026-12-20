import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, mix, type DrillQ } from '../../ui/kit';
import { BallLab, EqLab, CutLab, SignalLab } from './lab';
import { Quiz15 } from './quiz';
import { terms } from '../../lib/fmt';

const P = (a: number[]) => `(${a.join(';\\ ')})`;
const sq = (s: string, a: number) => (a === 0 ? `${s}^2` : `(${s} ${a < 0 ? '+' : '-'} ${Math.abs(a)})^2`);
const eqS = (c: number[], R2: number) => `${sq('x', c[0])} + ${sq('y', c[1])} + ${sq('z', c[2])} = ${R2}`;
const lin = (k: number, s: string) => (k === 0 ? '' : ` ${k < 0 ? '-' : '+'} ${Math.abs(k)}${s}`);

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  const I = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], R = rnd(1, 5);
  if (k === 0) {
    const [opts, ai] = mix([P(I), P(I.map(v => -v)), P([I[1], I[0], I[2]]), P(I.map(v => 2 * v))].filter((v, i, s) => s.indexOf(v) === i));
    return { q: <>Mặt cầu <M t={eqS(I, R * R)} /> có tâm</>, opts: opts.map(o => <M t={o} />), ans: ai, why: <>Đổi dấu các số trong ngoặc.</> };
  }
  if (k === 1) {
    const d = I[0] ** 2 + I[1] ** 2 + I[2] ** 2 - R * R;
    return { q: <>Bán kính mặt cầu <M t={`x^2 + y^2 + z^2${lin(-2 * I[0], 'x')}${lin(-2 * I[1], 'y')}${lin(-2 * I[2], 'z')}${lin(d, '')} = 0`} /> bằng</>, ans: R, why: <><M t={`R = \\sqrt{a^2 + b^2 + c^2 - d}`} /> với tâm <M t={P(I)} />.</> };
  }
  if (k === 2) {
    const A = I.map(v => v + rnd(-2, 2)), R2 = (A[0] - I[0]) ** 2 + (A[1] - I[1]) ** 2 + (A[2] - I[2]) ** 2;
    if (R2 === 0) return gen();
    return { q: <>Mặt cầu tâm <M t={`I${P(I)}`} /> đi qua <M t={`A${P(A)}`} /> có <M t="R^2" /> bằng</>, ans: R2, why: <><M t="R = IA" />.</> };
  }
  if (k === 3) {
    const n = [rnd(1, 2), rnd(-2, 2), 2], dd = rnd(-6, 6), num = Math.abs(n[0] * I[0] + n[1] * I[1] + n[2] * I[2] + dd), den = Math.hypot(...n);
    const dist = num / den, rel = dist < R - 1e-9 ? 0 : dist > R + 1e-9 ? 2 : 1;
    return { q: <>Mặt cầu tâm <M t={`I${P(I)}`} />, bán kính <M t={`${R}`} /> và mặt phẳng <M t={`${terms([[n[0], 'x'], [n[1], 'y'], [2, 'z'], [dd, '']])} = 0`} /></>, opts: ['cắt nhau theo đường tròn', 'tiếp xúc', 'không có điểm chung'], ans: rel, why: <><M t={`d(I, (P)) = \\tfrac{${num}}{${Number.isInteger(den) ? den : `\\sqrt{${n[0] ** 2 + n[1] ** 2 + 4}}`}}`} />, so với <M t="R" />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<><M t="x^2 + y^2 + z^2 + 1 = 0" /> là phương trình mặt cầu.</>, false, <><M t="a^2 + b^2 + c^2 - d < 0" />.</>],
    [<>Mặt phẳng tiếp xúc mặt cầu khi <M t="d(I, (P)) = R" />.</>, true, <>Đúng định nghĩa.</>],
    [<><M t="x^2 + 2y^2 + z^2 = 1" /> là phương trình mặt cầu.</>, false, <>Hệ số của <M t="x^2, y^2, z^2" /> phải bằng nhau.</>],
    [<>Mặt phẳng qua tâm cắt mặt cầu theo đường tròn bán kính <M t="R" />.</>, true, <>Đường tròn lớn.</>],
    [<>Điểm <M t="M" /> nằm trong mặt cầu khi <M t="IM < R" />.</>, true, <>Thuộc khối cầu.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? {s}</>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L12_17({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: vỏ quả bóng', el: <BallLab /> },
    { id: 'khai-niem', t: 'Phương trình mặt cầu', el: <>
      <Box k="key" t="Định nghĩa"><p>Mặt cầu tâm <M t="I" />, bán kính <M t="R" /> là tập hợp các điểm <M t="M" /> với <M t="IM = R" />.</p></Box>
      <Box k="key" t="Phương trình"><p>Tâm <M t="I(a; b; c)" />: <M t="(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2" />. Dạng khai triển <M t="x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0" /> là mặt cầu khi <M t="a^2 + b^2 + c^2 - d > 0" />, khi đó <M t="R = \sqrt{a^2 + b^2 + c^2 - d}" />.</p></Box>
      <Box k="note" t="Mặt cầu và mặt phẳng"><p>Gọi <M t="d = d(I, (P))" />. <M t="d < R" />: cắt theo đường tròn bán kính <M t="\sqrt{R^2 - d^2}" />. <M t="d = R" />: tiếp xúc. <M t="d > R" />: không cắt.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: viết phương trình', el: <>
      <ol className="todo"><li>Kéo tọa độ tâm <M t="I" /> và bán kính <M t="R" />.</li><li>Đọc phương trình chính tắc và dạng khai triển.</li><li>Để ý hệ số của <M t="x" /> bằng <M t="-2a" />.</li></ol>
      <EqLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: mặt phẳng cắt mặt cầu', el: <>
      <CutLab />
      <Reveal q="Kết luận"><p>So khoảng cách từ tâm đến mặt phẳng với bán kính. Khi mặt phẳng đi qua tâm, đường tròn giao lớn nhất, bán kính bằng <M t="R" />.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Các dạng thường gặp', el: <>
      <Box k="note" t="Tìm tâm và bán kính"><p>Biết hai đầu đường kính <M t="AB" />: tâm là trung điểm, <M t="R = \tfrac{AB}{2}" />. Tiếp xúc mặt phẳng: <M t="R = d(I, (P))" />. Qua một điểm: <M t="R = IA" />.</p></Box>
      <Stepper title={<>Tâm và bán kính của <M t="x^2 + y^2 + z^2 - 2x + 4y - 6z + 5 = 0" />.</>} steps={[
        <><M t="-2a = -2,\ -2b = 4,\ -2c = -6" />, nên <M t="I(1;\ -2;\ 3)" />.</>,
        <><M t="a^2 + b^2 + c^2 - d = 1 + 4 + 9 - 5 = 9" />.</>,
        <><M t="R = 3" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Viết phương trình mặt cầu đường kính <M t="AB" /> với <M t="A(1;0;2)" />, <M t="B(3;2;0)" />.</p>
        <Reveal q="Xem lời giải"><p>Tâm <M t="I(2;1;1)" />, <M t="R^2 = IA^2 = 3" />: <M t="(x - 2)^2 + (y - 1)^2 + (z - 1)^2 = 3" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Mặt cầu tâm <M t="I(1;2;3)" /> tiếp xúc với <M t="(P): 2x + y + 2z + 1 = 0" />.</p>
        <Reveal q="Xem lời giải"><p><M t="R = \tfrac{|2 + 2 + 6 + 1|}{3} = \tfrac{11}{3}" />, phương trình <M t="(x - 1)^2 + (y - 2)^2 + (z - 3)^2 = \tfrac{121}{9}" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: vùng phủ sóng', el: <>
      <SignalLab />
      <Judge items={[
        ['Vùng phủ sóng của một bộ phát đặt giữa không trung có dạng khối cầu.', true, 'Sóng lan đều mọi hướng.'],
        ['Kiểm tra điểm có trong vùng phủ chỉ cần so IF² với R².', true, 'Khỏi khai căn.'],
        ['Hai bộ phát cách nhau 5 km, mỗi bộ phủ 2 km, thì có điểm nhận được cả hai.', false, '2 + 2 < 5.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: đọc tâm, tính bán kính từ dạng khai triển, mặt cầu qua một điểm, vị trí với mặt phẳng, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-16" next="12-18" items={[
      ['Phương trình', <M t="(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2" />],
      ['Khai triển', <M t="R = \sqrt{a^2 + b^2 + c^2 - d}" />],
      ['Với mặt phẳng', <>So <M t="d(I, (P))" /> với <M t="R" /></>],
      ['Đường tròn giao', <M t="r = \sqrt{R^2 - d^2}" />],
    ]} /> },
  ];
  return <Page id="12-17" part={part} parts={parts} lead="Quả bóng, vùng phủ sóng của một bộ phát, Trái Đất: những hình cầu đều có một phương trình gọn từ tâm và bán kính." />;
}
