import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, mix, rnd, type DrillQ } from '../../ui/kit';
import { fr, fopts } from '../../ui/Prob';
import { CardLab, VennLab, IndepLab } from './lab';
import { Quiz15 } from './quiz';

const opt = (t: string) => <M t={t} />;

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 4);
  if (k === 0) {
    const items: [string, string][] = [
      ['A\\cup B', 'ít nhất một trong hai người bắn trúng'],
      ['AB', 'cả hai người đều bắn trúng'],
      ['\\overline{A}\\,\\overline{B}', 'cả hai người đều bắn trượt'],
      ['A\\overline{B}\\cup\\overline{A}B', 'đúng một người bắn trúng'],
      ['A\\overline{B}', 'chỉ người thứ nhất bắn trúng'],
      ['\\overline{AB}', 'không phải cả hai cùng bắn trúng'],
    ];
    const [ok, w] = pickOne(items);
    const [opts, ans] = mix([ok, ...items.map(x => x[0]).filter(x => x !== ok).sort(() => Math.random() - 0.5).slice(0, 3)]);
    return { q: <>Hai người cùng bắn vào bia. <M t="A" />: người thứ nhất bắn trúng; <M t="B" />: người thứ hai bắn trúng. Biến cố "{w}" là</>, opts: opts.map(opt), ans, why: <>Đọc biến cố <M t={ok} /> thành lời: {w}.</> };
  }
  if (k === 1) {
    const [m, n] = pickOne([[2, 3], [2, 5], [3, 4], [3, 5], [4, 6], [2, 7]]);
    const N = pickOne([20, 30, 40, 60]);
    const g = (x: number, y: number): number => (y ? g(y, x % y) : x), L = (m * n) / g(m, n), both = Math.floor(N / L);
    const [opts, ans] = fopts([both, N], [[Math.floor(N / m) + Math.floor(N / n), N], [Math.floor(N / m), N], [Math.floor(N / n), N]]);
    return { q: <>Rút ngẫu nhiên một thẻ trong {N} thẻ đánh số 1 đến {N}. <M t="A" />: số chia hết cho {m}; <M t="B" />: số chia hết cho {n}. Tính <M t="P(AB)" />.</>, opts, ans,
      why: <><M t="AB" />: số chia hết cho cả {m} và {n}, tức chia hết cho {L}. Có {both} số, nên <M t={`P(AB) = ${fr(both, N)}`} />.</> };
  }
  if (k === 2) {
    const pa = rnd(2, 8) / 10, pb = rnd(2, 8) / 10, s = (x: number) => String(+x.toFixed(2)).replace('.', '{,}');
    const kind = rnd(0, 2);
    const v = kind === 0 ? pa * pb : kind === 1 ? (1 - pa) * (1 - pb) : pa * (1 - pb);
    const w = kind === 0 ? 'P(AB) = P(A)P(B)' : kind === 1 ? 'P(\\overline{A}\\,\\overline{B}) = P(\\overline{A})P(\\overline{B})' : 'P(A\\overline{B}) = P(A)P(\\overline{B})';
    const what = kind === 0 ? <M t="P(AB)" /> : kind === 1 ? <M t="P(\overline{A}\,\overline{B})" /> : <M t="P(A\overline{B})" />;
    return { q: <><M t="A" />, <M t="B" /> độc lập, <M t={`P(A) = ${s(pa)}`} />, <M t={`P(B) = ${s(pb)}`} />. Tính {what}.</>, ans: +v.toFixed(4), tol: 0.001,
      why: <>Vì độc lập nên <M t={w} />, bằng <M t={s(+v.toFixed(4))} />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Nếu <M t="A" />, <M t="B" /> độc lập thì <M t="\overline{A}" /> và <M t="B" /> cũng độc lập.</>, true, <>Tính chất của biến cố độc lập.</>],
    [<>Hai biến cố xung khắc thì độc lập.</>, false, <>Xung khắc nghĩa là <M t="P(AB) = 0" />, thường khác <M t="P(A)P(B)" />.</>],
    [<>Rút hai bi không hoàn lại thì biến cố "bi thứ nhất đỏ" và "bi thứ hai đỏ" độc lập.</>, false, <>Lần rút đầu làm thay đổi hộp bi.</>],
    [<><M t="A\cup B" /> xảy ra khi và chỉ khi có ít nhất một trong hai biến cố xảy ra.</>, true, <>Định nghĩa biến cố hợp.</>],
    [<><M t="AB" /> xảy ra khi chỉ một trong hai biến cố xảy ra.</>, false, <>Phải cả hai cùng xảy ra.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L11_28({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: rút một thẻ', el: <>
      <p>Rút ngẫu nhiên một thẻ trong 30 thẻ đánh số 1 đến 30. Chọn hai biến cố <M t="A" />, <M t="B" />, rồi xem thẻ nào làm cho "A hoặc B" xảy ra, thẻ nào làm cho "A và B" cùng xảy ra.</p>
      <CardLab />
    </> },
    { id: 'khai-niem', t: 'Biến cố hợp, giao, xung khắc, độc lập', el: <>
      <Box k="key" t="Hợp và giao"><p>Biến cố hợp <M t="A\cup B" />: <M t="A" /> hoặc <M t="B" /> xảy ra. Biến cố giao <M t="A\cap B" /> (viết gọn <M t="AB" />): cả <M t="A" /> và <M t="B" /> cùng xảy ra. Trên không gian mẫu, chúng là hợp và giao của hai tập con.</p></Box>
      <Box k="key" t="Xung khắc"><p><M t="A" /> và <M t="B" /> xung khắc nếu chúng không thể cùng xảy ra, tức <M t="A\cap B = \varnothing" />.</p></Box>
      <Box k="key" t="Độc lập"><p><M t="A" /> và <M t="B" /> độc lập nếu việc xảy ra hay không của biến cố này không ảnh hưởng tới xác suất của biến cố kia. Khi đó các cặp <M t="\overline{A}, B" />; <M t="A, \overline{B}" />; <M t="\overline{A}, \overline{B}" /> cũng độc lập.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: biểu đồ Ven', el: <>
      <ol className="todo"><li>Chọn lần lượt từng biến cố ở hàng nút trên.</li><li>Đọc phần tô vàng thành lời.</li><li>Kéo hai vòng ra xa nhau và xem giao còn gì.</li></ol>
      <VennLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: rút có hoàn lại và không hoàn lại', el: <>
      <IndepLab />
      <Reveal q="Kết luận"><p>Có hoàn lại, hộp bi trở về như cũ nên lần rút đầu không ảnh hưởng lần sau: hai biến cố độc lập. Không hoàn lại, lần rút đầu đổi thành phần hộp bi nên chúng không độc lập.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách biểu diễn biến cố', el: <>
      <Box k="note" t="Dịch lời sang kí hiệu"><p>"Ít nhất một" là hợp. "Cả hai" là giao. "Không" là biến cố đối. "Đúng một" là <M t="A\overline{B}\cup\overline{A}B" />.</p></Box>
      <Box k="note" t="Đếm trên không gian mẫu"><p>Liệt kê các kết quả thuận lợi cho <M t="A\cup B" /> hoặc <M t="AB" />, rồi chia cho <M t="n(\Omega)" />.</p></Box>
      <Stepper title={<>Gieo một xúc xắc. <M t="A" />: mặt chẵn; <M t="B" />: mặt lớn hơn 3. Tìm <M t="A\cup B" />, <M t="AB" /> và xác suất của chúng.</>} steps={[
        <><M t="A = \{2; 4; 6\}" />, <M t="B = \{4; 5; 6\}" />.</>,
        <><M t="A\cup B = \{2; 4; 5; 6\}" />, <M t="P = \tfrac46 = \tfrac23" />.</>,
        <><M t="AB = \{4; 6\}" />, <M t="P = \tfrac26 = \tfrac13" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Gieo hai đồng xu. <M t="A" />: đồng thứ nhất sấp; <M t="B" />: đồng thứ hai sấp. Hai biến cố có độc lập không? Có xung khắc không?</p>
        <Reveal q="Xem lời giải"><p>Kết quả đồng này không ảnh hưởng đồng kia nên <M t="A" />, <M t="B" /> độc lập. Chúng có thể cùng xảy ra (SS) nên không xung khắc.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Lớp có 40 học sinh, 25 bạn thích bóng đá, 20 bạn thích cầu lông, 10 bạn thích cả hai. Chọn ngẫu nhiên một bạn. Tính xác suất bạn đó thích bóng đá hoặc cầu lông.</p>
        <Reveal q="Xem lời giải"><p>Số bạn thích ít nhất một môn: <M t="25 + 20 - 10 = 35" />. Xác suất <M t="\tfrac{35}{40} = \tfrac78" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: hệ thống báo cháy hai cảm biến', el: <>
      <p>Một tòa nhà lắp hai cảm biến hoạt động độc lập. Hệ thống báo cháy khi ít nhất một cảm biến phát hiện, tức biến cố <M t="A\cup B" />. Nó chỉ bỏ sót khi cả hai cùng hỏng, tức <M t="\overline{A}\,\overline{B}" />. Vì <M t="\overline{A}" /> và <M t="\overline{B}" /> cũng độc lập, xác suất bỏ sót bằng tích hai xác suất hỏng, nên rất nhỏ: ví dụ mỗi cảm biến hỏng với xác suất 0,05 thì cả hai cùng hỏng chỉ với xác suất 0,0025.</p>
      <Judge items={[
        ['Biến cố "ít nhất một cảm biến phát hiện" là \\(A\\cup B\\).', true, 'Hợp là ít nhất một.'],
        ['Biến cố "cả hai cùng hỏng" là \\(\\overline{A\\cup B}\\).', true, 'Bằng \\(\\overline{A}\\,\\overline{B}\\).'],
        ['Hai cảm biến độc lập thì chúng không thể cùng phát hiện.', false, 'Đó là xung khắc, không phải độc lập.'],
        ['Nếu \\(A\\), \\(B\\) độc lập thì \\(\\overline{A}\\), \\(\\overline{B}\\) cũng độc lập.', true, 'Tính chất.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Bốn dạng: dịch lời sang kí hiệu, xác suất của giao khi rút thẻ, biến cố độc lập, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-27" next="11-29" items={[
      ['Hợp', <><M t="A\cup B" />: ít nhất một</>],
      ['Giao', <><M t="AB" />: cả hai</>],
      ['Xung khắc', <M t="AB = \varnothing" />],
      ['Độc lập', <>xảy ra của biến cố này không ảnh hưởng biến cố kia</>],
      ['Đúng một', <M t="A\overline{B}\cup\overline{A}B" />],
    ]} /> },
  ];
  return <Page id="11-28" part={part} parts={parts} lead="Muốn tính xác suất của những biến cố phức tạp, trước hết phải viết được chúng từ các biến cố đơn giản: hợp, giao và biến cố đối." />;
}
