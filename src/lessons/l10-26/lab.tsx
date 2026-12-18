import { useState, Fragment } from 'react';
import { Sol, Unsol, useSolved } from '../../ui/Open';
import { gcd } from '../../ui/Line';
import { M } from '../../ui/M';
import { Toggle } from '../../ui/Slider';
import { num } from '../../lib/fmt';

const roll = () => 1 + Math.floor(Math.random() * 6);
const WAYS = [0, 0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1];

/* ---------- Khởi động: tung hai con xúc xắc ---------- */
export function DiceSim() {
  const [cnt, setCnt] = useState<number[]>(Array(13).fill(0)), [last, setLast] = useState<[number, number] | null>(null), [th, setTh] = useState(false);
  const solved = useSolved();
  const N = cnt.reduce((a, b) => a + b, 0);
  const go = (k: number) => { const c = [...cnt]; let l: [number, number] = [1, 1]; for (let i = 0; i < k; i++) { l = [roll(), roll()]; c[l[0] + l[1]]++; } setCnt(c); setLast(l); };
  const W = 640, H = 240, bw = 40, x = (s: number) => 40 + (s - 2) * 52, top = 30, base = 200;
  const mx = Math.max(0.2, ...cnt.map(v => N ? v / N : 0));
  const hY = (p: number) => base - (p / mx) * (base - top);
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Tung hai con xúc xắc và lấy tổng số chấm. Tổng nào hay xuất hiện nhất? Tung thật nhiều lần để thấy quy luật.</p>
      <div className="fig-btns">
        <button type="button" className="tg" onClick={() => go(1)}>Tung 1 lần</button>
        <button type="button" className="tg" onClick={() => go(100)}>Tung 100 lần</button>
        <button type="button" className="tg" onClick={() => go(1000)}>Tung 1000 lần</button>
        <button type="button" className="tg" onClick={() => { setCnt(Array(13).fill(0)); setLast(null); }}>Xóa</button>
      </div>
      <svg className="sc" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Tần suất các tổng">
        <rect width={W} height={H} rx="10" className="pl-bg" />
        <line x1={20} x2={W - 20} y1={base} y2={base} className="sc-ax" />
        {Array.from({ length: 11 }, (_, i) => i + 2).map(s => <g key={s}>
          {N > 0 && <rect x={x(s) - bw / 2} y={hY(cnt[s] / N)} width={bw} height={base - hY(cnt[s] / N)} rx="4" className={'bar' + (solved && s === 7 ? ' hot' : '')} />}
          {th && <line x1={x(s) - bw / 2 - 4} x2={x(s) + bw / 2 + 4} y1={hY(WAYS[s] / 36)} y2={hY(WAYS[s] / 36)} className="bar-th" />}
          <text x={x(s)} y={base + 22} textAnchor="middle" className="sc-n">{s}</text>
        </g>)}
      </svg>
      <Sol><div className="fig-btns"><Toggle on={th} set={setTh}>Hiện xác suất tính theo lí thuyết</Toggle></div></Sol>
      <p className="fig-eq"><span>{N ? <>Đã tung <b>{N}</b> lần{last ? <>, lần cuối được <b>{last[0]}</b> và <b>{last[1]}</b></> : null}.{solved && <> Tần suất tổng bằng 7: <M t={`\\frac{${cnt[7]}}{${N}} \\approx ${num(cnt[7] / N, 3).replace(',', '{,}')}`} /></>}</> : 'Chưa tung lần nào.'}</span></p>
      <Unsol><p className="muted" style={{ margin: 0 }}>Tổng nào cao nhất? Có phải do may mắn không? Không cần tung, làm sao tính trước được khả năng xuất hiện của mỗi tổng?</p></Unsol>
      {th && <p className="muted" style={{ margin: 0 }}>Vạch ngang là xác suất <M t="\frac{n(A)}{36}" />. Tổng 7 có 6 cách trong 36: <M t="P = \frac{6}{36} = \frac16 \approx 0{,}167" />. Tung càng nhiều, cột càng sát vạch.</p>}
    </div>
  );
}

/* ---------- Phòng thực hành: không gian mẫu hai con xúc xắc ---------- */
type Ev = { t: string; tex: string; f: (a: number, b: number) => boolean };
const EVS: Ev[] = [
  { t: 'Tổng bằng 7', tex: 'a + b = 7', f: (a, b) => a + b === 7 },
  { t: 'Tổng ít nhất 10', tex: 'a + b \\ge 10', f: (a, b) => a + b >= 10 },
  { t: 'Hai mặt giống nhau', tex: 'a = b', f: (a, b) => a === b },
  { t: 'Có ít nhất một mặt 6', tex: 'a = 6 \\text{ hoặc } b = 6', f: (a, b) => a === 6 || b === 6 },
  { t: 'Tích là số chẵn', tex: 'ab \\text{ chẵn}', f: (a, b) => a * b % 2 === 0 },
];
export function SpaceLab() {
  const [e, setE] = useState(0), [neg, setNeg] = useState(false), [own, setOwn] = useState<Set<string> | null>(null);
  const inA = (a: number, b: number) => own ? own.has(a + '' + b) : EVS[e].f(a, b) !== neg;
  let n = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (inA(a, b)) n++;
  const tap = (a: number, b: number) => { const s = new Set(own ?? []); if (!own) { for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (inA(i, j)) s.add(i + '' + j); } const k = a + '' + b; s.has(k) ? s.delete(k) : s.add(k); setOwn(s); };
  const gg = n ? gcd(n, 36) : 36, rx = n / gg, ry = 36 / gg;
  return (
    <div className="fig nw">
      <div className="fig-btns">{EVS.map((v, i) => <button key={i} type="button" className={'tg' + (!own && e === i ? ' on' : '')} onClick={() => { setE(i); setOwn(null); }}>{v.t}</button>)}</div>
      <div className="fig-btns"><Toggle on={neg} set={v => { setNeg(v); setOwn(null); }}>Lấy biến cố đối</Toggle></div>
      <div className="dgrid" role="grid" aria-label="Không gian mẫu 36 kết quả">
        <span />{[1, 2, 3, 4, 5, 6].map(b => <span key={b} className="dh">{b}</span>)}
        {[1, 2, 3, 4, 5, 6].map(a => <Fragment key={a}><span className="dh">{a}</span>{[1, 2, 3, 4, 5, 6].map(b => <button key={a + '-' + b} type="button" className={'dc' + (inA(a, b) ? ' in' : '')} onClick={() => tap(a, b)}>{a},{b}</button>)}</Fragment>)}
      </div>
      <p className="fig-eq"><span>{own ? 'Biến cố bạn tự chọn' : <><M t={neg ? `\\overline{A}:\\ \\text{không phải } ${EVS[e].tex}` : `A:\\ ${EVS[e].tex}`} /></>}<br /><M t={`n(\\Omega) = 36,\\quad n = ${n},\\quad P = \\frac{${n}}{36}${n && rx !== n ? ` = \\frac{${rx}}{${ry}}` : ''} \\approx ${num(n / 36, 3).replace(',', '{,}')}`} /></span></p>
      <p className="muted" style={{ margin: 0 }}>Hàng là mặt của xúc xắc thứ nhất, cột là mặt của xúc xắc thứ hai. Bấm vào ô bất kì để thêm hoặc bớt kết quả và tự tạo biến cố của bạn.</p>
    </div>
  );
}
