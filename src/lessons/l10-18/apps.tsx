import { useState } from 'react';
import { Plane, Curve, Dot, type View } from '../../ui/Plane';
import { M } from '../../ui/M';
import { knum, num, poly } from '../../lib/fmt';
import { roots } from '../l10-16/lab';
import { NegZone, val, type Tri } from './lab';

const R = (n: number) => Math.floor(Math.random() * n);
const sqv = (t: Tri) => (x: number) => { const v = val(t, x); return v >= 0 ? Math.sqrt(v) : NaN; };
const lin = (d: number, e: number) => (d === 0 ? '' : d === 1 ? 'x' : d === -1 ? '-x' : knum(d) + 'x') + (e === 0 ? (d === 0 ? '0' : '') : d === 0 ? knum(e) : (e > 0 ? ' + ' : ' - ') + knum(Math.abs(e)));

/* Hình minh họa chung cho hai dạng */
export type EqSpec =
  | { k: 1; f: Tri; g: Tri; v: View }
  | { k: 2; r: Tri; d: number; e: number; v: View };
export function eqTex(s: EqSpec) {
  return s.k === 1 ? `\\sqrt{${poly(...s.f, '')}} = \\sqrt{${poly(...s.g, '')}}` : `\\sqrt{${poly(...s.r, '')}} = ${lin(s.d, s.e)}`;
}
export function cands(s: EqSpec) {
  if (s.k === 1) return roots(s.f[0] - s.g[0], s.f[1] - s.g[1], s.f[2] - s.g[2]).map(x => ({ x, y: val(s.g, x), ok: val(s.g, x) >= -1e-9 }));
  const q: Tri = [s.r[0] - s.d * s.d, s.r[1] - 2 * s.d * s.e, s.r[2] - s.e * s.e];
  return roots(...q).map(x => ({ x, y: s.d * x + s.e, ok: s.d * x + s.e >= -1e-9 }));
}
export function EqFig({ s, show = true, H }: { s: EqSpec; show?: boolean; H?: number }) {
  const cs = show ? cands(s) : [];
  return (
    <Plane v={s.v} step={1} label={2} H={H}>
      <NegZone />
      {s.k === 1 ? <>
        <Curve f={x => val(s.f, x)} />
        <Curve f={x => val(s.g, x)} cls="cv-2" />
      </> : <>
        <Curve f={sqv(s.r)} n={600} />
        <Curve f={x => -sqv(s.r)(x)} n={600} cls="cv-ghost" />
        <Curve f={x => s.d * x + s.e} cls="cv-2" />
      </>}
      {cs.map((c, i) => <Dot key={i} x={c.x} y={s.k === 1 ? val(s.f, c.x) : c.y} r={8} cls={'dt ' + (c.ok ? 'dt-ok' : 'dt-bad')} label={`x = ${num(c.x)}`} dy={c.ok ? -12 : 26} />)}
    </Plane>
  );
}

