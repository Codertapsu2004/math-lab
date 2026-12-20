import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, mix, type DrillQ } from '../../ui/kit';
import { PullLab, DotLab, CrossLab, WorkLab } from './lab';
import { Quiz15 } from './quiz';

const opt = (t: string) => <M t={t} />;
const P = (a: number[]) => `(${a.map(v => String(v).replace('.', '{,}')).join(';\\ ')})`;
const r3 = () => [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)];
const uniq = (a: string[]) => a.filter((v, i) => a.indexOf(v) === i);

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 6);
  const a = r3(), b = r3();
  if (k === 0) {
    const m = pickOne([2, 3, -2]);
    const c = a.map((v, i) => v + m * b[i]);
    const [opts, ai] = mix(uniq([P(c), P(a.map((v, i) => v - m * b[i])), P(a.map((v, i) => m * v + b[i])), P(a.map((v, i) => v + b[i]))]).concat([P([0, 1, 0]), P([1, 0, 0])]).slice(0, 4));
    return { q: <>Cho <M t={`\\vec a = ${P(a)}`} />, <M t={`\\vec b = ${P(b)}`} />. Tọa độ <M t={`\\vec a ${m < 0 ? '-' : '+'} ${Math.abs(m)}\\vec b`} /> là</>, opts: opts.map(opt), ans: ai, why: <>Nhân từng tọa độ của <M t="\vec b" /> với {m} rồi cộng với tọa độ tương ứng của <M t="\vec a" />.</> };
  }
  if (k === 1) {
    const d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    return { q: <>Tính <M t="\vec a\cdot\vec b" /> với <M t={`\\vec a = ${P(a)}`} />, <M t={`\\vec b = ${P(b)}`} />.</>, ans: d, why: <>Nhân các tọa độ tương ứng rồi cộng: <M t={`${a[0]}\\cdot(${b[0]}) + ${a[1]}\\cdot(${b[1]}) + ${a[2]}\\cdot(${b[2]}) = ${d}`} />.</> };
  }
  if (k === 2) {
    const v = pickOne([[1, 2, 2], [2, 3, 6], [1, 4, 8], [2, 6, 9], [4, 4, 7]]).map(x => x * pickOne([1, -1]));
    return { q: <>Độ dài vectơ <M t={`\\vec u = ${P(v)}`} /> bằng</>, ans: Math.hypot(v[0], v[1], v[2]), why: <><M t={`|\\vec u| = \\sqrt{${v.map(x => `${x}^2`).join(' + ').replace(/(-\d)\^2/g, '($1)^2')}}`} />.</> };
  }
  if (k === 3) {
    const u = [rnd(1, 3), rnd(-2, 2), 1], w = [rnd(-2, 2), 2, 0];
    const mm = -(u[0] * w[0] + u[1] * w[1]);
    return { q: <>Tìm <M t="m" /> để <M t={`\\vec u = ${P(u)}`} /> vuông góc với <M t={`\\vec v = (${w[0]};\\ ${w[1]};\\ m)`} />.</>, ans: mm, why: <><M t="\vec u\cdot\vec v = 0" /> cho <M t={`${u[0] * w[0] + u[1] * w[1]} + m = 0`} />.</> };
  }
  if (k === 4) {
    const A = r3(), B = r3(), G = r3(), Cf = G.map((v, i) => 3 * v - A[i] - B[i]), s = G.map(v => 3 * v);
    const [opts, ai] = mix(uniq([P(G), P(s), P(A.map((v, i) => (v + B[i]) / 2)), P(G.map(v => -v))]).concat([P([0, 0, 0])]).slice(0, 4));
    return { q: <>Trọng tâm tam giác <M t="ABC" /> với <M t={`A${P(A)}, B${P(B)}, C${P(Cf)}`} /> là</>, opts: opts.map(opt), ans: ai, why: <>Trung bình cộng tọa độ ba đỉnh.</> };
  }
  const u = [rnd(-2, 2), rnd(-2, 2), rnd(-2, 2)], v = [rnd(-2, 2), rnd(-2, 2), rnd(-2, 2)];
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const [opts, ai] = mix(uniq([P(n), P(n.map(x => -x)), P([n[0], -n[1], n[2]]), P([u[1] * v[2] + u[2] * v[1], n[1], n[2]])]).concat([P([1, 1, 1]), P([0, 0, 1])]).slice(0, 4));
  return { q: <>Tích có hướng <M t="[\vec u, \vec v]" /> với <M t={`\\vec u = ${P(u)}`} />, <M t={`\\vec v = ${P(v)}`} /> là</>, opts: opts.map(opt), ans: ai, why: <>Dùng ba định thức cấp hai: <M t="(y_1z_2 - z_1y_2;\ z_1x_2 - x_1z_2;\ x_1y_2 - y_1x_2)" />.</> };
}

