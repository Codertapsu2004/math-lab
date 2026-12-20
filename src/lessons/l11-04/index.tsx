import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, type DrillQ } from '../../ui/kit';
import { opts4, solSin, solCos, solTan, exactTex, radTex, DEG } from '../../ui/Trig';
import { Waves, SolveLab, CountLab } from './lab';
import { Quiz15 } from './quiz';

const SA = [-90, -60, -45, -30, 0, 30, 45, 60, 90], CA = [0, 30, 45, 60, 90, 120, 135, 150, 180], TA = [-60, -45, -30, 0, 30, 45, 60];
function gen(): DrillQ {
  const k = rnd(0, 5);
  if (k === 0) {
    const a = pickOne(SA), m = exactTex(Math.sin(a * DEG))!;
    const w = [a === 0 ? 'x = k2\\pi' : solSin(-a), Math.abs(a) === 90 || a === 0 ? solCos(90) : `x = \\pm ${radTex(a)} + k2\\pi`, a === 0 ? solCos(0) : `x = ${radTex(a)} + k\\pi`, solSin(30), solSin(-60)];
    const [opts, ans] = opts4(solSin(a), w);
    return { q: <>Giải phương trình <M t={`\\sin x = ${m}`} />.</>, opts, ans, why: <><M t={`${m} = \\sin\\left(${radTex(a)}\\right)`} />, rồi dùng <M t="x = \alpha + k2\pi" /> hoặc <M t="x = \pi - \alpha + k2\pi" />.</> };
  }
  if (k === 1) {
    const a = pickOne(CA), m = exactTex(Math.cos(a * DEG))!;
    const w = [solCos(180 - a), a % 90 === 0 ? solSin(a === 90 ? 0 : 90) : `x = ${radTex(a)} + k2\\pi`, a % 90 === 0 ? solCos(a === 0 ? 90 : 0) : solSin(90 - a), solCos(60), solCos(135)];
    const [opts, ans] = opts4(solCos(a), w);
    return { q: <>Giải phương trình <M t={`\\cos x = ${m}`} />.</>, opts, ans, why: <>Nghiệm của <M t="\cos x = \cos\alpha" /> là <M t="x = \pm\alpha + k2\pi" />; ba trường hợp đặc biệt <M t="m = 0, \pm 1" /> viết gọn thành một họ.</> };
  }
  if (k === 2) {
    const a = pickOne(TA), m = exactTex(Math.tan(a * DEG))!;
    const [opts, ans] = opts4(solTan(a), [a === 0 ? solTan(45) : solTan(-a), a === 0 ? 'x = k2\\pi' : `x = ${radTex(a)} + k2\\pi`, solTan(a === 0 ? -45 : 90 - a), solTan(60), solTan(-30)]);
    return { q: <>Giải phương trình <M t={`\\tan x = ${m}`} />.</>, opts, ans, why: <>Hàm tan có chu kì <M t="\pi" />, nên <M t="\tan x = \tan\alpha \iff x = \alpha + k\pi" />.</> };
  }
  if (k === 3) {
    const n = rnd(1, 4);
    return { q: <>Phương trình <M t="\sin x = \tfrac12" /> có bao nhiêu nghiệm thuộc đoạn <M t={`[0;\\ ${2 * n}\\pi]`} />?</>, ans: 2 * n, tol: 1e-9, why: <>Mỗi chu kì <M t="2\pi" /> có đúng hai nghiệm <M t="\tfrac{\pi}{6}" /> và <M t="\tfrac{5\pi}{6}" /> (cộng thêm <M t="k2\pi" />); {n} chu kì cho {2 * n} nghiệm.</> };
  }
  if (k === 4) {
    const c = rnd(-3, 3), f = pickOne(['sin', 'cos']);
    const r = `[${c - 1};\\,${c + 1}]`;
    const [opts, ans] = opts4(r, [`(${c - 1};\\,${c + 1})`, `[${-c - 1};\\,${-c + 1}]`, `[-1;\\,1]`, `[${c};\\,${c + 2}]`]);
    return { q: <>Phương trình <M t={`\\${f} x = m ${c < 0 ? '+' : '-'} ${Math.abs(c)}`} /> có nghiệm khi và chỉ khi <M t="m" /> thuộc</>, opts, ans, why: <>Cần <M t={`-1 \\le m ${c < 0 ? '+' : '-'} ${Math.abs(c)} \\le 1`} />, tức <M t={`${c - 1} \\le m \\le ${c + 1}`} />.</> };
  }
  const b = pickOne([2, 3]), a = pickOne([30, 45, 60]), m = exactTex(Math.sin(a * DEG))!;
  return { q: <>Tìm nghiệm dương nhỏ nhất của <M t={`\\sin ${b}x = ${m}`} /> (tính bằng độ).</>, ans: a / b, tol: 1e-6, why: <><M t={`${b}x = ${a}^\\circ + k360^\\circ`} /> hoặc <M t={`${b}x = ${180 - a}^\\circ + k360^\\circ`} />. Nghiệm dương nhỏ nhất là <M t={`x = ${a}^\\circ : ${b} = ${String(a / b).replace('.', '{,}')}^\\circ`} />.</> };
}

