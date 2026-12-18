import { useState } from 'react';
import { Plane, Curve, Dot, VLine, Drag, Seg, type View } from '../../ui/Plane';
import { Slider, Toggle } from '../../ui/Slider';
import { M } from '../../ui/M';
import { knum, num, poly, snap, clamp } from '../../lib/fmt';

export const V0: View = { x0: -6, x1: 6, y0: -5, y1: 7 };
export const vtx = (a: number, b: number, c: number) => ({ h: -b / (2 * a), k: c - (b * b) / (4 * a) });
export const roots = (a: number, b: number, c: number): number[] => {
  const d = b * b - 4 * a * c;
  if (a === 0) return b === 0 ? [] : [-c / b];
  if (d < -1e-9) return [];
  if (Math.abs(d) < 1e-9) return [-b / (2 * a)];
  const s = Math.sqrt(d);
  return [(-b - s) / (2 * a), (-b + s) / (2 * a)].sort((x, y) => x - y);
};

type Opt = { a?: boolean; b?: boolean; c?: boolean; ghost?: boolean; trail?: boolean; marks?: boolean; init: [number, number, number] };

/** Phòng thực hành parabol: thanh trượt a, b, c và các lớp hiển thị. */
export function ParLab(o: Opt) {
  const [a, setA] = useState(o.init[0]);
  const [b, setB] = useState(o.init[1]);
  const [c, setC] = useState(o.init[2]);
  const [showV, setV] = useState(!!o.marks);
  const [showX, setX] = useState(!!o.marks);
  const f = (x: number) => a * x * x + b * x + c;
  const q = a !== 0;
  const { h, k } = q ? vtx(a, b, c) : { h: 0, k: 0 };
  const rs = roots(a, b, c);
  const reset = () => { setA(o.init[0]); setB(o.init[1]); setC(o.init[2]); };
  return (
    <div className="fig">
      <div className="fig-eq"><M t={poly(a, b, c)} />{!q && <span className="warn-chip">a = 0: không còn là hàm số bậc hai</span>}</div>
      <Plane v={V0} step={1} label={2} aria={'Đồ thị ' + poly(a, b, c)}>
        {o.ghost && <Curve f={x => x * x} cls="cv-ghost" />}
        {o.trail && q && <Curve f={x => -a * x * x + c} cls="cv-trail" />}
        {showV && q && <VLine x={h} label={'x = ' + num(h)} />}
        <Curve f={f} />
        {showX && rs.map((r, i) => <Dot key={i} x={r} y={0} cls="dt dt-x" label={num(r)} dy={20} anchor="middle" dx={0} />)}
        {showX && <Dot x={0} y={c} cls="dt dt-y" label={`(0; ${num(c)})`} />}
        {(showV || o.trail) && q && <Dot x={h} y={k} cls="dt dt-v" label={`I(${num(h)}; ${num(k)})`} />}
      </Plane>
      <div className="fig-ctl">
        {o.a && <Slider label={<M t="a" />} v={a} set={setA} min={-3} max={3} step={0.25} color="var(--accent)" />}
        {o.b && <Slider label={<M t="b" />} v={b} set={setB} min={-6} max={6} step={0.5} color="var(--brand)" />}
        {o.c && <Slider label={<M t="c" />} v={c} set={setC} min={-4} max={6} step={0.5} color="var(--ok)" />}
        <div className="fig-btns">
          {o.marks !== undefined && <><Toggle on={showV} set={setV}>Đỉnh và trục</Toggle><Toggle on={showX} set={setX}>Giao với các trục</Toggle></>}
          <button type="button" className="tg" onClick={reset}>Đặt lại</button>
        </div>
      </div>
    </div>
  );
}

/** Kéo đỉnh I, xem b và c được tính lại. */
export function VertexDrag() {
  const [a, setA] = useState(1);
  const [h, setH] = useState(1);
  const [k, setK] = useState(-2);
  const b = -2 * a * h, c = a * h * h + k, D = b * b - 4 * a * c;
  return (
    <div className="fig">
      <div className="fig-eq"><M t={poly(a, b, c)} /></div>
      <Plane v={V0} step={1} label={2}>
        <VLine x={h} label={'x = ' + num(h)} />
        <Curve f={x => a * x * x + b * x + c} />
        <Drag x={h} y={k} label={`I(${num(h)}; ${num(k)})`} on={(x, y) => { setH(clamp(snap(x, 0.5), -5, 5)); setK(clamp(snap(y, 0.5), -4.5, 6.5)); }} />
      </Plane>
      <div className="fig-ctl">
        <Slider label={<M t="a" />} v={a} set={v => setA(v === 0 ? (a > 0 ? -0.5 : 0.5) : v)} min={-3} max={3} step={0.5} />
        <div className="calc">
          <M t={`-\\dfrac{b}{2a} = -\\dfrac{${knum(b)}}{2\\cdot ${a < 0 ? '(' + knum(a) + ')' : knum(a)}} = ${knum(h)}`} />
          <M t={`\\Delta = b^2-4ac = ${knum(D)}`} />
          <M t={`-\\dfrac{\\Delta}{4a} = ${knum(-D / (4 * a))}`} />
        </div>
      </div>
    </div>
  );
}

