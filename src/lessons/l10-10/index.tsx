import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, mix, type DrillQ } from '../../ui/kit';
import { Chart, CoordLab, OpsLab, MidLab } from './lab';
import { Quiz15 } from './quiz';

const P = (x: number, y: number) => `(${x};\\,${y})`;
function gen(): DrillQ {
  const k = rnd(0, 3);
  const r = () => rnd(-5, 5);
  const a = [r(), r()], b = [r(), r()], c = [r(), r()];
  let q: React.ReactNode, right: [number, number], wrong: [number, number][], why: React.ReactNode;
  if (k === 0) {
    right = [b[0] - a[0], b[1] - a[1]]; wrong = [[a[0] - b[0], a[1] - b[1]], [a[0] + b[0], a[1] + b[1]], [b[0] - a[0], a[1] - b[1]]];
    q = <>Cho <M t={`A${P(a[0], a[1])},\\ B${P(b[0], b[1])}`} />. Tọa độ <M t="\overrightarrow{AB}" /> là</>;
    why = <>Lấy tọa độ điểm cuối trừ điểm đầu.</>;
  } else if (k === 1) {
    if ((a[0] + b[0]) % 2) b[0]++; if ((a[1] + b[1]) % 2) b[1]++;
    right = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; wrong = [[a[0] + b[0], a[1] + b[1]], [(b[0] - a[0]) / 2, (b[1] - a[1]) / 2], [(a[0] + b[0]) / 2, -(a[1] + b[1]) / 2]];
    q = <>Trung điểm của <M t={`A${P(a[0], a[1])},\\ B${P(b[0], b[1])}`} /> là</>;
    why = <>Trung bình cộng từng tọa độ.</>;
  } else if (k === 2) {
    const sx = a[0] + b[0] + c[0], sy = a[1] + b[1] + c[1];
    c[0] += (3 - ((sx % 3) + 3) % 3) % 3; c[1] += (3 - ((sy % 3) + 3) % 3) % 3;
    right = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3]; wrong = [[a[0] + b[0] + c[0], a[1] + b[1] + c[1]], [right[1], right[0]], [right[0] + 1, right[1] - 1]];
    q = <>Trọng tâm tam giác <M t={`A${P(a[0], a[1])},\\ B${P(b[0], b[1])},\\ C${P(c[0], c[1])}`} /> là</>;
    why = <>Trung bình cộng tọa độ ba đỉnh.</>;
  } else {
    const m = rnd(2, 3);
    right = [m * a[0] - b[0], m * a[1] - b[1]]; wrong = [[m * a[0] + b[0], m * a[1] + b[1]], [a[0] - m * b[0], a[1] - m * b[1]], [m * (a[0] - b[0]), m * (a[1] - b[1])]];
    q = <>Cho <M t={`\\vec a = ${P(a[0], a[1])},\\ \\vec b = ${P(b[0], b[1])}`} />. Tọa độ <M t={`${m}\\vec a - \\vec b`} /> là</>;
    why = <>Nhân rồi trừ theo từng tọa độ.</>;
  }
  const seen = new Set([right.join()]);
  const w = wrong.filter(t => { const s = t.join(); if (seen.has(s)) return false; seen.add(s); return true; });
  while (w.length < 3) { const t: [number, number] = [right[0] + rnd(-2, 2), right[1] + rnd(-2, 2)]; if (!seen.has(t.join())) { seen.add(t.join()); w.push(t); } }
  const [opts, ans] = mix([right, ...w.slice(0, 3)].map(t => <M t={P(t[0], t[1])} />));
  return { q, opts, ans, why: <>{why} Kết quả <M t={P(right[0], right[1])} />.</> };
}

