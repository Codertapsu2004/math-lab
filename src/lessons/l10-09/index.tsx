import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { Steps, ScaleLab, Decomp } from './lab';
import { Quiz15 } from './quiz';

const V = (s: string) => `\\overrightarrow{${s}}`;
const fr = (p: number, q: number) => { const g = (a: number, b: number): number => b ? g(b, a % b) : a; const d = g(Math.abs(p), Math.abs(q)); p /= d; q /= d; if (q < 0) { p = -p; q = -q; } return q === 1 ? `${p}` : `${p < 0 ? '-' : ''}\\tfrac{${Math.abs(p)}}{${q}}`; };
function gen(): DrillQ {
  if (Math.random() < 0.5) {
    const p = rnd(1, 4), q = rnd(1, 4);
    const right = fr(p, p + q);
    const wrong = [fr(q, p + q), fr(p, q), fr(-p, p + q), fr(p + q, p)].filter(t => t !== right);
    const [opts, ans] = mix([right, ...Array.from(new Set(wrong)).slice(0, 3)].map(t => <M t={`${V('AM')} = ${t}\\,${V('AB')}`} />));
    return { q: <>Điểm <M t="M" /> nằm trên đoạn <M t="AB" /> sao cho <M t={`${q}MA = ${p}MB`} />. Chọn đẳng thức đúng.</>, opts, ans, why: <><M t={`MA : MB = ${p} : ${q}`} />, nên <M t={`AM = ${fr(p, p + q)}AB`} />, và <M t={V('AM')} /> cùng hướng <M t={V('AB')} />.</> };
  }
  const p = pickOne([1, 2, 3, -2]), q = pickOne([1, -1, 2, -2, 3]), t = pickOne([1, 2, -1, 3, -2]);
  const r = q * t, m = p * t;
  return { q: <>Cho <M t="\vec a, \vec b" /> không cùng phương, <M t={`\\vec u = ${p === 1 ? '' : p}\\vec a ${q < 0 ? '-' : '+'} ${Math.abs(q) === 1 ? '' : Math.abs(q)}\\vec b`} />, <M t={`\\vec v = m\\vec a ${r < 0 ? '-' : '+'} ${Math.abs(r) === 1 ? '' : Math.abs(r)}\\vec b`} />. Tìm <M t="m" /> để <M t="\vec u, \vec v" /> cùng phương.</>, ans: m, why: <>Cần <M t={`\\vec v = k\\vec u`} />: từ hệ số của <M t="\vec b" />, <M t={`k = \\tfrac{${r}}{${q}} = ${t}`} />, nên <M t={`m = ${t}\\cdot ${p} = ${m}`} />.</> };
}

