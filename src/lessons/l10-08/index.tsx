import { Box } from '../../ui/Lesson';
import { M, MB } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, rnd, mix, type DrillQ } from '../../ui/kit';
import { River, AddLab, Centroid } from './lab';
import { Quiz15 } from './quiz';

const V = (s: string) => `\\overrightarrow{${s}}`;
function gen(): DrillQ {
  const L = 'ABCDMNPQ'.split('').sort(() => Math.random() - .5).slice(0, 3);
  const [x, y, z] = L, k = rnd(0, 3);
  const cases: [string, string][] = [
    [`${V(x + y)} + ${V(y + z)}`, V(x + z)],
    [`${V(x + y)} - ${V(x + z)}`, V(z + y)],
    [`${V(x + y)} + ${V(z + x)}`, V(z + y)],
    [`${V(x + y)} + ${V(y + z)} + ${V(z + x)}`, '\\vec 0'],
  ];
  const [e, r] = cases[k];
  const pool = [V(x + z), V(z + x), V(y + z), V(z + y), V(x + y), V(y + x), '\\vec 0'].filter(t => t !== r);
  const wrong = pool.sort(() => Math.random() - .5).slice(0, 3);
  const [opts, ans] = mix([r, ...wrong].map(t => <M t={t} />));
  const why = [<>Quy tắc ba điểm: điểm cuối của vectơ trước là điểm đầu của vectơ sau.</>, <>Quy tắc hiệu: hai vectơ chung điểm đầu <M t={x} />, hiệu là vectơ nối hai điểm cuối, hướng về điểm cuối của số bị trừ.</>, <>Đổi chỗ: <M t={`${V(z + x)} + ${V(x + y)} = ${V(z + y)}`} />.</>, <>Đi một vòng khép kín quay về điểm xuất phát.</>][k];
  return { q: <>Rút gọn <M t={e} />.</>, opts, ans, why: <>{why} Kết quả <M t={r} />.</> };
}

