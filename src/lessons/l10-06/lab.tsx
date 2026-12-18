import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Toggle } from '../../ui/Slider';
import { Plane, Drag, Seg, Tag, useSc } from '../../ui/Plane';
import { num } from '../../lib/fmt';

export type P = [number, number];
const d = (p: P, q: P) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const ang = (o: P, p: P, q: P) => { const u = [p[0] - o[0], p[1] - o[1]], v = [q[0] - o[0], q[1] - o[1]]; return Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]))))) * 180 / Math.PI; };
const f2 = (v: number) => num(Math.round(v * 100) / 100);
/** Tâm và bán kính đường tròn ngoại tiếp. */
export function circ(A: P, B: P, C: P): [P, number] {
  const D = 2 * (A[0] * (B[1] - C[1]) + B[0] * (C[1] - A[1]) + C[0] * (A[1] - B[1]));
  const sq = (p: P) => p[0] * p[0] + p[1] * p[1];
  const ux = (sq(A) * (B[1] - C[1]) + sq(B) * (C[1] - A[1]) + sq(C) * (A[1] - B[1])) / D;
  const uy = (sq(A) * (C[0] - B[0]) + sq(B) * (A[0] - C[0]) + sq(C) * (B[0] - A[0])) / D;
  return [[ux, uy], Math.hypot(A[0] - ux, A[1] - uy)];
}
function Circle({ c, r, cls = 'cc' }: { c: P; r: number; cls?: string }) {
  const s = useSc();
  return <circle cx={s.X(c[0])} cy={s.Y(c[1])} r={Math.abs(s.X(r) - s.X(0))} className={cls} />;
}
function Tri({ A, B, C }: { A: P; B: P; C: P }) {
  const s = useSc();
  return <path d={[A, B, C].map((p, i) => (i ? 'L' : 'M') + s.X(p[0]) + ' ' + s.Y(p[1])).join('') + 'Z'} className="tri" />;
}
function Pond() { const s = useSc(); return <ellipse cx={s.X(0.25)} cy={s.Y(2)} rx={Math.abs(s.X(2.6) - s.X(0))} ry={Math.abs(s.Y(1.1) - s.Y(0))} className="lake" />; }
const mid = (p: P, q: P): P => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
const snap = (v: number) => Math.round(v * 2) / 2;
export function useTri(init: [P, P, P]) {
  const [A, setA] = useState<P>(init[0]), [B, setB] = useState<P>(init[1]), [C, setC] = useState<P>(init[2]);
  const a = d(B, C), b = d(A, C), c = d(A, B);
  const Aa = ang(A, B, C), Ba = ang(B, A, C), Ca = 180 - Aa - Ba;
  return { A, B, C, setA, setB, setC, a, b, c, Aa, Ba, Ca };
}

/* ---------- Khởi động: đo khoảng cách qua hồ ---------- */
export function Lake() {
  const [C, setC] = useState<P>([0, -2.5]);
  const A: P = [-3, 2], B: P = [3.5, 1.5];
  const b = d(C, A), a = d(C, B), g = ang(C, A, B);
  const AB = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(g * Math.PI / 180));
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Hai cây A, B ở hai bờ hồ, không đo thẳng được. Bạn đứng ở C (kéo được), đo được hai đoạn CA, CB và góc C. Từ ba số đó tính được AB không?</p>
      <Plane v={{ x0: -5.5, x1: 5.5, y0: -4.5, y1: 4 }} H={330} bare>
        <Pond />
        <Seg x1={C[0]} y1={C[1]} x2={A[0]} y2={A[1]} cls="sg-r" />
        <Seg x1={C[0]} y1={C[1]} x2={B[0]} y2={B[1]} cls="sg-r" />
        <Seg x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} cls="sg-d" />
        <Tag x={A[0] - 0.3} y={A[1] + 0.3} anchor="end">A</Tag><Tag x={B[0] + 0.3} y={B[1] + 0.3}>B</Tag>
        <Drag x={C[0]} y={C[1]} on={(x, y) => setC([Math.max(-5, Math.min(5, snap(x))), Math.max(-4, Math.min(0.5, snap(y)))])} label="C" />
      </Plane>
      <p className="fig-eq"><span>Đo được: <M t={`CA = ${f2(b)},\\ CB = ${f2(a)},\\ \\widehat{C} = ${f2(g)}^\\circ`} /> (đơn vị 10 m).<Sol> Tính ra <M t={`AB \\approx ${f2(AB)}`} />.</Sol></span></p>
      <Unsol><p className="muted" style={{ margin: 0 }}>Chỉ với ba con số này, làm cách nào tính được AB mà không cần bơi qua hồ?</p></Unsol>
      <Sol><p className="muted" style={{ margin: 0 }}>Theo định lí côsin, <M t="AB^2 = CA^2 + CB^2 - 2\cdot CA\cdot CB\cos C" />. Kéo C đi đâu, kết quả tính được vẫn là cùng một AB.</p></Sol>
    </div>
  );
}

