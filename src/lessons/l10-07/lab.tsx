import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Toggle } from '../../ui/Slider';
import { Plane, Drag, Dot, Path, useSc } from '../../ui/Plane';
import { Arrow, sub, len, type V } from '../../ui/Vec';
import { num } from '../../lib/fmt';

const f2 = (v: number) => num(Math.round(v * 100) / 100);
const sn = (v: number) => Math.round(v * 2) / 2;
const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/* ---------- Khởi động: cùng 5 km nhưng đi về đâu? ---------- */
export function Wind() {
  const [t, setT] = useState<V>([3, 2]);
  const ships: V[] = [[-5, -2], [-1, -3], [2, -1.5]];
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Gió thổi các thuyền buồm. Kéo đầu mũi tên gió: mọi thuyền dịch chuyển theo đúng một mũi tên như thế.</p>
      <Plane v={{ x0: -7, x1: 7, y0: -5, y1: 5 }} H={340} noAxes noNums>
        {ships.map((p, i) => <g key={i}>
          <Dot x={p[0]} y={p[1]} cls="dt" />
          <Arrow a={p} b={[p[0] + t[0] * 0.6, p[1] + t[1] * 0.6]} cls="vg" />
          <Dot x={p[0] + t[0] * 0.6} y={p[1] + t[1] * 0.6} cls="dt c2" />
        </g>)}
        <Arrow a={[-5.5, 3]} b={[-5.5 + t[0], 3 + t[1]]} cls="v1" label="gió" lx={-0.4} />
        <Drag x={-5.5 + t[0]} y={3 + t[1]} on={(x, y) => setT([cl(sn(x + 5.5), -1.5, 6), cl(sn(y - 3), -4, 1.8)])} />
      </Plane>
      <Unsol><p className="fig-eq"><span>Nếu chỉ nói "gió mạnh <M t={`${f2(len(t))}`} />" thì có đủ để biết các thuyền sẽ trôi về đâu không? Còn thiếu thông tin gì?</span></p></Unsol>
      <Sol><p className="fig-eq ok"><span>Độ mạnh <M t={`${f2(len(t))}`} />, hướng thì nằm ở chiều mũi tên. Chỉ một con số không tả được gió: cần cả <b>độ dài</b> lẫn <b>hướng</b>. Đó là vectơ.</span></p></Sol>
    </div>
  );
}

type Rel = { para: boolean; same: boolean; eqLen: boolean; equal: boolean };
export function rel(u: V, v: V): Rel {
  const cr = u[0] * v[1] - u[1] * v[0], d = u[0] * v[0] + u[1] * v[1];
  const zero = len(u) < 1e-9 || len(v) < 1e-9;
  const para = zero || Math.abs(cr) < 1e-9, same = zero || (para && d > 0), eqLen = Math.abs(len(u) - len(v)) < 1e-9;
  return { para, same, eqLen, equal: same && eqLen };
}

/* ---------- Hai vectơ kéo được ---------- */
export function TwoVec() {
  const [A, setA] = useState<V>([-5, -1]), [B, setB] = useState<V>([-2, 1]);
  const [C, setC] = useState<V>([1, -2]), [D, setD] = useState<V>([3, 1]);
  const u = sub(B, A), v = sub(D, C), r = rel(u, v);
  const on = (set: (p: V) => void) => (x: number, y: number) => set([cl(sn(x), -6.5, 6.5), cl(sn(y), -4.5, 4.5)]);
  const Row = ({ ok, t }: { ok: boolean; t: React.ReactNode }) => <li className={ok ? 'ok' : 'no'}>{ok ? '✓' : '✗'} {t}</li>;
  return (
    <div className="fig nw">
      <Plane v={{ x0: -7, x1: 7, y0: -5, y1: 5 }} H={360} step={0.5} label={1} noAxes noNums>
        <Arrow a={A} b={B} cls="v1" /><Arrow a={C} b={D} cls="v2" />
        <Drag x={A[0]} y={A[1]} on={on(setA)} label="A" /><Drag x={B[0]} y={B[1]} on={on(setB)} label="B" />
        <Drag x={C[0]} y={C[1]} on={on(setC)} label="C" /><Drag x={D[0]} y={D[1]} on={on(setD)} label="D" />
      </Plane>
      <p className="fig-eq"><M t={`|\\overrightarrow{AB}| = ${f2(len(u))},\\quad |\\overrightarrow{CD}| = ${f2(len(v))}`} /></p>
      <ul className="chk rel">
        <Row ok={r.para} t={<>cùng phương (giá song song hoặc trùng nhau)</>} />
        <Row ok={r.para && r.same} t={<>cùng hướng</>} />
        <Row ok={r.eqLen} t={<>cùng độ dài</>} />
        <Row ok={r.equal} t={<><M t="\overrightarrow{AB} = \overrightarrow{CD}" /> (cùng hướng và cùng độ dài)</>} />
      </ul>
    </div>
  );
}

