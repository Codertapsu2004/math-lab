import { useEffect, useMemo, useState } from 'react';
import { Plane, Curve, Dot, Seg, VLine, useSc, type View } from '../../ui/Plane';
import { Slider } from '../../ui/Slider';
import { M } from '../../ui/M';
import { knum, num, poly } from '../../lib/fmt';
import { V0, vtx } from './lab';

import { Ask, parse } from '../../ui/Ask';
export { Ask };

/** Khởi động: quả bóng được đá lên. */
export function KickBall() {
  const [x, setX] = useState(3);
  const [all, setAll] = useState(false);
  const f = (t: number) => -0.08 * t * t + 1.6 * t;
  const V: View = { x0: -1, x1: 21, y0: -1, y1: 10 };
  return (
    <div className="step">
      <div className="step-txt">
        <p>Một cầu thủ đá quả bóng từ mặt đất. Khi bóng đi được <M t="x" /> mét theo phương ngang, độ cao của bóng là</p>
        <p className="center"><M t="y = -0{,}08x^2 + 1{,}6x \ \ (\text{m})." /></p>
        <p>Kéo thanh trượt để bóng bay. Bóng lên cao nhất ở đâu?</p>
        <Ask q={<>Độ cao lớn nhất của bóng là bao nhiêu mét?</>} ans={8} tol={0.05} unit="m" after={<p className="fb">Bóng cao nhất 8 m khi <M t="x = 10" />, đúng điểm giữa hai lần chạm đất (<M t="x = 0" /> và <M t="x = 20" />). Đường bay có hình <b>parabol</b> và đó là đồ thị của một <b>hàm số bậc hai</b>.</p>} />
      </div>
      <div className="step-fig fig">
        <Plane v={V} step={1} label={5} aria="Đường bay của quả bóng">
          {all && <Curve f={f} from={0} to={20} cls="cv-ghost" />}
          <Curve f={f} from={0} to={x} />
          <Seg x1={x} y1={0} x2={x} y2={f(x)} cls="sg-dash" />
          <Ball x={x} y={f(x)} />
        </Plane>
        <div className="fig-ctl">
          <Slider label="x (m)" v={x} set={setX} min={0} max={20} step={0.5} />
          <div className="readout"><span>Độ cao: <b className="num">{num(f(x))} m</b></span><button type="button" className={'tg' + (all ? ' on' : '')} onClick={() => setAll(!all)}>Hiện cả đường bay</button></div>
        </div>
      </div>
    </div>
  );
}
function Ball({ x, y }: { x: number; y: number }) {
  const s = useSc();
  return <g className="ball" transform={`translate(${s.X(x)} ${s.Y(y)})`}><circle r="11" /><path d="M-11 0h22M0-11v22" /></g>;
}

/** Nhận biết hàm số bậc hai. */
const CARDS: [string, boolean, string][] = [
  ['y = 2x^2 - 3x + 1', true, 'a = 2, b = −3, c = 1.'],
  ['y = 3x - 5', false, 'Không có x², đây là hàm số bậc nhất.'],
  ['y = -x^2', true, 'a = −1, b = 0, c = 0. Hệ số b, c được phép bằng 0.'],
  ['y = x(1 - x)', true, 'Khai triển: y = −x² + x, nên a = −1, b = 1, c = 0.'],
  ['y = x^3 - x', false, 'Có x³, bậc cao nhất là 3.'],
  ['y = \\dfrac{1}{x^2} + 1', false, 'x² nằm ở mẫu, không phải dạng ax² + bx + c.'],
];
export function Classify() {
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
              {p === undefined ? (
                <div className="cls-b"><button type="button" onClick={() => setPick({ ...pick, [i]: true })}>Là hàm bậc hai</button><button type="button" onClick={() => setPick({ ...pick, [i]: false })}>Không phải</button></div>
              ) : <p className="cls-w"><b>{st === 'ok' ? 'Đúng.' : 'Chưa đúng.'}</b> {why}</p>}
            </div>
          );
        })}
      </div>
      <p className="muted">Đã làm {done}/6 · đúng {right}{done === 6 && <> · <button type="button" className="linkb" onClick={() => setPick({})}>Làm lại</button></>}</p>
    </div>
  );
}

