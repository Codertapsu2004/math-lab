import { useState } from 'react';
import { Plane, Curve, Dot, Drag, Seg, Tag, useSc, type View } from '../../ui/Plane';
import { Slider } from '../../ui/Slider';
import { M } from '../../ui/M';
import { Ask } from '../../ui/Ask';
import { knum, num, poly, clamp, snap } from '../../lib/fmt';
import { roots } from '../l10-16/lab';

export type Tri = [number, number, number];
export const val = ([a, b, c]: Tri, x: number) => a * x * x + b * x + c;
const sq = (t: Tri) => (x: number) => { const v = val(t, x); return v >= 0 ? Math.sqrt(v) : NaN; };
const eqz = (v: number) => Math.abs(v) < 1e-9;

/** Vùng y < 0 tô nhạt: nơi vế phải âm thì căn không thể bằng nó. */
export function NegZone() {
  const s = useSc();
  const y0 = clamp(s.Y(0), 0, s.H);
  return <rect x={0} y={y0} width={s.W} height={s.H - y0} className="neg-zone" />;
}

/* ---------- Khởi động: điểm cách đều hai nhà ---------- */
export function TwoHouses() {
  const [x, setX] = useState(3);
  const MA = Math.sqrt(x * x + 9), MB = Math.sqrt((x - 4) ** 2 + 1);
  const V: View = { x0: -2, x1: 7, y0: -1.5, y1: 5 };
  const eq = Math.abs(MA - MB) < 1e-9;
  return (
    <div className="step">
      <div className="step-txt">
        <p>Hai nhà ở vị trí <M t="A(0;\,3)" /> và <M t="B(4;\,1)" />, con đường chạy dọc trục Ox (đơn vị: trăm mét). Cần đặt trạm sạc xe điện <M t="M(x;\,0)" /> trên đường sao cho <M t="MA = MB" />.</p>
        <p>Kéo điểm <b>M</b> dọc con đường.</p>
        <div className="calc"><M t={`MA = \\sqrt{x^2 + 9} = ${knum(MA)}`} /><M t={`MB = \\sqrt{(x - 4)^2 + 1} = ${knum(MB)}`} /></div>
        <div className={'verdict ' + (eq ? 'ok' : '')}>{eq ? 'MA = MB: M cách đều hai nhà.' : MA > MB ? 'M đang gần nhà B hơn.' : 'M đang gần nhà A hơn.'}</div>
        <Ask q={<>Hoành độ của M là bao nhiêu?</>} ans={1} tol={0.01}
          after={<p className="fb">Điều kiện <M t="MA = MB" /> là phương trình <M t="\sqrt{x^2 + 9} = \sqrt{x^2 - 8x + 17}" />. Bình phương hai vế: <M t="x^2 + 9 = x^2 - 8x + 17 \Leftrightarrow x = 1" />. Phương trình có ẩn nằm dưới dấu căn như thế này là chủ đề của bài.</p>} />
      </div>
      <div className="step-fig fig">
        <Plane v={V} step={1} label={1} aria="Hai nhà và trạm sạc">
          <Seg x1={0} y1={3} x2={x} y2={0} cls={eq ? 'sg-ok' : 'sg-2'} />
          <Seg x1={4} y1={1} x2={x} y2={0} cls={eq ? 'sg-ok' : 'sg-bad'} />
          <Dot x={0} y={3} cls="dt dt-x" label="A" r={8} /><Dot x={4} y={1} cls="dt dt-x" label="B" r={8} />
          <Tag x={x / 2 - 0.25} y={1.5 + 0.35} cls="br" anchor="end">{num(MA)}</Tag>
          <Tag x={(x + 4) / 2 + 0.3} y={0.5 - 0.35} cls="bad">{num(MB)}</Tag>
          <Drag x={x} y={0} label="M" dy={30} on={v => setX(clamp(snap(v, 0.25), -1.5, 6.5))} />
        </Plane>
        <div className="fig-ctl"><Slider label={<M t="x" />} v={x} set={setX} min={-1.5} max={6.5} step={0.25} /></div>
      </div>
    </div>
  );
}

