import { useState } from 'react';
import { Box } from '../ui/Lesson';
import { M, MB } from '../ui/M';
import { Plane, Curve, Dot, VLine, Path, Tag, type View } from '../ui/Plane';
import { Slider, Toggle } from '../ui/Slider';
import { Reveal } from '../ui/Reveal';
import { Stepper, Drill, Summary, Judge, pickOne, type DrillQ } from '../ui/kit';
import { nf } from '../ui/Fn';
import { LifePage, Guess } from './shell';

function Lab() {
  const [A, setA] = useState(100);
  const [r, setR] = useState(6);
  const [t, setT] = useState(12);
  const [simple, setSimple] = useState(true);
  const q = 1 + r / 100;
  const f = (n: number) => A * q ** n;
  const g = (n: number) => A * (1 + (r / 100) * n);
  const nd = Math.log(2) / Math.log(q), N = Math.ceil(nd);
  const V: View = { x0: -4.5, x1: 31, y0: -A * 0.3, y1: A * 6.2 };
  return (
    <div className="step">
      <div className="step-txt">
        <p>Gửi <b>{A} triệu</b> với lãi suất <b>{nf(r, 1)}%/năm</b>, cuối mỗi năm lãi được cộng vào gốc (lãi kép). Kéo số năm và xem tiền lớn dần.</p>
        <div className="fig-ctl">
          <Slider label="Tiền gửi (triệu)" v={A} set={setA} min={10} max={500} step={10} />
          <Slider label="Lãi suất (%/năm)" v={r} set={setR} min={1} max={12} step={0.5} show={nf(r, 1)} color="var(--grape)" />
          <Slider label="Số năm" v={t} set={setT} min={0} max={30} step={1} color="var(--mint)" />
          <Toggle on={simple} set={setSimple}>So với lãi đơn (không nhập lãi vào gốc)</Toggle>
        </div>
        <div className="calc">
          <span>Sau {t} năm: <b className="num">{nf(f(t), 2)} triệu</b> (gấp {nf(q ** t, 2)} lần)</span>
          {simple && <span>Nếu lãi đơn: <b className="num">{nf(g(t), 2)} triệu</b></span>}
          <span>Gấp đôi sau khoảng <b>{nf(nd, 2)} năm</b>, tức tròn <b>{N} năm</b>.</span>
        </div>
      </div>
      <div className="step-fig fig">
        <Plane v={V} step={1} label={5} ystep={A / 2} ylabel={A} H={420} aria="Số tiền theo năm">
          <Path pts={[[0, 2 * A], [31, 2 * A]]} cls="cv-target" />
          <Tag x={0.6} y={2.1 * A}>gấp đôi</Tag>
          {simple && <Curve f={g} from={0} to={30} cls="cv-ghost" />}
          <Curve f={f} from={0} to={30} />
          <VLine x={nd} />
          <Dot x={nd} y={2 * A} cls="dt dt-v" />
          <Dot x={t} y={f(t)} label={`${nf(f(t), 0)} tr`} anchor="end" dx={-10} />
        </Plane>
      </div>
    </div>
  );
}

function gen(): DrillQ {
  const r = pickOne([4, 5, 6, 7, 8, 9, 10, 12]), k = pickOne([2, 2, 3]);
  const n = Math.log(k) / Math.log(1 + r / 100), N = Math.ceil(n - 1e-9);
  return {
    q: <>Gửi tiết kiệm lãi kép <b>{r}%/năm</b>. Sau ít nhất bao nhiêu năm thì số tiền <b>gấp {k === 2 ? 'đôi' : 'ba'}</b> ban đầu?</>,
    ans: N, tol: 0,
    why: <>Cần <M t={`1{,}${String(r).padStart(2, '0')}^n \\ge ${k}`} />, tức <M t={`n \\ge \\log_{1{,}${String(r).padStart(2, '0')}} ${k} \\approx ${nf(n, 2).replace(',', '{,}')}`} />, nên <M t={`n = ${N}`} /> năm.</>,
  };
}

