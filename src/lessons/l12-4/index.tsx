import { Box } from '../../ui/Lesson';
import { M } from '../../ui/M';
import { Reveal } from '../../ui/Reveal';
import { Page, Summary, Judge, Drill, Stepper, pickOne, rnd, mix, type DrillQ } from '../../ui/kit';
import { Bbt } from '../../ui/Bbt';
import { ShapeLab, DrawSteps, RootLab } from './lab';
import { Quiz15 } from './quiz';

const opt = (t: string) => <M t={t} />;
const sg = (n: number, v = 'x') => (n === 0 ? '' : `${n < 0 ? '-' : '+'} ${Math.abs(n) === 1 && v ? '' : Math.abs(n)}${v}`);

function gen(): DrillQ {
  const k = Math.floor(Math.random() * 5);
  if (k === 0) {
    const h = rnd(-2, 2), c = rnd(-3, 3), q = rnd(-3, 3);
    const B = -3 * h, C = 3 * h * h + c, D = -(h ** 3) - c * h + q;
    const [opts, ai] = mix([`(${h};\\ ${q})`, `(${-h};\\ ${q})`, `(${h};\\ ${-q})`, `(0;\\ ${D})`].filter((v, i, a) => a.indexOf(v) === i).concat([`(${h + 1};\\ ${q})`]).slice(0, 4));
    return { q: <>Tâm đối xứng (điểm uốn) của đồ thị <M t={`y = x^3 ${sg(B, 'x^2')} ${sg(C)} ${sg(D, '')}`} /> là</>, opts: opts.map(opt), ans: ai,
      why: <><M t={`y'' = 6x ${sg(2 * B, '')} = 0`} /> tại <M t={`x = ${h}`} />, <M t={`y(${h}) = ${q}`} />.</> };
  }
  if (k === 1) {
    const m = pickOne([-3, -2, -1, 0, 1, 2, 3]), n = Math.abs(m) < 2 ? 3 : Math.abs(m) === 2 ? 2 : 1;
    return { q: <>Phương trình <M t={`x^3 - 3x = ${m}`} /> có bao nhiêu nghiệm thực?</>, ans: n,
      why: <>Giá trị cực đại 2, cực tiểu −2. Đường <M t={`y = ${m}`} /> {Math.abs(m) < 2 ? 'nằm giữa nên cắt 3 điểm' : Math.abs(m) === 2 ? 'đi qua một cực trị nên có 2 điểm chung' : 'nằm ngoài nên cắt 1 điểm'}.</> };
  }
  if (k === 2) {
    const a = pickOne([1, 2, 3, -1]), d = rnd(-3, 3), b = rnd(-3, 3);
    if (a * d === b || d === 0) return gen();
    const [opts, ai] = mix([`(${-d};\\ ${a})`, `(${d};\\ ${a})`, `(${a};\\ ${-d})`, `(${-d};\\ ${-a})`]);
    return { q: <>Tâm đối xứng của đồ thị <M t={`y = \\dfrac{${a === 1 ? '' : a === -1 ? '-' : a}x ${sg(b, '')}}{x ${sg(d, '')}}`} /> là</>, opts: opts.map(opt), ans: ai,
      why: <>Giao của tiệm cận đứng <M t={`x = ${-d}`} /> và tiệm cận ngang <M t={`y = ${a}`} />.</> };
  }
  if (k === 3) {
    const b = rnd(-4, 4), c = rnd(-3, 3), d = rnd(-5, 5);
    return { q: <>Đồ thị <M t={`y = x^3 ${sg(b, 'x^2')} ${sg(c)} ${sg(d, '')}`} /> cắt trục tung tại điểm có tung độ bằng</>, ans: d, why: <>Thay <M t="x = 0" />.</> };
  }
  const items: [React.ReactNode, boolean, React.ReactNode][] = [
    [<>Đồ thị hàm bậc ba luôn cắt trục hoành ít nhất một lần.</>, true, <>Hai đầu đi về hai phía vô cực ngược nhau.</>],
    [<>Đồ thị <M t="y = x^4 - 2x^2" /> nhận trục tung làm trục đối xứng.</>, true, <>Hàm chẵn.</>],
    [<>Đồ thị bậc ba với <M t="a < 0" /> đi lên ở bên phải.</>, false, <>Bên phải đi xuống.</>],
    [<>Đồ thị <M t="y = \tfrac{ax+b}{cx+d}" /> nhận giao hai tiệm cận làm tâm đối xứng.</>, true, <>Đồ thị là hypebol.</>],
    [<>Hàm bậc bốn trùng phương có thể có đúng hai cực trị.</>, false, <>Chỉ có một hoặc ba.</>],
  ];
  const [s, ok, why] = pickOne(items);
  return { q: <>Mệnh đề sau đúng hay sai? <i>{s}</i></>, opts: ['Đúng', 'Sai'], ans: ok ? 0 : 1, why };
}