/** Dấu của Δ và số giao điểm với trục Ox. */
export function DeltaLab() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-2);
  const [c, setC] = useState(-3);
  const A = a === 0 ? 0.25 : a;
  const D = b * b - 4 * A * c;
  const rs = roots(A, b, c);
  const st = D > 1e-9 ? ['pos', 'Δ > 0: cắt Ox tại 2 điểm'] : D < -1e-9 ? ['neg', 'Δ < 0: không cắt Ox'] : ['zero', 'Δ = 0: tiếp xúc Ox tại đỉnh'];
  const { h, k } = vtx(A, b, c);
  return (
    <div className="fig">
      <div className="fig-eq"><M t={poly(A, b, c)} /><span className={'d-chip ' + st[0]}>{st[1]}</span></div>
      <Plane v={V0} step={1} label={2}>
        <Curve f={x => A * x * x + b * x + c} />
        <Dot x={h} y={k} cls="dt dt-v" label="I" />
        {rs.map((r, i) => <Dot key={i} x={r} y={0} cls="dt dt-x" r={8} label={num(r)} dx={0} dy={24} anchor="middle" />)}
      </Plane>
      <div className="fig-ctl">
        <Slider label={<M t="a" />} v={A} set={v => setA(v === 0 ? 0.25 : v)} min={-3} max={3} step={0.25} />
        <Slider label={<M t="b" />} v={b} set={setB} min={-6} max={6} step={0.5} color="var(--brand)" />
        <Slider label={<M t="c" />} v={c} set={setC} min={-4} max={6} step={0.5} color="var(--ok)" />
        <div className="calc"><M t={`\\Delta = (${knum(b)})^2 - 4\\cdot ${A < 0 ? '(' + knum(A) + ')' : knum(A)}\\cdot ${c < 0 ? '(' + knum(c) + ')' : knum(c)} = ${knum(D)}`} /></div>
      </div>
    </div>
  );
}

/** Vẽ đồ thị theo từng bước. */
const EX = [
  { a: 1, b: -4, c: 3, extra: [] as [number, number][] },
  { a: -1, b: 2, c: 3, extra: [] as [number, number][] },
  { a: 1, b: 2, c: 3, extra: [[1, 6], [-3, 6]] as [number, number][] },
];
export function DrawSteps() {
  const [e, setE] = useState(0);
  const [s, setS] = useState(0);
  const { a, b, c, extra } = EX[e];
  const { h, k } = vtx(a, b, c);
  const rs = roots(a, b, c);
  const f = (x: number) => a * x * x + b * x + c;
  const steps: [string, string][] = [
    ['Đỉnh', `x_I = -\\dfrac{b}{2a} = ${knum(h)},\\quad y_I = f(${knum(h)}) = ${knum(k)}\\ \\Rightarrow\\ I(${knum(h)};\\,${knum(k)})`],
    ['Trục đối xứng', `x = ${knum(h)}`],
    ['Giao với Oy và điểm đối xứng', `(0;\\,${knum(c)})\\ \\text{và điểm đối xứng}\\ (${knum(2 * h)};\\,${knum(c)})`],
    rs.length ? ['Giao với Ox', `f(x)=0 \\Leftrightarrow x = ${rs.map(r => knum(r)).join(' \\text{ hoặc } x = ')}`] : ['Thêm điểm (vì Δ < 0, không cắt Ox)', extra.map(([x, y]) => `(${knum(x)};\\,${knum(y)})`).join(',\\ ')],
    ['Nối thành parabol', a > 0 ? '\\text{bề lõm hướng lên vì } a > 0' : '\\text{bề lõm hướng xuống vì } a < 0'],
  ];
  const V: View = { x0: -4, x1: 6, y0: -3, y1: 7 };
  return (
    <div className="draw">
      <div className="seg-tabs">{EX.map((x, i) => <button key={i} type="button" className={i === e ? 'on' : ''} onClick={() => { setE(i); setS(0); }}><M t={poly(x.a, x.b, x.c)} /></button>)}</div>
      <div className="step">
        <div className="step-txt">
          <ol className="draw-ol">
            {steps.map(([t, m], i) => (
              <li key={i} className={i < s ? 'done' : i === s ? 'on' : ''}>
                <button type="button" onClick={() => setS(i)}><b>{i + 1}</b>{t}</button>
                {i <= s && <div className="draw-m"><M t={m} /></div>}
              </li>
            ))}
          </ol>
          <div className="fig-btns"><button type="button" className="tg" disabled={s === 0} onClick={() => setS(s - 1)}>← Bước trước</button><button type="button" className="tg on" disabled={s === steps.length - 1} onClick={() => setS(s + 1)}>Bước tiếp →</button></div>
        </div>
        <div className="step-fig fig">
          <Plane v={V} step={1} label={1}>
            {s >= 1 && <VLine x={h} label={'x = ' + num(h)} />}
            {s >= 4 && <Curve f={f} cls="cv cv-draw" />}
            <Dot x={h} y={k} cls="dt dt-v" label={`I(${num(h)}; ${num(k)})`} />
            {s >= 2 && <><Dot x={0} y={c} cls="dt dt-y" label={`(0; ${num(c)})`} /><Dot x={2 * h} y={c} cls="dt dt-y" />{<Seg x1={0} y1={c} x2={2 * h} y2={c} cls="sg-dash" />}</>}
            {s >= 3 && rs.map((r, i) => <Dot key={i} x={r} y={0} cls="dt dt-x" label={num(r)} dx={0} dy={22} anchor="middle" />)}
            {s >= 3 && !rs.length && extra.map(([x, y], i) => <Dot key={i} x={x} y={y} cls="dt dt-y" />)}
          </Plane>
        </div>
      </div>
    </div>
  );
}