/** Ứng dụng: xe tải qua cổng parabol. */
export function Gate() {
  const [L, setL] = useState(8);
  const [H, setH] = useState(6);
  const [w, setW] = useState(3);
  const [h, setHt] = useState(4.5);
  const [d, setD] = useState(0);
  const a = -H / ((L / 2) ** 2);
  const g = (x: number) => a * x * x + H;
  const xl = d - w / 2, xr = d + w / 2;
  const fits = xl >= -L / 2 && xr <= L / 2 && g(xl) >= h && g(xr) >= h;
  const V: View = { x0: -6, x1: 6, y0: -0.6, y1: 8.4 };
  return (
    <div className="step">
      <div className="step-txt">
        <p>Một cổng có dạng parabol, chân cổng rộng <M t="L" /> mét, đỉnh cao <M t="H" /> mét. Một xe tải rộng <M t="w" /> m, cao <M t="h" /> m muốn đi qua.</p>
        <p>Đặt gốc tọa độ ở giữa chân cổng, trục Oy đi qua đỉnh. Khi đó cổng là đồ thị của</p>
        <p className="center"><M t={`y = -\\dfrac{H}{(L/2)^2}x^2 + H = ${knum(a, 3)}x^2 + ${knum(H)}.`} /></p>
        <p>Xe qua lọt khi cả hai góc trên của thùng xe nằm dưới cổng, tức <M t={`y(x_{\\text{góc}}) \\ge h`} />.</p>
        <div className={'verdict ' + (fits ? 'ok' : 'no')}>{fits ? 'Xe qua được cổng.' : 'Xe bị vướng cổng.'} Tại góc trái <M t={`y(${knum(xl)}) = ${knum(g(xl))}`} />, góc phải <M t={`y(${knum(xr)}) = ${knum(g(xr))}`} />.</div>
        <Ask q={<>Với cổng rộng 8 m, cao 6 m và xe rộng 3 m đi chính giữa, xe cao tối đa bao nhiêu mét thì vẫn qua được (làm tròn đến hàng phần trăm)?</>} ans={5.16} tol={0.011} unit="m" after={<p className="fb">Góc xe ở <M t="x = 1{,}5" />: <M t="y = -\tfrac{3}{8}\cdot 1{,}5^2 + 6 \approx 5{,}16" /> (m).</p>} />
      </div>
      <div className="step-fig fig">
        <Plane v={V} step={1} label={2} aria="Cổng parabol và xe tải">
          <rect x={0} y={0} width={0} height={0} />
          <GateDraw g={g} L={L} />
          <Truck xl={xl} xr={xr} h={h} ok={fits} />
        </Plane>
        <div className="fig-ctl">
          <Slider label="Cổng rộng L" v={L} set={setL} min={4} max={11} step={0.5} color="var(--grape)" />
          <Slider label="Cổng cao H" v={H} set={setH} min={3} max={8} step={0.5} color="var(--grape)" />
          <Slider label="Xe rộng w" v={w} set={setW} min={1} max={6} step={0.1} />
          <Slider label="Xe cao h" v={h} set={setHt} min={1} max={7.5} step={0.1} />
          <Slider label="Lệch tâm" v={d} set={setD} min={-3} max={3} step={0.1} color="var(--brand)" />
        </div>
      </div>
    </div>
  );
}
function GateDraw({ g, L }: { g: (x: number) => number; L: number }) {
  const s = useSc();
  return <>
    <rect x={0} y={s.Y(0)} width={s.W} height={s.H - s.Y(0)} className="ground" />
    <Curve f={g} from={-L / 2} to={L / 2} cls="cv gate" />
  </>;
}
function Truck({ xl, xr, h, ok }: { xl: number; xr: number; h: number; ok: boolean }) {
  const s = useSc();
  const X = s.X(xl), Wd = s.X(xr) - s.X(xl), Y = s.Y(h), Hh = s.Y(0) - s.Y(h);
  return (
    <g className={'truck ' + (ok ? 'ok' : 'no')}>
      <rect x={X} y={Y} width={Wd} height={Hh * 0.82} rx="4" />
      <rect x={X + Wd * 0.08} y={Y + Hh * 0.82} width={Wd * 0.84} height={Hh * 0.1} className="truck-ch" />
      <circle cx={X + Wd * 0.22} cy={s.Y(0) - Hh * 0.06} r={Math.min(10, Hh * 0.08 + 2)} className="truck-w" />
      <circle cx={X + Wd * 0.78} cy={s.Y(0) - Hh * 0.06} r={Math.min(10, Hh * 0.08 + 2)} className="truck-w" />
      <circle cx={X} cy={Y} r="5" className="truck-c" /><circle cx={X + Wd} cy={Y} r="5" className="truck-c" />
    </g>
  );
}

