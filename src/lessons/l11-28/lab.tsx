import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Venn, type Region } from '../../ui/Venn';
import { fr } from '../../ui/Prob';

const n3 = (x: number) => x.toFixed(3).replace('.', '{,}');

const EV: { t: string; tex: string; f: (k: number) => boolean }[] = [
  { t: 'số chẵn', tex: '\\text{số chẵn}', f: k => k % 2 === 0 },
  { t: 'chia hết cho 3', tex: '3\\mid k', f: k => k % 3 === 0 },
  { t: 'chia hết cho 5', tex: '5\\mid k', f: k => k % 5 === 0 },
  { t: 'lớn hơn 20', tex: 'k > 20', f: k => k > 20 },
  { t: 'số nguyên tố', tex: '\\text{số nguyên tố}', f: k => k > 1 && [2, 3, 5, 7, 11, 13, 17, 19, 23, 29].includes(k) },
];
/** Khởi động: rút một thẻ trong 30 thẻ. */
export function CardLab() {
  const [a, setA] = useState(0), [b, setB] = useState(1), [op, setOp] = useState(0);
  const A = EV[a], B = EV[b];
  const ks = Array.from({ length: 30 }, (_, i) => i + 1);
  const inR = (k: number) => (op === 0 ? A.f(k) || B.f(k) : A.f(k) && B.f(k));
  const n = ks.filter(inR).length;
  return <div className="fig nw">
    <div className="fig-btns"><b style={{ alignSelf: 'center' }}>A:</b>{EV.map((e, i) => <button key={i} type="button" className={'tg' + (a === i ? ' on' : '')} onClick={() => setA(i)}>{e.t}</button>)}</div>
    <div className="fig-btns"><b style={{ alignSelf: 'center' }}>B:</b>{EV.map((e, i) => <button key={i} type="button" className={'tg' + (b === i ? ' on' : '')} disabled={a === i} onClick={() => setB(i)}>{e.t}</button>)}</div>
    <Tabs items={[<M t="A\cup B" />, <M t="A\cap B" />]} k={op} set={setOp} />
    <div className="cardg">{ks.map(k => <span key={k} className={(A.f(k) ? 'a ' : '') + (B.f(k) ? 'b ' : '') + (inR(k) ? 'in' : '')}>{k}</span>)}</div>
    <p className="muted" style={{ margin: 0 }}>Vạch xanh dưới thẻ: thẻ thuộc A. Vạch cam trên thẻ: thẻ thuộc B. Ô vàng: thẻ thuộc biến cố đang chọn.</p>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Ô vàng có {n} thẻ. Với 30 thẻ thì đếm được, nhưng với 3000 thẻ thì sao? Có cách nào tính mà không phải đếm từng thẻ?</p></Unsol>
    <Sol><p className="fig-eq ok"><span>{op === 0 ? <>Biến cố hợp: thẻ {A.t} <b>hoặc</b> {B.t}.</> : <>Biến cố giao: thẻ vừa {A.t} <b>vừa</b> {B.t}.</>} <M t={`n = ${n},\\ P = \\tfrac{${n}}{30}${n && fr(n, 30) !== `\\frac{${n}}{30}` ? ` = ${fr(n, 30)}` : ''}`} />.</span></p></Sol>
  </div>;
}

