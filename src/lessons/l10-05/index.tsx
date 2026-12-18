import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { Crane, UnitLab, SpecialTable } from './lab';
import { Quiz15 } from './quiz';

const VAL: Record<number, [string, string]> = { 0: ['0', '1'], 30: ['\\tfrac12', '\\tfrac{\\sqrt3}{2}'], 45: ['\\tfrac{\\sqrt2}{2}', '\\tfrac{\\sqrt2}{2}'], 60: ['\\tfrac{\\sqrt3}{2}', '\\tfrac12'], 90: ['1', '0'], 120: ['\\tfrac{\\sqrt3}{2}', '-\\tfrac12'], 135: ['\\tfrac{\\sqrt2}{2}', '-\\tfrac{\\sqrt2}{2}'], 150: ['\\tfrac12', '-\\tfrac{\\sqrt3}{2}'], 180: ['0', '-1'] };
const POOL = ['0', '1', '-1', '\\tfrac12', '-\\tfrac12', '\\tfrac{\\sqrt2}{2}', '-\\tfrac{\\sqrt2}{2}', '\\tfrac{\\sqrt3}{2}', '-\\tfrac{\\sqrt3}{2}'];
const TRIP: [number, number, number][] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
function gen(): DrillQ {
  if (Math.random() < 0.6) {
    const d = pickOne(Object.keys(VAL).map(Number)), f = rnd(0, 1);
    const right = VAL[d][f];
    const wrong = POOL.filter(v => v !== right).sort(() => Math.random() - 0.5).slice(0, 3);
    const [opts, ans] = mix([right, ...wrong].map(t => <M t={t} />));
    return { q: <>Tính <M t={`${f ? '\\cos' : '\\sin'} ${d}^\\circ`} />.</>, opts, ans, why: <>{d > 90 ? <>Dùng góc bù: <M t={`${f ? '\\cos' : '\\sin'} ${d}^\\circ = ${f ? '-\\cos' : '\\sin'} ${180 - d}^\\circ`} />. </> : null}Kết quả <M t={right} />.</> };
  }
  const [p, q, r] = pickOne(TRIP), obtuse = Math.random() < .5;
  const c = (obtuse ? -1 : 1) * q / r;
  return { q: <>Cho <M t={`\\sin\\alpha = \\dfrac{${p}}{${r}}`} /> với <M t="\alpha" /> là góc {obtuse ? 'tù' : 'nhọn'}. Tính <M t="\cos\alpha" /> (viết dạng số thập phân, làm tròn đến hàng phần trăm).</>, ans: c, tol: 0.006, why: <><M t={`\\cos^2\\alpha = 1 - \\dfrac{${p * p}}{${r * r}} = \\dfrac{${q * q}}{${r * r}}`} />, góc {obtuse ? 'tù nên cos âm' : 'nhọn nên cos dương'}: <M t={`\\cos\\alpha = ${obtuse ? '-' : ''}\\dfrac{${q}}{${r}}`} />.</> };
}