export default function L10_08({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: thuyền qua sông', el: <River /> },
    { id: 'khai-niem', t: 'Tổng, hiệu và vectơ đối', el: <>
      <Box k="key" t="Tổng hai vectơ">
        <p>Lấy điểm <M t="A" />, vẽ <M t={`${V('AB')} = \\vec a`} />, rồi <M t={`${V('BC')} = \\vec b`} />. Khi đó <M t={`\\vec a + \\vec b = ${V('AC')}`} />.</p>
        <MB t={`\\text{Quy tắc ba điểm: } ${V('AB')} + ${V('BC')} = ${V('AC')}.\\qquad \\text{Quy tắc hình bình hành: } ${V('AB')} + ${V('AD')} = ${V('AC')}.`} />
        <p>Phép cộng có tính giao hoán, kết hợp, và <M t="\vec a + \vec 0 = \vec a" />.</p>
      </Box>
      <Box k="key" t="Vectơ đối và hiệu">
        <p>Vectơ đối của <M t="\vec a" />, kí hiệu <M t="-\vec a" />, cùng độ dài và ngược hướng với <M t="\vec a" />; <M t={`-${V('AB')} = ${V('BA')}`} />.</p>
        <MB t={`\\vec a - \\vec b = \\vec a + (-\\vec b),\\qquad ${V('OB')} - ${V('OA')} = ${V('AB')}.`} />
      </Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: ghép hai vectơ', el: <>
      <ol className="todo"><li>Ở <b>Quy tắc ba điểm</b>, kéo đầu <M t="\vec u" /> và đầu <M t="\vec v" />: vectơ tổng nối điểm đầu đến điểm cuối.</li><li>Chuyển sang <b>Hình bình hành</b>: hai vectơ chung gốc, tổng là đường chéo.</li><li>Ở <b>Hiệu</b>, xem <M t="\vec u - \vec v" /> nối đầu mút <M t="\vec v" /> đến đầu mút <M t="\vec u" />.</li></ol>
      <AddLab />
      <Reveal q="Bạn thấy gì?">
        <ul>
          <li>Hai quy tắc cho cùng một vectơ tổng.</li>
          <li><M t="|\vec u + \vec v| \le |\vec u| + |\vec v|" />, bằng nhau khi hai vectơ cùng hướng.</li>
          <li>Hiệu có thể dài hơn tổng khi góc giữa hai vectơ tù.</li>
        </ul>
      </Reveal>
    </> },
    { id: 'quan-sat', t: 'Quan sát: trung điểm và trọng tâm', el: <>
      <p>Kéo các đỉnh tam giác và chuyển sang chế độ <b>Nối đuôi nhau</b>.</p>
      <Centroid />
      <Box k="key" t="Hai đẳng thức quan trọng">
        <MB t={`I \\text{ là trung điểm } AB \\iff ${V('IA')} + ${V('IB')} = \\vec 0.\\qquad G \\text{ là trọng tâm } \\triangle ABC \\iff ${V('GA')} + ${V('GB')} + ${V('GC')} = \\vec 0.`} />
      </Box>
    </> },
    { id: 'cach-giai', t: 'Cách làm các dạng bài', el: <>
      <Box k="note" t="Rút gọn tổng"><p>Sắp xếp để điểm cuối vectơ trước trùng điểm đầu vectơ sau, rồi gộp theo quy tắc ba điểm. Đổi dấu trừ thành vectơ đối.</p></Box>
      <Box k="note" t="Chứng minh đẳng thức vectơ"><p>Biến đổi vế phức tạp; hoặc chèn điểm: <M t={`${V('AB')} = ${V('AM')} + ${V('MB')}`} /> với điểm <M t="M" /> bất kì.</p></Box>
      <Box k="note" t="Tính độ dài tổng, hiệu"><p>Rút gọn về một vectơ <M t={V('XY')} />, rồi tính đoạn <M t="XY" /> trong hình.</p></Box>
      <Stepper title={<>Chứng minh với bốn điểm bất kì: <M t={`${V('AB')} + ${V('CD')} = ${V('AD')} + ${V('CB')}`} />.</>} steps={[
        <>Chèn điểm <M t="D" /> vào <M t={V('AB')} />: <M t={`${V('AB')} = ${V('AD')} + ${V('DB')}`} />.</>,
        <>Vế trái <M t={`= ${V('AD')} + ${V('DB')} + ${V('CD')} = ${V('AD')} + (${V('CD')} + ${V('DB')})`} />.</>,
        <><M t={`${V('CD')} + ${V('DB')} = ${V('CB')}`} />. Vậy vế trái bằng vế phải.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex">
        <p><b>Ví dụ 1.</b> Cho hình bình hành <M t="ABCD" /> tâm <M t="O" />. Chứng minh <M t={`${V('OA')} + ${V('OB')} + ${V('OC')} + ${V('OD')} = \\vec 0`} />.</p>
        <Reveal q="Xem lời giải"><p><M t="O" /> là trung điểm <M t="AC" /> và <M t="BD" />, nên <M t={`${V('OA')} + ${V('OC')} = \\vec 0`} />, <M t={`${V('OB')} + ${V('OD')} = \\vec 0`} />.</p></Reveal>
      </div>
      <div className="card ex">
        <p><b>Ví dụ 2.</b> Tam giác đều <M t="ABC" /> cạnh <M t="a" />. Tính <M t={`|${V('AB')} + ${V('AC')}|`} />.</p>
        <Reveal q="Xem lời giải"><p>Dựng hình bình hành <M t="ABDC" />: tổng bằng <M t={V('AD')} />, <M t="AD = 2AM" /> với <M t="M" /> trung điểm <M t="BC" />. <M t="AM = \tfrac{a\sqrt3}{2}" />, nên <M t={`|${V('AB')} + ${V('AC')}| = a\\sqrt3`} />.</p></Reveal>
      </div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: hợp lực', el: <>
      <p>Nhiều lực cùng tác dụng lên một vật tương đương một lực duy nhất là tổng các vectơ lực. Vật đứng yên khi tổng các lực bằng <M t="\vec 0" />.</p>
      <Judge items={[
        ['Hai người kéo một thùng bằng hai lực 30 N vuông góc nhau thì hợp lực bằng 60 N.', false, 'Hợp lực là đường chéo hình vuông: \\(30\\sqrt2 \\approx 42{,}4\\) N.'],
        ['Hai lực 30 N cùng hướng có hợp lực 60 N.', true, 'Cùng hướng thì độ dài cộng thẳng.'],
        ['Đèn treo đứng yên bởi hai dây thì tổng ba lực (trọng lực và hai lực căng) bằng \\(\\vec 0\\).', true, 'Điều kiện cân bằng.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <>
      <p>Rút gọn nhanh các tổng, hiệu vectơ.</p>
      <Drill gen={gen} />
    </> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="10-7" next="10-9" items={[
      ['Ba điểm', <><M t={`${V('AB')} + ${V('BC')} = ${V('AC')}`} /></>],
      ['Hình bình hành', <><M t={`${V('AB')} + ${V('AD')} = ${V('AC')}`} /></>],
      ['Hiệu', <><M t={`${V('OB')} - ${V('OA')} = ${V('AB')}`} /></>],
      ['Trung điểm', <><M t={`${V('IA')} + ${V('IB')} = \\vec 0`} /></>],
      ['Trọng tâm', <><M t={`${V('GA')} + ${V('GB')} + ${V('GC')} = \\vec 0`} /></>],
      ['Độ dài', <><M t="|\vec a + \vec b| \le |\vec a| + |\vec b|" /></>],
    ]} /> },
  ];
  return <Page id="10-8" part={part} parts={parts} lead="Thuyền vừa chạy vừa bị nước đẩy: đường đi thật là tổng của hai vectơ. Bạn ghép vectơ theo quy tắc ba điểm, hình bình hành và xem hiệu hai vectơ hiện ra." />;
}
