import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, pickOne, mix, type DrillQ } from '../../ui/kit';
import { Shooters, SpreadLab, VarLab } from './lab';
import { Quiz15 } from './quiz';
import { mean, quart, vari, sd, fences, sortN, t2 } from '../../ui/Stat';

function gen(): DrillQ {
  const k = rnd(0, 4);
  const n = rnd(6, 9), xs = Array.from({ length: n }, () => rnd(1, 12)), s = sortN(xs), list = <M t={xs.join(';\\ ')} />;
  if (k === 0) { const R = s[n - 1] - s[0]; return { q: <>Tìm khoảng biến thiên của mẫu: {list}.</>, ans: R, tol: 1e-9, why: <><M t={`R = ${s[n - 1]} - ${s[0]} = ${R}`} />.</> }; }
  if (k === 1) { const [q1, , q3] = quart(xs); return { q: <>Tìm khoảng tứ phân vị <M t="\Delta_Q" /> của mẫu: {list}.</>, ans: q3 - q1, tol: 1e-9, why: <>Xếp tăng: <M t={s.join(';\\ ')} />. <M t={`Q_1 = ${t2(q1)},\\ Q_3 = ${t2(q3)}`} />, nên <M t={`\\Delta_Q = ${t2(q3 - q1)}`} />.</> }; }
  if (k === 2 || k === 3) {
    const ys = Array.from({ length: 5 }, () => rnd(1, 10)), m = mean(ys), v = vari(ys), want = k === 2 ? v : sd(ys);
    return { q: <>Cho mẫu <M t={ys.join(';\\ ')} />. Tính {k === 2 ? <>phương sai <M t="s^2" /></> : <>độ lệch chuẩn <M t="s" /></>} (làm tròn đến hàng phần trăm).</>, ans: Math.round(want * 100) / 100, tol: 0.006, why: <><M t={`\\bar x = ${t2(m)},\\ s^2 = \\frac{${ys.map(y => `(${y} - ${t2(m)})^2`).join(' + ')}}{5} \\approx ${t2(v)}`} />{k === 3 && <>, <M t={`s = \\sqrt{s^2} \\approx ${t2(sd(ys))}`} /></>}.</> };
  }
  const base = pickOne([[5, 6, 6, 7, 7, 7, 8, 8, 9], [10, 11, 12, 12, 13, 13, 14, 15], [20, 22, 23, 23, 24, 25, 26, 27]]);
  const f0 = fences(base), big = Math.ceil(f0.hi + rnd(1, 6)), small = Math.floor(f0.lo - rnd(1, 6));
  const ys = sortN([...base, pickOne([big, small])]), f = fences(ys), out = ys.filter(y => y < f.lo || y > f.hi);
  const right = out.length ? out.join('; ') : 'Không có';
  const cand = [right, ...[ys[0], ys[ys.length - 1], ys[Math.floor(ys.length / 2)]].map(String).filter(c => c !== right), 'Không có'].filter((c, i, a) => a.indexOf(c) === i).slice(0, 4);
  const [opts, ans] = mix(cand);
  return { q: <>Mẫu số liệu <M t={ys.join(';\\ ')} /> có giá trị ngoại lệ nào?</>, opts, ans, why: <><M t={`Q_1 = ${t2(f.lo + 1.5 * f.dq)},\\ Q_3 = ${t2(f.hi - 1.5 * f.dq)},\\ \\Delta_Q = ${t2(f.dq)}`} />. Ngoại lệ là giá trị nhỏ hơn <M t={t2(f.lo)} /> hoặc lớn hơn <M t={t2(f.hi)} />.</> };
}