export default function L10_05({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: cần cẩu nâng lên quá 90°', el: <Crane /> },
    { id: 'khai-niem', t: 'Định nghĩa trên nửa đường tròn đơn vị', el: <>
      <Box k="key" t="Định nghĩa">
        <p>Trên nửa đường tròn đơn vị (tâm <M t="O" />, bán kính 1, nằm phía trên trục Ox), lấy điểm <M t="M(x_0;\,y_0)" /> sao cho <M t="\widehat{xOM} = \alpha" /> với <M t="0^\circ \le \alpha \le 180^\circ" />. Khi đó</p>
        <MB t="\sin\alpha = y_0,\quad \cos\alpha = x_0,\quad \tan\alpha = \frac{y_0}{x_0}\ (x_0 \ne 0),\quad \cot\alpha = \frac{x_0}{y_0}\ (y_0 \ne 0)." />
      </Box>
      <p>Với góc nhọn, định nghĩa này trùng với tỉ số lượng giác trong tam giác vuông bạn đã học ở lớp 9: tam giác vuông có cạnh huyền <M t="OM = 1" />.</p>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: kéo điểm M trên nửa đường tròn', el: <>
      <ol className="todo"><li>Kéo <b>M</b> từ <M t="0^\circ" /> lên <M t="90^\circ" />, theo dõi dấu của cos.</li><li>Kéo tiếp từ <M t="90^\circ" /> đến <M t="180^\circ" />.</li><li>Dừng ở <M t="90^\circ" />, đọc <M t="\tan" />. Dừng ở <M t="0^\circ" /> và <M t="180^\circ" />, đọc <M t="\cot" />.</li></ol>
      <UnitLab />
      <Reveal q="Bạn thấy gì?">
        <ul>
          <li><M t="\sin\alpha \ge 0" /> với mọi <M t="\alpha" /> từ <M t="0^\circ" /> đến <M t="180^\circ" /> (M luôn ở phía trên Ox).</li>
          <li><M t="\cos\alpha > 0" /> khi góc nhọn, <M t="\cos\alpha < 0" /> khi góc tù. Do đó <M t="\tan, \cot" /> âm khi góc tù.</li>
          <li><M t="\tan 90^\circ" /> và <M t="\cot 0^\circ,\ \cot 180^\circ" /> không xác định.</li>
          <li>Vì <M t="OM = 1" />: <M t="\sin^2\alpha + \cos^2\alpha = 1" />.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'quan-sat', t: 'Quan sát: hai góc bù nhau', el: <>
      <p>Bật <b>Hiện góc bù</b> ở hình trên, rồi kéo M. Điểm <M t="M'" /> ứng với góc <M t="180^\circ - \alpha" />. So hai hàng trong bảng.</p>
      <Reveal q="Kết luận">
        <p><M t="M" /> và <M t="M'" /> đối xứng nhau qua trục Oy, nên</p>
        <MB t="\sin(180^\circ - \alpha) = \sin\alpha,\quad \cos(180^\circ - \alpha) = -\cos\alpha,\quad \tan(180^\circ - \alpha) = -\tan\alpha,\quad \cot(180^\circ - \alpha) = -\cot\alpha." />
      </Reveal>
      <h3 className="sub">Bảng giá trị đặc biệt</h3>
      <SpecialTable />
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Tính giá trị của góc tù">
        <p>Đưa về góc nhọn bằng góc bù, rồi dùng bảng: ví dụ <M t="\cos 150^\circ = -\cos 30^\circ = -\tfrac{\sqrt3}{2}" />.</p>
      </Box>
      <Box k="note" t="Biết một giá trị, tìm các giá trị còn lại">
        <p>Dùng <M t="\sin^2\alpha + \cos^2\alpha = 1" />, <M t="\tan\alpha = \tfrac{\sin\alpha}{\cos\alpha}" />, <M t="1 + \tan^2\alpha = \tfrac{1}{\cos^2\alpha}" />. Chọn dấu theo góc nhọn hay tù.</p>
      </Box>
      <Stepper title={<>Cho <M t="\cos\alpha = -\tfrac{1}{3}" />. Tính <M t="\sin\alpha" /> và <M t="\tan\alpha" />.</>} steps={[
        <><M t="\cos\alpha < 0" /> nên <M t="\alpha" /> là góc tù, <M t="\sin\alpha > 0" />.</>,
        <><M t="\sin^2\alpha = 1 - \tfrac19 = \tfrac89" />, nên <M t="\sin\alpha = \tfrac{2\sqrt2}{3}" />.</>,
        <><M t="\tan\alpha = \dfrac{2\sqrt2/3}{-1/3} = -2\sqrt2" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Tính <M t="A = \sin 120^\circ \cdot \cos 150^\circ + \tan 135^\circ" />.</p>
        <Reveal q="Xem lời giải"><p><M t="A = \tfrac{\sqrt3}{2}\cdot\left(-\tfrac{\sqrt3}{2}\right) + (-1) = -\tfrac34 - 1 = -\tfrac74" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Chứng minh trong tam giác <M t="ABC" />: <M t="\sin A = \sin(B + C)" /> và <M t="\cos A = -\cos(B + C)" />.</p>
        <Reveal q="Xem lời giải"><p><M t="A = 180^\circ - (B + C)" />, áp dụng công thức góc bù.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: đọc góc bằng máy tính cầm tay', el: <>
      <p>Máy tính cầm tay (để ở chế độ độ, chữ D trên màn hình) cho giá trị lượng giác của mọi góc, và ngược lại tìm góc từ giá trị bằng phím <b>SHIFT sin</b>, <b>SHIFT cos</b>.</p>
      <Judge items={[
        ['\\(\\cos 100^\\circ \\approx -0{,}17\\).', true, 'Góc tù nên cos âm, \\(\\cos 100^\\circ = -\\cos 80^\\circ \\approx -0{,}17\\).'],
        ['Biết \\(\\sin\\alpha = 0{,}5\\) thì chắc chắn \\(\\alpha = 30^\\circ\\).', false, 'Còn \\(\\alpha = 150^\\circ\\). SHIFT sin chỉ trả về góc nhọn, phải tự xét góc bù.'],
        ['Biết \\(\\cos\\alpha = -0{,}5\\) thì \\(\\alpha = 120^\\circ\\).', true, 'Trong khoảng \\(0^\\circ\\) đến \\(180^\\circ\\) cos xác định duy nhất góc.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Hai dạng xen kẽ: giá trị đặc biệt và tính cos khi biết sin.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-4" next="10-6" items={[
      ['Định nghĩa', <><M t="M(\cos\alpha;\,\sin\alpha)" /> trên nửa đường tròn đơn vị</>],
      ['Dấu', <>sin luôn không âm; cos, tan, cot âm khi góc tù</>],
      ['Góc bù', <><M t="\sin(180^\circ - \alpha) = \sin\alpha" />, các giá trị khác đổi dấu</>],
      ['Hệ thức', <><M t="\sin^2\alpha + \cos^2\alpha = 1,\ \tan\alpha\cot\alpha = 1" /></>],
      ['Không xác định', <><M t="\tan 90^\circ" />; <M t="\cot 0^\circ,\ \cot 180^\circ" /></>],
      ['Mẹo', <>biết sin, góc có thể là α hoặc 180° − α</>],
    ]} /> },
  ];
  return <Page id="10-5" part={part} parts={parts} lead="Tỉ số lượng giác không còn dừng ở góc nhọn. Bạn kéo một điểm trên nửa đường tròn đơn vị và thấy sin, cos của mọi góc từ 0° đến 180° hiện ra ngay trên tọa độ." />;
}