/* ---------- Lục giác đều: tìm vectơ bằng nhau ---------- */
const HX: Record<string, V> = (() => {
  const o: Record<string, V> = { O: [0, 0] };
  'ABCDEF'.split('').forEach((k, i) => { const t = (i * 60) * Math.PI / 180; o[k] = [3 * Math.cos(t), 3 * Math.sin(t)]; });
  return o;
})();
const TASKS: [string, string, string][] = [['O', 'A', 'bằng'], ['A', 'B', 'bằng'], ['O', 'B', 'ngược'], ['F', 'C', 'cùng phương']];
function Pt({ k, on, sel }: { k: string; on: () => void; sel: boolean }) {
  const s = useSc(); const p = HX[k];
  const off = k === 'O' ? [14, 18] : [Math.cos(Math.atan2(p[1], p[0])) * 22, -Math.sin(Math.atan2(p[1], p[0])) * 22 + 5];
  return <g className={'hx-p' + (sel ? ' on' : '')} onClick={on} role="button" tabIndex={0} onKeyDown={e => e.key === 'Enter' && on()}>
    <circle cx={s.X(p[0])} cy={s.Y(p[1])} r={20} className="dg-hit" /><circle cx={s.X(p[0])} cy={s.Y(p[1])} r={7} />
    <text x={s.X(p[0]) + off[0]} y={s.Y(p[1]) + off[1]} textAnchor="middle">{k}</text></g>;
}
export function Hexa() {
  const [ti, setTi] = useState(0), [pick, setPick] = useState<string | null>(null);
  const [found, setFound] = useState<string[]>([]), [msg, setMsg] = useState('');
  const [a0, b0, kind] = TASKS[ti], g = sub(HX[b0], HX[a0]);
  const ok = (u: V) => { const r = rel(u, g); return kind === 'bằng' ? r.equal : kind === 'ngược' ? r.para && !r.same && r.eqLen : r.para; };
  const all: string[] = [];
  Object.keys(HX).forEach(p => Object.keys(HX).forEach(q => { if (p !== q && ok(sub(HX[q], HX[p])) && !(p === a0 && q === b0)) all.push(p + q); }));
  const click = (k: string) => {
    if (!pick) { setPick(k); setMsg(''); return; }
    if (pick === k) { setPick(null); return; }
    const name = pick + k; setPick(null);
    if (name === a0 + b0) { setMsg('Đó là chính vectơ đề cho, tìm vectơ khác.'); return; }
    if (all.includes(name)) { if (!found.includes(name)) setFound([...found, name]); setMsg('Đúng.'); }
    else setMsg(`Vectơ ${name} không thỏa.`);
  };
  const next = (i: number) => { setTi(i); setFound([]); setPick(null); setMsg(''); };
  const ask = kind === 'bằng' ? 'bằng' : kind === 'ngược' ? 'đối của' : 'cùng phương với';
  return (
    <div className="fig nw">
      <div className="fig-btns">{TASKS.map((t, i) => <Toggle key={i} on={ti === i} set={() => next(i)}><M t={`\\overrightarrow{${t[0]}${t[1]}}`} /></Toggle>)}</div>
      <p style={{ margin: 0 }}>Lục giác đều <M t="ABCDEF" /> tâm <M t="O" />. Bấm điểm đầu rồi điểm cuối để chọn vectơ {ask} <M t={`\\overrightarrow{${a0}${b0}}`} /> (dùng các đỉnh và tâm).</p>
      <Plane v={{ x0: -4.6, x1: 4.6, y0: -3.6, y1: 3.6 }} H={300} bare>
        <Path pts={'ABCDEF'.split('').map(k => HX[k])} cls="hx" close />
        <Arrow a={HX[a0]} b={HX[b0]} cls="v1" />
        {found.map(n => <Arrow key={n} a={HX[n[0]]} b={HX[n[1]]} cls="v3" />)}
        {Object.keys(HX).map(k => <Pt key={k} k={k} sel={pick === k} on={() => click(k)} />)}
      </Plane>
      <p className="fig-eq"><span>Đã tìm {found.length}/{all.length}: {found.map(n => <M key={n} t={`\\overrightarrow{${n}}\\ `} />)}{msg && <b> {msg}</b>}</span></p>
      {found.length === all.length && <p className="ok" style={{ margin: 0 }}>Đủ rồi! Thử vectơ tiếp theo ở hàng nút trên.</p>}
    </div>
  );
}