export default function L10_14({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: chọn xạ thủ nào?', el: <Shooters /> },
    { id: 'khai-niem', t: 'Khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn', el: <>
      <Box k="key" t="Khoảng biến thiên và khoảng tứ phân vị">
        <MB t="R = x_{\max} - x_{\min},\qquad \Delta_Q = Q_3 - Q_1." />
        <p><M t="R" /> dễ tính nhưng chỉ dùng hai giá trị ở hai đầu. <M t="\Delta_Q" /> đo độ trải rộng của 50% số liệu ở giữa nên không bị giá trị bất thường chi phối.</p>
      </Box>
      <Box k="key" t="Phương sai và độ lệch chuẩn">
        <MB t="s^2 = \frac{(x_1 - \bar x)^2 + (x_2 - \bar x)^2 + \cdots + (x_n - \bar x)^2}{n} = \frac{x_1^2 + \cdots + x_n^2}{n} - \bar x^2,\qquad s = \sqrt{s^2}." />
        <p>Với bảng tần số: <M t="s^2 = \dfrac{n_1(x_1 - \bar x)^2 + \cdots + n_k(x_k - \bar x)^2}{n}" />. Độ lệch chuẩn có cùng đơn vị với số liệu.</p>
      </Box>
      <Box k="key" t="Giá trị ngoại lệ">
        <p>Giá trị <M t="x" /> được coi là ngoại lệ nếu <M t="x > Q_3 + 1{,}5\Delta_Q" /> hoặc <M t="x < Q_1 - 1{,}5\Delta_Q" />.</p>
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: thêm bớt điểm, xem hộp co giãn', el: <>
      <ol className="todo"><li>Bấm lần lượt ba bộ dữ liệu có sẵn, so bốn con số ở dưới.</li><li>Với bộ Có ngoại lệ, xóa chấm ở 0: xem <M t="R" /> và <M t="s" /> đổi nhiều hay ít so với <M t="\Delta_Q" />.</li><li>Thêm một chấm ở 10 cho bộ Tập trung: nó có thành ngoại lệ không?</li></ol>
      <SpreadLab />
    </> },
    { id: 'quan-sat', t: 'Quan sát: phương sai là diện tích', el: <>
      <p>Kéo năm thanh trượt. Mỗi số liệu có một hình vuông cạnh bằng độ lệch của nó so với số trung bình.</p>
      <VarLab />
      <Reveal q="Kết luận">
        <ul>
          <li>Số liệu càng xa trung bình, hình vuông càng lớn, phương sai càng lớn. Độ lệch bị bình phương nên một giá trị xa làm phương sai tăng vọt.</li>
          <li>Khi mọi số liệu bằng nhau, mọi hình vuông biến mất: <M t="s^2 = 0" />.</li>
          <li>Cộng cùng một số vào mọi số liệu: các hình vuông chỉ dịch ngang, phương sai không đổi.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Tính phương sai nhanh"><p>Lập bảng <M t="x_i" />, <M t="x_i^2" />. Dùng <M t="s^2 = \overline{x^2} - \bar x^2" /> (trung bình bình phương trừ bình phương trung bình).</p></Box>
      <Box k="note" t="So sánh độ ổn định"><p>Hai mẫu cùng đơn vị, độ lệch chuẩn nhỏ hơn thì số liệu đồng đều, ổn định hơn.</p></Box>
      <Box k="note" t="Tìm ngoại lệ"><p>Tính <M t="Q_1, Q_3, \Delta_Q" />, rồi hai mốc <M t="Q_1 - 1{,}5\Delta_Q" /> và <M t="Q_3 + 1{,}5\Delta_Q" />.</p></Box>
      <Stepper title={<>Tính phương sai và độ lệch chuẩn của mẫu <M t="2;\ 4;\ 4;\ 5;\ 10" />.</>} steps={[
        <><M t="\bar x = \tfrac{25}{5} = 5" />.</>,
        <>Bình phương độ lệch: <M t="9;\ 1;\ 1;\ 0;\ 25" />, tổng bằng 36.</>,
        <><M t="s^2 = \tfrac{36}{5} = 7{,}2" />.</>,
        <><M t="s = \sqrt{7{,}2} \approx 2{,}68" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Điểm 10 phát bắn của An: 8, 8, 7, 9, 8, 8, 9, 7, 8, 8; của Bình: 10, 6, 9, 5, 10, 7, 10, 6, 9, 8. Ai bắn ổn định hơn?</p>
        <Reveal q="Xem lời giải"><p>Cả hai có <M t="\bar x = 8" />. An: tổng bình phương độ lệch bằng 4, <M t="s^2 = 0{,}4" />, <M t="s \approx 0{,}63" />. Bình: tổng bằng 32, <M t="s^2 = 3{,}2" />, <M t="s \approx 1{,}79" />. An ổn định hơn.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Thời gian (phút) đi từ nhà tới trường của 9 bạn: 5; 7; 8; 8; 10; 11; 12; 13; 35. Tìm giá trị ngoại lệ.</p>
        <Reveal q="Xem lời giải"><p><M t="Q_2 = 10" />. Nửa dưới <M t="5;\ 7;\ 8;\ 8" />: <M t="Q_1 = 7{,}5" />. Nửa trên <M t="11;\ 12;\ 13;\ 35" />: <M t="Q_3 = 12{,}5" />. <M t="\Delta_Q = 5" />, hai mốc là <M t="0" /> và <M t="20" />. Giá trị 35 lớn hơn 20 nên là ngoại lệ.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: chất lượng và độ ổn định', el: <>
      <p>Nhà máy đóng gói muốn mọi túi gạo nặng đúng 5 kg, nên họ theo dõi độ lệch chuẩn khối lượng. Nhà đầu tư dùng độ lệch chuẩn của giá để đo rủi ro. Giáo viên so độ lệch chuẩn điểm hai lớp để biết lớp nào học đều hơn.</p>
      <Judge items={[
        ['Hai lớp cùng điểm trung bình 7, lớp có độ lệch chuẩn nhỏ hơn học đồng đều hơn.', true, 'Điểm tập trung sát trung bình hơn.'],
        ['Tăng mọi điểm thêm 1 thì phương sai tăng thêm 1.', false, 'Mọi độ lệch giữ nguyên nên phương sai không đổi.'],
        ['Khoảng biến thiên bị giá trị ngoại lệ ảnh hưởng nhiều hơn khoảng tứ phân vị.', true, '\\(R\\) dùng đúng giá trị lớn nhất và nhỏ nhất.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Năm dạng: khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn, tìm giá trị ngoại lệ.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-13" next="10-15" items={[
      ['Khoảng biến thiên', <><M t="R = x_{\max} - x_{\min}" /></>],
      ['Khoảng tứ phân vị', <><M t="\Delta_Q = Q_3 - Q_1" /></>],
      ['Phương sai', <><M t="s^2 = \tfrac{1}{n}\sum(x_i - \bar x)^2" /></>],
      ['Độ lệch chuẩn', <><M t="s = \sqrt{s^2}" /></>],
      ['Công thức nhanh', <><M t="s^2 = \overline{x^2} - \bar x^2" /></>],
      ['Ngoại lệ', <>ngoài <M t="[Q_1 - 1{,}5\Delta_Q;\,Q_3 + 1{,}5\Delta_Q]" /></>],
    ]} /> },
  ];
  return <Page id="10-14" part={part} parts={parts} lead="Hai nhóm có cùng số trung bình vẫn có thể khác nhau rất nhiều. Bài này đo độ trải rộng của số liệu, từ khoảng biến thiên tới độ lệch chuẩn, và chỉ ra giá trị bất thường." />;
}
