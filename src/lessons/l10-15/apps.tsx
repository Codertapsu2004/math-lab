import { useState } from 'react';
import { Plane, Curve, Dot, Drag, Seg, Band, Path, Tag, type View } from '../../ui/Plane';
import { Slider } from '../../ui/Slider';
import { M } from '../../ui/M';
import { Ask } from '../../ui/Ask';
import { knum, num, clamp, snap, terms } from '../../lib/fmt';

/* ---------- Ba cách cho một hàm số ---------- */
const MON = [1, 2, 3, 4, 5, 6];
const SALE = [120, 135, 150, 150, 170, 190];
const RAIN = [20, 30, 45, 90, 180, 240];
export function ThreeWays() {
  const [tab, setTab] = useState(0);
  const [i, setI] = useState(2);
  const [x, setX] = useState(3);
  return (
    <div className="card" style={{ padding: 16 }}>
      <div className="seg-tabs">{['Cho bằng bảng', 'Cho bằng biểu đồ', 'Cho bằng công thức'].map((t, k) => <button key={k} type="button" className={k === tab ? 'on' : ''} onClick={() => setTab(k)}>{t}</button>)}</div>
      {tab === 0 && <>
        <p>Số bánh một cửa hàng bán được trong 6 tháng đầu năm (số liệu giả định). Bấm vào một tháng để đọc giá trị.</p>
        <div className="vt-w"><table className="vt"><tbody>
          <tr><th>Tháng x</th>{MON.map((m, k) => <td key={m} className={k === i ? 'on' : ''}><button type="button" onClick={() => setI(k)}>{m}</button></td>)}</tr>
          <tr><th>Số bánh y</th>{SALE.map((v, k) => <td key={k} className={k === i ? 'on' : ''}>{v}</td>)}</tr>
        </tbody></table></div>
        <p className="live"><M t={`f(${MON[i]}) = ${SALE[i]}`} />. Tháng 3 và tháng 4 cùng bán 150 cái: hai giá trị <M t="x" /> khác nhau được phép có cùng <M t="y" />.</p>
        <div className="calc"><M t="D = \{1;\,2;\,3;\,4;\,5;\,6\},\quad T = \{120;\,135;\,150;\,170;\,190\}" /></div>
      </>}
      {tab === 1 && <>
        <p>Lượng mưa trung bình (mm) theo tháng ở một địa phương (số liệu giả định). Bấm vào một cột.</p>
        <svg className="bars" viewBox="0 0 420 220" role="img" aria-label="Biểu đồ lượng mưa">
          <line x1="30" y1="190" x2="410" y2="190" stroke="currentColor" />
          {RAIN.map((r, k) => <g key={k}><rect x={45 + k * 62} y={190 - r * 0.65} width={42} height={r * 0.65} className={k === i ? 'on' : ''} onClick={() => setI(k)} /><text x={66 + k * 62} y={208} textAnchor="middle">{k + 1}</text><text x={66 + k * 62} y={184 - r * 0.65} textAnchor="middle">{r}</text></g>)}
        </svg>
        <p className="live">Tháng <M t={String(i + 1)} /> có lượng mưa <M t={`${RAIN[i]}\\text{ mm}`} />. Mỗi tháng ứng với đúng một cột, nên biểu đồ này cho một hàm số.</p>
      </>}
      {tab === 2 && <>
        <p>Diện tích hình vuông cạnh <M t="x" /> (cm) là <M t="S = x^2" />. Kéo thanh trượt.</p>
        <Slider label={<M t="x" />} v={x} set={setX} min={0.5} max={10} step={0.5} />
        <p className="live"><M t={`S(${knum(x)}) = ${knum(x)}^2 = ${knum(x * x)}\\ (\\text{cm}^2)`} /></p>
        <div className="calc"><span>Công thức tính được với mọi số thực, nhưng cạnh hình vuông phải dương, nên ở bài toán này <M t="D = (0;\,+\infty)" />.</span></div>
      </>}
    </div>
  );
}

