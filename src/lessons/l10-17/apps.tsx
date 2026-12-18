import { Fragment, useState } from 'react';
import { Plane, Band, type View } from '../../ui/Plane';
import { M } from '../../ui/M';
import { poly } from '../../lib/fmt';
import { SignedCurve, type Tri } from './lab';

const R = (n: number) => Math.floor(Math.random() * n);
function genRoots(): { a: number; p: number; q: number; t: Tri } {
  const a = Math.random() < 0.5 ? 1 : -1;
  const p = R(7) - 4, q = p + 1 + R(4);
  return { a, p, q, t: [a, -a * (p + q), a * p * q] };
}

/* ---------- Tự lập bảng xét dấu ---------- */
export function SignBuilder() {
  const [g, setG] = useState(() => ({ a: 1, p: -2, q: 3, t: [1, -1, -6] as Tri }));
  const [cell, setCell] = useState<(string | null)[]>([null, null, null]);
  const [st, setSt] = useState<'' | 'ok' | 'no'>('');
  const [n, setN] = useState({ ok: 0, all: 0 });
  const s = g.a > 0 ? '+' : '−', o = g.a > 0 ? '−' : '+';
  const want = [s, o, s];
  const flip = (i: number) => { setSt(''); setCell(cell.map((c, k) => k === i ? (c === '+' ? '−' : '+') : c)); };
  const check = () => { const ok = cell.every((c, i) => c === want[i]); setSt(ok ? 'ok' : 'no'); setN({ ok: n.ok + (ok ? 1 : 0), all: n.all + 1 }); };
  const next = () => { setG(genRoots()); setCell([null, null, null]); setSt(''); };
  const V: View = { x0: -6, x1: 6, y0: -6, y1: 6 };
  return (
    <div className="step">
      <div className="step-txt">
        <p>Lập bảng xét dấu của <M t={poly(...g.t, 'f(x) = ')} />. Tam thức có hai nghiệm <M t={`x = ${g.p}`} /> và <M t={`x = ${g.q}`} />. Bấm vào từng ô để đổi dấu, rồi bấm Kiểm tra.</p>
        <div className="vt-w"><table className="vt st"><tbody>
          <tr><th>x</th><td>−∞</td><td></td><td>{g.p}</td><td></td><td>{g.q}</td><td></td><td>+∞</td></tr>
          <tr><th><M t="f(x)" /></th><td></td>
            {[0, 1, 2].map(i => <Fragment key={i}><td className={cell[i] === '+' ? 'sp' : cell[i] === '−' ? 'sn' : ''}><button type="button" className="sgn" aria-label={'Dấu ô ' + (i + 1)} onClick={() => flip(i)}>{cell[i] ?? '?'}</button></td>{i < 2 && <td>0</td>}</Fragment>)}
            <td></td></tr>
        </tbody></table></div>
        <div className="fig-btns"><button type="button" className="tg on" onClick={check}>Kiểm tra</button><button type="button" className="tg" onClick={next}>Câu mới</button><span className="muted">Đúng {n.ok}/{n.all}</span></div>
        {st === 'no' && <p className="fb no">Chưa đúng. Nhớ quy tắc: ngoài khoảng hai nghiệm cùng dấu với <M t="a" />, trong khoảng thì trái dấu với <M t="a" />. Ở đây <M t={`a = ${g.a}`} />.</p>}
        {st === 'ok' && <p className="fb ok">Chính xác! Đồ thị bên xác nhận điều đó.</p>}
      </div>
      <div className="step-fig fig">
        <Plane v={V} step={1} label={2}>
          {st === 'ok' ? <SignedCurve t={g.t} /> : <text x="300" y="56" textAnchor="middle" className="pl-hint">Đồ thị hiện ra khi bạn làm đúng</text>}
        </Plane>
      </div>
    </div>
  );
}

/* ---------- Chọn tập nghiệm ---------- */
type Q = { t: Tri; op: string; opts: string[]; ans: number; why: string; parts: [number, number, boolean][] };
function genQ(): Q {
  const { a, p, q, t } = genRoots();
  const ops = ['>', '<', '\\ge', '\\le'];
  const op = ops[R(4)];
  const strict = op === '>' || op === '<';
  const wantPos = op === '>' || op === '\\ge';
  const outside = wantPos === a > 0;
  const L = strict ? '(' : '[', Rb = strict ? ')' : ']';
  const outS = `(-\\infty;\\,${p}${Rb} \\cup ${L}${q};\\,+\\infty)`;
  const inS = `${L}${p};\\,${q}${Rb}`;
  const outO = `(-\\infty;\\,${p}${strict ? ']' : ')'} \\cup ${strict ? '[' : '('}${q};\\,+\\infty)`;
  const inO = `${strict ? '[' : '('}${p};\\,${q}${strict ? ']' : ')'}`;
  const right = outside ? outS : inS;
  const opts = [right, outside ? inS : outS, outside ? outO : inO, `\\mathbb{R}\\setminus\\{${p};\\,${q}\\}`];
  const idx = [0, 1, 2, 3].sort(() => Math.random() - 0.5);
  const parts: [number, number, boolean][] = outside ? [[-Infinity, p, strict], [q, Infinity, strict]] : [[p, q, strict]];
  return { t, op, opts: idx.map(i => opts[i]), ans: idx.indexOf(0), parts, why: `\\text{Nghiệm } ${p} \\text{ và } ${q},\\ a ${a > 0 ? '> 0' : '< 0'}: f(x) ${wantPos ? '\\text{ dương}' : '\\text{ âm}'} ${outside ? '\\text{ ngoài}' : '\\text{ trong}'} \\text{ khoảng hai nghiệm}` };
}
export function IneqDrill() {
  const [q, setQ] = useState<Q>(genQ);
  const [p, setP] = useState<number | null>(null);
  const [n, setN] = useState({ ok: 0, all: 0 });
  const choose = (j: number) => { if (p !== null) return; setP(j); setN({ ok: n.ok + (j === q.ans ? 1 : 0), all: n.all + 1 }); };
  const V: View = { x0: -9, x1: 9, y0: -9, y1: 9 };
  return (
    <div className="step">
      <div className="step-txt">
        <p>Giải bất phương trình <M t={poly(...q.t, '') + ' ' + q.op + ' 0'} />.</p>
        <div className="mc">{q.opts.map((o, j) => <button key={j} type="button" disabled={p !== null} className={p === null ? '' : j === q.ans ? 'right' : j === p ? 'wrong' : ''} onClick={() => choose(j)}><M t={'S = ' + o} /></button>)}</div>
        {p !== null && <p className={'fb ' + (p === q.ans ? 'ok' : 'no')}>{p === q.ans ? 'Chính xác! ' : 'Chưa đúng. '}<M t={q.why} />.</p>}
        <div className="fig-btns"><button type="button" className="tg on" onClick={() => { setQ(genQ()); setP(null); }}>Câu mới →</button><span className="muted">Đúng {n.ok}/{n.all}</span></div>
      </div>
      <div className="step-fig fig">
        <Plane v={V} step={1} label={2}>
          {p !== null ? <>
            <SignedCurve t={q.t} strip={false} />
            {q.parts.map(([l, r, o], i) => <Band key={i} from={l} to={r} openL={o} openR={o} />)}
          </> : <text x="300" y="56" textAnchor="middle" className="pl-hint">Đồ thị hiện ra sau khi bạn chọn</text>}
        </Plane>
      </div>
    </div>
  );
}
