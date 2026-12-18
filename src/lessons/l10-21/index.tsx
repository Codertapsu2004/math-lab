import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { Tower, CircleLab, CondLab, sq, genTex } from './lab';
import { Quiz15 } from './quiz';
import { P } from '../../ui/Line';

const nz = (a: number, b: number) => { let v = 0; while (v === 0) v = rnd(a, b); return v; };
function gen(): DrillQ {
  const k = rnd(0, 4), a = rnd(-4, 4), b = rnd(-4, 4), R = rnd(1, 6);
  if (k === 0) {
    const [opts, ans] = mix([P(a, b), P(-a, -b), P(a, -b), P(b, a)].filter((v, i, s) => s.indexOf(v) === i).concat([P(-a, b), P(a + 1, b)]).slice(0, 4).map(t => <M t={t} />));
    return { q: <>Đường tròn <M t={`${sq('x', a)} + ${sq('y', b)} = ${R * R}`} /> có tâm là</>, opts, ans, why: <>Dạng <M t="(x - a)^2 + (y - b)^2 = R^2" /> cho tâm <M t={`I${P(a, b)}`} />; nhớ đổi dấu số đi cùng <M t="x, y" />.</> };
  }
  if (k === 1) {
    const c = a * a + b * b - R * R;
    return { q: <>Tính bán kính của đường tròn <M t={genTex(a, b, c)} />.</>, ans: R, tol: 1e-9, why: <><M t={`a = ${a},\\ b = ${b},\\ c = ${c}`} />, nên <M t={`R = \\sqrt{a^2 + b^2 - c} = \\sqrt{${a * a + b * b - c}} = ${R}`} />.</> };
  }
  if (k === 2) {
    const right = `${sq('x', a)} + ${sq('y', b)} = ${R * R}`;
    const cand = [right, `${sq('x', -a)} + ${sq('y', -b)} = ${R * R}`, `${sq('x', a)} + ${sq('y', b)} = ${R}`, `${sq('x', -a)} + ${sq('y', -b)} = ${R}`, `${sq('x', b)} + ${sq('y', a)} = ${R * R}`];
    const [opts, ans] = mix(cand.filter((v, i, s) => s.indexOf(v) === i).slice(0, 4).map(t => <M t={t} />));
    return { q: <>Phương trình đường tròn tâm <M t={`I${P(a, b)}`} />, bán kính <M t={`R = ${R}`} /> là</>, opts, ans, why: <>Vế phải là <M t={`R^2 = ${R * R}`} />, không phải <M t="R" />.</> };
  }
  if (k === 3) {
    const [u1, u2] = pickOne([[3, 4], [4, 3], [-3, 4], [3, -4], [0, 5], [5, 0], [1, 2], [2, -1], [-2, 1], [0, 3], [3, 0]]);
    const x0 = a + u1, y0 = b + u2, c = -(u1 * x0 + u2 * y0);
    const t = (k: number, v: string) => k === 0 ? '' : `${k < 0 ? '-' : ''}${Math.abs(k) === 1 ? '' : Math.abs(k)}${v}`;
    const lhs = [t(u1, 'x'), t(u2, 'y')].filter(Boolean).join(' + ').replace('+ -', '- ');
    return { q: <>Điểm <M t={`M${P(x0, y0)}`} /> nằm trên đường tròn tâm <M t={`I${P(a, b)}`} />. Tiếp tuyến tại <M t="M" /> có phương trình <M t={`${lhs} + c = 0`} />. Tìm <M t="c" />.</>, ans: c, tol: 1e-9, why: <>Pháp tuyến là <M t={`\\overrightarrow{IM} = ${P(u1, u2)}`} />. Thay <M t="M" />: <M t={`c = -(${u1}\\cdot ${x0 < 0 ? `(${x0})` : x0} + ${u2}\\cdot ${y0 < 0 ? `(${y0})` : y0}) = ${c}`} />.</> };
  }
  const p = nz(-4, 4), q = nz(-4, 4);
  return { q: <>Tìm số nguyên <M t="m" /> lớn nhất để <M t={`${genTex(p, q, 0).replace(' = 0', '')} + m = 0`} /> là phương trình đường tròn.</>, ans: p * p + q * q - 1, tol: 1e-9, why: <>Cần <M t={`a^2 + b^2 - c = ${p * p + q * q} - m > 0`} />, tức <M t={`m < ${p * p + q * q}`} />, nên <M t={`m = ${p * p + q * q - 1}`} />.</> };
}

