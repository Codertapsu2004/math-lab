import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Plane, Drag, Seg, Dot } from '../../ui/Plane';
import { Arrow, dot, len, angle, mul, type V } from '../../ui/Vec';
import { num } from '../../lib/fmt';

const n = (v: number) => num(Math.round(v * 100) / 100);
const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const R = Math.PI / 180;

/* ---------- Khởi động: kéo thùng hàng ---------- */
export function Work() {
  const [a, setA] = useState(30), F = 50, d = 4;
  const W = F * d * Math.cos(a * R);
  const f: V = [2.6 * Math.cos(a * R), 2.6 * Math.sin(a * R)], O: V = [-1, -1.2];
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Kéo thùng hàng đi 4 m bằng lực 50 N theo góc <M t="\alpha" /> so với mặt sàn. Công của lực (năng lượng truyền cho thùng) phụ thuộc góc thế nào?</p>
      <Slider label={<M t="\alpha" />} v={a} min={0} max={180} step={5} set={setA} />
      <Plane v={{ x0: -4.5, x1: 5.5, y0: -2.5, y1: 2.8 }} H={250} bare>
        <rect x={(-1.9 + 4.5) / 10 * 600} y={(2.8 - -0.3) / 5.3 * 250} width={0.9 / 10 * 600} height={0.9 / 5.3 * 250} className="box" />
        <Seg x1={-4.5} y1={-1.2} x2={5.5} y2={-1.2} cls="ground" />
        <Arrow a={O} b={[O[0] + d, O[1]]} cls="v3" label="d = 4 m" ly={-0.45} />
        <Arrow a={O} b={[O[0] + f[0], O[1] + f[1]]} cls="v1" label="F = 50 N" lx={f[0] > 0 ? 1.6 : -1.6} ly={0.75} />
      </Plane>
      <Unsol><p className="fig-eq"><span>Đổi góc <M t="\alpha" /> từ 0° đến 180°. Lúc nào lực kéo giúp thùng chạy nhiều nhất? Có lúc nào lực không giúp gì, thậm chí cản thùng lại không? Công khi đó tính thế nào?</span></p></Unsol>
      <Sol><p className="fig-eq ok"><M t={`A = |\\vec F|\\cdot|\\vec d|\\cdot\\cos\\alpha = 50\\cdot 4\\cdot\\cos ${a}^\\circ = ${n(W)}\\ \\text{J}`} /></p>
      <p className="muted" style={{ margin: 0 }}>{a < 90 ? 'Góc nhọn: lực giúp thùng chạy, công dương.' : a === 90 ? 'Kéo thẳng đứng: không làm thùng trượt, công bằng 0.' : 'Góc tù: lực cản chuyển động, công âm.'} Con số <M t="|\vec F||\vec d|\cos\alpha" /> chính là <b>tích vô hướng</b> của hai vectơ.</p></Sol>
    </div>
  );
}

/* ---------- Tích vô hướng trên hệ trục ---------- */
export function DotLab() {
  const [u, setU] = useState<V>([4, 1]), [v, setV] = useState<V>([1, 3]), [pr, setPr] = useState(false);
  const d = dot(u, v), g = angle(u, v);
  const proj = len(u) > 0 ? mul(d / dot(u, u), u) : [0, 0] as V;
  const on = (set: (p: V) => void) => (x: number, y: number) => set([cl(Math.round(x), -6, 6), cl(Math.round(y), -4, 4)]);
  const perp = Math.abs(d) < 1e-9;
  return (
    <div className="fig nw">
      <div className="fig-btns"><Toggle on={pr} set={setPr}>Hiện hình chiếu của v lên u</Toggle></div>
      <Plane v={{ x0: -6.5, x1: 6.5, y0: -4.5, y1: 4.5 }} H={330}>
        {pr && <><Seg x1={v[0]} y1={v[1]} x2={proj[0]} y2={proj[1]} cls="sg-d" /><Arrow a={[0, 0]} b={proj} cls="v4" /><Dot x={proj[0]} y={proj[1]} r={4} cls="dt c2" /></>}
        <Arrow a={[0, 0]} b={u} cls="v1" label="u" ly={-0.4} />
        <Arrow a={[0, 0]} b={v} cls="v2" label="v" lx={-0.4} />
        <Drag x={u[0]} y={u[1]} on={on(setU)} /><Drag x={v[0]} y={v[1]} on={on(setV)} />
      </Plane>
      <p className="fig-eq"><M t={`\\vec u = (${u[0]};\\,${u[1]}),\\ \\vec v = (${v[0]};\\,${v[1]}),\\ (\\vec u, \\vec v) = ${isNaN(g) ? '?' : n(g) + '^\\circ'}`} /></p>
      <p className="fig-eq"><M t={`|\\vec u||\\vec v|\\cos(\\vec u, \\vec v) = ${n(len(u))}\\cdot ${n(len(v))}\\cdot ${isNaN(g) ? '?' : n(Math.cos(g * R))} = ${n(d)}`} /></p>
      <p className="fig-eq"><M t={`xx' + yy' = ${u[0]}\\cdot ${v[0] < 0 ? `(${v[0]})` : v[0]} + ${u[1]}\\cdot ${v[1] < 0 ? `(${v[1]})` : v[1]} = ${d}`} /></p>
      <p className={perp ? 'ok' : 'muted'} style={{ margin: 0 }}>{perp ? <>Tích bằng 0: <M t="\vec u \perp \vec v" />.</> : d > 0 ? 'Tích dương: góc nhọn.' : 'Tích âm: góc tù.'}{pr && <> Hình chiếu (cam) dài <M t={`\\left|\\tfrac{\\vec u\\cdot\\vec v}{|\\vec u|}\\right| = ${n(Math.abs(d) / (len(u) || 1))}`} />.</>}</p>
    </div>
  );
}