/* ---------- Giải từng bước ---------- */
type Pre = { s: EqSpec; cond: string; sq: string; sol: string; chk: string[]; ans: string };
const PRES: Pre[] = [
  {
    s: { k: 1, f: [2, -4, -2], g: [1, -1, -2], v: { x0: -3, x1: 5, y0: -5, y1: 9 } },
    cond: 'x^2 - x - 2 \\ge 0 \\quad (\\text{chỉ cần một vế không âm})',
    sq: '2x^2 - 4x - 2 = x^2 - x - 2 \\Leftrightarrow x^2 - 3x = 0',
    sol: 'x = 0 \\ \\text{hoặc}\\ x = 3',
    chk: ['x = 0:\\ x^2 - x - 2 = -2 < 0 \\Rightarrow \\text{loại}', 'x = 3:\\ x^2 - x - 2 = 4 \\ge 0 \\Rightarrow \\text{nhận}'],
    ans: 'S = \\{3\\}',
  },
  {
    s: { k: 2, r: [2, -4, -7], d: 1, e: -1, v: { x0: -5, x1: 6, y0: -6, y1: 7 } },
    cond: 'x - 1 \\ge 0 \\Leftrightarrow x \\ge 1',
    sq: '2x^2 - 4x - 7 = (x - 1)^2 \\Leftrightarrow x^2 - 2x - 8 = 0',
    sol: 'x = -2 \\ \\text{hoặc}\\ x = 4',
    chk: ['x = -2 < 1 \\Rightarrow \\text{loại}', 'x = 4 \\ge 1 \\Rightarrow \\text{nhận}'],
    ans: 'S = \\{4\\}',
  },
  {
    s: { k: 2, r: [2, 1, 3], d: -1, e: 1, v: { x0: -5, x1: 3, y0: -3, y1: 7 } },
    cond: '1 - x \\ge 0 \\Leftrightarrow x \\le 1',
    sq: '2x^2 + x + 3 = (1 - x)^2 \\Leftrightarrow x^2 + 3x + 2 = 0',
    sol: 'x = -1 \\ \\text{hoặc}\\ x = -2',
    chk: ['x = -1 \\le 1 \\Rightarrow \\text{nhận}', 'x = -2 \\le 1 \\Rightarrow \\text{nhận}'],
    ans: 'S = \\{-2;\\,-1\\}',
  },
];
export function SolveSteps() {
  const [e, setE] = useState(0);
  const [s, setS] = useState(0);
  const p = PRES[e];
  const steps: [string, React.ReactNode][] = [
    ['Đặt điều kiện', <M t={p.cond} />],
    ['Bình phương hai vế', <M t={p.sq} />],
    ['Giải phương trình bậc hai', <M t={p.sol} />],
    ['Thử lại với điều kiện', <div className="calc">{p.chk.map((c, i) => <M key={i} t={c} />)}</div>],
    ['Kết luận', <M t={p.ans} />],
  ];
  return (
    <div className="draw">
      <div className="seg-tabs">{PRES.map((x, i) => <button key={i} type="button" className={i === e ? 'on' : ''} onClick={() => { setE(i); setS(0); }}><M t={eqTex(x.s)} /></button>)}</div>
      <div className="step">
        <div className="step-txt">
          <ol className="draw-ol">
            {steps.map(([t, m], i) => (
              <li key={i} className={i < s ? 'done' : i === s ? 'on' : ''}>
                <button type="button" onClick={() => setS(i)}><b>{i + 1}</b>{t}</button>
                {i <= s && <div className="draw-m">{m}</div>}
              </li>
            ))}
          </ol>
          <div className="fig-btns"><button type="button" className="tg" disabled={s === 0} onClick={() => setS(s - 1)}>← Bước trước</button><button type="button" className="tg on" disabled={s === steps.length - 1} onClick={() => setS(s + 1)}>Bước tiếp →</button></div>
        </div>
        <div className="step-fig fig">
          <div className="fig-eq"><M t={eqTex(p.s)} /></div>
          <EqFig s={p.s} show={s >= 2} H={440} />
          <p className="muted">Vùng tô nhạt là nơi <M t="y < 0" />. Căn bậc hai không bao giờ rơi vào đó, nên giao điểm nằm trong vùng này phải loại.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Luyện tập: nhận hay loại ---------- */
type CQ = { s: EqSpec; c: { x: number; ok: boolean }[] };
function genCQ(): CQ {
  for (;;) {
    const d = Math.random() < 0.5 ? 1 : -1, e = R(9) - 4;
    const p = R(9) - 4, q = p + 1 + R(4);
    const r: Tri = [d * d + 1, 2 * d * e - (p + q), e * e + p * q];
    const s: EqSpec = { k: 2, r, d, e, v: { x0: -7, x1: 7, y0: -6, y1: 8 } };
    const c = [p, q].map(x => ({ x, ok: d * x + e >= 0 }));
    if (c.some(z => z.ok) || Math.random() < 0.25) return { s, c };
  }
}
export function CheckDrill() {
  const [g, setG] = useState<CQ>(() => ({ s: { k: 2, r: [2, -4, -7], d: 1, e: -1, v: { x0: -7, x1: 7, y0: -6, y1: 8 } }, c: [{ x: -2, ok: false }, { x: 4, ok: true }] }));
  const [pick, setPick] = useState<(boolean | null)[]>([null, null]);
  const [st, setSt] = useState<'' | 'ok' | 'no'>('');
  const [n, setN] = useState({ ok: 0, all: 0 });
  const s = g.s as Extract<EqSpec, { k: 2 }>;
  const set = (i: number, v: boolean) => { if (st) return; setPick(pick.map((x, k) => k === i ? v : x)); };
  const check = () => { if (pick.some(x => x === null)) return; const ok = pick.every((x, i) => x === g.c[i].ok); setSt(ok ? 'ok' : 'no'); setN({ ok: n.ok + (ok ? 1 : 0), all: n.all + 1 }); };
  const next = () => { setG(genCQ()); setPick([null, null]); setSt(''); };
  const sol = g.c.filter(c => c.ok).map(c => c.x);
  return (
    <div className="step">
      <div className="step-txt">
        <p>Bình phương hai vế của phương trình <M t={eqTex(g.s)} /> ta được phương trình bậc hai có hai nghiệm <M t={`x = ${g.c[0].x}`} /> và <M t={`x = ${g.c[1].x}`} />. Mỗi nghiệm này nhận hay loại?</p>
        <ul className="cand">{g.c.map((c, i) => <li key={i} className={st ? (c.ok ? 'ok' : 'no') : ''}>
          <span><M t={`x = ${c.x}`} />{st && <> : <M t={`${lin(s.d, s.e)} = ${knum(s.d * c.x + s.e)}`} /></>}</span>
          <span className="fig-btns">
            <button type="button" className={'tg' + (pick[i] === true ? ' on' : '')} disabled={!!st} onClick={() => set(i, true)}>Nhận</button>
            <button type="button" className={'tg' + (pick[i] === false ? ' on' : '')} disabled={!!st} onClick={() => set(i, false)}>Loại</button>
          </span></li>)}</ul>
        <div className="fig-btns"><button type="button" className="tg on" disabled={!!st || pick.some(x => x === null)} onClick={check}>Kiểm tra</button><button type="button" className="tg" onClick={next}>Câu mới →</button><span className="muted">Đúng {n.ok}/{n.all}</span></div>
        {st && <p className={'fb ' + (st === 'ok' ? 'ok' : 'no')}>{st === 'ok' ? 'Chính xác! ' : 'Chưa đúng. '}Chỉ nhận nghiệm làm vế phải <M t={lin(s.d, s.e)} /> không âm. Tập nghiệm <M t={sol.length ? `S = \\{${sol.join(';\\,')}\\}` : 'S = \\varnothing'} />.</p>}
      </div>
      <div className="step-fig fig">
        {st ? <EqFig s={g.s} /> : <Plane v={g.s.v} step={1} label={2}><text x="300" y="56" textAnchor="middle" className="pl-hint">Đồ thị hiện ra sau khi bạn kiểm tra</text></Plane>}
      </div>
    </div>
  );
}