/* ---------- Có phải hàm số không ---------- */
const CARDS: [string, boolean, string][] = [
  ['\\begin{array}{c|cccc} x & 1 & 2 & 3 & 4 \\\\ \\hline y & 5 & 5 & 7 & 9 \\end{array}', true, 'Mỗi x có đúng một y. Hai x khác nhau có cùng y vẫn được.'],
  ['\\begin{array}{c|cccc} x & 1 & 1 & 2 & 3 \\\\ \\hline y & 2 & 3 & 4 & 5 \\end{array}', false, 'x = 1 ứng với hai giá trị y là 2 và 3.'],
  ['y = 2x + 1', true, 'Mỗi x cho đúng một giá trị 2x + 1.'],
  ['y^2 = x', false, 'x = 4 cho y = 2 và y = −2.'],
  ['y = \\sqrt{x}', true, 'Căn bậc hai số học chỉ có một giá trị, với x ≥ 0.'],
  ['x^2 + y^2 = 4', false, 'Đường tròn: x = 0 cho y = 2 và y = −2.'],
];
export function FnOrNot() {
  const [pick, setPick] = useState<Record<number, boolean>>({});
  const done = Object.keys(pick).length;
  const right = CARDS.filter((c, i) => i in pick && pick[i] === c[1]).length;
  return (
    <div>
      <div className="cards6">
        {CARDS.map(([t, yes, why], i) => {
          const p = pick[i];
          const st = p === undefined ? '' : p === yes ? 'ok' : 'no';
          return (
            <div key={i} className={'cls ' + st}>
              <div className="cls-f"><M t={t} /></div>
              {p === undefined
                ? <div className="cls-b"><button type="button" onClick={() => setPick({ ...pick, [i]: true })}>Là hàm số</button><button type="button" onClick={() => setPick({ ...pick, [i]: false })}>Không phải</button></div>
                : <p className="cls-w"><b>{st === 'ok' ? 'Đúng.' : 'Chưa đúng.'}</b> {why}</p>}
            </div>
          );
        })}
      </div>
      <p className="muted">Đã làm {done}/6 · đúng {right}{done === 6 && <> · <button type="button" className="linkb" onClick={() => setPick({})}>Làm lại</button></>}</p>
    </div>
  );
}