/* ---------- Dạng 1: √f = √g ---------- */
type E1 = { f: Tri; g: Tri; v: View };
const E1S: E1[] = [
  { f: [2, -4, -2], g: [1, -1, -2], v: { x0: -3, x1: 5, y0: -5, y1: 9 } },
  { f: [2, -1, -1], g: [1, 2, -3], v: { x0: -4, x1: 4, y0: -5, y1: 9 } },
  { f: [-1, 1, -1], g: [0, 1, -2], v: { x0: -3, x1: 4, y0: -6, y1: 4 } },
];
export function SquareLab() {
  const [k, setK] = useState(0);
  const { f, g, v } = E1S[k];
  const d: Tri = [f[0] - g[0], f[1] - g[1], f[2] - g[2]];
  const cs = roots(...d);
  return (
    <div className="fig">
      <div className="seg-tabs">{E1S.map((e, i) => <button key={i} type="button" className={i === k ? 'on' : ''} onClick={() => setK(i)}><M t={`\\sqrt{${poly(...e.f, '')}} = \\sqrt{${poly(...e.g, '')}}`} /></button>)}</div>
      <Plane v={v} step={1} label={2} H={480}>
        <NegZone />
        <Curve f={x => val(f, x)} />
        <Curve f={x => val(g, x)} cls="cv-2" />
        {cs.map((x, i) => { const y = val(f, x), ok = y >= -1e-9; return <Dot key={i} x={x} y={y} r={8} cls={'dt ' + (ok ? 'dt-ok' : 'dt-bad')} label={`x = ${num(x)}`} dy={ok ? -12 : 26} />; })}
      </Plane>
      <div className="fig-ctl">
        <p className="live"><span className="key-o">Đường cam</span> <M t={`y = ${poly(...f, '')}`} />, <span className="key-b">đường xanh</span> <M t={`y = ${poly(...g, '')}`} />. Giao điểm của hai parabol là nghiệm của phương trình sau khi bình phương.</p>
        <ul className="cand">{cs.map((x, i) => { const y = val(f, x), ok = y >= -1e-9; return <li key={i} className={ok ? 'ok' : 'no'}><span><M t={`x = ${knum(x)}:\\ ${poly(...f, '')} = ${knum(y)}`} /></span><b className={ok ? 'up' : 'down'}>{ok ? 'Nhận' : 'Loại vì biểu thức dưới căn âm'}</b></li>; })}
          {!cs.length && <li>Hai parabol không cắt nhau: phương trình vô nghiệm.</li>}</ul>
      </div>
    </div>
  );
}

/* ---------- Dạng 2: √f = dx + e ---------- */
const RS: { t: Tri; v: View }[] = [
  { t: [2, -4, -7], v: { x0: -5, x1: 6, y0: -6, y1: 7 } },
  { t: [-1, 2, 8], v: { x0: -4, x1: 6, y0: -5, y1: 5 } },
];
export function solve2(R: Tri, d: number, e: number) {
  const q: Tri = [R[0] - d * d, R[1] - 2 * d * e, R[2] - e * e];
  if (eqz(q[0]) && eqz(q[1])) return { q, xs: [] as number[], all: eqz(q[2]) };
  return { q, xs: roots(...q), all: false };
}
export function LineRootLab({ r = 0, d0 = 1, e0 = -1 }: { r?: number; d0?: number; e0?: number }) {
  const [k, setK] = useState(r);
  const [d, setD] = useState(d0);
  const [e, setE] = useState(e0);
  const { t: R, v } = RS[k];
  const L = (x: number) => d * x + e;
  const { q, xs } = solve2(R, d, e);
  const ok = xs.filter(x => L(x) >= -1e-9).length;
  const line = (d === 0 ? '' : (d === 1 ? '' : d === -1 ? '-' : knum(d)) + 'x') + (e === 0 ? (d === 0 ? '0' : '') : (e > 0 && d !== 0 ? ' + ' : e < 0 ? ' - ' : '') + knum(Math.abs(e)));
  return (
    <div className="fig">
      <div className="seg-tabs">{RS.map((x, i) => <button key={i} type="button" className={i === k ? 'on' : ''} onClick={() => setK(i)}><M t={`\\sqrt{${poly(...x.t, '')}}`} /></button>)}</div>
      <div className="fig-eq"><M t={`\\sqrt{${poly(...R, '')}} = ${line}`} /></div>
      <Plane v={v} step={1} label={2}>
        <NegZone />
        <Curve f={sq(R)} n={600} />
        <Curve f={x => -sq(R)(x)} n={600} cls="cv-ghost" />
        <Curve f={L} cls="cv-2" />
        {xs.map((x, i) => <Dot key={i} x={x} y={L(x)} r={8} cls={'dt ' + (L(x) >= -1e-9 ? 'dt-ok' : 'dt-bad')} label={`x = ${num(x)}`} />)}
        <Drag x={0} y={e} label="kéo" on={(_, y) => setE(clamp(snap(y, 0.5), -6, 6))} />
      </Plane>
      <div className="fig-ctl">
        <Slider label={<M t="d" />} v={d} set={setD} min={-3} max={3} step={0.5} color="var(--brand)" />
        <Slider label={<M t="e" />} v={e} set={setE} min={-6} max={6} step={0.5} color="var(--brand)" />
        <div className="calc"><span>Bình phương hai vế:</span><M t={`${poly(...R, '')} = (${line})^2 \\Leftrightarrow ${poly(...q, '')} = 0`} /></div>
        <ul className="cand">{xs.map((x, i) => { const g = L(x) >= -1e-9; return <li key={i} className={g ? 'ok' : 'no'}><span><M t={`x = ${knum(x)}:\\ \\text{vế phải} = ${knum(L(x))}`} /></span><b className={g ? 'up' : 'down'}>{g ? 'Nhận' : 'Loại vì vế phải âm'}</b></li>; })}
          {!xs.length && <li>Phương trình sau khi bình phương vô nghiệm.</li>}</ul>
        <p className="muted">Phương trình ban đầu có <b>{ok}</b> nghiệm. Đường nét đứt là nhánh <M t="y = -\sqrt{\ldots}" />: giao điểm nằm ở đó là nghiệm "lạ" do bình phương sinh ra.</p>
      </div>
    </div>
  );
}