/** Trò chơi khớp đồ thị. */
const AS = [-2, -1, -0.5, 0.5, 1, 2];
function target(): [number, number, number] {
  for (;;) {
    const a = AS[Math.floor(Math.random() * AS.length)];
    const h = Math.floor(Math.random() * 7) - 3, k = Math.floor(Math.random() * 8) - 3;
    const b = -2 * a * h, c = a * h * h + k;
    if (Math.abs(b) <= 6 && c >= -4 && c <= 6 && !(h === 0 && k === 0)) return [a, b, c];
  }
}
export function Match() {
  const [t, setT] = useState<[number, number, number]>([1, -2, -2]);
  const [a, setA] = useState(1), [b, setB] = useState(0), [c, setC] = useState(0);
  const [score, setScore] = useState(0);
  const hit = a === t[0] && b === t[1] && c === t[2];
  useEffect(() => { if (hit) setScore(s => s + 1); }, [hit]);
  const next = () => { setT(target()); setA(1); setB(0); setC(0); };
  const tv = vtx(t[0], t[1], t[2]);
  return (
    <div className="step">
      <div className="step-txt">
        <p>Đường nét đứt là đồ thị bí ẩn. Chỉnh <M t="a, b, c" /> cho đường của bạn trùng khít với nó.</p>
        <ul className="tips"><li>Nhìn bề lõm và độ rộng để chọn <M t="a" />.</li><li>Đọc giao điểm với Oy để có <M t="c" />.</li><li>Dùng <M t="b" /> đưa đỉnh về đúng chỗ: <M t="x_I = -b/(2a)" />.</li></ul>
        <div className={'verdict ' + (hit ? 'ok' : '')}>{hit ? <>Trùng khít! Đồ thị bí ẩn là <M t={poly(...t)} />, đỉnh <M t={`I(${knum(tv.h)};\\,${knum(tv.k)})`} />.</> : 'Chưa trùng, chỉnh tiếp nhé.'}</div>
        <p className="muted">Số đồ thị đã khớp: <b>{score}</b></p>
        <button type="button" className="tg on" onClick={next}>{hit ? 'Đồ thị mới →' : 'Đổi đồ thị khác'}</button>
      </div>
      <div className="step-fig fig">
        <div className="fig-eq"><M t={poly(a, b, c)} /></div>
        <Plane v={V0} step={1} label={2}>
          <Curve f={x => t[0] * x * x + t[1] * x + t[2]} cls="cv-target" />
          <Curve f={x => a * x * x + b * x + c} cls={'cv' + (hit ? ' cv-hit' : '')} />
          {hit && <Dot x={tv.h} y={tv.k} cls="dt dt-v" />}
        </Plane>
        <div className="fig-ctl">
          <Slider label={<M t="a" />} v={a} set={setA} min={-3} max={3} step={0.5} />
          <Slider label={<M t="b" />} v={b} set={setB} min={-6} max={6} step={0.5} color="var(--brand)" />
          <Slider label={<M t="c" />} v={c} set={setC} min={-4} max={6} step={0.5} color="var(--ok)" />
        </div>
      </div>
    </div>
  );
}

