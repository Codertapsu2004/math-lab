import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M, MB } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Plane, Drag, Dot, Seg } from '../../ui/Plane';
import { Arrow, LineL, type V } from '../../ui/Vec';
import { byNormal, eqTex, paramTex, P, gcd } from '../../ui/Line';
import { num } from '../../lib/fmt';

const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, Math.round(v)));
export function fracTex(p: number, q: number) {
  if (q === 0) return '\\text{không xác định}';
  const g = gcd(p, q) || 1; let a = p / g, b = q / g; if (b < 0) { a = -a; b = -b; }
  return b === 1 ? `${a}` : `${a < 0 ? '-' : ''}\\tfrac{${Math.abs(a)}}{${b}}`;
}

/* ---------- Khởi động: con tàu đi thẳng ---------- */
export function Ship() {
  const [t, setT] = useState(1);
  const M0: V = [-4, -2], u: V = [3, 2], Mt: V = [M0[0] + t * u[0], M0[1] + t * u[1]];
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Một con tàu rời cảng <M t="A(-4;\,-2)" />, mỗi giờ đi được vectơ <M t="\vec u = (3;\,2)" /> (đơn vị: chục km). Sau <M t="t" /> giờ tàu ở đâu?</p>
      <Slider label={<M t="t" />} v={t} min={0} max={3} step={0.25} set={setT} />
      <Plane v={{ x0: -6, x1: 7, y0: -4, y1: 5 }} H={340}>
        <Sol><LineL l={byNormal(M0[0], M0[1], -u[1], u[0])} cls="ln lg" /></Sol>
        <Arrow a={M0} b={[M0[0] + u[0], M0[1] + u[1]]} cls="v1" label="u" lx={0.3} ly={-0.5} />
        <Dot x={M0[0]} y={M0[1]} label="A" dx={-22} dy={-8} />
        <Dot x={Mt[0]} y={Mt[1]} cls="dt dt-v" r={9} label={`M(${num(Mt[0])}; ${num(Mt[1])})`} dx={12} dy={-14} />
      </Plane>
      <Unsol><p className="fig-eq"><span>Ghi lại vị trí của tàu khi <M t="t = 0" />, <M t="t = 1" />, <M t="t = 2" />. Có một công thức chung cho tọa độ của tàu ở mọi thời điểm <M t="t" /> không? Các vị trí ấy nằm trên đường nào?</span></p></Unsol>
      <Sol><p className="fig-eq ok"><M t={`\\overrightarrow{AM} = t\\,\\vec u \\iff \\begin{cases} x = -4 + 3t = ${num(Mt[0]).replace(',', '{,}').replace('−', '-')} \\\\ y = -2 + 2t = ${num(Mt[1]).replace(',', '{,}').replace('−', '-')} \\end{cases}`} /></p>
      <p className="muted" style={{ margin: 0 }}>Mỗi giá trị của <M t="t" /> cho một vị trí. Khi <M t="t" /> chạy khắp <M t="\mathbb R" />, điểm <M t="M" /> vạch ra cả đường thẳng (nét đứt). Đó là <b>phương trình tham số</b> của đường thẳng.</p></Sol>
    </div>
  );
}

/* ---------- Viết phương trình đường thẳng theo ba cách cho dữ kiện ---------- */
type Mode = 'two' | 'u' | 'n';
export function LineLab() {
  const [mode, setMode] = useState<Mode>('two');
  const [A, setA] = useState<V>([-3, -1]), [B, setB] = useState<V>([2, 2]);
  const d: V = [B[0] - A[0], B[1] - A[1]];
  const zero = d[0] === 0 && d[1] === 0;
  const u: V = mode === 'n' ? [-d[1], d[0]] : d, n: V = mode === 'n' ? d : [-d[1], d[0]];
  const l = byNormal(A[0], A[1], n[0], n[1]);
  const on = (set: (p: V) => void) => (x: number, y: number) => set([cl(x, -6, 6), cl(y, -4, 4)]);
  const lb = mode === 'two' ? 'B' : mode === 'u' ? 'ngọn u' : 'ngọn n';
  return (
    <div className="fig nw">
      <div className="fig-btns">
        <Toggle on={mode === 'two'} set={() => setMode('two')}>Qua hai điểm</Toggle>
        <Toggle on={mode === 'u'} set={() => setMode('u')}>Qua một điểm, biết vectơ chỉ phương</Toggle>
        <Toggle on={mode === 'n'} set={() => setMode('n')}>Qua một điểm, biết vectơ pháp tuyến</Toggle>
      </div>
      <Plane v={{ x0: -6.5, x1: 6.5, y0: -4.5, y1: 4.5 }} H={330}>
        {!zero && <LineL l={l} />}
        {!zero && <><Arrow a={A} b={[A[0] + u[0], A[1] + u[1]]} cls="v1" label="u" ly={0.45} lx={-0.3} /><Arrow a={A} b={[A[0] + n[0], A[1] + n[1]]} cls="v2" label="n" lx={0.4} ly={0.2} /></>}
        {mode === 'two' && <Seg x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} cls="sg-2" />}
        <Drag x={A[0]} y={A[1]} on={on(setA)} label={mode === 'two' ? 'A' : 'M₀'} />
        <Drag x={B[0]} y={B[1]} on={on(setB)} label={lb} />
      </Plane>
      {zero ? <p className="no" style={{ margin: 0 }}>Hai điểm đang trùng nhau, chưa xác định được đường thẳng. Kéo chúng ra xa nhau.</p> : <>
        <p className="fig-eq"><M t={`${mode === 'two' ? 'A' : 'M_0'}${P(A[0], A[1])},\\quad \\vec u = ${P(u[0], u[1])},\\quad \\vec n = ${P(n[0], n[1])}`} /></p>
        <div className="fig-eq"><span>Tham số:</span><MB t={paramTex(A[0], A[1], u[0], u[1])} /></div>
        <p className="fig-eq"><span>Tổng quát:</span><M t={`${n[0]}(x ${A[0] < 0 ? '+' : '-'} ${Math.abs(A[0])}) + ${n[1] < 0 ? `(${n[1]})` : n[1]}(y ${A[1] < 0 ? '+' : '-'} ${Math.abs(A[1])}) = 0 \\iff ${eqTex(l)}`} /></p>
        <p className="fig-eq"><span>Hệ số góc:</span><M t={u[0] === 0 ? '\\text{đường thẳng đứng, không có hệ số góc}' : `k = \\frac{u_2}{u_1} = ${fracTex(u[1], u[0])}`} /></p>
      </>}
      <p className="muted" style={{ margin: 0 }}>Vectơ <M t="\vec u" /> (xanh) nằm dọc theo đường thẳng, vectơ <M t="\vec n" /> (hồng) vuông góc với nó. Biết một trong hai là suy ra cái còn lại: <M t="\vec n = (a;\,b) \Rightarrow \vec u = (-b;\,a)" />.</p>
    </div>
  );
}