/* ---------- Ứng dụng: tiền điện bậc thang ---------- */
const TIER: [number, number][] = [[50, 1.8], [100, 1.9], [200, 2.2], [300, 2.8], [Infinity, 3.1]];
const bill = (k: number) => { let s = 0, lo = 0; for (const [hi, p] of TIER) { if (k <= lo) break; s += (Math.min(k, hi) - lo) * p; lo = hi; } return s; };
export function Electricity() {
  const [k, setK] = useState(120);
  const V: View = { x0: -55, x1: 420, y0: -60, y1: 1100 };
  const tier = TIER.findIndex(([hi]) => k <= hi);
  return (
    <div className="step">
      <div className="step-txt">
        <p>Tiền điện sinh hoạt tính theo bậc: mỗi bậc có giá riêng cho phần điện năng rơi vào bậc đó. Bảng giá dưới đây là <b>giả định</b> để luyện tập, đơn vị nghìn đồng mỗi kWh.</p>
        <div className="vt-w"><table className="vt"><tbody>
          <tr><th>Bậc</th>{['0–50', '51–100', '101–200', '201–300', 'trên 300'].map((t, i) => <td key={i} className={i === tier ? 'on' : ''}>{t}</td>)}</tr>
          <tr><th>Giá</th>{TIER.map(([, p], i) => <td key={i} className={i === tier ? 'on' : ''}>{num(p)}</td>)}</tr>
        </tbody></table></div>
        <p>Số tiền <M t="y" /> (nghìn đồng) là một hàm số của số điện <M t="x" /> (kWh). Kéo điểm trên đồ thị để xem.</p>
        <Ask q={<>Một gia đình dùng 150 kWh trong tháng. Tiền điện là bao nhiêu nghìn đồng?</>} ans={295} tol={0.5} unit="nghìn đồng"
          hint="Gợi ý: 50 kWh đầu giá 1,8; 50 kWh tiếp giá 1,9; 50 kWh còn lại giá 2,2."
          after={<p className="fb"><M t="50\cdot 1{,}8 + 50\cdot 1{,}9 + 50\cdot 2{,}2 = 90 + 95 + 110 = 295" />. Đồ thị là đường gấp khúc đi lên, càng về sau càng dốc: hàm số <b>đồng biến</b>, dùng càng nhiều thì mỗi kWh càng đắt.</p>} />
      </div>
      <div className="step-fig fig">
        <Plane v={V} step={50} label={100} ystep={100} ylabel={200} H={420} aria="Tiền điện theo số kWh">
          <Curve f={bill} from={0} to={400} n={400} />
          <Seg x1={k} y1={0} x2={k} y2={bill(k)} cls="sg-dash" /><Seg x1={0} y1={bill(k)} x2={k} y2={bill(k)} cls="sg-dash" />
          <Drag x={k} y={bill(k)} label="M" on={x => setK(clamp(snap(x, 5), 0, 400))} />
          <Tag x={410} y={30} anchor="end">kWh</Tag>
        </Plane>
        <div className="fig-ctl">
          <Slider label="x (kWh)" v={k} set={setK} min={0} max={400} step={5} />
          <div className="readout"><span>Tiền điện: <b className="num">{num(bill(k), 1)} nghìn đồng</b></span></div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Luyện tập: tập xác định ---------- */
type DQ = { f: string; opts: string[]; ans: number; why: string };
const R = (n: number) => Math.floor(Math.random() * n);
function genD(): DQ {
  let a = R(8) - 4; if (a >= 0) a++;
  const b = a + 1 + R(4);
  const s = (v: number) => v === 0 ? 'x' : v > 0 ? `x - ${v}` : `x + ${-v}`;
  const kinds: (() => DQ)[] = [
    () => ({ f: `y = \\sqrt{${s(a)}}`, opts: [`[${a};\\,+\\infty)`, `(${a};\\,+\\infty)`, `(-\\infty;\\,${a}]`, `\\mathbb{R}\\setminus\\{${a}\\}`], ans: 0, why: `${s(a)} \\ge 0 \\Leftrightarrow x \\ge ${a}` }),
    () => ({ f: `y = \\sqrt{${a} - x}`.replace('{0 - x}', '{-x}'), opts: [`(-\\infty;\\,${a}]`, `[${a};\\,+\\infty)`, `(-\\infty;\\,${a})`, `\\mathbb{R}`], ans: 0, why: `${a} - x \\ge 0 \\Leftrightarrow x \\le ${a}` }),
    () => ({ f: `y = \\dfrac{3}{${s(a)}}`, opts: [`\\mathbb{R}\\setminus\\{${a}\\}`, `\\mathbb{R}\\setminus\\{${-a}\\}`, `(${a};\\,+\\infty)`, `\\mathbb{R}`], ans: 0, why: `${s(a)} \\ne 0 \\Leftrightarrow x \\ne ${a}` }),
    () => ({ f: `y = \\dfrac{\\sqrt{${s(a)}}}{${s(b)}}`, opts: [`[${a};\\,+\\infty)\\setminus\\{${b}\\}`, `(${a};\\,+\\infty)\\setminus\\{${b}\\}`, `[${a};\\,${b})`, `\\mathbb{R}\\setminus\\{${b}\\}`], ans: 0, why: `x \\ge ${a}\\ \\text{và}\\ x \\ne ${b}` }),
    () => ({ f: `y = ${terms([[2, 'x^2'], [a, 'x'], [1, '']])}`, opts: ['\\mathbb{R}', `[${a};\\,+\\infty)`, '(0;\\,+\\infty)', `\\mathbb{R}\\setminus\\{0\\}`], ans: 0, why: '\\text{Đa thức xác định với mọi } x' }),
  ];
  const q = kinds[R(kinds.length)]();
  const idx = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
  return { ...q, opts: idx.map(i => q.opts[i]), ans: idx.indexOf(0) };
}
export function DomainDrill() {
  const [q, setQ] = useState<DQ>(() => ({ f: 'y = \\sqrt{x - 2}', opts: ['(-\\infty;\\,2]', '[2;\\,+\\infty)', '(2;\\,+\\infty)', '\\mathbb{R}\\setminus\\{2\\}'], ans: 1, why: 'x - 2 \\ge 0 \\Leftrightarrow x \\ge 2' }));
  const [p, setP] = useState<number | null>(null);
  const [n, setN] = useState({ ok: 0, all: 0 });
  const choose = (j: number) => { if (p !== null) return; setP(j); setN({ ok: n.ok + (j === q.ans ? 1 : 0), all: n.all + 1 }); };
  return (
    <div className="card" style={{ padding: 16 }}>
      <p>Tìm tập xác định của hàm số <M t={q.f} />.</p>
      <div className="mc">{q.opts.map((o, j) => <button key={j} type="button" disabled={p !== null} className={p === null ? '' : j === q.ans ? 'right' : j === p ? 'wrong' : ''} onClick={() => choose(j)}><M t={o} /></button>)}</div>
      {p !== null && <p className={'fb ' + (p === q.ans ? 'ok' : 'no')}>{p === q.ans ? 'Chính xác! ' : 'Chưa đúng. '}<M t={q.why} />.</p>}
      <div className="fig-btns"><button type="button" className="tg on" onClick={() => { setQ(genD()); setP(null); }}>Câu mới →</button><span className="muted">Đúng {n.ok}/{n.all}</span></div>
    </div>
  );
}

/* ---------- Luyện tập: đọc tính đơn điệu từ đồ thị ---------- */
type MQ = { a: number; h: number; k: number; lo: number; hi: number; up: boolean };
function genM(): MQ {
  const a = [-1, -0.5, 0.5, 1][R(4)], h = R(5) - 2, k = R(5) - 2;
  const left = Math.random() < 0.5;
  const lo = left ? -Infinity : h, hi = left ? h : Infinity;
  return { a, h, k, lo, hi, up: left ? a < 0 : a > 0 };
}
const iv = (lo: number, hi: number) => `(${isFinite(lo) ? lo : '-\\infty'};\\,${isFinite(hi) ? hi : '+\\infty'})`;
export function MonoDrill() {
  const [q, setQ] = useState<MQ>({ a: 1, h: 1, k: -2, lo: -Infinity, hi: 1, up: false });
  const [p, setP] = useState<boolean | null>(null);
  const [n, setN] = useState({ ok: 0, all: 0 });
  const f = (x: number) => q.a * (x - q.h) ** 2 + q.k;
  const V: View = { x0: -5, x1: 5, y0: -5, y1: 5 };
  const choose = (v: boolean) => { if (p !== null) return; setP(v); setN({ ok: n.ok + (v === q.up ? 1 : 0), all: n.all + 1 }); };
  return (
    <div className="step">
      <div className="step-txt">
        <p>Nhìn đồ thị và cho biết: trên khoảng <M t={iv(q.lo, q.hi)} />, hàm số đồng biến hay nghịch biến?</p>
        <div className="fig-btns">
          <button type="button" className={'tg' + (p === true ? ' on' : '')} disabled={p !== null} onClick={() => choose(true)}>Đồng biến</button>
          <button type="button" className={'tg' + (p === false ? ' on' : '')} disabled={p !== null} onClick={() => choose(false)}>Nghịch biến</button>
        </div>
        {p !== null && <p className={'fb ' + (p === q.up ? 'ok' : 'no')}>{p === q.up ? 'Chính xác!' : 'Chưa đúng.'} Đi từ trái sang phải trên khoảng này, đồ thị {q.up ? 'đi lên' : 'đi xuống'}.</p>}
        <div className="fig-btns"><button type="button" className="tg on" onClick={() => { setQ(genM()); setP(null); }}>Câu mới →</button><span className="muted">Đúng {n.ok}/{n.all}</span></div>
      </div>
      <div className="step-fig fig">
        <Plane v={V} step={1} label={2}>
          <Band from={q.lo} to={q.hi} openL openR cls={p === null ? 'bd bd-y' : q.up ? 'bd' : 'bd bd-bad'} />
          <Curve f={f} cls="cv-3" />
          {p !== null && <Curve f={f} from={Math.max(q.lo, V.x0)} to={Math.min(q.hi, V.x1)} cls={q.up ? 'cv-pos' : 'cv-neg'} />}
          <Dot x={q.h} y={q.k} cls="dt dt-v" />
        </Plane>
      </div>
    </div>
  );
}

/* Hình minh họa cho ví dụ: đồ thị kèm tập xác định tô trên Ox. */
export function ExGraph({ f, v, band, col }: { f: (x: number) => number; v: View; band?: { from: number; to: number; openL?: boolean; openR?: boolean; holes?: number[] }; col?: [number, number, boolean][] }) {
  return (
    <div className="fig">
      <Plane v={v} step={1} label={1} H={440}>
        {band && <Band {...band} />}
        <Curve f={f} n={480} cls={col ? 'cv-3' : 'cv'} />
        {col?.map(([a, b, up], i) => <Curve key={i} f={f} from={a} to={b} cls={up ? 'cv-pos' : 'cv-neg'} />)}
      </Plane>
    </div>
  );
}