export default function L12_4({ part }: { part?: string }) {
  const parts = [
    { id: 'khoi-dong', t: 'Khởi động: sáu dáng bậc ba', el: <ShapeLab /> },
    { id: 'khai-niem', t: 'Sơ đồ khảo sát hàm số', el: <>
      <Box k="key" t="Các bước"><p>1. Tìm tập xác định. 2. Sự biến thiên: tính <M t="y'" />, tìm các điểm tới hạn, giới hạn và tiệm cận (nếu có), lập bảng biến thiên, kết luận đơn điệu và cực trị. 3. Vẽ đồ thị: xác định giao với các trục, các điểm đặc biệt, rồi nối theo bảng biến thiên.</p></Box>
      <Box k="note" t="Tính đối xứng"><p>Đồ thị bậc ba đối xứng qua điểm uốn (nghiệm của <M t="y'' = 0" />). Đồ thị bậc bốn trùng phương đối xứng qua trục tung. Đồ thị <M t="y = \tfrac{ax+b}{cx+d}" /> đối xứng qua giao điểm hai tiệm cận.</p></Box>
    </> },
    { id: 'thao-tac', t: 'Hướng dẫn thao tác: vẽ từng bước', el: <>
      <ol className="todo"><li>Bấm lần lượt từng bước.</li><li>Để ý điểm uốn nằm giữa hai cực trị.</li><li>Bước cuối nối các điểm theo đúng chiều tăng giảm.</li></ol>
      <DrawSteps />
    </> },
    { id: 'quan-sat', t: 'Quan sát: đọc số nghiệm từ đồ thị', el: <>
      <RootLab />
      <Reveal q="Kết luận"><p>Số nghiệm của <M t="f(x) = m" /> là số giao điểm của đồ thị với đường ngang <M t="y = m" />. Nó chỉ thay đổi khi <M t="m" /> đi qua giá trị cực trị (hoặc giá trị giới hạn, tiệm cận ngang).</p></Reveal>
    </> },
    { id: 'cach-giai', t: 'Mẫu trình bày: hàm phân thức', el: <>
      <Stepper title={<>Khảo sát và vẽ đồ thị <M t="y = \dfrac{x + 1}{x - 1}" />.</>} steps={[
        <>Tập xác định <M t="\mathbb R \setminus \{1\}" />. <M t="y' = \tfrac{-2}{(x-1)^2} < 0" />: nghịch biến trên từng khoảng, không có cực trị.</>,
        <>Tiệm cận đứng <M t="x = 1" />, tiệm cận ngang <M t="y = 1" />.</>,
        <>Bảng biến thiên: <Bbt xs={['−∞', '1', '+∞']} d={['-', '-']} dz={['', '||', '']} ys={[{ t: '1', up: true }, { L: { t: '−∞', up: false }, R: { t: '+∞', up: true } }, { t: '1', up: false }]} /></>,
        <>Giao trục: <M t="(0;\,-1)" /> và <M t="(-1;\,0)" />. Đồ thị là hypebol, tâm đối xứng <M t="I(1;\,1)" />.</>,
      ]} />
    </> },
    { id: 'vi-du', t: 'Ví dụ có lời giải', el: <>
      <div className="card ex"><p><b>Ví dụ 1.</b> Khảo sát <M t="y = -x^4 + 2x^2 + 1" />.</p>
        <Reveal q="Xem lời giải"><p><M t="y' = -4x^3 + 4x = -4x(x-1)(x+1)" />. Dấu: +, −, +, −. Cực đại tại <M t="x = \pm1" />, <M t="y = 2" />; cực tiểu tại <M t="x = 0" />, <M t="y = 1" />. Hai đầu đi xuống <M t="-\infty" />, đồ thị dáng chữ M, đối xứng qua <M t="Oy" />.</p></Reveal></div>
      <div className="card ex"><p><b>Ví dụ 2.</b> Tìm <M t="m" /> để <M t="x^3 - 3x + 1 = m" /> có ba nghiệm.</p>
        <Reveal q="Xem lời giải"><p>Đồ thị <M t="y = x^3 - 3x + 1" /> có cực đại 3, cực tiểu −1. Cần <M t="-1 < m < 3" />.</p></Reveal></div>
    </> },
    { id: 'ung-dung', t: 'Ứng dụng: đọc đồ thị máy tính', el: <>
      <p>Phần mềm GeoGebra vẽ đồ thị ngay lập tức, nhưng chỉ vẽ trong khung nhìn. Nếu không khảo sát, ta dễ bỏ sót một cực trị ở xa hay một tiệm cận. Khảo sát cho biết toàn cảnh, máy tính cho hình chính xác: dùng cả hai.</p>
      <Judge items={[
        ['Khung nhìn nhỏ có thể che mất cực trị.', true, 'Ví dụ cực trị ở \\(x = 50\\).'],
        ['Đồ thị trên màn hình luôn cho biết hết các tiệm cận.', false, 'Tiệm cận ngang có thể nằm ngoài khung.'],
        ['Bảng biến thiên cho biết hàm đi lên hay đi xuống trên toàn trục số.', true, 'Nó tóm tắt mọi khoảng.'],
        ['Không cần tính giới hạn khi đã có máy vẽ.', false, 'Giới hạn cho biết dáng ở vô cực.'],
      ]} />
    </> },
    { id: 'luyen-tap', t: 'Luyện tập', el: <><p>Năm dạng: tâm đối xứng của bậc ba, số nghiệm của <M t="x^3 - 3x = m" />, tâm đối xứng của phân thức, giao trục tung, mệnh đề đúng sai.</p><Drill gen={gen} /></> },
    { id: 'kiem-tra', t: 'Kiểm tra 15 phút', el: <Quiz15 /> },
    { id: 'tong-ket', t: 'Tổng kết', el: <Summary prev="12-3" next="12-5" items={[
      ['Bậc ba', <>Tâm đối xứng là điểm uốn</>],
      ['Bậc bốn trùng phương', <>Đối xứng qua <M t="Oy" /></>],
      ['Phân thức', <>Tâm là giao hai tiệm cận</>],
      ['Số nghiệm', <>Giao với <M t="y = m" /></>],
    ]} /> },
  ];
  return <Page id="12-4" part={part} parts={parts} lead="Gom mọi công cụ đã học: đạo hàm, cực trị, tiệm cận. Từ đó vẽ được dáng đồ thị mà không cần máy, và đọc ra số nghiệm của phương trình." />;
}