export default function L11_04({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: một đường ngang, vô số giao điểm', el: <Waves /> },
    { id: 'khai-niem', t: 'Công thức nghiệm', el: <>
      <p>Phương trình lượng giác cơ bản có dạng <M t="\sin x = m" />, <M t="\cos x = m" />, <M t="\tan x = m" />, <M t="\cot x = m" />. Ta tìm một góc <M t="\alpha" /> có giá trị lượng giác bằng <M t="m" />, rồi dùng tính tuần hoàn để viết mọi nghiệm.</p>
      <Box k="key" t="Phương trình sin x = m">
        <p>Vô nghiệm nếu <M t="|m| > 1" />. Nếu <M t="|m| \le 1" />, chọn <M t="\alpha" /> với <M t="\sin\alpha = m" />:</p>
        <MB t="\sin x = \sin\alpha \iff x = \alpha + k2\pi\ \ \text{hoặc}\ \ x = \pi - \alpha + k2\pi\quad(k\in\mathbb Z)." />
      </Box>
      <Box k="key" t="Phương trình cos x = m">
        <p>Vô nghiệm nếu <M t="|m| > 1" />. Nếu <M t="|m| \le 1" />, chọn <M t="\alpha" /> với <M t="\cos\alpha = m" />:</p>
        <MB t="\cos x = \cos\alpha \iff x = \pm\alpha + k2\pi\quad(k\in\mathbb Z)." />
      </Box>
      <Box k="key" t="Phương trình tan x = m, cot x = m">
        <p>Luôn có nghiệm với mọi <M t="m" />:</p>
        <MB t="\tan x = \tan\alpha \iff x = \alpha + k\pi,\qquad \cot x = \cot\alpha \iff x = \alpha + k\pi." />
      </Box>
      <Box k="note" t="Ba trường hợp đặc biệt"><MB t="\sin x = 0 \iff x = k\pi,\quad \sin x = 1 \iff x = \tfrac{\pi}{2} + k2\pi,\quad \cos x = 0 \iff x = \tfrac{\pi}{2} + k\pi,\quad \cos x = -1 \iff x = \pi + k2\pi." /></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: giải trên đường tròn và trên đồ thị', el: <>
      <ol className="todo"><li>Chọn loại phương trình, rồi kéo thanh trượt để đổi <M t="m" /> qua các giá trị đặc biệt.</li><li>Trên đường tròn: với sin, đường ngang cắt ở hai điểm đối xứng qua <M t="Oy" />; với cos, đường đứng cắt ở hai điểm đối xứng qua <M t="Ox" />; với tan, một đường thẳng qua <M t="O" /> cắt ở hai điểm đối xứng qua <M t="O" />.</li><li>So số giao điểm trên đồ thị với công thức nghiệm.</li></ol>
      <SolveLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: nghiệm thuộc một khoảng', el: <>
      <CountLab />
      <Reveal q="Kết luận">
        <p>Mỗi họ nghiệm <M t="x = \alpha + k2\pi" /> góp đúng một nghiệm vào mỗi đoạn dài <M t="2\pi" />. Muốn đếm nghiệm trong <M t="[a;\,b]" />, giải bất phương trình <M t="a \le \alpha + k2\pi \le b" /> để tìm các số nguyên <M t="k" />.</p>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Góc là một biểu thức"><p>Với <M t="\sin(ax + b) = m" />, đặt <M t="u = ax + b" />, giải theo <M t="u" /> rồi suy ra <M t="x" />. Nhớ chia cả phần <M t="k2\pi" /> cho <M t="a" />.</p></Box>
      <Box k="note" t="Đưa về cùng một hàm"><p><M t="\sin u = \sin v \iff u = v + k2\pi" /> hoặc <M t="u = \pi - v + k2\pi" />; <M t="\sin u = \cos v" /> thì viết <M t="\cos v = \sin\left(\tfrac{\pi}{2} - v\right)" />.</p></Box>
      <Stepper title={<>Giải <M t="\cos\left(2x - \tfrac{\pi}{3}\right) = \tfrac12" />.</>} steps={[
        <><M t="2x - \tfrac{\pi}{3} = \pm\tfrac{\pi}{3} + k2\pi" />.</>,
        <><M t="2x = \tfrac{2\pi}{3} + k2\pi" /> hoặc <M t="2x = k2\pi" />.</>,
        <><M t="x = \tfrac{\pi}{3} + k\pi" /> hoặc <M t="x = k\pi" /> <M t="(k\in\mathbb Z)" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Giải <M t="\sin x = -\tfrac{\sqrt2}{2}" />.</p>
        <Reveal q="Xem lời giải"><p><M t="-\tfrac{\sqrt2}{2} = \sin\left(-\tfrac{\pi}{4}\right)" />, nên <M t="x = -\tfrac{\pi}{4} + k2\pi" /> hoặc <M t="x = \tfrac{5\pi}{4} + k2\pi" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Giải <M t="\tan(x + 15^\circ) = 1" />.</p>
        <Reveal q="Xem lời giải"><p><M t="x + 15^\circ = 45^\circ + k180^\circ" />, nên <M t="x = 30^\circ + k180^\circ" />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 3.</b> Giải <M t="\sin 3x = \sin x" />.</p>
        <Reveal q="Xem lời giải"><p><M t="3x = x + k2\pi \Rightarrow x = k\pi" />; hoặc <M t="3x = \pi - x + k2\pi \Rightarrow x = \tfrac{\pi}{4} + k\tfrac{\pi}{2}" />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: khi nào mực nước đạt 6,5 m?', el: <>
      <p>Với mô hình thủy triều <M t="h(t) = 3\cos\left(\tfrac{\pi}{6}t\right) + 5" />, mực nước bằng 6,5 m khi <M t="\cos\tfrac{\pi t}{6} = \tfrac12" />, tức <M t="\tfrac{\pi t}{6} = \pm\tfrac{\pi}{3} + k2\pi" />, hay <M t="t = \pm 2 + 12k" />. Trong một ngày, đó là các thời điểm 2 giờ, 10 giờ, 14 giờ và 22 giờ.</p>
      <Judge items={[
        ['Phương trình \\(\\cos x = 1{,}2\\) vô nghiệm.', true, '\\(|\\cos x| \\le 1\\).'],
        ['\\(\\tan x = m\\) có nghiệm với mọi số thực \\(m\\).', true, 'Tập giá trị của tan là \\(\\mathbb R\\).'],
        ['\\(\\sin x = \\tfrac12 \\iff x = \\pm\\tfrac{\\pi}{6} + k2\\pi\\).', false, 'Họ thứ hai là \\(x = \\tfrac{5\\pi}{6} + k2\\pi\\); dạng \\(\\pm\\alpha\\) là của cos.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Sáu dạng: phương trình sin, cos, tan với giá trị đặc biệt, đếm nghiệm, điều kiện có nghiệm, nghiệm dương nhỏ nhất.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-3" next="11-5" items={[
      ['sin x = sin α', <M t="x = \alpha + k2\pi\ \vee\ x = \pi - \alpha + k2\pi" />],
      ['cos x = cos α', <M t="x = \pm\alpha + k2\pi" />],
      ['tan x = tan α', <M t="x = \alpha + k\pi" />],
      ['Vô nghiệm', <>sin, cos khi <M t="|m| > 1" /></>],
      ['Góc là biểu thức', <>giải theo góc, rồi chia cả <M t="k2\pi" /></>],
      ['Đếm nghiệm', <>tìm số nguyên <M t="k" /> thỏa điều kiện</>],
    ]} /> },
  ];
  return <Page id="11-4" part={part} parts={parts} lead="Một đường ngang cắt sóng sin ở vô số điểm. Tìm được một góc, tính tuần hoàn cho bạn tất cả các nghiệm còn lại chỉ trong một dòng công thức." />;
}
