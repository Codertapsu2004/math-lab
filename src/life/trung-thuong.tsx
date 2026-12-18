import { useState } from 'react';
import { Box } from '../ui/Lesson';
import { M, MB } from '../ui/M';
import { Slider } from '../ui/Slider';
import { Reveal } from '../ui/Reveal';
import { Stepper, Drill, Summary, rnd, pickOne, mix, type DrillQ } from '../ui/kit';
import { fr } from '../ui/Prob';
import { nf } from '../ui/Fn';
import { LifePage, Guess, vnd } from './shell';

const die = () => 1 + Math.floor(Math.random() * 6);
const FACES = ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

/** Bảng 36 kết quả của hai con xúc xắc, tô các ô trúng thưởng. */
function Grid({ win, last }: { win: (a: number, b: number) => boolean; last?: [number, number] }) {
  const rows = [1, 2, 3, 4, 5, 6];
  return (
    <div className="dice-g" role="img" aria-label="Bảng 36 kết quả khi tung hai con xúc xắc">
      <span />
      {rows.map(b => <b key={'h' + b}>{b}</b>)}
      {rows.map(a => [<b key={'r' + a}>{a}</b>, ...rows.map(b => (
        <span key={a + '-' + b} className={(win(a, b) ? 'w' : '') + (last && last[0] === a && last[1] === b ? ' last' : '')}>{a + b}</span>
      ))])}
    </div>
  );
}

function Lab() {
  const [s, setS] = useState(10);
  const [price, setPrice] = useState(10);
  const [prize, setPrize] = useState(50);
  const [tally, setTally] = useState({ n: 0, w: 0 });
  const [last, setLast] = useState<[number, number] | undefined>();
  const win = (a: number, b: number) => a + b >= s;
  let k = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (win(a, b)) k++;
  const roll = (times: number) => {
    let w = 0, l: [number, number] = [1, 1];
    for (let i = 0; i < times; i++) { l = [die(), die()]; if (win(l[0], l[1])) w++; }
    setLast(l); setTally(t => ({ n: t.n + times, w: t.w + w }));
  };
  const gain = (k * prize - 36 * price);
  return (
    <div className="step">
      <div className="step-txt">
        <p>Luật chơi: tung hai con xúc xắc, <b>tổng từ {s} trở lên</b> thì trúng. Đổi ngưỡng, rồi tung thật nhiều lần để xem tỉ lệ trúng có tiến về xác suất tính bằng tay không.</p>
        <div className="fig-ctl">
          <Slider label="Trúng khi tổng ≥" v={s} set={v => { setS(v); setTally({ n: 0, w: 0 }); }} min={2} max={12} step={1} />
          <Slider label="Giá một lượt (nghìn)" v={price} set={setPrice} min={5} max={50} step={5} color="var(--grape)" />
          <Slider label="Tiền thưởng (nghìn)" v={prize} set={setPrize} min={10} max={200} step={10} color="var(--mint)" />
        </div>
        <div className="calc">
          <span>Xác suất trúng: <M t={`\\dfrac{${k}}{36}${fr(k, 36) !== `\\frac{${k}}{36}` ? ' = ' + fr(k, 36) : ''} \\approx ${nf((k / 36) * 100, 1).replace(',', '{,}')}\\%`} /></span>
          <span>Cứ 36 lượt, người chơi trả <b>{vnd(36 * price)}</b> nghìn, nhận về trung bình <b>{vnd(k * prize)}</b> nghìn: {gain < 0 ? <>người chơi <b>lỗ {vnd(-gain)}</b> nghìn.</> : gain > 0 ? <>người chơi <b>lời {vnd(gain)}</b> nghìn.</> : <>hòa vốn.</>}</span>
        </div>
      </div>
      <div className="step-fig fig">
        <Grid win={win} last={last} />
        <div className="fig-btns">
          <button type="button" className="tg on" onClick={() => roll(1)}>Tung 1 lần</button>
          <button type="button" className="tg" onClick={() => roll(100)}>Tung 100 lần</button>
          <button type="button" className="tg" onClick={() => roll(1000)}>Tung 1000 lần</button>
          <button type="button" className="tg" onClick={() => { setTally({ n: 0, w: 0 }); setLast(undefined); }}>Đặt lại</button>
        </div>
        <div className="readout">
          <span>{last ? <span className="dice-l">{FACES[last[0]]}{FACES[last[1]]}</span> : 'Chưa tung'}</span>
          <span>Đã tung <b>{vnd(tally.n)}</b> lần · trúng <b>{vnd(tally.w)}</b> · tỉ lệ <b>{tally.n ? nf((tally.w / tally.n) * 100, 1) + '%' : '–'}</b></span>
        </div>
        <div className="freq" aria-hidden="true"><i style={{ width: (tally.n ? (tally.w / tally.n) * 100 : 0) + '%' }} /><em style={{ left: (k / 36) * 100 + '%' }} /></div>
        <p className="muted small">Vạch đen là xác suất lí thuyết {nf((k / 36) * 100, 1)}%.</p>
      </div>
    </div>
  );
}