/* ---------- Ứng dụng: kéo dây điện ra đảo ---------- */
export function Cable() {
  const [x, setX] = useState(1);
  const CI = Math.sqrt((6 - x) ** 2 + 9), tot = x + CI;
  const V: View = { x0: -0.8, x1: 7.6, y0: -1.2, y1: 4.2 };
  return (
    <div className="step">
      <div className="step-txt">
        <p>Nhà máy điện ở <M t="A" /> trên bờ biển (trục Ox). Hòn đảo <M t="I" /> cách bờ 3 km, hình chiếu của nó trên bờ cách <M t="A" /> 6 km. Dây đi dọc bờ từ <M t="A" /> đến <M t="C" />, rồi đi ngầm dưới biển từ <M t="C" /> ra đảo. Có đúng 8 km dây.</p>
        <p>Gọi <M t="AC = x" /> (km). Khi đó <M t="CI = \sqrt{(6 - x)^2 + 9}" /> và ta cần</p>
        <p className="center"><M t="x + \sqrt{(6 - x)^2 + 9} = 8 \Leftrightarrow \sqrt{x^2 - 12x + 45} = 8 - x." /></p>
        <div className={'verdict ' + (Math.abs(tot - 8) < 0.005 ? 'ok' : tot > 8 ? 'no' : '')}>Tổng chiều dài dây: <b className="num">{num(tot)} km</b>{Math.abs(tot - 8) < 0.005 ? ', vừa đủ 8 km.' : tot > 8 ? ', thiếu dây.' : ', còn thừa dây.'}</div>
        <Ask q={<>Điểm <M t="C" /> phải cách <M t="A" /> bao nhiêu km (viết dạng số thập phân)?</>} ans={4.75} tol={0.01} unit="km"
          after={<p className="fb">Điều kiện <M t="8 - x \ge 0" />. Bình phương: <M t="x^2 - 12x + 45 = 64 - 16x + x^2 \Leftrightarrow 4x = 19 \Leftrightarrow x = 4{,}75" />, thỏa điều kiện.</p>} />
      </div>
      <div className="step-fig fig">
        <Plane v={V} step={0.5} label={1} aria="Dây điện từ bờ ra đảo">
          <WaterLand />
          <Seg x1={0} y1={0} x2={x} y2={0} cls="sg-ok" />
          <Seg x1={x} y1={0} x2={6} y2={3} cls="sg-2" />
          <Seg x1={6} y1={0} x2={6} y2={3} cls="sg-dash" />
          <Tag x={x / 2} y={-0.45} anchor="middle" cls="ok">{num(x)} km</Tag>
          <Tag x={(x + 6) / 2 - 0.2} y={1.75} anchor="end" cls="br">{num(CI)} km</Tag>
          <Tag x={6.15} y={1.5}>3 km</Tag>
          <Dot x={0} y={0} cls="dt dt-x" label="A" r={8} dy={26} />
          <Dot x={6} y={3} cls="dt dt-v" label="I" r={9} />
          <Drag x={x} y={0} label="C" dy={30} on={v => setX(clamp(snap(v, 0.05), 0, 6))} />
        </Plane>
        <div className="fig-ctl"><Slider label="AC = x" v={x} set={setX} min={0} max={6} step={0.05} /></div>
      </div>
    </div>
  );
}
function WaterLand() {
  const s = useSc();
  const y = s.Y(0);
  return <><rect x={0} y={0} width={s.W} height={y} className="sea" /><rect x={0} y={y} width={s.W} height={s.H - y} className="ground" /></>;
}