export default function L10_21({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: vùng phủ sóng', el: <Tower /> },
    { id: 'khai-niem', t: 'Phương trình đường tròn', el: <>
      <p>Đường tròn tâm <M t="I(a;\,b)" />, bán kính <M t="R" /> là tập hợp những điểm <M t="M(x;\,y)" /> sao cho <M t="IM = R" />. Bình phương hai vế của <M t="\sqrt{(x - a)^2 + (y - b)^2} = R" /> ta được:</p>
      <Box k="key" t="Dạng chính tắc"><MB t="(x - a)^2 + (y - b)^2 = R^2." /></Box>
      <Box k="key" t="Dạng khai triển">
        <MB t="x^2 + y^2 - 2ax - 2by + c = 0" />
        <p>là phương trình đường tròn khi và chỉ khi <M t="a^2 + b^2 - c > 0" />. Khi đó tâm <M t="I(a;\,b)" />, bán kính <M t="R = \sqrt{a^2 + b^2 - c}" />.</p>
      </Box>
      <Box k="key" t="Tiếp tuyến tại một điểm">
        <p>Tiếp tuyến tại <M t="M_0(x_0;\,y_0)" /> của đường tròn tâm <M t="I(a;\,b)" /> nhận <M t="\overrightarrow{IM_0} = (x_0 - a;\,y_0 - b)" /> làm vectơ pháp tuyến:</p>
        <MB t="(x_0 - a)(x - x_0) + (y_0 - b)(y - y_0) = 0." />
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: kéo tâm, chỉnh bán kính', el: <>
      <ol className="todo"><li>Kéo tâm <M t="I" /> tới vài vị trí, đổi bán kính bằng thanh trượt.</li><li>So hai dạng phương trình: <M t="c" /> liên hệ thế nào với <M t="a, b, R" />?</li><li>Bật tiếp tuyến và trượt điểm <M t="M" /> quanh đường tròn.</li></ol>
      <CircleLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: không phải phương trình nào cũng là đường tròn', el: <>
      <p>Chỉnh <M t="a, b, c" /> và xem điều gì xảy ra khi <M t="c" /> tăng dần.</p>
      <CondLab />
      <Reveal q="Kết luận">
        <ul>
          <li>Chuyển về dạng <M t="(x - a)^2 + (y - b)^2 = a^2 + b^2 - c" />. Vế trái không âm, nên vế phải phải dương mới vẽ ra một đường tròn.</li>
          <li>Hệ số của <M t="x^2" /> và <M t="y^2" /> phải bằng nhau và không có số hạng <M t="xy" />. Nếu hệ số chung khác 1 thì chia cả hai vế cho nó trước.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Viết phương trình đường tròn"><p>Tìm tâm và bán kính. Qua ba điểm: thay ba điểm vào dạng khai triển, giải hệ tìm <M t="a, b, c" />. Tiếp xúc với đường thẳng <M t="\Delta" />: <M t="R = d(I, \Delta)" />.</p></Box>
      <Stepper title={<>Viết phương trình đường tròn đường kính <M t="AB" /> với <M t="A(1;\,2)" />, <M t="B(5;\,-2)" />.</>} steps={[
        <>Tâm là trung điểm: <M t="I(3;\,0)" />.</>,
        <><M t="R = IA = \sqrt{(1 - 3)^2 + 2^2} = \sqrt8" />, nên <M t="R^2 = 8" />.</>,
        <>Phương trình: <M t="(x - 3)^2 + y^2 = 8" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Tìm tâm và bán kính của <M t="x^2 + y^2 - 4x + 6y - 3 = 0" />.</p>
        <Reveal q="Xem lời giải"><p><M t="-2a = -4,\ -2b = 6" /> nên <M t="a = 2,\ b = -3,\ c = -3" />. Tâm <M t="I(2;\,-3)" />, <M t="R = \sqrt{4 + 9 + 3} = 4" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Viết phương trình đường tròn tâm <M t="I(1;\,1)" /> tiếp xúc với <M t="3x + 4y + 3 = 0" />.</p>
        <Reveal q="Xem lời giải"><p><M t="R = \dfrac{|3 + 4 + 3|}{5} = 2" />, nên <M t="(x - 1)^2 + (y - 1)^2 = 4" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Viết tiếp tuyến của <M t="(x - 1)^2 + (y + 2)^2 = 25" /> tại <M t="M(4;\,2)" />.</p>
        <Reveal q="Xem lời giải"><p><M t="\overrightarrow{IM} = (3;\,4)" />, tiếp tuyến: <M t="3(x - 4) + 4(y - 2) = 0" />, tức <M t="3x + 4y - 20 = 0" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: định vị và bánh xe', el: <>
      <p>Định vị GPS dựa trên khoảng cách tới các vệ tinh: mỗi khoảng cách cho một đường tròn (trong không gian là mặt cầu) và giao của chúng là vị trí của bạn. Trên mặt phẳng, hai đường tròn cắt nhau ở tối đa hai điểm, đường tròn thứ ba chọn ra một điểm duy nhất.</p>
      <Judge items={[
        ['\\(x^2 + y^2 + 2x + 4y + 10 = 0\\) là phương trình đường tròn.', false, '\\(1 + 4 - 10 < 0\\).'],
        ['\\(2x^2 + 2y^2 - 4x = 0\\) là phương trình đường tròn.', true, 'Chia cho 2: \\(x^2 + y^2 - 2x = 0\\), tâm \\((1;\\,0)\\), \\(R = 1\\).'],
        ['Tiếp tuyến tại \\(M\\) vuông góc với bán kính \\(IM\\).', true, 'Vì thế \\(\\overrightarrow{IM}\\) là vectơ pháp tuyến.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Năm dạng: tìm tâm, tìm bán kính, viết phương trình, tiếp tuyến, điều kiện là đường tròn.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-20" next="10-22" items={[
      ['Chính tắc', <M t="(x - a)^2 + (y - b)^2 = R^2" />],
      ['Khai triển', <M t="x^2 + y^2 - 2ax - 2by + c = 0" />],
      ['Điều kiện', <M t="a^2 + b^2 - c > 0" />],
      ['Bán kính', <M t="R = \sqrt{a^2 + b^2 - c}" />],
      ['Tiếp tuyến tại M', <>pháp tuyến <M t="\overrightarrow{IM}" /></>],
      ['Tiếp xúc đường thẳng', <M t="R = d(I, \Delta)" />],
    ]} /> },
  ];
  return <Page id="10-21" part={part} parts={parts} lead="Mọi điểm cách tâm một khoảng R tạo thành đường tròn. Viết điều đó bằng tọa độ, bạn có phương trình đường tròn và cách tìm tiếp tuyến chỉ bằng một vectơ." />;
}
