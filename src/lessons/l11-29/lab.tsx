import { useState, Fragment } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Venn } from '../../ui/Venn';
import { fr } from '../../ui/Prob';

const n3 = (x: number) => x.toFixed(3).replace('.', '{,}');

/** Khởi động: đếm học sinh thích bóng đá hoặc âm nhạc. */
export function CountLab() {
  const N = 40;
  const [a, setA0] = useState(22), [b, setB0] = useState(18), [cc, setC0] = useState(8);
  const setA = (v: number) => { setA0(v); setC0(x => Math.min(x, v, b)); };
  const setB = (v: number) => { setB0(v); setC0(x => Math.min(x, v, a)); };
  const setC = (v: number) => setC0(Math.min(v, a, b));
  const u = a + b - cc, ok = u <= N;
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Lớp có {N} học sinh. <M t="A" />: thích bóng đá; <M t="B" />: thích âm nhạc.</p>
    <Venn r="AuB" d={cc === 0 ? 200 : 140 - Math.min(60, cc * 3)} nums={[`${a - cc}`, `${cc}`, `${b - cc}`, ok ? `${N - u}` : '?']} aria="Biểu đồ Ven số học sinh" />
    <div className="fig-ctl">
      <Slider label="Thích bóng đá" v={a} set={setA} min={0} max={30} step={1} show={a} />
      <Slider label="Thích âm nhạc" v={b} set={setB} min={0} max={30} step={1} show={b} />
      <Slider label="Thích cả hai" v={cc} set={setC} min={0} max={20} step={1} show={cc} />
    </div>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>{ok ? <>Có bao nhiêu bạn thích ít nhất một môn? Lấy {a} + {b} có đúng không? Chọn ngẫu nhiên một bạn, khả năng bạn ấy thích ít nhất một môn là bao nhiêu?</> : <>Tổng vượt quá {N} học sinh, hãy tăng số bạn thích cả hai.</>}</p></Unsol>
    <Sol><p className={'fig-eq ' + (ok ? 'ok' : 'no')}><span>{ok ? <>Cộng {a} và {b} thì {cc} bạn thích cả hai bị đếm hai lần. Số bạn thích ít nhất một môn: <M t={`${a} + ${b} - ${cc} = ${u}`} />, nên <M t={`P(A\\cup B) = \\tfrac{${u}}{${N}}`} />.</> : <>Tổng vượt quá {N} học sinh, hãy tăng số bạn thích cả hai.</>}</span></p></Sol>
  </div>;
}

type Ev = { t: string; f: (a: number, b: number) => boolean };
const EVS: Ev[] = [
  { t: 'tổng chẵn', f: (a, b) => (a + b) % 2 === 0 },
  { t: 'tổng ≥ 9', f: (a, b) => a + b >= 9 },
  { t: 'có mặt 6', f: (a, b) => a === 6 || b === 6 },
  { t: 'hai mặt bằng nhau', f: (a, b) => a === b },
  { t: 'tổng bằng 7', f: (a, b) => a + b === 7 },
];
/** Thao tác: kiểm tra công thức cộng trên 36 kết quả. */
export function DiceAdd() {
  const [i, setI] = useState(0), [j, setJ] = useState(2);
  const A = EVS[i], B = EVS[j];
  let na = 0, nb = 0, nab = 0, nu = 0;
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) { const x = A.f(a, b), y = B.f(a, b); na += +x; nb += +y; nab += +(x && y); nu += +(x || y); }
  return <div className="fig nw">
    <div className="fig-btns"><b style={{ alignSelf: 'center' }}>A:</b>{EVS.map((e, k) => <button key={k} type="button" className={'tg' + (i === k ? ' on' : '')} onClick={() => setI(k)}>{e.t}</button>)}</div>
    <div className="fig-btns"><b style={{ alignSelf: 'center' }}>B:</b>{EVS.map((e, k) => <button key={k} type="button" className={'tg' + (j === k ? ' on' : '')} disabled={i === k} onClick={() => setJ(k)}>{e.t}</button>)}</div>
    <div className="dgrid" aria-label="36 kết quả khi gieo hai xúc xắc">
      <span />{[1, 2, 3, 4, 5, 6].map(b => <span key={b} className="dh">{b}</span>)}
      {[1, 2, 3, 4, 5, 6].map(a => <Fragment key={a}><span className="dh">{a}</span>{[1, 2, 3, 4, 5, 6].map(b => { const x = A.f(a, b), y = B.f(a, b); return <span key={b} className={'dc' + (x ? ' a' : '') + (y ? ' b' : '') + (x || y ? ' in' : '')}>{a},{b}</span>; })}</Fragment>)}
    </div>
    <p className="muted" style={{ margin: 0 }}>Vạch xanh dưới ô: thuộc A. Vạch cam trên ô: thuộc B. Ô vàng: thuộc <M t="A\cup B" />.</p>
    <p className="fig-eq ok"><span><M t={`P(A) + P(B) - P(AB) = \\tfrac{${na}}{36} + \\tfrac{${nb}}{36} - \\tfrac{${nab}}{36} = \\tfrac{${nu}}{36}`} />, đúng bằng <M t={`P(A\\cup B)${nu ? ` = ${fr(nu, 36)}` : ''}`} />.{nab === 0 ? ' Ở đây A và B xung khắc nên chỉ cần cộng.' : ''}</span></p>
  </div>;
}

/** Quan sát: hai biến cố tách dần thành xung khắc. */
export function ExclLab() {
  const [d, setD] = useState(80);
  const r = 70, W = 420, H = 250, S = (W - 16) * (H - 16);
  const lens = d >= 2 * r ? 0 : 2 * r * r * Math.acos(d / (2 * r)) - (d / 2) * Math.sqrt(4 * r * r - d * d);
  const pa = (Math.PI * r * r) / S, pab = lens / S, pu = 2 * pa - pab;
  return <div className="fig nw">
    <Venn r="AuB" d={d} ra={r} rb={r} nums={['', d < 2 * r ? n3(pab).replace('{,}', ',') : '', '', '']} />
    <div className="fig-ctl"><Slider label="Kéo B ra xa A" v={d} set={setD} min={0} max={180} step={5} show={d >= 2 * r ? 'xung khắc' : ''} /></div>
    <p className={'fig-eq ' + (pab === 0 ? 'ok' : '')}><span>Coi xác suất là phần diện tích: <M t={`P(A) = P(B) \\approx ${n3(pa)}`} />, <M t={`P(AB) \\approx ${n3(pab)}`} />, <M t={`P(A\\cup B) \\approx ${n3(pu)}`} />. {pab === 0 ? <>Không còn phần chung: <M t="P(A\cup B) = P(A) + P(B)" />.</> : <>Cộng <M t="P(A) + P(B)" /> thì phần chung bị tính hai lần.</>}</span></p>
  </div>;
}
