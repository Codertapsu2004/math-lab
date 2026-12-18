import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, mix, type DrillQ } from '../../ui/kit';
import { RoomLab, CoordLab, ProjLab } from './lab';
import { Quiz15 } from './quiz';

const opt = (t: string) => <M t={t} />;
const P = (a: number[]) => `(${a.join(';\\ ')})`;

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  const m = [rnd(-4, 4) || 1, rnd(-4, 4) || 2, rnd(-4, 4) || 3];
  if (k === 0) {
    const it = pickOne([
      ['(Oxy)', [m[0], m[1], 0]], ['(Oxz)', [m[0], 0, m[2]]], ['(Oyz)', [0, m[1], m[2]]], ['trục Ox', [m[0], 0, 0]], ['trục Oz', [0, 0, m[2]]],
    ] as [string, number[]][]);
    const wrong = [[m[0], m[1], -m[2]], [-m[0], m[1], m[2]], [0, 0, 0], [m[0], 0, 0], [0, m[1], 0], [m[0], m[1], 0]].map(P).filter(s => s !== P(it[1]));
    const [opts, ai] = mix([P(it[1]), ...wrong.slice(0, 3)]);
    return { q: <>Hình chiếu vuông góc của <M t={`M${P(m)}`} /> lên {it[0].startsWith('(') ? <>mặt phẳng <M t={it[0]} /></> : <>{it[0].split(' ')[0]} <M t={it[0].split(' ')[1]} /></>} là</>, opts: opts.map(opt), ans: ai, why: <>Giữ các tọa độ ứng với {it[0]}, các tọa độ còn lại bằng 0.</> };
  }
  if (k === 1) {
    const it = pickOne([['gốc O', [-m[0], -m[1], -m[2]]], ['mặt (Oxy)', [m[0], m[1], -m[2]]], ['trục Ox', [m[0], -m[1], -m[2]]]] as [string, number[]][]);
    const all = [P(it[1]), P([-m[0], -m[1], -m[2]]), P([m[0], m[1], -m[2]]), P([m[0], -m[1], -m[2]]), P([-m[0], m[1], m[2]])].filter((v, i, a) => a.indexOf(v) === i);
    const [opts, ai] = mix([all[0], ...all.slice(1, 4).filter(s => s !== all[0])]);
    return { q: <>Điểm đối xứng với <M t={`M${P(m)}`} /> qua {it[0]} là</>, opts: opts.map(opt), ans: ai, why: <>Qua gốc: đổi dấu cả ba; qua mặt <M t="(Oxy)" />: đổi dấu <M t="z" />; qua trục <M t="Ox" />: đổi dấu <M t="y, z" />.</> };
  }
  if (k === 2) {
    const a = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], b = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], ab = b.map((v, i) => v - a[i]);
    const [opts, ai] = mix([P(ab), P(a.map((v, i) => v - b[i])), P(a.map((v, i) => v + b[i])), P(ab.map((v, i) => (i === 2 ? -v : v)))].filter((v, i, s) => s.indexOf(v) === i).concat([P([0, 0, 1]), P([1, 1, 1])]).slice(0, 4));
    return { q: <>Cho <M t={`A${P(a)}`} />, <M t={`B${P(b)}`} />. Tọa độ <M t="\overrightarrow{AB}" /> là</>, opts: opts.map(opt), ans: ai, why: <>Lấy tọa độ điểm cuối trừ điểm đầu.</> };
  }
  if (k === 3) {
    const a = pickOne([[3, 4], [6, 8], [5, 12], [1, 0]]), z = rnd(-5, 5);
    return { q: <>Khoảng cách từ <M t={`M(${a[0]};\\ ${a[1]};\\ ${z})`} /> đến trục <M t="Oz" /> bằng</>, ans: Math.hypot(a[0], a[1]), why: <>Bằng khoảng cách từ <M t="O" /> tới hình chiếu <M t={`(${a[0]};\\ ${a[1]};\\ 0)`} />: <M t={`\\sqrt{${a[0]}^2 + ${a[1]}^2}`} />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Mọi điểm trên trục <M t="Oy" /> có dạng <M t="(0;\ y;\ 0)" />.</>, true, <>Hoành độ và cao độ bằng 0.</>],
    [<>Mọi điểm thuộc mặt <M t="(Oxz)" /> có <M t="x = 0" />.</>, false, <>Có <M t="y = 0" />.</>],
    [<><M t="\vec u = 2\vec i - \vec k" /> có tọa độ <M t="(2;\ 0;\ -1)" />.</>, true, <>Hệ số của <M t="\vec j" /> bằng 0.</>],
    [<>Ba vectơ <M t="\vec i, \vec j, \vec k" /> đôi một vuông góc.</>, true, <>Định nghĩa hệ trục.</>],
    [<>Tọa độ <M t="\overrightarrow{AB}" /> bằng tọa độ <M t="A" /> trừ tọa độ <M t="B" />.</>, false, <>Lấy <M t="B" /> trừ <M t="A" />.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L12_7({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: bóng đèn ở đâu', el: <RoomLab /> },
    { id: 'khai-niem', t: 'Hệ trục và tọa độ', el: <>
      <Box k="key" t="Hệ trục Oxyz"><p>Ba trục <M t="Ox, Oy, Oz" /> đôi một vuông góc tại <M t="O" />, với các vectơ đơn vị <M t="\vec i, \vec j, \vec k" />. Ba mặt phẳng tọa độ <M t="(Oxy), (Oyz), (Ozx)" />.</p></Box>
      <Box k="key" t="Tọa độ điểm, vectơ"><p><M t="M(x;\ y;\ z) \Leftrightarrow \overrightarrow{OM} = x\vec i + y\vec j + z\vec k" />. Vectơ <M t="\vec u = (a;\ b;\ c) \Leftrightarrow \vec u = a\vec i + b\vec j + c\vec k" />. Với <M t="A(x_A; y_A; z_A)" />, <M t="B(x_B; y_B; z_B)" />: <M t="\overrightarrow{AB} = (x_B - x_A;\ y_B - y_A;\ z_B - z_A)" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: đọc tọa độ', el: <>
      <ol className="todo"><li>Kéo ba thanh <M t="x, y, z" />, xem các đường gióng.</li><li>Chuyển sang tab phân tích vectơ: ba bước theo <M t="\vec i, \vec j, \vec k" />.</li><li>Xoay hình để nhìn từ trên xuống.</li></ol>
      <CoordLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: hình chiếu và đối xứng', el: <>
      <ProjLab />
      <Reveal q="Kết luận"><p>Chiếu lên mặt phẳng tọa độ hay trục: tọa độ nào không thuộc mặt (trục) đó thành 0. Đối xứng qua mặt, trục hay gốc: đổi dấu các tọa độ không thuộc chúng.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Bảng tra nhanh', el: <>
      <Box k="note" t="Với M(a; b; c)"><p>Chiếu lên <M t="(Oxy)" />: <M t="(a;\ b;\ 0)" />. Chiếu lên <M t="Ox" />: <M t="(a;\ 0;\ 0)" />. Đối xứng qua <M t="(Oxy)" />: <M t="(a;\ b;\ -c)" />. Qua <M t="Ox" />: <M t="(a;\ -b;\ -c)" />. Qua <M t="O" />: <M t="(-a;\ -b;\ -c)" />. Khoảng cách tới <M t="Oz" />: <M t="\sqrt{a^2 + b^2}" />; tới <M t="(Oxy)" />: <M t="|c|" />.</p></Box>
      <Stepper title={<>Cho <M t="A(1;\ 2;\ -1)" />, <M t="B(3;\ 0;\ 2)" />. Tìm <M t="D" /> để <M t="ABCD" /> là hình bình hành với <M t="C(4;\ 1;\ 3)" />.</>} steps={[
        <><M t="ABCD" /> là hình bình hành khi <M t="\overrightarrow{AD} = \overrightarrow{BC}" />.</>,
        <><M t="\overrightarrow{BC} = (1;\ 1;\ 1)" />.</>,
        <><M t="D = A + (1;\ 1;\ 1) = (2;\ 3;\ 0)" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Hình hộp chữ nhật <M t="OABC.O'A'B'C'" /> có <M t="A(3;0;0)" />, <M t="C(0;2;0)" />, <M t="O'(0;0;4)" />. Tìm tọa độ <M t="B'" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\overrightarrow{OB'} = \overrightarrow{OA} + \overrightarrow{OC} + \overrightarrow{OO'}" />, nên <M t="B'(3;\ 2;\ 4)" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Tìm điểm <M t="M" /> trên <M t="Oy" /> sao cho <M t="M" /> cách đều <M t="A(1;2;1)" /> và <M t="B(-1;0;3)" />.</p>
        <Reveal q="Xem lời giải"><p><M t="M(0; y; 0)" />. <M t="1 + (y-2)^2 + 1 = 1 + y^2 + 9" /> cho <M t="-4y + 6 = 10" />, <M t="y = -1" />. Vậy <M t="M(0;\ -1;\ 0)" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: máy bay không người lái và GPS', el: <>
      <p>Hệ thống điều khiển máy bay không người lái ghi vị trí bằng ba số: kinh độ, vĩ độ đổi ra mét theo hướng đông và bắc, cùng độ cao. Bản chất là một hệ trục <M t="Oxyz" /> đặt tại điểm cất cánh.</p>
      <Judge items={[
        ['Hai máy bay cùng (x; y) nhưng khác z thì ở hai độ cao khác nhau trên cùng một điểm mặt đất.', true, 'Cùng hình chiếu xuống \\((Oxy)\\).'],
        ['Điểm cất cánh có tọa độ (0; 0; 0).', true, 'Là gốc tọa độ.'],
        ['Độ cao âm nghĩa là máy bay ở dưới mặt đất xuất phát.', true, 'Ví dụ bay xuống thung lũng.'],
        ['Chỉ cần hai số để định vị máy bay.', false, 'Cần thêm độ cao.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: hình chiếu, điểm đối xứng, tọa độ vectơ <M t="\overrightarrow{AB}" />, khoảng cách tới trục, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-6" next="12-8" items={[
      ['Điểm', <M t="\overrightarrow{OM} = x\vec i + y\vec j + z\vec k" />],
      ['Vectơ', <M t="\overrightarrow{AB} = B - A" />],
      ['Chiếu', <>Tọa độ ngoài mặt thành 0</>],
      ['Đối xứng', <>Đổi dấu tọa độ ngoài</>],
    ]} /> },
  ];
  return <Page id="12-7" part={part} parts={parts} lead="Thêm một trục thứ ba vuông góc với mặt phẳng, mỗi điểm trong không gian được ghi bằng đúng ba con số. Mọi bài hình không gian có thể chuyển thành tính toán." />;
}
