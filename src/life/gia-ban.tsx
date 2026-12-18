import { useState } from 'react';
import { Box } from '../ui/Lesson';
import { M, MB } from '../ui/M';
import { Plane, Curve, Dot, VLine, Seg, Tag, type View } from '../ui/Plane';
import { Slider } from '../ui/Slider';
import { Reveal } from '../ui/Reveal';
import { Stepper, Drill, Summary, rnd, pickOne, type DrillQ } from '../ui/kit';
import { nf, nt } from '../ui/Fn';
import { LifePage, Guess, vnd } from './shell';

/* Quán trà sữa: giá gốc 30 nghìn bán 200 cốc/ngày; mỗi nghìn tăng giá mất k cốc. */
function Lab() {
  const [x, setX] = useState(30);
  const [c, setC] = useState(15);
  const [k, setK] = useState(10);
  const n = (p: number) => Math.max(0, 200 - k * (p - 30));
  const L = (p: number) => (p - c) * n(p);
  const hi = 30 + 200 / k, best = (c + hi) / 2, Lb = L(best);
  const V: View = { x0: -9, x1: 72, y0: -1500, y1: 6500 };
  return (
    <div className="step">
      <div className="step-txt">
        <p>Kéo <b>giá bán</b> (nghìn đồng) và xem số cốc, doanh thu, tiền lãi thay đổi ra sao. Thử thêm hai thanh dưới: đổi <b>giá vốn</b> một cốc, hoặc đổi số khách bỏ đi mỗi khi tăng 1 nghìn.</p>
        <div className="fig-ctl">
          <Slider label="Giá bán" v={x} set={setX} min={10} max={70} step={0.5} show={nf(x, 1)} />
          <Slider label="Giá vốn" v={c} set={setC} min={8} max={25} step={1} color="var(--grape)" />
          <Slider label="Mất khách" v={k} set={setK} min={5} max={20} step={1} color="var(--mint)" />
        </div>
        <div className="calc">
          <span>Số cốc mỗi ngày: <b className="num">{vnd(n(x))}</b></span>
          <span>Doanh thu: <b className="num">{vnd(x * n(x) * 1000)} đ</b></span>
          <span>Tiền lãi: <b className="num">{vnd(L(x) * 1000)} đ</b></span>
        </div>
        <Reveal q="Giá nào cho lãi nhiều nhất với số liệu đang chọn?">
          <p>Đỉnh parabol ở giá <b>{nf(best, 2)} nghìn</b>, lãi khoảng <b>{vnd(Lb * 1000)} đ</b> mỗi ngày. Để ý: đỉnh nằm đúng giữa hai mức giá làm lãi bằng 0, là giá vốn <M t={`${c}`} /> và giá không ai mua <M t={nt(hi, 2)} />.</p>
        </Reveal>
      </div>
      <div className="step-fig fig">
        <Plane v={V} step={5} label={10} ystep={500} ylabel={1000} H={420} aria="Đồ thị tiền lãi theo giá bán">
          <Curve f={L} from={c - 3} to={Math.min(72, hi + 3)} />
          <VLine x={best} />
          <Seg x1={x} y1={0} x2={x} y2={L(x)} cls="sg-dash" />
          <Dot x={best} y={Lb} cls="dt dt-v" label="lớn nhất" dx={12} dy={-16} />
          <Dot x={x} y={L(x)} label={`${nf(x, 1)}k`} anchor="end" dx={-12} dy={L(x) < 0 ? 22 : -10} />
          <Tag x={-7} y={6150}>lãi (nghìn đồng/ngày)</Tag>
        </Plane>
      </div>
    </div>
  );
}

function gen(): DrillQ {
  const p0 = pickOne([20, 25, 30, 40]), q0 = pickOne([100, 120, 150, 200]), k = pickOne([5, 10]), c = rnd(Math.round(p0 / 2), p0 - 4);
  const best = (c + p0 + q0 / k) / 2;
  return {
    q: <>Một món hàng có giá vốn <b>{c} nghìn</b>. Bán giá <b>{p0} nghìn</b> thì mỗi ngày bán được <b>{q0}</b> cái; cứ tăng giá 1 nghìn thì bán ít đi <b>{k}</b> cái (giảm 1 nghìn thì bán thêm {k} cái). Giá bán bao nhiêu nghìn thì lãi lớn nhất?</>,
    ans: best, tol: 0.01,
    why: <>Lãi là <M t={`(x-${c})\\big(${q0}-${k}(x-${p0})\\big)`} />, bằng 0 khi <M t={`x=${c}`} /> và <M t={`x=${nt(p0 + q0 / k)}`} />. Đỉnh ở giữa: <M t={`x=${nt(best)}`} />.</>,
  };
}

