import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, mix, type DrillQ } from '../../ui/kit';
import { FlightLab, LineLab, RelLab, LaserLab } from './lab';
import { Quiz15 } from './quiz';
import { terms } from '../../lib/fmt';

const opt = (t: string) => <M t={t} />;
const P = (a: number[]) => `(${a.join(';\\ ')})`;
const nz = () => rnd(1, 3) * (Math.random() < 0.5 ? -1 : 1);

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  const A = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], u = [nz(), nz(), nz()];
  const can = (B: number[], v: number[]) => ['x', 'y', 'z'].map((s, i) => `\\dfrac{${s}${B[i] === 0 ? '' : B[i] > 0 ? ` - ${B[i]}` : ` + ${-B[i]}`}}{${v[i]}}`).join(' = ');
  if (k === 0) {
    const [opts, ai] = mix([can(A, u), can(A.map(v => -v), u), can(u, A.map(v => v || 1)), can(A, u.map(v => -v).map((v, i) => (i === 0 ? -v : v)))].filter((v, i, s) => s.indexOf(v) === i).slice(0, 4));
    return { q: <>Đường thẳng qua <M t={`A${P(A)}`} />, chỉ phương <M t={`\\vec u = ${P(u)}`} /> có phương trình chính tắc</>, opts: opts.map(opt), ans: ai, why: <><M t="\tfrac{x - x_0}{a} = \tfrac{y - y_0}{b} = \tfrac{z - z_0}{c}" />.</> };
  }
  if (k === 1) {
    const [opts, ai] = mix([P(u), P(A), P(u.map(v => -v).map((v, i) => (i === 1 ? -v : v))), P([u[1], u[0], u[2]])].filter((v, i, s) => s.indexOf(v) === i).slice(0, 4));
    return { q: <>Một vectơ chỉ phương của <M t={can(A, u)} /> là</>, opts: opts.map(opt), ans: ai, why: <>Đọc các mẫu số.</> };
  }
  if (k === 2) {
    const t = rnd(-2, 3), M0 = A.map((v, i) => v + t * u[i]);
    return { q: <>Điểm <M t={`M${P(M0)}`} /> thuộc đường thẳng <M t={`x = ${terms([[A[0], ''], [u[0], 't']])},\\ y = ${terms([[A[1], ''], [u[1], 't']])},\\ z = ${terms([[A[2], ''], [u[2], 't']])}`} /> ứng với tham số <M t="t" /> bằng bao nhiêu?</>, ans: t, why: <>Từ phương trình thứ nhất: <M t={`${M0[0]} = ${A[0]} + ${u[0]}t`} />.</> };
  }
  if (k === 3) {
    const n = [rnd(1, 2), rnd(-2, 2), 1], d = rnd(-4, 4);
    const nu = n[0] * u[0] + n[1] * u[1] + n[2] * u[2], na = n[0] * A[0] + n[1] * A[1] + n[2] * A[2] + d;
    if (nu === 0) return gen();
    const t = -na / nu;
    return { q: <>Đường thẳng <M t={`x = ${terms([[A[0], ''], [u[0], 't']])},\\ y = ${terms([[A[1], ''], [u[1], 't']])},\\ z = ${terms([[A[2], ''], [u[2], 't']])}`} /> cắt mặt phẳng <M t={`${terms([[n[0], 'x'], [n[1], 'y'], [1, 'z'], [d, '']])} = 0`} /> tại điểm có tham số <M t="t" /> bằng (làm tròn đến hàng phần trăm)</>, ans: Math.round(t * 100) / 100, tol: 0.011, why: <>Thay <M t="x, y, z" /> theo <M t="t" /> vào phương trình mặt phẳng: <M t={`${nu}t + ${na} = 0`} />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Hai đường thẳng không song song và không cắt nhau thì chéo nhau.</>, false, <>Còn trường hợp trùng nhau.</>],
    [<>Nếu <M t="[\vec u, \vec v]\cdot\overrightarrow{AB} \ne 0" /> thì hai đường chéo nhau.</>, true, <>Không đồng phẳng.</>],
    [<>Đường thẳng <M t="x = t, y = 0, z = 0" /> là trục <M t="Ox" />.</>, true, <>Chỉ phương <M t="\vec i" />, qua <M t="O" />.</>],
    [<>Mỗi đường thẳng có đúng một vectơ chỉ phương.</>, false, <>Mọi vectơ khác 0 cùng phương đều được.</>],
    [<>Đường thẳng vuông góc mặt phẳng thì chỉ phương cùng phương pháp tuyến.</>, true, <>Hai hướng trùng nhau.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? {s}</>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L12_15({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: đường bay thẳng', el: <FlightLab /> },
    { id: 'khai-niem', t: 'Vectơ chỉ phương và phương trình', el: <>
      <Box k="key" t="Vectơ chỉ phương"><p><M t="\vec u \ne \vec 0" /> có giá song song hoặc trùng với đường thẳng <M t="\Delta" />.</p></Box>
      <Box k="key" t="Phương trình"><p>Qua <M t="A(x_0; y_0; z_0)" />, chỉ phương <M t="(a; b; c)" />. Tham số: <M t="x = x_0 + at,\ y = y_0 + bt,\ z = z_0 + ct" />. Chính tắc (khi <M t="abc \ne 0" />): <M t="\tfrac{x - x_0}{a} = \tfrac{y - y_0}{b} = \tfrac{z - z_0}{c}" />.</p></Box>
      <Box k="note" t="Vị trí tương đối"><p>Cùng phương: song song hoặc trùng (kiểm tra một điểm). Không cùng phương: cắt nhau nếu <M t="[\vec u, \vec v]\cdot\overrightarrow{AB} = 0" />, chéo nhau nếu khác 0.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: viết phương trình', el: <>
      <ol className="todo"><li>Kéo ba tọa độ của <M t="\vec u" />.</li><li>Đọc phương trình tham số và chính tắc.</li><li>Cho một tọa độ bằng 0: dạng chính tắc biến mất.</li></ol>
      <LineLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: bốn vị trí của hai đường thẳng', el: <>
      <RelLab />
      <Reveal q="Kết luận"><p>Trong không gian có thêm trường hợp chéo nhau: không song song mà cũng không cắt. Tích hỗn tạp <M t="[\vec u, \vec v]\cdot\overrightarrow{AB}" /> phân biệt cắt nhau và chéo nhau.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Các dạng thường gặp', el: <>
      <Box k="note" t="Tìm điểm và chỉ phương"><p>Qua hai điểm: <M t="\vec u = \overrightarrow{AB}" />. Vuông góc mặt phẳng: <M t="\vec u = \vec n" />. Giao tuyến hai mặt phẳng: <M t="\vec u = [\vec n_1, \vec n_2]" />. Giao với mặt phẳng: thay tham số vào phương trình mặt phẳng.</p></Box>
      <Stepper title={<>Giao điểm của <M t="x = 1 + t,\ y = 2t,\ z = 3 - t" /> với <M t="x + y + z - 6 = 0" />.</>} steps={[
        <>Thay vào: <M t="1 + t + 2t + 3 - t - 6 = 0" />.</>,
        <><M t="2t - 2 = 0" />, <M t="t = 1" />.</>,
        <>Giao điểm <M t="(2;\ 2;\ 2)" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Viết phương trình đường thẳng qua <M t="A(1;2;3)" /> và vuông góc với <M t="2x - y + z = 0" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\vec u = (2;-1;1)" />: <M t="\tfrac{x - 1}{2} = \tfrac{y - 2}{-1} = \tfrac{z - 3}{1}" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Xét vị trí của <M t="d_1: x = t, y = 0, z = 0" /> và <M t="d_2: x = 0, y = s, z = 1" />.</p>
        <Reveal q="Xem lời giải"><p><M t="[\vec i, \vec j] = \vec k" />, <M t="\overrightarrow{AB} = (0;0;1)" />, tích bằng 1, nên chéo nhau.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: đo khoảng cách bằng laser', el: <>
      <LaserLab />
      <Judge items={[
        ['Tia laser là một nửa đường thẳng với t ≥ 0.', true, 'Chỉ đi theo một chiều.'],
        ['Nếu cao độ của \\(\\vec u\\) bằng 0, tia không bao giờ chạm đất.', true, 'Song song mặt đất.'],
        ['Khoảng cách đo được bằng t nhân độ dài \\(\\vec u\\).', true, '\\(AH = t|\\vec u|\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: phương trình chính tắc, đọc chỉ phương, tham số của một điểm, giao với mặt phẳng, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-14" next="12-16" items={[
      ['Tham số', <M t="M = A + t\vec u" />],
      ['Chính tắc', <M t="\tfrac{x - x_0}{a} = \tfrac{y - y_0}{b} = \tfrac{z - z_0}{c}" />],
      ['Cắt, chéo', <>Xét <M t="[\vec u, \vec v]\cdot\overrightarrow{AB}" /></>],
      ['Giao mặt phẳng', <>Thay tham số vào</>],
    ]} /> },
  ];
  return <Page id="12-15" part={part} parts={parts} lead="Một điểm cho trước và một hướng đi là đủ để mô tả một đường thẳng trong không gian, như đường bay của máy bay hay một tia laser." />;
}
