import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, mix, type DrillQ } from '../../ui/kit';
import { PenLab, PlaneLab, InterLab, RoofLab, eqP } from './lab';
import type { P3 } from '../../ui/Space';
import { Quiz15 } from './quiz';
import { terms } from '../../lib/fmt';

const opt = (t: string) => <M t={t} />;
const P = (a: number[]) => `(${a.join(';\\ ')})`;
const nz = () => { const v = rnd(-3, 3); return v || 1; };

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  const n: P3 = [nz(), rnd(-3, 3), nz()], M0: P3 = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], d = -(n[0] * M0[0] + n[1] * M0[1] + n[2] * M0[2]);
  if (k === 0) {
    const [opts, ai] = mix([eqP(n, d), eqP(n, -d), eqP(M0.map(v => v || 1) as P3, n[0] * M0[0] || 1), eqP([n[0], n[1], -n[2]], d)].filter((v, i, s) => s.indexOf(v) === i).concat([eqP([1, 1, 1], 0)]).slice(0, 4));
    return { q: <>Mặt phẳng qua <M t={`M${P(M0)}`} />, nhận <M t={`\\vec n = ${P(n)}`} /> làm vectơ pháp tuyến, có phương trình</>, opts: opts.map(opt), ans: ai, why: <><M t="a(x - x_0) + b(y - y_0) + c(z - z_0) = 0" />, khai triển.</> };
  }
  if (k === 1) {
    const [opts, ai] = mix([P(n), P([n[0], n[1], d]), P([n[1], n[2], d]), P(n.map(v => v + 1))].filter((v, i, s) => s.indexOf(v) === i).slice(0, 4));
    return { q: <>Một vectơ pháp tuyến của mặt phẳng <M t={eqP(n, d)} /> là</>, opts: opts.map(opt), ans: ai, why: <>Hệ số của <M t="x, y, z" />.</> };
  }
  if (k === 2) {
    const nn = pickOne([[1, 2, 2], [2, 1, 2], [2, 3, 6], [1, 4, 8], [4, 4, 2]]) as P3, A: P3 = [rnd(-2, 3), rnd(-2, 3), rnd(-2, 3)], dd = rnd(-6, 6);
    const v = Math.abs(nn[0] * A[0] + nn[1] * A[1] + nn[2] * A[2] + dd) / Math.hypot(...nn);
    return { q: <>Khoảng cách từ <M t={`A${P(A)}`} /> đến <M t={eqP(nn, dd)} /> (làm tròn đến hàng phần trăm).</>, ans: Math.round(v * 100) / 100, tol: 0.011, why: <><M t="\dfrac{|ax_0 + by_0 + cz_0 + d|}{\sqrt{a^2 + b^2 + c^2}}" />, mẫu bằng <M t={`${Math.hypot(...nn)}`} />.</> };
  }
  if (k === 3) {
    const p = rnd(1, 4), q = rnd(1, 4), r = rnd(1, 4);
    const [opts, ai] = mix([`\\tfrac x{${p}} + \\tfrac y{${q}} + \\tfrac z{${r}} = 1`, `${terms([[p, 'x'], [q, 'y'], [r, 'z']])} = 1`, `\\tfrac x{${p}} + \\tfrac y{${q}} + \\tfrac z{${r}} = 0`, `x + y + z = ${p + q + r}`]);
    return { q: <>Mặt phẳng qua <M t={`A(${p};0;0), B(0;${q};0), C(0;0;${r})`} /> là</>, opts: opts.map(opt), ans: ai, why: <>Phương trình đoạn chắn.</> };
  }
  const t = rnd(1, 3);
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Hai mặt phẳng <M t={`x + 2y - z + 1 = 0`} /> và <M t={`${terms([[t, 'x'], [2 * t, 'y'], [-t, 'z'], [5, '']])} = 0`} /> song song.</>, true, <>Pháp tuyến tỉ lệ, hệ số tự do không cùng tỉ lệ.</>],
    [<>Mặt phẳng <M t="z = 0" /> là mặt <M t="(Oxy)" />.</>, true, <>Mọi điểm có cao độ 0.</>],
    [<>Mặt phẳng <M t="2x - y = 0" /> không đi qua gốc tọa độ.</>, false, <><M t="d = 0" /> nên qua <M t="O" />.</>],
    [<>Hai mặt phẳng <M t="x + y + z = 0" /> và <M t="x - y = 3" /> vuông góc.</>, true, <>Tích vô hướng hai pháp tuyến <M t="1 - 1 + 0 = 0" />.</>],
    [<>Mặt phẳng <M t="y = 3" /> song song với trục <M t="Oy" />.</>, false, <>Nó vuông góc với <M t="Oy" />.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? {s}</>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L12_14({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: cây bút và mặt bàn', el: <PenLab /> },
    { id: 'khai-niem', t: 'Vectơ pháp tuyến và phương trình', el: <>
      <Box k="key" t="Vectơ pháp tuyến"><p><M t="\vec n \ne \vec 0" /> có giá vuông góc với <M t="(P)" />. Nếu <M t="\vec u, \vec v" /> không cùng phương và có giá song song hoặc nằm trong <M t="(P)" /> thì <M t="[\vec u, \vec v]" /> là một vectơ pháp tuyến.</p></Box>
      <Box k="key" t="Phương trình tổng quát"><p>Qua <M t="M_0(x_0; y_0; z_0)" />, pháp tuyến <M t="(a; b; c)" />: <M t="a(x - x_0) + b(y - y_0) + c(z - z_0) = 0" />, dạng <M t="ax + by + cz + d = 0" />. Đoạn chắn: <M t="\tfrac xa + \tfrac yb + \tfrac zc = 1" />.</p></Box>
      <Box k="note" t="Vị trí và khoảng cách"><p>Song song: pháp tuyến cùng phương, <M t="d" /> không cùng tỉ lệ. Vuông góc: <M t="\vec n_1\cdot\vec n_2 = 0" />. <M t="d(M_0, (P)) = \dfrac{|ax_0 + by_0 + cz_0 + d|}{\sqrt{a^2 + b^2 + c^2}}" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: lập phương trình', el: <>
      <ol className="todo"><li>Kéo ba tọa độ của <M t="\vec n" />: mặt phẳng xoay theo.</li><li>Đổi cao độ <M t="M_0" />: mặt phẳng tịnh tiến, chỉ hệ số tự do thay đổi.</li><li>Đọc phương trình bên dưới.</li></ol>
      <PlaneLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: đoạn chắn và khoảng cách', el: <>
      <InterLab />
      <Reveal q="Kết luận"><p>Biết ba giao điểm với ba trục là viết ngay được phương trình. Khoảng cách từ một điểm tới mặt phẳng là độ dài đoạn vuông góc, tính bằng một công thức duy nhất.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Các dạng lập phương trình', el: <>
      <Box k="note" t="Tìm điểm và pháp tuyến"><p>Qua ba điểm: <M t="\vec n = [\overrightarrow{AB}, \overrightarrow{AC}]" />. Song song với <M t="(Q)" />: dùng pháp tuyến của <M t="(Q)" />. Mặt trung trực của <M t="AB" />: qua trung điểm, <M t="\vec n = \overrightarrow{AB}" />.</p></Box>
      <Stepper title={<>Mặt phẳng qua <M t="A(1;0;0), B(0;1;0), C(0;0;1)" />.</>} steps={[
        <><M t="\overrightarrow{AB} = (-1;1;0)" />, <M t="\overrightarrow{AC} = (-1;0;1)" />.</>,
        <><M t="[\overrightarrow{AB}, \overrightarrow{AC}] = (1;\ 1;\ 1)" />.</>,
        <>Qua <M t="A" />: <M t="x + y + z - 1 = 0" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Viết phương trình mặt trung trực của <M t="AB" /> với <M t="A(1;2;3), B(3;0;1)" />.</p>
        <Reveal q="Xem lời giải"><p>Trung điểm <M t="I(2;1;2)" />, <M t="\overrightarrow{AB} = (2;-2;-2)" />, chọn <M t="\vec n = (1;-1;-1)" />: <M t="x - y - z + 1 = 0" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Tính khoảng cách giữa hai mặt phẳng song song <M t="x + 2y + 2z - 1 = 0" /> và <M t="x + 2y + 2z + 8 = 0" />.</p>
        <Reveal q="Xem lời giải"><p>Lấy <M t="M(1;0;0)" /> trên mặt thứ nhất: <M t="\tfrac{|1 + 8|}{3} = 3" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: mái nhà và tấm pin mặt trời', el: <>
      <RoofLab />
      <Judge items={[
        ['Ba điểm không thẳng hàng xác định duy nhất một mặt phẳng.', true, 'Tích có hướng khác \\(\\vec 0\\).'],
        ['Pháp tuyến của tấm pin cho biết hướng tấm pin "nhìn" về.', true, 'Ánh nắng chiếu dọc pháp tuyến cho hiệu suất cao nhất.'],
        ['Mái nằm ngang có pháp tuyến cùng phương với \\(Oz\\).', true, 'Mặt phẳng \\(z = \\text{const}\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: viết phương trình, đọc pháp tuyến, khoảng cách, đoạn chắn, vị trí tương đối.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-13" next="12-15" items={[
      ['Phương trình', <M t="a(x - x_0) + b(y - y_0) + c(z - z_0) = 0" />],
      ['Qua ba điểm', <M t="\vec n = [\overrightarrow{AB}, \overrightarrow{AC}]" />],
      ['Đoạn chắn', <M t="\tfrac xa + \tfrac yb + \tfrac zc = 1" />],
      ['Khoảng cách', <M t="\tfrac{|ax_0 + by_0 + cz_0 + d|}{\sqrt{a^2 + b^2 + c^2}}" />],
    ]} /> },
  ];
  return <Page id="12-14" part={part} parts={parts} lead="Một mặt phẳng trong không gian được ghi lại chỉ bằng bốn con số a, b, c, d. Chìa khóa là vectơ pháp tuyến, hướng vuông góc với mặt phẳng." />;
}