/** Bài tập tìm đỉnh, sinh câu mới vô hạn. */
function genV() {
  const a = [-2, -1, 1, 2][Math.floor(Math.random() * 4)];
  const h = Math.floor(Math.random() * 7) - 3, k = Math.floor(Math.random() * 9) - 4;
  return { a, b: -2 * a * h, c: a * h * h + k, h, k };
}
export function VertexDrill() {
  const [q, setQ] = useState(() => ({ a: 2, b: -4, c: -1, h: 1, k: -3 }));
  const [xi, setXi] = useState(''), [yi, setYi] = useState('');
  const [up, setUp] = useState<boolean | null>(null);
  const [st, setSt] = useState<'' | 'ok' | 'no'>('');
  const [n, setN] = useState({ ok: 0, all: 0 });
  const check = () => {
    const ok = parse(xi) === q.h && parse(yi) === q.k && up === q.a > 0;
    setSt(ok ? 'ok' : 'no'); setN({ ok: n.ok + (ok ? 1 : 0), all: n.all + 1 });
  };
  const next = () => { setQ(genV()); setXi(''); setYi(''); setUp(null); setSt(''); };
  const V: View = useMemo(() => ({ x0: -6, x1: 6, y0: -7, y1: 7 }), []);
  return (
    <div className="step">
      <div className="step-txt">
        <p>Cho hàm số <M t={poly(q.a, q.b, q.c)} />.</p>
        <div className="drill">
          <label>Tọa độ đỉnh: I( <input value={xi} onChange={e => setXi(e.target.value)} inputMode="decimal" aria-label="Hoành độ đỉnh" /> ; <input value={yi} onChange={e => setYi(e.target.value)} inputMode="decimal" aria-label="Tung độ đỉnh" /> )</label>
          <div className="fig-btns"><span>Bề lõm hướng:</span><button type="button" className={'tg' + (up === true ? ' on' : '')} onClick={() => setUp(true)}>lên</button><button type="button" className={'tg' + (up === false ? ' on' : '')} onClick={() => setUp(false)}>xuống</button></div>
        </div>
        <div className="fig-btns"><button type="button" className="tg on" onClick={check}>Kiểm tra</button><button type="button" className="tg" onClick={next}>Câu mới</button></div>
        {st === 'no' && <p className="fb no">Chưa đúng. Tính <M t="x_I = -\dfrac{b}{2a}" /> rồi thay vào hàm số để được <M t="y_I" />.</p>}
        {st === 'ok' && <p className="fb ok">Chính xác! <M t={`x_I = -\\dfrac{${knum(q.b)}}{2\\cdot ${q.a < 0 ? '(' + q.a + ')' : q.a}} = ${q.h},\\ y_I = ${q.k}`} />.</p>}
        <p className="muted">Đúng {n.ok}/{n.all} lần kiểm tra</p>
      </div>
      <div className="step-fig fig">
        <Plane v={V} step={1} label={2} H={480}>
          {st === 'ok' ? <><VLine x={q.h} /><Curve f={x => q.a * x * x + q.b * x + q.c} /><Dot x={q.h} y={q.k} cls="dt dt-v" label={`I(${q.h}; ${q.k})`} /></> : <text x="300" y="56" textAnchor="middle" className="pl-hint">Đồ thị hiện ra khi bạn làm đúng</text>}
        </Plane>
      </div>
    </div>
  );
}
