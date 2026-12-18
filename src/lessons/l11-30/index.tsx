import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, mix, type DrillQ } from '../../ui/kit';
import { ShootSim, TreeLab, AreaLab } from './lab';
import { Quiz15 } from './quiz';

const s = (x: number) => String(+x.toFixed(4)).replace('.', '{,}');

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  if (k <= 1) {
    const p = rnd(5, 9) / 10, q = rnd(4, 9) / 10;
    const kinds: [string, number, string][] = [
      ['cả hai cùng trúng', p * q, `${s(p)}\\cdot ${s(q)}`],
      ['cả hai cùng trượt', (1 - p) * (1 - q), `${s(1 - p)}\\cdot ${s(1 - q)}`],
      ['có ít nhất một người trúng', 1 - (1 - p) * (1 - q), `1 - ${s(1 - p)}\\cdot ${s(1 - q)}`],
      ['đúng một người trúng', p * (1 - q) + (1 - p) * q, `${s(p)}\\cdot ${s(1 - q)} + ${s(1 - p)}\\cdot ${s(q)}`],
    ];
    const [w, v, f] = pickOne(kinds);
    return { q: <>Hai xạ thủ bắn độc lập với xác suất trúng lần lượt <M t={s(p)} /> và <M t={s(q)} />. Tính xác suất {w}.</>, ans: +v.toFixed(4), tol: 0.001,
      why: <><M t={`${f} = ${s(v)}`} />.</> };
  }
  if (k === 2) {
    const n = rnd(2, 4), p = pickOne([0.9, 0.8, 0.95]);
    return { q: <>Hệ thống có {n} bộ phận hoạt động độc lập, mỗi bộ phận tốt với xác suất <M t={s(p)} />. Hệ thống chạy được khi mọi bộ phận đều tốt. Tính xác suất hệ thống chạy được.</>, ans: +(p ** n).toFixed(4), tol: 0.001,
      why: <><M t={`${s(p)}^{${n}} \\approx ${s(+(p ** n).toFixed(4))}`} />.</> };
  }
  if (k === 3) {
    const pa = rnd(2, 6) / 10, pb = rnd(2, 6) / 10, ind = Math.random() < 0.5, pab = ind ? pa * pb : +(pa * pb + 0.1 * pickOne([-1, 1])).toFixed(2);
    if (pab <= 0) return gen();
    const [opts, ans] = mix(ind ? ['Độc lập', 'Không độc lập'] : ['Không độc lập', 'Độc lập']);
    return { q: <>Cho <M t={`P(A) = ${s(pa)}`} />, <M t={`P(B) = ${s(pb)}`} />, <M t={`P(AB) = ${s(pab)}`} />. Hai biến cố <M t="A" />, <M t="B" /> có độc lập không?</>, opts, ans,
      why: <><M t={`P(A)P(B) = ${s(pa * pb)}`} /> {ind ? 'bằng' : 'khác'} <M t="P(AB)" />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Nếu <M t="P(AB) = P(A)P(B)" /> thì <M t="A" />, <M t="B" /> độc lập.</>, true, <>Đây là dấu hiệu độc lập.</>],
    [<>Công thức <M t="P(AB) = P(A)P(B)" /> đúng với mọi cặp biến cố.</>, false, <>Chỉ đúng với biến cố độc lập.</>],
    [<>Xác suất "ít nhất một" bằng 1 trừ xác suất "không có cái nào".</>, true, <>Hai biến cố đối nhau.</>],
    [<>Hai biến cố độc lập, mỗi biến cố có xác suất dương, thì không xung khắc.</>, true, <><M t="P(AB) = P(A)P(B) > 0" />.</>],
  ];
  const [t, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{t}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L11_30({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: hai xạ thủ', el: <>
      <p>Mỗi xạ thủ bắn giỏi, nhưng để cả hai cùng trúng thì khó hơn. Bắn thật nhiều lượt và xem tần suất cả hai cùng trúng là bao nhiêu.</p>
      <ShootSim />
    </> },
    { id: 'khai-niem', t: 'Công thức nhân', el: <>
      <Box k="key" t="Hai biến cố độc lập"><p>Nếu <M t="A" /> và <M t="B" /> độc lập thì <M t="P(AB) = P(A)\cdot P(B)" />. Ngược lại, nếu <M t="P(AB) = P(A)P(B)" /> thì <M t="A" />, <M t="B" /> độc lập.</p></Box>
      <Box k="key" t="Nhiều biến cố độc lập"><p><M t="P(A_1A_2\ldots A_n) = P(A_1)P(A_2)\ldots P(A_n)" /> khi các biến cố độc lập.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: sơ đồ cây', el: <>
      <ol className="todo"><li>Chọn biến cố cần tính.</li><li>Nhân xác suất dọc theo mỗi nhánh được tô.</li><li>Cộng kết quả của các nhánh, vì các nhánh xung khắc với nhau.</li></ol>
      <TreeLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: tích là một diện tích', el: <>
      <AreaLab />
      <Reveal q="Kết luận"><p>Khi hai biến cố độc lập, cách chia theo <M t="A" /> và theo <M t="B" /> không ảnh hưởng nhau, nên phần chung là một hình chữ nhật: xác suất của giao bằng tích hai xác suất.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách dùng công thức nhân', el: <>
      <Box k="note" t="Kiểm tra độc lập trước"><p>Chỉ nhân khi các lần thử không ảnh hưởng nhau: gieo xúc xắc nhiều lần, các thiết bị hoạt động riêng, rút có hoàn lại.</p></Box>
      <Box k="note" t="Kết hợp cộng và nhân"><p>Viết biến cố thành hợp của các trường hợp xung khắc, mỗi trường hợp là giao của các biến cố độc lập. Nhân trong từng trường hợp, rồi cộng.</p></Box>
      <Stepper title={<>Hai xạ thủ trúng với xác suất 0,8 và 0,7, bắn độc lập. Tính xác suất đúng một người trúng.</>} steps={[
        <>Đúng một người trúng là <M t="A\overline{B}\cup\overline{A}B" />, hai trường hợp xung khắc.</>,
        <><M t="P(A\overline{B}) = 0{,}8\cdot 0{,}3 = 0{,}24" />, <M t="P(\overline{A}B) = 0{,}2\cdot 0{,}7 = 0{,}14" />.</>,
        <>Cộng lại: <M t="0{,}38" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Một bài trắc nghiệm có 3 câu, mỗi câu 4 phương án. Học sinh chọn bừa cả ba câu. Tính xác suất đúng cả ba câu và xác suất đúng ít nhất một câu.</p>
        <Reveal q="Xem lời giải"><p>Đúng cả ba: <M t="\left(\tfrac14\right)^3 = \tfrac1{64}" />. Sai cả ba: <M t="\left(\tfrac34\right)^3 = \tfrac{27}{64}" />, nên đúng ít nhất một câu: <M t="1 - \tfrac{27}{64} = \tfrac{37}{64}" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Cho <M t="P(A) = 0{,}4" />, <M t="P(B) = 0{,}5" />, <M t="P(A\cup B) = 0{,}7" />. <M t="A" /> và <M t="B" /> có độc lập không?</p>
        <Reveal q="Xem lời giải"><p><M t="P(AB) = 0{,}4 + 0{,}5 - 0{,}7 = 0{,}2 = 0{,}4\cdot 0{,}5" />. Vậy <M t="A" />, <M t="B" /> độc lập.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: độ tin cậy của hệ thống', el: <>
      <p>Một đường truyền đi qua 3 trạm nối tiếp, mỗi trạm hoạt động tốt với xác suất 0,95, độc lập. Tín hiệu tới đích khi cả ba trạm tốt: <M t="0{,}95^3 \approx 0{,}857" />. Nếu lắp hai đường truyền song song, chỉ hỏng khi cả hai hỏng: <M t="1 - 0{,}143^2 \approx 0{,}98" />.</p>
      <Judge items={[
        ['Mắc nối tiếp càng nhiều trạm, độ tin cậy càng giảm.', true, 'Nhân thêm các số nhỏ hơn 1.'],
        ['Mắc song song hai đường thì độ tin cậy tăng.', true, 'Chỉ hỏng khi cả hai cùng hỏng.'],
        ['Xác suất ba trạm cùng tốt bằng \\(3\\cdot 0{,}95\\).', false, 'Phải nhân: \\(0{,}95^3\\).'],
        ['Công thức nhân dùng được vì các trạm hoạt động độc lập.', true, 'Điều kiện của công thức nhân.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Bốn dạng: hai xạ thủ (hai mức), hệ thống nối tiếp, kiểm tra độc lập, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-29" next="11-31" items={[
      ['Độc lập', <M t="P(AB) = P(A)P(B)" />],
      ['Nhiều biến cố', <>nhân tất cả các xác suất</>],
      ['Ít nhất một', <M t="1 - P(\overline{A_1})\ldots P(\overline{A_n})" />],
      ['Sơ đồ cây', <>nhân dọc nhánh, cộng các nhánh</>],
    ]} /> },
  ];
  return <Page id="11-30" part={part} parts={parts} lead="Khi hai biến cố không ảnh hưởng nhau, xác suất để chúng cùng xảy ra chỉ đơn giản là tích hai xác suất. Kết hợp với công thức cộng, ta tính được hầu hết các bài toán nhiều lần thử." />;
}