export default function L10_10({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: vị trí con tàu trên hải đồ', el: <Chart /> },
    { id: 'khai-niem', t: 'Tọa độ của vectơ và của điểm', el: <>
      <Box k="key" t="Định nghĩa">
        <p>Trên hệ trục <M t="Oxy" />, <M t="\vec i = (1;\,0)" />, <M t="\vec j = (0;\,1)" /> là hai vectơ đơn vị. Mỗi vectơ viết được duy nhất <M t="\vec u = x\vec i + y\vec j" />; ta nói <M t="\vec u = (x;\,y)" />.</p>
        <p>Tọa độ điểm <M t="M" /> là tọa độ của <M t="\overrightarrow{OM}" />.</p>
      </Box>
      <Box k="key" t="Công thức">
        <MB t="\overrightarrow{AB} = (x_B - x_A;\,y_B - y_A),\qquad AB = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}." />
        <MB t="\vec u \pm \vec v = (x \pm x';\,y \pm y'),\quad k\vec u = (kx;\,ky),\quad |\vec u| = \sqrt{x^2 + y^2}." />
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: kéo vectơ trên hệ trục', el: <>
      <ol className="todo"><li>Kéo đầu <M t="\vec u" />: xem <M t="\vec u" /> tách thành phần theo <M t="\vec i" /> (hồng) và <M t="\vec j" /> (xanh lá).</li><li>Chuyển sang <b>Vectơ AB bất kì</b>, kéo <M t="A" />, <M t="B" />: hai cạnh góc vuông nét đứt chính là hai tọa độ.</li></ol>
      <CoordLab />
      <h3 className="sub">Cộng, trừ, nhân với số bằng tọa độ</h3>
      <OpsLab />
      <Reveal q="Bạn thấy gì?">
        <ul>
          <li>Phép toán trên vectơ thành phép toán trên từng tọa độ.</li>
          <li>Vectơ không đổi khi tịnh tiến, nên <M t="\overrightarrow{AB}" /> chỉ phụ thuộc hiệu tọa độ.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'quan-sat', t: 'Quan sát: tọa độ trung điểm và trọng tâm', el: <><p>Kéo ba đỉnh và đọc tọa độ <M t="I" /> (trung điểm <M t="AB" />), <M t="G" /> (trọng tâm).</p><MidLab /></> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Hai vectơ cùng phương"><p><M t="\vec u = (x;\,y)" />, <M t="\vec v = (x';\,y')" /> cùng phương <M t="\iff xy' - x'y = 0" />.</p></Box>
      <Box k="note" t="Ba điểm thẳng hàng"><p>Kiểm tra <M t="\overrightarrow{AB}" /> và <M t="\overrightarrow{AC}" /> cùng phương.</p></Box>
      <Box k="note" t="Tìm đỉnh hình bình hành"><p><M t="ABCD" /> là hình bình hành <M t="\iff \overrightarrow{AD} = \overrightarrow{BC}" />, rồi so từng tọa độ.</p></Box>
      <Stepper title={<>Cho <M t="A(1;\,2),\ B(3;\,6),\ C(-1;\,-2)" />. Ba điểm có thẳng hàng không?</>} steps={[
        <><M t="\overrightarrow{AB} = (2;\,4)" />, <M t="\overrightarrow{AC} = (-2;\,-4)" />.</>,
        <><M t="2\cdot(-4) - (-2)\cdot 4 = 0" />: hai vectơ cùng phương.</>,
        <>Có chung điểm <M t="A" />, nên <M t="A, B, C" /> thẳng hàng (thực ra <M t="\overrightarrow{AC} = -\overrightarrow{AB}" />, <M t="A" /> là trung điểm <M t="BC" />).</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Cho <M t="\vec a = (1;\,2),\ \vec b = (3;\,-1)" />. Phân tích <M t="\vec c = (5;\,3)" /> theo <M t="\vec a, \vec b" />.</p>
        <Reveal q="Xem lời giải"><p>Tìm <M t="h, k" />: <M t="h + 3k = 5" />, <M t="2h - k = 3" />. Giải ra <M t="h = 2,\ k = 1" />. Vậy <M t="\vec c = 2\vec a + \vec b" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Tam giác <M t="ABC" /> có <M t="A(2;\,3),\ B(-1;\,0)" /> và trọng tâm <M t="G(1;\,1)" />. Tìm <M t="C" />.</p>
        <Reveal q="Xem lời giải"><p><M t="x_C = 3x_G - x_A - x_B = 3 - 2 + 1 = 2" />, <M t="y_C = 3y_G - y_A - y_B = 3 - 3 - 0 = 0" />. Vậy <M t="C(2;\,0)" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: định vị và đồ họa máy tính', el: <>
      <p>Màn hình, bản đồ số, trò chơi điện tử đều lưu vị trí bằng tọa độ. Di chuyển một nhân vật là cộng thêm một vectơ vận tốc vào tọa độ của nó sau mỗi khung hình.</p>
      <Judge items={[
        ['Nhân vật ở \\((2;\\,3)\\), mỗi khung hình dịch \\((1;\\,-1)\\). Sau 3 khung hình nó ở \\((5;\\,0)\\).', true, '\\((2;\\,3) + 3(1;\\,-1) = (5;\\,0)\\).'],
        ['Hai điểm có cùng hoành độ thì vectơ nối chúng cùng phương với \\(\\vec i\\).', false, 'Hiệu hoành độ bằng 0, vectơ có dạng \\((0;\\,y)\\): cùng phương với \\(\\vec j\\).'],
        ['\\(|\\vec u| = |x| + |y|\\) với \\(\\vec u = (x;\\,y)\\).', false, '\\(|\\vec u| = \\sqrt{x^2 + y^2}\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Bốn dạng xen kẽ: vectơ <M t="\overrightarrow{AB}" />, trung điểm, trọng tâm, biểu thức vectơ.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-9" next="10-11" items={[
      ['Tọa độ vectơ', <><M t="\vec u = x\vec i + y\vec j \iff \vec u = (x;\,y)" /></>],
      ['Vectơ AB', <><M t="(x_B - x_A;\,y_B - y_A)" /></>],
      ['Phép toán', <>làm theo từng tọa độ</>],
      ['Trung điểm', <><M t="\left(\tfrac{x_A + x_B}{2};\,\tfrac{y_A + y_B}{2}\right)" /></>],
      ['Trọng tâm', <><M t="\left(\tfrac{x_A + x_B + x_C}{3};\,\tfrac{y_A + y_B + y_C}{3}\right)" /></>],
      ['Cùng phương', <><M t="xy' - x'y = 0" /></>],
    ]} /> },
  ];
  return <Page id="10-10" part={part} parts={parts} lead="Gắn vectơ lên hệ trục tọa độ, mọi phép toán hình học trở thành phép cộng, trừ, nhân những con số. Bạn kéo vectơ trên lưới và đọc tọa độ thay đổi ngay." />;
}