/* ---------- Tam giác kéo được: định lí côsin, sin ---------- */
export function TriLab() {
  const t = useTri([[-3, -2], [3.5, -2], [0.5, 3]]);
  const [show, setShow] = useState<'cos' | 'sin'>('cos');
  const [O, R] = circ(t.A, t.B, t.C);
  const lab = (p: P, q: P, s: string) => { const m = mid(p, q); return <Tag x={m[0]} y={m[1] + 0.25} cls="br" anchor="middle">{s}</Tag>; };
  const cosA = Math.cos(t.Aa * Math.PI / 180);
  const on = (set: (p: P) => void) => (x: number, y: number) => set([Math.max(-5.5, Math.min(5.5, snap(x))), Math.max(-3.5, Math.min(4.2, snap(y)))]);
  return (
    <div className="fig nw">
      <div className="fig-btns"><Toggle on={show === 'cos'} set={() => setShow('cos')}>Định lí côsin</Toggle><Toggle on={show === 'sin'} set={() => setShow('sin')}>Định lí sin</Toggle></div>
      <Plane v={{ x0: -6, x1: 6, y0: -4, y1: 4.6 }} H={360} bare>
        {show === 'sin' && isFinite(R) && R < 40 && <><Circle c={O} r={R} /><Seg x1={O[0]} y1={O[1]} x2={t.A[0]} y2={t.A[1]} cls="sg-d" /><Tag x={O[0]} y={O[1] - 0.3} anchor="middle">O</Tag></>}
        <Tri A={t.A} B={t.B} C={t.C} />
        {lab(t.B, t.C, 'a')}{lab(t.A, t.C, 'b')}{lab(t.A, t.B, 'c')}
        <Drag x={t.A[0]} y={t.A[1]} on={on(t.setA)} label="A" dx={-16} />
        <Drag x={t.B[0]} y={t.B[1]} on={on(t.setB)} label="B" />
        <Drag x={t.C[0]} y={t.C[1]} on={on(t.setC)} label="C" />
      </Plane>
      <div className="vt-w"><table className="vt"><tbody>
        <tr><th>a</th><th>b</th><th>c</th><th>A</th><th>B</th><th>C</th></tr>
        <tr><td>{f2(t.a)}</td><td>{f2(t.b)}</td><td>{f2(t.c)}</td><td>{f2(t.Aa)}°</td><td>{f2(t.Ba)}°</td><td>{f2(t.Ca)}°</td></tr>
      </tbody></table></div>
      {show === 'cos' ? <>
        <p className="fig-eq"><M t={`a^2 = ${f2(t.a * t.a)}`} /></p>
        <p className="fig-eq"><M t={`b^2 + c^2 - 2bc\\cos A = ${f2(t.b * t.b)} + ${f2(t.c * t.c)} - 2\\cdot ${f2(t.b)}\\cdot ${f2(t.c)}\\cdot (${f2(cosA)}) = ${f2(t.b * t.b + t.c * t.c - 2 * t.b * t.c * cosA)}`} /></p>
        <p className="muted" style={{ margin: 0 }}>Kéo A sao cho góc A vuông: số hạng <M t="2bc\cos A" /> biến mất, còn lại định lí Pythagore. Góc A tù thì <M t="\cos A < 0" />, nên <M t="a^2 > b^2 + c^2" />.</p>
      </> : <>
        <p className="fig-eq"><M t={`\\frac{a}{\\sin A} = ${f2(t.a / Math.sin(t.Aa * Math.PI / 180))},\\quad \\frac{b}{\\sin B} = ${f2(t.b / Math.sin(t.Ba * Math.PI / 180))},\\quad \\frac{c}{\\sin C} = ${f2(t.c / Math.sin(t.Ca * Math.PI / 180))},\\quad 2R = ${f2(2 * R)}`} /></p>
        <p className="muted" style={{ margin: 0 }}>Bốn số luôn bằng nhau, dù bạn kéo tam giác thế nào. <M t="R" /> là bán kính đường tròn ngoại tiếp (vẽ trên hình).</p>
      </>}
    </div>
  );
}

/* ---------- Diện tích: bốn công thức cho cùng một số ---------- */
export function AreaLab() {
  const t = useTri([[-3.5, -2.5], [3, -2.5], [1, 2.5]]);
  const [, R] = circ(t.A, t.B, t.C);
  const p = (t.a + t.b + t.c) / 2;
  const S1 = 0.5 * t.a * t.b * Math.sin(t.Ca * Math.PI / 180);
  const S2 = Math.sqrt(Math.max(0, p * (p - t.a) * (p - t.b) * (p - t.c)));
  const S3 = t.a * t.b * t.c / (4 * R);
  const r = S2 / p;
  const on = (set: (p: P) => void) => (x: number, y: number) => set([Math.max(-5.5, Math.min(5.5, snap(x))), Math.max(-3.5, Math.min(4.2, snap(y)))]);
  const I: P = [(t.a * t.A[0] + t.b * t.B[0] + t.c * t.C[0]) / (2 * p), (t.a * t.A[1] + t.b * t.B[1] + t.c * t.C[1]) / (2 * p)];
  return (
    <div className="fig nw">
      <Plane v={{ x0: -6, x1: 6, y0: -4, y1: 4.6 }} H={340} bare>
        <Tri A={t.A} B={t.B} C={t.C} />
        {r > 0.05 && <Circle c={I} r={r} cls="cc in" />}
        <Drag x={t.A[0]} y={t.A[1]} on={on(t.setA)} label="A" dx={-16} />
        <Drag x={t.B[0]} y={t.B[1]} on={on(t.setB)} label="B" />
        <Drag x={t.C[0]} y={t.C[1]} on={on(t.setC)} label="C" />
      </Plane>
      <ul className="chk">
        <li><M t={`S = \\tfrac12 ab\\sin C = ${f2(S1)}`} /></li>
        <li><M t={`S = \\sqrt{p(p - a)(p - b)(p - c)} = ${f2(S2)}`} /> (Heron, <M t={`p = ${f2(p)}`} />)</li>
        <li><M t={`S = \\dfrac{abc}{4R} = ${f2(S3)}`} /></li>
        <li><M t={`S = pr = ${f2(p)}\\cdot ${f2(r)} = ${f2(p * r)}`} /> (<M t="r" /> là bán kính đường tròn nội tiếp)</li>
      </ul>
    </div>
  );
}
