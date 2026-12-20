import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, mix, type DrillQ } from '../../ui/kit';
import { BrakeLab, SecondLab, OscLab } from './lab';
import { Quiz15 } from './quiz';
import { terms } from '../../lib/fmt';

const opt = (t: string) => <M t={t} />;
const sg = (n: number) => (n < 0 ? `- ${-n}` : `+ ${n}`);

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  if (k === 0) {
    const a = rnd(1, 3), b = rnd(-4, 4), c = rnd(-5, 5), x0 = rnd(-2, 2), v = 12 * a * x0 * x0 + 6 * b * x0;
    return { q: <>Cho <M t={`f(x) = ${terms([[a, 'x^4'], [b, 'x^3'], [c, 'x']])}`} />. Tính <M t={`f''(${x0})`} />.</>, ans: v,
      why: <><M t={`f'(x) = ${terms([[4 * a, 'x^3'], [3 * b, 'x^2'], [c, '']])}`} />, <M t={`f''(x) = ${terms([[12 * a, 'x^2'], [6 * b, 'x']])}`} />, thay <M t={`x = ${x0}`} />: <M t={`${v}`} />.</> };
  }
  if (k === 1) {
    const items: [string, string, string[]][] = [
      ['\\sin x', '-\\sin x', ['\\sin x', '\\cos x', '-\\cos x']],
      ['\\cos 2x', '-4\\cos 2x', ['-2\\cos 2x', '4\\cos 2x', '-4\\sin 2x']],
      ['e^{3x}', '9e^{3x}', ['3e^{3x}', 'e^{3x}', '6e^{3x}']],
      ['\\ln x', '-\\tfrac1{x^2}', ['\\tfrac1{x^2}', '\\tfrac1x', '-\\tfrac1x']],
      ['\\tfrac1x', '\\tfrac2{x^3}', ['-\\tfrac2{x^3}', '-\\tfrac1{x^2}', '\\tfrac1{x^3}']],
    ];
    const [f, d, w] = pickOne(items);
    const [opts, ans] = mix([d, ...w]);
    return { q: <>Đạo hàm cấp hai của <M t={`y = ${f}`} /> là</>, opts: opts.map(opt), ans, why: <>Lấy đạo hàm hai lần, được <M t={d} />.</> };
  }
  if (k === 2) {
    const p = rnd(1, 3), q = rnd(5, 20), r = rnd(-3, 3), t0 = rnd(1, 4);
    const a = 6 * p * t0 + 2 * r;
    return { q: <>Vật chuyển động với <M t={`s(t) = ${terms([[p, 't^3'], [r, 't^2'], [q, 't']])}`} /> (mét, giây). Tính gia tốc tại <M t={`t = ${t0}`} /> (m/s²).</>, ans: a,
      why: <><M t={`v = s' = ${terms([[3 * p, 't^2'], [2 * r, 't'], [q, '']])}`} />, <M t={`a = s'' = ${terms([[6 * p, 't'], [2 * r, '']])}`} />, tại <M t={`t = ${t0}`} />: <M t={`${a}`} />.</> };
  }
  if (k === 3) {
    const p = rnd(1, 3), r = rnd(-4, 4), t = (-2 * r) / (6 * p);
    if (Math.abs(t * 100 - Math.round(t * 100)) > 1e-9 || t <= 0) return gen();
    return { q: <>Vật chuyển động với <M t={`s(t) = ${p === 1 ? '' : p}t^3 ${sg(r)}t^2 + 5t`} />. Tại thời điểm nào gia tốc bằng 0?</>, ans: t, tol: 0.01,
      why: <><M t={`a = ${terms([[6 * p, 't'], [2 * r, '']])} = 0`} />, nên <M t={`t = ${String(+t.toFixed(2)).replace('.', '{,}')}`} />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Gia tốc tức thời là đạo hàm cấp hai của quãng đường theo thời gian.</>, true, <><M t="a = v' = s''" />.</>],
    [<>Đạo hàm cấp hai của hàm bậc nhất bằng 0.</>, true, <>Đạo hàm cấp một là hằng số.</>],
    [<><M t="(\sin x)'' = \sin x" />.</>, false, <><M t="(\sin x)'' = -\sin x" />.</>],
    [<>Đạo hàm cấp hai của <M t="x^3" /> là <M t="3x^2" />.</>, false, <>Đó là đạo hàm cấp một; cấp hai là <M t="6x" />.</>],
    [<><M t="(e^x)'' = e^x" />.</>, true, <>Đạo hàm của <M t="e^x" /> luôn là chính nó.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L11_33({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: ô tô phanh gấp', el: <BrakeLab /> },
    { id: 'khai-niem', t: 'Đạo hàm cấp hai', el: <>
      <Box k="key" t="Định nghĩa"><p>Nếu hàm <M t="y = f(x)" /> có đạo hàm <M t="y' = f'(x)" /> và <M t="f'" /> lại có đạo hàm, thì đạo hàm của <M t="f'" /> gọi là đạo hàm cấp hai của <M t="f" />, kí hiệu <M t="y''" /> hay <M t="f''(x)" />.</p></Box>
      <Box k="key" t="Ý nghĩa cơ học"><p>Với chuyển động <M t="s = s(t)" />: <M t="v(t) = s'(t)" /> là vận tốc, <M t="a(t) = v'(t) = s''(t)" /> là gia tốc tức thời.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: đạo hàm của đạo hàm', el: <>
      <ol className="todo"><li>Chọn hàm số và di chuyển <M t="x_0" />.</li><li>Quan sát độ dốc của <M t="f" /> tại <M t="x_0" /> chính là tung độ điểm tím.</li><li>Độ dốc của đồ thị tím tại đó là <M t="f''(x_0)" />.</li></ol>
      <SecondLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: gia tốc trong dao động điều hòa', el: <>
      <OscLab />
      <Reveal q="Kết luận"><p>Với <M t="x = A\cos\omega t" />, ta có <M t="x'' = -\omega^2 x" />. Gia tốc luôn ngược dấu với li độ và tỉ lệ với nó: đây là phương trình của mọi dao động điều hòa trong Vật lí.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách tính đạo hàm cấp hai', el: <>
      <Box k="note" t="Hai lần đạo hàm"><p>Tính <M t="y'" />, rút gọn, rồi đạo hàm thêm một lần. Rút gọn <M t="y'" /> trước giúp lần thứ hai nhẹ hơn nhiều.</p></Box>
      <Box k="note" t="Bài toán chuyển động"><p>Cho <M t="s(t)" />: vận tốc là <M t="s'" />, gia tốc là <M t="s''" />. Vật dừng khi <M t="v = 0" />; gia tốc bằng 0 khi <M t="s'' = 0" />.</p></Box>
      <Stepper title={<>Cho <M t="s(t) = t^3 - 6t^2 + 9t" />. Tính gia tốc khi vận tốc bằng 0.</>} steps={[
        <><M t="v = 3t^2 - 12t + 9 = 0" /> khi <M t="t = 1" /> hoặc <M t="t = 3" />.</>,
        <><M t="a = s'' = 6t - 12" />.</>,
        <><M t="a(1) = -6" />, <M t="a(3) = 6" /> (m/s²).</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Tính đạo hàm cấp hai của <M t="y = x\ln x" />.</p>
        <Reveal q="Xem lời giải"><p><M t="y' = \ln x + 1" />, <M t="y'' = \tfrac1x" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Chứng minh <M t="y = \sin 2x" /> thỏa mãn <M t="y'' + 4y = 0" />.</p>
        <Reveal q="Xem lời giải"><p><M t="y' = 2\cos 2x" />, <M t="y'' = -4\sin 2x = -4y" />, nên <M t="y'' + 4y = 0" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: cảm giác trong thang máy', el: <>
      <p>Ta không cảm nhận được vận tốc của thang máy mà cảm nhận gia tốc: lúc thang bắt đầu đi lên, gia tốc dương làm ta thấy nặng hơn; lúc sắp dừng, gia tốc âm làm ta thấy nhẹ đi. Kĩ sư thiết kế để <M t="s''(t)" /> thay đổi từ từ cho người đi thấy êm.</p>
      <Judge items={[
        ['Thang đi đều thì gia tốc bằng 0.', true, 'Vận tốc không đổi nên \\(v\' = 0\\).'],
        ['Gia tốc là đạo hàm của vận tốc.', true, '\\(a = v\'\\).'],
        ['Thang đang đi lên thì gia tốc luôn dương.', false, 'Khi sắp dừng, thang vẫn đi lên nhưng gia tốc âm.'],
        ['\\(s\'\'(t) > 0\\) nghĩa là vận tốc đang tăng.', true, 'Đạo hàm của vận tốc dương.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: đạo hàm cấp hai của đa thức, của hàm sơ cấp, gia tốc tại một thời điểm, thời điểm gia tốc bằng 0, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-32" next="12-1" items={[
      ['Định nghĩa', <M t="f'' = (f')'" />],
      ['Gia tốc', <M t="a = v' = s''" />],
      ['Lượng giác', <M t="(\sin x)'' = -\sin x" />],
      ['Mũ', <M t="(e^{kx})'' = k^2e^{kx}" />],
      ['Dao động', <M t="x'' = -\omega^2 x" />],
    ]} /> },
  ];
  return <Page id="11-33" part={part} parts={parts} lead="Đạo hàm cho biết một đại lượng thay đổi nhanh thế nào. Đạo hàm cấp hai cho biết chính tốc độ ấy đang tăng hay giảm, như gia tốc của một chiếc xe." />;
}