export default function L12_8({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: hai cần cẩu', el: <PullLab /> },
    { id: 'khai-niem', t: 'Các công thức', el: <>
      <Box k="key" t="Các phép toán theo tọa độ"><p><M t="\vec a \pm \vec b = (x_1 \pm x_2;\ y_1 \pm y_2;\ z_1 \pm z_2)" />, <M t="k\vec a = (kx_1;\ ky_1;\ kz_1)" />. <M t="\vec a\cdot\vec b = x_1x_2 + y_1y_2 + z_1z_2" />, <M t="|\vec a| = \sqrt{x_1^2 + y_1^2 + z_1^2}" />, <M t="\cos(\vec a, \vec b) = \dfrac{\vec a\cdot\vec b}{|\vec a|\,|\vec b|}" />.</p></Box>
      <Box k="key" t="Trung điểm, trọng tâm, khoảng cách"><p>Trung điểm <M t="AB" />: trung bình cộng hai điểm. Trọng tâm tam giác: trung bình cộng ba đỉnh. <M t="AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}" />.</p></Box>
      <Box k="note" t="Tích có hướng"><p><M t="[\vec a, \vec b] = (y_1z_2 - z_1y_2;\ z_1x_2 - x_1z_2;\ x_1y_2 - y_1x_2)" />, vuông góc với cả <M t="\vec a" /> và <M t="\vec b" />; độ dài bằng diện tích hình bình hành dựng trên hai vectơ.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: tích vô hướng và góc', el: <>
      <ol className="todo"><li>Giữ <M t="\vec a = (2;\ 0;\ 1)" />, kéo ba tọa độ của <M t="\vec b" />.</li><li>Tìm một vị trí để tích vô hướng bằng 0, góc đúng 90°.</li><li>Thử <M t="\vec b" /> cùng hướng, ngược hướng với <M t="\vec a" />.</li></ol>
      <DotLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: tích có hướng', el: <>
      <CrossLab />
      <Reveal q="Kết luận"><p><M t="[\vec a, \vec b]" /> là một vectơ vuông góc với mặt phẳng chứa <M t="\vec a, \vec b" />. Bằng <M t="\vec 0" /> khi hai vectơ cùng phương. Đây là công cụ tìm vectơ pháp tuyến ở chương V.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách giải các dạng thường gặp', el: <>
      <Box k="note" t="Chọn công thức theo câu hỏi"><p>Vuông góc: tích vô hướng bằng 0. Cùng phương: các tọa độ tỉ lệ, hoặc tích có hướng bằng <M t="\vec 0" />. Diện tích tam giác <M t="ABC" />: <M t="\tfrac12\left|[\overrightarrow{AB}, \overrightarrow{AC}]\right|" />. Ba điểm thẳng hàng: <M t="\overrightarrow{AB}" /> cùng phương <M t="\overrightarrow{AC}" />.</p></Box>
      <Stepper title={<>Tính góc giữa <M t="\vec a = (1;\ 1;\ 0)" /> và <M t="\vec b = (0;\ 1;\ 1)" />.</>} steps={[
        <><M t="\vec a\cdot\vec b = 0 + 1 + 0 = 1" />.</>,
        <><M t="|\vec a| = |\vec b| = \sqrt2" />.</>,
        <><M t="\cos = \dfrac{1}{2}" />, góc bằng <M t="60^\circ" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Cho <M t="A(1;0;0), B(0;2;0), C(0;0;3)" />. Tính diện tích tam giác <M t="ABC" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\overrightarrow{AB} = (-1;2;0)" />, <M t="\overrightarrow{AC} = (-1;0;3)" />, <M t="[\overrightarrow{AB}, \overrightarrow{AC}] = (6;\ 3;\ 2)" />, độ dài 7. Diện tích <M t="\tfrac72" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Tìm <M t="m" /> để <M t="\vec u = (1;\ m;\ 2)" /> và <M t="\vec v = (m;\ 3;\ -4)" /> vuông góc.</p>
        <Reveal q="Xem lời giải"><p><M t="m + 3m - 8 = 0" />, <M t="m = 2" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: công của một lực', el: <>
      <WorkLab />
      <Judge items={[
        ['Kéo vali theo phương ngang sinh công lớn nhất khi lực không đổi.', true, 'Góc 0° thì \\(\\cos = 1\\).'],
        ['Lực vuông góc với quãng đường không sinh công.', true, 'Tích vô hướng bằng 0.'],
        ['Công luôn dương.', false, 'Lực ngược hướng chuyển động sinh công âm.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Sáu dạng: cộng trừ vectơ, tích vô hướng, độ dài, điều kiện vuông góc, trọng tâm, tích có hướng.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-7" next="12-9" items={[
      ['Cộng, nhân số', <>Làm theo từng tọa độ</>],
      ['Tích vô hướng', <M t="x_1x_2 + y_1y_2 + z_1z_2" />],
      ['Góc', <M t="\cos = \tfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}" />],
      ['Tích có hướng', <>Vuông góc cả hai, độ dài là diện tích</>],
    ]} /> },
  ];
  return <Page id="12-8" part={part} parts={parts} lead="Có tọa độ rồi, mọi phép toán vectơ trở thành phép tính trên ba con số: cộng, nhân, đo độ dài, đo góc và tìm hướng vuông góc." />;
}
