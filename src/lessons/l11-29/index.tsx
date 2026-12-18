import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, type DrillQ } from '../../ui/kit';
import { fr, fopts } from '../../ui/Prob';
import { CountLab, DiceAdd, ExclLab } from './lab';
import { Quiz15 } from './quiz';

const s2 = (x: number) => String(+x.toFixed(2)).replace('.', '{,}');
const C = (n: number, k: number): number => (k < 0 || k > n ? 0 : k === 0 ? 1 : (C(n - 1, k - 1) * n) / k);

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  if (k === 0) {
    const pa = rnd(3, 7) / 10, pb = rnd(2, 6) / 10, pab = rnd(1, Math.min(pa, pb) * 10 - 1) / 10;
    return { q: <>Cho <M t={`P(A) = ${s2(pa)}`} />, <M t={`P(B) = ${s2(pb)}`} />, <M t={`P(AB) = ${s2(pab)}`} />. Tính <M t="P(A\cup B)" />.</>, ans: +(pa + pb - pab).toFixed(2), tol: 0.001,
      why: <><M t={`P(A\\cup B) = ${s2(pa)} + ${s2(pb)} - ${s2(pab)} = ${s2(pa + pb - pab)}`} />.</> };
  }
  if (k === 1) {
    const N = pickOne([30, 40, 45]), a = rnd(12, 22), b = rnd(10, 20), c = rnd(3, Math.min(a, b) - 2);
    if (a + b - c > N) return gen();
    const [opts, ans] = fopts([a + b - c, N], [[a + b, N], [a + b - 2 * c, N], [N - (a + b - c), N]]);
    return { q: <>Lớp {N} học sinh có {a} bạn học thêm Toán, {b} bạn học thêm Anh, {c} bạn học cả hai. Chọn ngẫu nhiên một bạn. Xác suất bạn đó học thêm ít nhất một môn là</>, opts, ans,
      why: <><M t={`\\tfrac{${a} + ${b} - ${c}}{${N}} = ${fr(a + b - c, N)}`} />.</> };
  }
  if (k === 2) {
    const r = rnd(3, 6), b = rnd(3, 6), T = r + b, both = C(r, 2) + C(b, 2), all = C(T, 2);
    const [opts, ans] = fopts([both, all], [[C(r, 2), all], [r * b, all], [C(b, 2), all]]);
    return { q: <>Hộp có {r} bi đỏ và {b} bi xanh. Lấy ngẫu nhiên 2 bi. Xác suất hai bi cùng màu là</>, opts, ans,
      why: <>"Cùng đỏ" và "cùng xanh" xung khắc: <M t={`\\tfrac{C_{${r}}^2}{C_{${T}}^2} + \\tfrac{C_{${b}}^2}{C_{${T}}^2} = \\tfrac{${C(r, 2)} + ${C(b, 2)}}{${all}} = ${fr(both, all)}`} />.</> };
  }
  if (k === 3) {
    const N = pickOne([20, 30, 50, 60]), [m, n] = pickOne([[2, 3], [2, 5], [3, 5], [3, 4]]);
    const na = Math.floor(N / m), nb = Math.floor(N / n), nab = Math.floor(N / (m * n)), u = na + nb - nab;
    const [opts, ans] = fopts([u, N], [[na + nb, N], [N - u, N], [na, N]]);
    return { q: <>Chọn ngẫu nhiên một số trong các số 1 đến {N}. Xác suất số đó chia hết cho {m} hoặc {n} là</>, opts, ans,
      why: <>Chia hết cho {m}: {na} số; cho {n}: {nb} số; cho cả hai (chia hết cho {m * n}): {nab} số. <M t={`P = \\tfrac{${na} + ${nb} - ${nab}}{${N}} = ${fr(u, N)}`} />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Với mọi biến cố <M t="A" />, <M t="B" /> ta có <M t="P(A\cup B) = P(A) + P(B)" />.</>, false, <>Chỉ đúng khi <M t="A" />, <M t="B" /> xung khắc.</>],
    [<><M t="P(A\cup B) \le P(A) + P(B)" /> với mọi <M t="A" />, <M t="B" />.</>, true, <>Vì <M t="P(AB)\ge 0" />.</>],
    [<><M t="P(\overline{A}) = 1 - P(A)" />.</>, true, <><M t="A" /> và <M t="\overline{A}" /> xung khắc, hợp là <M t="\Omega" />.</>],
    [<>Nếu <M t="A" />, <M t="B" /> xung khắc thì <M t="P(AB) = P(A)P(B)" />.</>, false, <><M t="P(AB) = 0" />.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L11_29({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: đếm hai lần', el: <>
      <p>Muốn biết bao nhiêu bạn thích bóng đá hoặc âm nhạc, cộng hai con số có được không? Thay đổi các con số và quan sát phần giữa biểu đồ.</p>
      <CountLab />
    </> },
    { id: 'khai-niem', t: 'Công thức cộng xác suất', el: <>
      <Box k="key" t="Hai biến cố xung khắc"><p>Nếu <M t="A" /> và <M t="B" /> xung khắc thì <M t="P(A\cup B) = P(A) + P(B)" />. Đặc biệt <M t="P(\overline{A}) = 1 - P(A)" />.</p></Box>
      <Box k="key" t="Hai biến cố bất kì"><p><M t="P(A\cup B) = P(A) + P(B) - P(AB)" />. Trừ <M t="P(AB)" /> vì phần chung đã được tính hai lần.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: kiểm tra trên 36 kết quả', el: <>
      <ol className="todo"><li>Chọn hai biến cố khi gieo hai xúc xắc.</li><li>Đếm số ô có vạch xanh, vạch cam, có cả hai vạch.</li><li>So sánh tổng ở dòng dưới với số ô vàng.</li></ol>
      <DiceAdd />
    </> },
    { id: 'quan-sat', t: 'Quan sát: khi hai biến cố xung khắc', el: <>
      <ExclLab />
      <Reveal q="Kết luận"><p>Phần chung càng nhỏ, <M t="P(A) + P(B)" /> càng gần <M t="P(A\cup B)" />. Khi hai biến cố tách rời, phần chung bằng 0 và công thức cộng trở về dạng đơn giản.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách dùng công thức cộng', el: <>
      <Box k="note" t="Chia thành các trường hợp xung khắc"><p>"Hai bi cùng màu" = "cùng đỏ" hoặc "cùng xanh". Các trường hợp không thể cùng xảy ra nên cộng xác suất.</p></Box>
      <Box k="note" t="Đi qua biến cố đối"><p>Với "ít nhất một", thường tính <M t="1 - P(\text{không có cái nào})" /> nhanh hơn.</p></Box>
      <Stepper title={<>Hộp có 4 bi đỏ, 3 bi xanh. Lấy 2 bi. Tính xác suất hai bi cùng màu.</>} steps={[
        <><M t="n(\Omega) = C_7^2 = 21" />.</>,
        <>Cùng đỏ: <M t="C_4^2 = 6" />; cùng xanh: <M t="C_3^2 = 3" />. Hai biến cố xung khắc.</>,
        <><M t="P = \tfrac{6}{21} + \tfrac{3}{21} = \tfrac37" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Chọn ngẫu nhiên một số từ 1 đến 30. Tính xác suất số đó chia hết cho 2 hoặc cho 3.</p>
        <Reveal q="Xem lời giải"><p>Chia hết cho 2: 15 số; cho 3: 10 số; cho 6: 5 số. <M t="P = \tfrac{15 + 10 - 5}{30} = \tfrac23" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Cho <M t="P(A) = 0{,}5" />, <M t="P(B) = 0{,}4" />, <M t="P(A\cup B) = 0{,}7" />. Tính <M t="P(AB)" /> và cho biết <M t="A" />, <M t="B" /> có độc lập không.</p>
        <Reveal q="Xem lời giải"><p><M t="P(AB) = 0{,}5 + 0{,}4 - 0{,}7 = 0{,}2 = P(A)P(B)" />, nên <M t="A" />, <M t="B" /> độc lập.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: khảo sát hai kênh quảng cáo', el: <>
      <p>Một cửa hàng khảo sát: 60% khách biết tới cửa hàng qua mạng xã hội, 35% qua người quen, 15% qua cả hai. Tỉ lệ khách biết tới cửa hàng qua ít nhất một trong hai kênh là <M t="60\% + 35\% - 15\% = 80\%" />, không phải 95%.</p>
      <Judge items={[
        ['Cộng thẳng 60% và 35% sẽ đếm hai lần nhóm khách biết qua cả hai kênh.', true, 'Phải trừ phần chung.'],
        ['Có 20% khách không biết qua kênh nào trong hai kênh.', true, '\\(100\\% - 80\\%\\).'],
        ['Hai biến cố "biết qua mạng xã hội" và "biết qua người quen" xung khắc.', false, 'Có 15% biết qua cả hai.'],
        ['Tỉ lệ biết qua đúng một kênh là 65%.', true, '\\(80\\% - 15\\%\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: công thức cộng, đếm học sinh, hai bi cùng màu, chia hết cho số này hoặc số kia, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="11-28" next="11-30" items={[
      ['Xung khắc', <M t="P(A\cup B) = P(A) + P(B)" />],
      ['Bất kì', <M t="P(A\cup B) = P(A) + P(B) - P(AB)" />],
      ['Biến cố đối', <M t="P(\overline{A}) = 1 - P(A)" />],
      ['Chia trường hợp', <>tách thành các biến cố xung khắc rồi cộng</>],
    ]} /> },
  ];
  return <Page id="11-29" part={part} parts={parts} lead="Xác suất để A hoặc B xảy ra không phải lúc nào cũng là tổng hai xác suất. Phần chung đã được đếm hai lần, nên phải trừ đi một lần." />;
}