export default function GiaBan({ part }: { part?: string }) {
  const parts = [
    { id: 'cau-hoi', t: 'Câu hỏi: tăng giá hay giảm giá?', el: <>
      <p>Lan bán trà sữa trước cổng trường. Mỗi cốc tốn <b>15 nghìn</b> tiền nguyên liệu. Bán giá <b>30 nghìn</b> thì mỗi ngày bán được <b>200 cốc</b>.</p>
      <p>Lan để ý: cứ tăng giá 1 nghìn thì mỗi ngày có thêm <b>10 bạn</b> thôi không mua, còn giảm 1 nghìn thì có thêm 10 bạn mua.</p>
      <Guess q="Bạn đoán Lan nên làm gì để lãi nhiều nhất?" opts={['Giữ 30 nghìn', 'Tăng giá', 'Giảm giá']}
        after={i => <p className="fb">{i === 1 ? 'Bạn đoán đúng hướng. ' : 'Thử tính xem nhé. '}Giá cao thì mỗi cốc lãi nhiều nhưng bán ít cốc, giá thấp thì ngược lại. Phải có một mức giá "vừa khéo" ở giữa. Toán sẽ chỉ ra chính xác mức đó.</p>} />
    </> },
    { id: 'mo-hinh', t: 'Dựng mô hình', el: <>
      <p>Gọi <M t="x" /> (nghìn đồng) là giá bán một cốc.</p>
      <Box k="note" t="Số cốc bán được"><p>Giá tăng thêm <M t="x-30" /> nghìn so với 30 nên mất <M t="10(x-30)" /> khách:</p><MB t="n(x) = 200 - 10(x - 30) = 500 - 10x." /></Box>
      <Box k="note" t="Tiền lãi mỗi cốc"><p>Bán <M t="x" /> nghìn, vốn 15 nghìn nên mỗi cốc lãi <M t="x - 15" /> nghìn.</p></Box>
      <Box k="key" t="Tiền lãi mỗi ngày"><MB t="L(x) = (x-15)(500-10x) = -10x^2 + 650x - 7500." /><p>Đây là một <b>hàm số bậc hai</b> với <M t="a = -10 < 0" />, đồ thị là parabol quay xuống. Lãi lớn nhất ở <b>đỉnh</b>.</p></Box>
    </> },
    { id: 'thi-nghiem', t: 'Thí nghiệm: kéo giá, nhìn tiền lãi', el: <Lab /> },
    { id: 'loi-giai', t: 'Lời giải', el: <>
      <Stepper title="Tìm giá cho lãi lớn nhất" steps={[
        <>Hàm lãi <M t="L(x) = -10x^2 + 650x - 7500" />, có <M t="a=-10,\ b=650" />.</>,
        <>Hoành độ đỉnh: <M t="x = -\dfrac{b}{2a} = -\dfrac{650}{2\cdot(-10)} = 32{,}5." /></>,
        <>Khi đó bán được <M t="500 - 10\cdot 32{,}5 = 175" /> cốc, mỗi cốc lãi <M t="17{,}5" /> nghìn.</>,
        <>Lãi lớn nhất: <M t="175 \cdot 17{,}5 = 3062{,}5" /> nghìn, tức <b>3 062 500 đồng</b> mỗi ngày, nhiều hơn 3 000 000 đồng khi bán 30 nghìn.</>,
        <>Kết luận: nên <b>tăng giá lên 32 500 đồng</b>.</>,
      ]} />
    </> },
    { id: 'meo', t: 'Mẹo nhẩm nhanh', el: <>
      <p>Lãi bằng 0 ở hai giá: bán đúng giá vốn (<M t="x = 15" />) và giá cao đến mức không ai mua (<M t="x = 50" />).</p>
      <Box k="key" t="Đỉnh nằm chính giữa hai nghiệm"><MB t="x_{\text{tốt nhất}} = \dfrac{15 + 50}{2} = 32{,}5." /><p>Parabol đối xứng qua trục đi qua đỉnh, nên đỉnh luôn nằm giữa hai giao điểm với trục hoành.</p></Box>
    </> },
    { id: 'tu-lam', t: 'Tự làm', el: <><p>Mỗi lần bấm Câu mới là một cửa hàng khác. Đáp số nhập theo nghìn đồng, có thể là số thập phân.</p><Drill gen={gen} /></> },
    { id: 'ghi-nho', t: 'Ghi nhớ', el: <Summary items={[
      ['Mô hình', <>Lãi = (giá − vốn) × số lượng bán. Số lượng giảm đều theo giá nên lãi là hàm bậc hai.</>],
      ['Lãi lớn nhất', <>Tại đỉnh <M t="x = -\tfrac{b}{2a}" /> vì <M t="a < 0" />.</>],
      ['Nhẩm nhanh', <>Lấy trung bình cộng hai giá làm lãi bằng 0.</>],
    ]} /> },
  ];
  return <LifePage title="Bán giá bao nhiêu để lãi nhiều nhất?" tag="Lớp 10 · Hàm số bậc hai" lead="Giá cao thì mỗi món lãi nhiều nhưng ít người mua. Tìm mức giá vừa khéo bằng đỉnh của một parabol." parts={parts} part={part} />;
}