export default function L10_09({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: n bước chân giống nhau', el: <Steps /> },
    { id: 'khai-niem', t: 'Tích của một vectơ với một số', el: <>
      <Box k="key" t="Định nghĩa">
        <p>Cho số <M t="k \ne 0" /> và <M t="\vec a \ne \vec 0" />. Vectơ <M t="k\vec a" /> cùng hướng với <M t="\vec a" /> nếu <M t="k > 0" />, ngược hướng nếu <M t="k < 0" />, và có độ dài <M t="|k|\cdot|\vec a|" />. Quy ước <M t="0\vec a = \vec 0" />, <M t="k\vec 0 = \vec 0" />.</p>
      </Box>
      <Box k="key" t="Tính chất">
        <MB t="k(\vec a + \vec b) = k\vec a + k\vec b,\quad (h + k)\vec a = h\vec a + k\vec a,\quad h(k\vec a) = (hk)\vec a,\quad 1\vec a = \vec a." />
        <p><M t="\vec b" /> cùng phương với <M t="\vec a \ne \vec 0" /> khi và chỉ khi có số <M t="k" /> để <M t="\vec b = k\vec a" />.</p>
      </Box>
      <Box k="key" t="Trung điểm, trọng tâm với điểm M bất kì">
        <MB t={`${V('MA')} + ${V('MB')} = 2${V('MI')},\\qquad ${V('MA')} + ${V('MB')} + ${V('MC')} = 3${V('MG')}.`} />
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: kéo thanh k', el: <>
      <ol className="todo"><li>Đặt <M t="k = 2" />, rồi <M t="k = -2" />: so hướng và độ dài.</li><li>Đặt <M t="k = 0" />.</li><li>Kéo đầu <M t="\vec u" /> sang chỗ khác, giữ nguyên <M t="k" />.</li></ol>
      <ScaleLab />
      <Reveal q="Bạn thấy gì?">
        <ul>
          <li><M t="k\vec u" /> luôn nằm trên cùng một đường thẳng với <M t="\vec u" />: cùng phương.</li>
          <li>Dấu của <M t="k" /> quyết định hướng, <M t="|k|" /> quyết định độ dài gấp bao nhiêu lần.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'quan-sat', t: 'Quan sát: phân tích một vectơ theo hai vectơ', el: <>
      <p>Kéo điểm <M t="P" /> đi khắp mặt phẳng.</p>
      <Decomp />
      <Box k="key" t="Định lí">
        <p>Cho <M t="\vec a, \vec b" /> không cùng phương. Mọi vectơ <M t="\vec x" /> đều phân tích được duy nhất dưới dạng <M t="\vec x = h\vec a + k\vec b" />.</p>
      </Box>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Biểu diễn một vectơ theo hai vectơ cho trước"><p>Chèn điểm (quy tắc ba điểm), dùng trung điểm, trọng tâm, tỉ số độ dài trên một đường thẳng.</p></Box>
      <Box k="note" t="Chứng minh ba điểm thẳng hàng"><p>Biểu diễn <M t={V('AB')} /> và <M t={V('AC')} /> theo cùng hai vectơ, chỉ ra <M t={`${V('AB')} = k${V('AC')}`} />.</p></Box>
      <Stepper title={<>Tam giác <M t="ABC" />, <M t="M" /> trên <M t="BC" /> với <M t="BM = 2MC" />. Biểu diễn <M t={V('AM')} /> theo <M t={V('AB')} />, <M t={V('AC')} />.</>} steps={[
        <><M t={`${V('AM')} = ${V('AB')} + ${V('BM')} = ${V('AB')} + \\tfrac23${V('BC')}`} />.</>,
        <><M t={`${V('BC')} = ${V('AC')} - ${V('AB')}`} />.</>,
        <><M t={`${V('AM')} = ${V('AB')} + \\tfrac23(${V('AC')} - ${V('AB')}) = \\tfrac13${V('AB')} + \\tfrac23${V('AC')}`} />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Tam giác <M t="ABC" />, <M t="M" /> là trung điểm <M t="BC" />, <M t="I" /> là trung điểm <M t="AM" />. Chứng minh <M t={`2${V('IA')} + ${V('IB')} + ${V('IC')} = \\vec 0`} />.</p>
        <Reveal q="Xem lời giải"><p><M t={`${V('IB')} + ${V('IC')} = 2${V('IM')}`} /> (vì <M t="M" /> là trung điểm <M t="BC" />). <M t="I" /> là trung điểm <M t="AM" /> nên <M t={`${V('IM')} = -${V('IA')}`} />. Vậy vế trái <M t={`= 2${V('IA')} + 2${V('IM')} = \\vec 0`} />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Cho hình bình hành <M t="ABCD" />. Gọi <M t="M" /> là điểm thỏa <M t={`${V('AM')} = \\tfrac13${V('AC')}`} />, <M t="N" /> là trung điểm <M t="CD" />. Chứng minh <M t="B, M, N" /> thẳng hàng.</p>
        <Reveal q="Xem lời giải"><p>Đặt <M t={`\\vec a = ${V('AB')},\\ \\vec b = ${V('AD')}`} />. <M t={`${V('BM')} = ${V('AM')} - ${V('AB')} = \\tfrac13(\\vec a + \\vec b) - \\vec a = -\\tfrac23\\vec a + \\tfrac13\\vec b`} />. <M t={`${V('BN')} = ${V('BC')} + ${V('CN')} = \\vec b - \\tfrac12\\vec a`} />. Vậy <M t={`${V('BM')} = \\tfrac13\\cdot(-2\\vec a + \\vec b) = \\tfrac23${V('BN')}`} />: thẳng hàng.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: phóng to, thu nhỏ', el: <>
      <p>Phép vị tự tâm <M t="O" /> tỉ số <M t="k" /> biến <M t="M" /> thành <M t="M'" /> với <M t={`${V("OM'")} = k${V('OM')}`} />. Máy chiếu, ảnh phóng to, bản đồ đều dùng ý tưởng này.</p>
      <Judge items={[
        ['Bản đồ tỉ lệ 1 : 1000 biến vectơ dịch chuyển thật \\(\\vec d\\) thành \\(\\tfrac{1}{1000}\\vec d\\).', true, 'Cùng hướng, độ dài chia 1000.'],
        ['\\(k\\vec a\\) và \\(\\vec a\\) luôn cùng hướng.', false, 'Chỉ khi \\(k > 0\\).'],
        ['Nếu \\(2\\vec a = 3\\vec b\\) thì \\(\\vec a, \\vec b\\) cùng phương.', true, '\\(\\vec a = \\tfrac32\\vec b\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Hai dạng: chia đoạn thẳng theo tỉ số, và điều kiện cùng phương.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-8" next="10-10" items={[
      ['Định nghĩa', <><M t="k\vec a" />: hướng theo dấu <M t="k" />, độ dài <M t="|k||\vec a|" /></>],
      ['Cùng phương', <><M t="\vec b = k\vec a" /></>],
      ['Trung điểm', <><M t={`${V('MA')} + ${V('MB')} = 2${V('MI')}`} /></>],
      ['Trọng tâm', <><M t={`${V('MA')} + ${V('MB')} + ${V('MC')} = 3${V('MG')}`} /></>],
      ['Phân tích', <><M t="\vec x = h\vec a + k\vec b" /> duy nhất</>],
      ['Thẳng hàng', <><M t={`${V('AB')} = k${V('AC')}`} /></>],
    ]} /> },
  ];
  return <Page id="10-9" part={part} parts={parts} lead="Nhân một vectơ với một số là kéo dài, thu ngắn hoặc lật ngược nó trên cùng một đường thẳng. Bạn dùng thanh trượt k và một lưới xiên để thấy mọi vectơ đều ghép được từ hai vectơ cho trước." />;
}
