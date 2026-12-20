import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, type DrillQ } from '../../ui/kit';
import { LeafLab, BetweenLab, SpinLab, VaseLab } from './lab';
import { Quiz15 } from './quiz';

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  if (k === 0) {
    const m = rnd(1, 4);
    return { q: <>Tính diện tích hình phẳng giới hạn bởi <M t={`y = x^2 - ${2 * m}x`} /> và trục hoành (làm tròn đến hàng phần trăm).</>, ans: Math.round(((4 * m ** 3) / 3) * 100) / 100, tol: 0.011, why: <>Cắt trục tại <M t="0" /> và <M t={`${2 * m}`} />; <M t={`S = \\int_0^{${2 * m}} (${2 * m}x - x^2)dx = \\tfrac{${(2 * m) ** 3}}{6}`} />.</> };
  }
  if (k === 1) {
    const m = rnd(1, 3);
    return { q: <>Diện tích hình phẳng giới hạn bởi <M t={`y = ${m === 1 ? '' : m}x`} /> và <M t="y = x^2" /> (làm tròn đến hàng phần trăm).</>, ans: Math.round((m ** 3 / 6) * 100) / 100, tol: 0.011, why: <>Giao tại <M t="0" />, <M t={`${m}`} />: <M t={`\\int_0^{${m}} (${m}x - x^2)dx = \\tfrac{${m ** 3}}{6}`} />.</> };
  }
  if (k === 2) {
    const b = rnd(1, 4);
    return { q: <>Quay miền giới hạn bởi <M t="y = \sqrt x" />, trục hoành, <M t="x = 0" />, <M t={`x = ${b}`} /> quanh <M t="Ox" />. Thể tích bằng <M t="k\pi" />, tìm <M t="k" />.</>, ans: (b * b) / 2, why: <><M t={`V = \\pi\\int_0^{${b}} x\\,dx = \\tfrac{${b * b}}{2}\\pi`} />.</> };
  }
  if (k === 3) {
    const r = rnd(1, 3), h = rnd(2, 6);
    return { q: <>Quay miền dưới đường <M t={`y = ${r}`} /> với <M t={`0 \\le x \\le ${h}`} /> quanh <M t="Ox" />. Thể tích bằng <M t="k\pi" />, tìm <M t="k" />.</>, ans: r * r * h, why: <>Được hình trụ: <M t={`\\pi\\cdot ${r}^2\\cdot ${h}`} />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Diện tích giữa <M t="y = f(x)" />, <M t="y = g(x)" /> trên <M t="[a; b]" /> là <M t="\int_a^b |f - g|\,dx" />.</>, true, <>Lấy trị tuyệt đối để không bị trừ lẫn nhau.</>],
    [<>Thể tích khối tròn xoay quanh <M t="Ox" /> là <M t="\pi\int_a^b f(x)\,dx" />.</>, false, <>Phải là <M t="f(x)^2" />.</>],
    [<>Thể tích vật thể có diện tích mặt cắt <M t="S(x)" /> là <M t="\int_a^b S(x)\,dx" />.</>, true, <>Cộng các lát mỏng.</>],
    [<>Diện tích hình phẳng có thể âm.</>, false, <>Diện tích luôn không âm.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? {s}</>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L12_13({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: tô màu chiếc lá', el: <LeafLab /> },
    { id: 'khai-niem', t: 'Diện tích và thể tích', el: <>
      <Box k="key" t="Diện tích hình phẳng"><p>Giới hạn bởi <M t="y = f(x)" />, trục hoành, <M t="x = a, x = b" />: <M t="S = \int_a^b |f(x)|\,dx" />. Giữa hai đồ thị: <M t="S = \int_a^b |f(x) - g(x)|\,dx" />.</p></Box>
      <Box k="key" t="Thể tích"><p>Vật thể có diện tích mặt cắt vuông góc <M t="Ox" /> tại <M t="x" /> là <M t="S(x)" />: <M t="V = \int_a^b S(x)\,dx" />. Khối tròn xoay khi quay miền dưới <M t="y = f(x)" /> quanh <M t="Ox" />: <M t="V = \pi\int_a^b f(x)^2\,dx" />.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: diện tích giữa hai đường', el: <>
      <ol className="todo"><li>Chọn một cặp đường.</li><li>Tìm hai giao điểm (chấm vàng): đó là hai cận.</li><li>Xem đường nào ở trên để lấy hiệu đúng chiều.</li></ol>
      <BetweenLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: cắt khối thành các đĩa', el: <>
      <SpinLab />
      <Reveal q="Kết luận"><p>Thể tích khối tròn xoay là tổng vô số đĩa mỏng bán kính <M t="f(x)" />, nên bằng <M t="\pi\int_a^b f(x)^2\,dx" />. Cùng ý tưởng như diện tích: chia nhỏ, cộng lại, lấy giới hạn.</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Các bước giải', el: <>
      <Box k="note" t="Quy trình"><p>Giải phương trình hoành độ giao điểm để có cận. Xét dấu <M t="f - g" /> trên từng khoảng (hoặc lấy trị tuyệt đối từng đoạn). Tính tích phân. Với thể tích, nhớ bình phương và nhân <M t="\pi" />.</p></Box>
      <Stepper title={<>Diện tích giữa <M t="y = x^3" /> và <M t="y = x" />.</>} steps={[
        <><M t="x^3 = x" /> cho <M t="x = -1, 0, 1" />.</>,
        <>Trên <M t="[-1; 0]" />: <M t="x^3 \ge x" />; trên <M t="[0; 1]" />: <M t="x \ge x^3" />.</>,
        <><M t="S = \tfrac14 + \tfrac14 = \tfrac12" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Tính thể tích khối nón sinh ra khi quay miền dưới <M t="y = \tfrac{r}{h}x" />, <M t="0 \le x \le h" /> quanh <M t="Ox" />.</p>
        <Reveal q="Xem lời giải"><p><M t="V = \pi\int_0^h \tfrac{r^2}{h^2}x^2 dx = \tfrac13\pi r^2 h" />: đúng công thức thể tích khối nón.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Một vật có mặt cắt tại <M t="x" /> là hình vuông cạnh <M t="2x" />, với <M t="0 \le x \le 3" />. Tính thể tích.</p>
        <Reveal q="Xem lời giải"><p><M t="V = \int_0^3 4x^2 dx = 36" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: dung tích bình gốm', el: <>
      <VaseLab />
      <Judge items={[
        ['Bình càng phình thì dung tích càng lớn.', true, 'Bán kính tăng ở mọi lát cắt.'],
        ['Tăng gấp đôi bán kính mọi lát thì thể tích gấp 4.', true, 'Thể tích tỉ lệ với bình phương bán kính.'],
        ['Có thể tính dung tích chỉ từ đường viền của bình.', true, 'Đó chính là \\(f(x)\\).'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: diện tích với trục hoành, giữa hai đường, khối tròn xoay, hình trụ, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-12" next="12-14" items={[
      ['Diện tích', <M t="\int_a^b |f - g|" />],
      ['Thể tích', <M t="\int_a^b S(x)" />],
      ['Tròn xoay', <M t="\pi\int_a^b f^2" />],
      ['Cận', <>Hoành độ giao điểm</>],
    ]} /> },
  ];
  return <Page id="12-13" part={part} parts={parts} lead="Ý tưởng cắt mỏng rồi cộng lại không chỉ cho diện tích dưới một đường cong, mà còn cho diện tích giữa hai đường và thể tích của những vật có hình dạng phức tạp." />;
}