function gen(): DrillQ {
  const kind = pickOne(['eq', 'ge', 'dbl'] as const);
  let k = 0, desc: React.ReactNode;
  if (kind === 'eq') { const s = rnd(3, 11); for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b === s) k++; desc = <>tổng hai mặt <b>bằng {s}</b></>; }
  else if (kind === 'ge') { const s = rnd(7, 11); for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b >= s) k++; desc = <>tổng hai mặt <b>ít nhất {s}</b></>; }
  else { k = 6; desc = <>hai mặt <b>giống nhau</b></>; }
  const right = fr(k, 36);
  const wrongs = ([[k + 1, 36], [k - 1, 36], [k, 30], [k, 21], [k + 2, 36], [k + 3, 36]] as [number, number][]).filter(([x, y]) => x > 0 && x <= y).map(([x, y]) => fr(x, y)).filter((w, i, a) => w !== right && a.indexOf(w) === i).slice(0, 3);
  const [opts, ans] = mix([right, ...wrongs].map(t => <M t={t} />));
  return { q: <>Tung hai con xúc xắc cân đối. Xác suất để {desc} là bao nhiêu?</>, opts, ans, why: <>Có {k} kết quả thuận lợi trong 36 kết quả đồng khả năng: <M t={`P = \\frac{${k}}{36} = ${right}`} />.</> };
}

export default function TrungThuong({ part }: { part?: string }) {
  const parts = [
    { id: 'cau-hoi', t: 'Câu hỏi: trò chơi có công bằng không?', el: <>
      <p>Ở hội chợ có gian hàng: trả <b>10 nghìn</b> một lượt, tung hai con xúc xắc, <b>tổng từ 10 trở lên</b> thì được thưởng <b>50 nghìn</b>. Nghe có vẻ hời: thưởng gấp 5 lần tiền bỏ ra.</p>
      <Guess q="Theo bạn, chơi lâu dài thì ai có lợi?" opts={['Người chơi', 'Hòa nhau', 'Chủ gian hàng']}
        after={i => <p className="fb">{i === 2 ? 'Chính xác, nhưng lợi bao nhiêu? ' : 'Hãy kiểm tra bằng xác suất. '}Muốn biết, cần đếm xem tổng từ 10 trở lên thật sự hiếm đến mức nào.</p>} />
    </> },
    { id: 'khong-gian-mau', t: 'Liệt kê 36 kết quả', el: <>
      <p>Mỗi con xúc xắc có 6 mặt, nên có <M t="6 \cdot 6 = 36" /> kết quả đồng khả năng. Bảng dưới ghi tổng của từng cặp, các ô tô màu là ô trúng thưởng.</p>
      <Grid win={(a, b) => a + b >= 10} />
      <Box k="key" t="Xác suất trúng"><p>Có 6 ô có tổng 10, 11 hoặc 12: (4;6), (5;5), (6;4), (5;6), (6;5), (6;6).</p><MB t="P = \dfrac{6}{36} = \dfrac{1}{6}." /></Box>
    </> },
    { id: 'thi-nghiem', t: 'Thí nghiệm: tung hàng nghìn lần', el: <Lab /> },
    { id: 'loi-giai', t: 'Lời giải: ai lời, lời bao nhiêu?', el: <>
      <Stepper title="Tính trung bình trên 36 lượt chơi" steps={[
        <>Xác suất trúng là <M t="\tfrac{1}{6}" />, nên trong 36 lượt trung bình có <M t="36 \cdot \tfrac{1}{6} = 6" /> lượt trúng.</>,
        <>Người chơi trả <M t="36 \cdot 10 = 360" /> nghìn.</>,
        <>Người chơi nhận về <M t="6 \cdot 50 = 300" /> nghìn.</>,
        <>Chủ gian hàng lời trung bình <b>60 nghìn</b> mỗi 36 lượt, khoảng <b>1 700 đồng mỗi lượt</b>.</>,
        <>Muốn công bằng, thưởng phải là 60 nghìn (gấp 6 lần giá vé), vì xác suất trúng là <M t="\tfrac{1}{6}" />.</>,
      ]} />
      <Reveal q="Vì sao tung càng nhiều, tỉ lệ càng gần 1/6?"><p>Đó là ý nghĩa thống kê của xác suất: khi lặp lại phép thử rất nhiều lần, tần suất xuất hiện biến cố dần ổn định quanh xác suất của nó. Vài lượt đầu có thể may, nhưng chơi lâu thì con số "thật" sẽ lộ ra.</p></Reveal>
    </> },
    { id: 'tu-lam', t: 'Tự làm', el: <><p>Chọn đáp án đúng. Mẹo: nhìn lại bảng 36 ô ở phần 2.</p><Drill gen={gen} /></> },
    { id: 'ghi-nho', t: 'Ghi nhớ', el: <Summary items={[
      ['Đếm kết quả', <>Hai xúc xắc có 36 kết quả đồng khả năng. Lập bảng để không bỏ sót.</>],
      ['Xác suất', <><M t="P(A) = \dfrac{n(A)}{n(\Omega)}" />.</>],
      ['Công bằng', <>Thưởng × xác suất trúng phải bằng giá một lượt. Nếu nhỏ hơn, người chơi lỗ dần.</>],
    ]} /> },
  ];
  return <LifePage title="Cơ hội trúng thưởng thật sự là bao nhiêu?" tag="Lớp 10 · Xác suất" lead="Thưởng gấp 5 lần tiền vé nghe rất hời. Đếm 36 kết quả và tung thử hàng nghìn lần để biết ai thật sự có lợi." parts={parts} part={part} />;
}