export default function TietKiem({ part }: { part?: string }) {
  const parts = [
    { id: 'cau-hoi', t: 'Câu hỏi: bao lâu thì gấp đôi?', el: <>
      <p>Bố mẹ gửi cho bạn <b>100 triệu</b> vào ngân hàng với lãi suất <b>6% mỗi năm</b>, không rút ra. Mỗi cuối năm, tiền lãi được cộng luôn vào gốc để năm sau tính lãi tiếp.</p>
      <Guess q="Bạn đoán sau bao lâu thì có 200 triệu?" opts={['Khoảng 8 năm', 'Khoảng 12 năm', 'Khoảng 17 năm']}
        after={i => <p className="fb">{i === 1 ? 'Đoán rất sát! ' : ''}Nếu chỉ tính lãi đơn (mỗi năm 6 triệu) thì phải gần 17 năm. Nhưng lãi được nhập vào gốc nên tiền lớn nhanh hơn. Cùng tính chính xác nhé.</p>} />
    </> },
    { id: 'mo-hinh', t: 'Dựng mô hình: cấp số nhân', el: <>
      <p>Gọi <M t="A_n" /> là số tiền sau <M t="n" /> năm, <M t="A_0 = 100" /> triệu.</p>
      <Box k="note" t="Mỗi năm nhân thêm 1,06"><MB t="A_1 = 100 + 100\cdot 0{,}06 = 100\cdot 1{,}06,\quad A_2 = A_1 \cdot 1{,}06,\ \dots" /></Box>
      <Box k="key" t="Công thức lãi kép"><MB t="A_n = A_0\,(1 + r)^n" /><p>Dãy <M t="A_0, A_1, A_2, \dots" /> là một <b>cấp số nhân</b> công bội <M t="q = 1 + r" />. Với lãi đơn, dãy chỉ là cấp số cộng <M t="A_0(1 + rn)" />.</p></Box>
      <Judge items={[
        ['Sau 1 năm, lãi kép và lãi đơn cho cùng số tiền.', true, 'Đúng, năm đầu cả hai đều là 106 triệu. Khác nhau từ năm thứ hai.'],
        ['Sau 10 năm, lãi kép gấp đôi tiền lãi đơn.', false, 'Lãi kép: 179,08 triệu; lãi đơn: 160 triệu. Hơn, nhưng chưa gấp đôi.'],
      ]} />
    </> },
    { id: 'thi-nghiem', t: 'Thí nghiệm: tiền lớn lên theo năm', el: <Lab /> },
    { id: 'loi-giai', t: 'Lời giải bằng lôgarit', el: <>
      <Stepper title="Tìm n để 100·1,06ⁿ ≥ 200" steps={[
        <>Chia hai vế cho 100: <M t="1{,}06^n \ge 2." /></>,
        <>Lấy lôgarit cơ số 1,06 (cơ số lớn hơn 1 nên giữ chiều): <M t="n \ge \log_{1{,}06} 2 = \dfrac{\ln 2}{\ln 1{,}06}." /></>,
        <>Bấm máy: <M t="\dfrac{0{,}6931}{0{,}0583} \approx 11{,}9." /></>,
        <>Số năm là số nguyên nên cần <b>12 năm</b>. Kiểm tra: <M t="1{,}06^{11} \approx 1{,}90 < 2" />, <M t="1{,}06^{12} \approx 2{,}01 \ge 2" />.</>,
      ]} />
      <Box k="ok" t="Nhận xét">Kết quả không phụ thuộc số tiền gửi: 10 triệu hay 1 tỉ cũng cần 12 năm để gấp đôi.</Box>
    </> },
    { id: 'quy-tac-72', t: 'Quy tắc 72 của dân tài chính', el: <>
      <p>Người làm ngân hàng nhẩm nhanh: <b>số năm để gấp đôi ≈ 72 chia cho lãi suất (%)</b>.</p>
      <MB t="\dfrac{72}{6} = 12 \text{ năm},\qquad \dfrac{72}{8} = 9 \text{ năm}." />
      <Reveal q="Vì sao lại là 72?"><p>Với <M t="r" /> nhỏ, <M t="\ln(1 + r) \approx r" /> nên <M t="n \approx \dfrac{\ln 2}{r} \approx \dfrac{0{,}69}{r}" />. Đổi sang phần trăm được khoảng <M t="69/r" />. Người ta dùng 72 vì nó chia hết cho 2, 3, 4, 6, 8, 9, 12 và bù được phần sai số khi lãi suất vào khoảng 6% đến 10%.</p></Reveal>
    </> },
    { id: 'tu-lam', t: 'Tự làm', el: <><p>Nhập số năm (số nguyên).</p><Drill gen={gen} /></> },
    { id: 'ghi-nho', t: 'Ghi nhớ', el: <Summary items={[
      ['Lãi kép', <><M t="A_n = A_0(1+r)^n" />, một cấp số nhân.</>],
      ['Gấp k lần', <><M t="n \ge \log_{1+r} k" />, rồi làm tròn lên.</>],
      ['Nhẩm nhanh', <>Gấp đôi sau khoảng <M t="72 / r" /> năm (r tính bằng %).</>],
    ]} /> },
  ];
  return <LifePage title="Gửi tiết kiệm bao lâu thì gấp đôi?" tag="Lớp 11 · Cấp số nhân, lôgarit" lead="Lãi nhập vào gốc làm tiền lớn theo cấp số nhân. Dùng lôgarit để biết chính xác bao nhiêu năm." parts={parts} part={part} />;
}