/** Bảng biến thiên đi cùng một điểm chạy trên đồ thị. */
export function BBTLab() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-2);
  const [c, setC] = useState(-1);
  const [x, setX] = useState(-0.6);
  const { h, k } = vtx(a, b, c);
  const f = (t: number) => a * t * t + b * t + c;
  const side = Math.abs(x - h) < 0.05 ? 0 : x < h ? -1 : 1;
  const up = side !== 0 && (side === -1 ? a < 0 : a > 0);
  const hk = knum(h), kk = knum(k);
  return (
    <div className="step">
      <div className="step-txt">
        <p>Kéo điểm <b>M</b> trên đồ thị (hoặc kéo thanh <M t="x_M" />) đi từ trái sang phải. Mũi tên tương ứng trong bảng sáng lên.</p>
        <svg className="bbt" viewBox="0 0 360 170" role="img" aria-label="Bảng biến thiên">
          <rect x="1" y="1" width="358" height="168" rx="10" className="bbt-bg" />
          <line x1="60" y1="1" x2="60" y2="169" /><line x1="1" y1="44" x2="359" y2="44" />
          <text x="30" y="28" textAnchor="middle" className="bbt-h">x</text><text x="30" y="112" textAnchor="middle" className="bbt-h">y</text>
          <text x="78" y="28">−∞</text><text x="210" y="28" textAnchor="middle">{num(h)}</text><text x="345" y="28" textAnchor="end">+∞</text>
          {a > 0 ? <>
            <text x="78" y="66">+∞</text><text x="345" y="66" textAnchor="end">+∞</text><text x="210" y="158" textAnchor="middle">{num(k)}</text>
            <line x1="98" y1="72" x2="190" y2="138" className={'bbt-ar' + (side === -1 ? ' on' : '')} markerEnd="url(#bbtA)" />
            <line x1="230" y1="138" x2="322" y2="72" className={'bbt-ar' + (side === 1 ? ' on' : '')} markerEnd="url(#bbtA)" />
          </> : <>
            <text x="78" y="158">−∞</text><text x="345" y="158" textAnchor="end">−∞</text><text x="210" y="66" textAnchor="middle">{num(k)}</text>
            <line x1="98" y1="140" x2="190" y2="74" className={'bbt-ar' + (side === -1 ? ' on' : '')} markerEnd="url(#bbtA)" />
            <line x1="230" y1="74" x2="322" y2="140" className={'bbt-ar' + (side === 1 ? ' on' : '')} markerEnd="url(#bbtA)" />
          </>}
          <defs><marker id="bbtA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="currentColor" /></marker></defs>
        </svg>
        <p className="live">{side === 0 ? <>M đang ở đỉnh: hàm số đạt {a > 0 ? 'giá trị nhỏ nhất' : 'giá trị lớn nhất'} <M t={`y = ${kk}`} /> tại <M t={`x = ${hk}`} />.</> : <>M đi sang phải thì đồ thị <b className={up ? 'up' : 'down'}>{up ? 'đi lên' : 'đi xuống'}</b>: hàm số {up ? 'đồng biến' : 'nghịch biến'} trên <M t={side === -1 ? `(-\\infty;\\,${hk})` : `(${hk};\\,+\\infty)`} />.</>}</p>
      </div>
      <div className="step-fig fig">
        <div className="fig-eq"><M t={poly(a, b, c)} /></div>
        <Plane v={V0} step={1} label={2}>
          <VLine x={h} />
          <Curve f={f} />
          <Dot x={h} y={k} cls="dt dt-v" label="I" />
          <Drag x={x} y={f(x)} label="M" on={t => setX(clamp(snap(t, 0.1), -5.8, 5.8))} />
        </Plane>
        <div className="fig-ctl">
          <Slider label={<M t="x_M" />} v={x} set={setX} min={-5.8} max={5.8} step={0.1} color="var(--grape)" />
          <div className="fig-btns">
            <Toggle on={a > 0} set={() => setA(1)}>a &gt; 0</Toggle><Toggle on={a < 0} set={() => setA(-1)}>a &lt; 0</Toggle>
          </div>
          <Slider label={<M t="b" />} v={b} set={setB} min={-6} max={6} step={0.5} color="var(--brand)" />
          <Slider label={<M t="c" />} v={c} set={setC} min={-4} max={6} step={0.5} color="var(--ok)" />
        </div>
      </div>
    </div>
  );
}