const RG: { r: Region; tex: string; w: string }[] = [
  { r: 'AuB', tex: 'A\\cup B', w: 'A hoặc B xảy ra (ít nhất một trong hai)' },
  { r: 'AB', tex: 'A\\cap B = AB', w: 'cả A và B cùng xảy ra' },
  { r: 'notA', tex: '\\overline{A}', w: 'A không xảy ra' },
  { r: 'Aonly', tex: 'A\\overline{B}', w: 'A xảy ra nhưng B không xảy ra' },
  { r: 'sym', tex: 'A\\overline{B}\\cup\\overline{A}B', w: 'đúng một trong hai biến cố xảy ra' },
  { r: 'none', tex: '\\overline{A}\\,\\overline{B}', w: 'cả hai đều không xảy ra' },
];
/** Thao tác: đọc biến cố trên biểu đồ Ven. */
export function VennLab() {
  const [k, setK] = useState(0), [d, setD] = useState(110);
  const R = RG[k];
  return <div className="fig nw">
    <Tabs items={RG.map(x => <M t={x.tex} />)} k={k} set={setK} />
    <Venn r={R.r} d={d} />
    <div className="fig-ctl"><Slider label="Khoảng cách hai vòng" v={d} set={setD} min={0} max={200} step={10} show={d >= 180 ? 'rời nhau' : d === 0 ? 'trùng' : ''} /></div>
    <p className="fig-eq ok"><span>Phần tô vàng là <M t={R.tex} />: {R.w}.{d >= 180 && R.r === 'AB' ? ' Hai vòng rời nhau nên giao rỗng: A và B xung khắc.' : ''}</span></p>
  </div>;
}

/** Quan sát: rút hai bi có hoàn lại và không hoàn lại. */
export function IndepLab() {
  const [r, setR] = useState(3), [b, setB] = useState(2), [rep, setRep] = useState(true);
  const [st, setSt] = useState({ n: 0, a: 0, bb: 0, ab: 0 });
  const go = (m: number) => {
    const s = { ...st };
    for (let i = 0; i < m; i++) {
      const T = r + b, x = Math.random() * T < r;
      const y = rep ? Math.random() * T < r : Math.random() * (T - 1) < (x ? r - 1 : r);
      s.n++; if (x) s.a++; if (y) s.bb++; if (x && y) s.ab++;
    }
    setSt(s);
  };
  const reset = () => setSt({ n: 0, a: 0, bb: 0, ab: 0 });
  const T = r + b, pB = r / T, pBA = rep ? r / T : (r - 1) / (T - 1);
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Hộp có {r} bi đỏ và {b} bi xanh. Rút lần lượt hai bi. <M t="A" />: bi thứ nhất đỏ. <M t="B" />: bi thứ hai đỏ.</p>
    <div className="fig-ctl">
      <Slider label="Bi đỏ" v={r} set={v => { setR(v); reset(); }} min={1} max={8} step={1} show={r} />
      <Slider label="Bi xanh" v={b} set={v => { setB(v); reset(); }} min={1} max={8} step={1} show={b} />
    </div>
    <div className="fig-btns">
      <Toggle on={rep} set={v => { setRep(v); reset(); }}>Rút có hoàn lại</Toggle>
      <button type="button" className="tg" onClick={() => go(100)}>Rút 100 lần</button>
      <button type="button" className="tg" onClick={() => go(1000)}>Rút 1000 lần</button>
      <button type="button" className="tg" onClick={reset}>Xóa</button>
    </div>
    <p className="fig-eq"><span>{st.n ? <>Sau {st.n} lần: tần suất <M t="B" /> là <M t={n3(st.bb / st.n)} />; trong các lần <M t="A" /> xảy ra, tần suất <M t="B" /> là <M t={st.a ? n3(st.ab / st.a) : '-'} />.</> : 'Chưa rút lần nào.'}</span></p>
    <p className={'fig-eq ' + (rep ? 'ok' : '')}><span>Lí thuyết: <M t={`P(B) = ${fr(r, T)}`} />, còn khi biết <M t="A" /> đã xảy ra thì khả năng <M t="B" /> là <M t={rep ? fr(r, T) : fr(r - 1, T - 1)} />. {rep ? <>Hai số bằng nhau: <M t="A" /> và <M t="B" /> độc lập.</> : <>Hai số khác nhau{pBA < pB ? ' (bi đỏ đã bị lấy bớt)' : ''}: <M t="A" /> và <M t="B" /> không độc lập.</>}</span></p>
  </div>;
}
