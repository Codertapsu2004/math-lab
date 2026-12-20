import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Plane, Drag, Dot, Seg } from '../../ui/Plane';
import { LineL, type V } from '../../ui/Vec';
import { Circ } from '../../ui/Conic';
import { Slider, Toggle } from '../../ui/Slider';
import { P } from '../../ui/Line';
import { num } from '../../lib/fmt';

const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, Math.round(v)));
export const k2 = (v: number) => num(v).replace(',', '{,}').replace('−', '-');
/** (x − a)² viết gọn, dấu đúng. */
export const sq = (v: string, a: number) => a === 0 ? `${v}^2` : `(${v} ${a > 0 ? '-' : '+'} ${Math.abs(a)})^2`;
/** x² + y² − 2ax − 2by + c = 0. */
export function genTex(a: number, b: number, c: number) {
  let s = 'x^2 + y^2';
  const t = (k: number, v: string) => { if (k === 0) return; s += ` ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 && v ? '' : Math.abs(k)}${v}`; };
  t(-2 * a, 'x'); t(-2 * b, 'y'); t(c, '');
  return s + ' = 0';
}
const V7 = { x0: -7, x1: 7, y0: -5, y1: 5 };

/* ---------- Khởi động: vùng phủ sóng của trạm phát ---------- */
export function Tower() {
  const [H, setH] = useState<V>([3, 2]), R = 4, d = Math.hypot(H[0] + 1, H[1] + 1);
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Trạm phát sóng đặt ở <M t="I(-1;\,-1)" />, phủ sóng bán kính 4 km. Kéo ngôi nhà <M t="H" /> đi: khi nào nhà vừa nằm đúng mép vùng phủ sóng?</p>
      <Plane v={V7}>
        <Circ x={-1} y={-1} r={R} />
        <Seg x1={-1} y1={-1} x2={H[0]} y2={H[1]} cls="sg-r" />
        <Dot x={-1} y={-1} r={6} label="I" dx={-18} dy={18} />
        <Drag x={H[0]} y={H[1]} on={(x, y) => setH([cl(x, -6, 6), cl(y, -4, 4)])} label="H" />
      </Plane>
      <p className="fig-eq"><M t={`IH = \\sqrt{(${H[0]} + 1)^2 + (${H[1]} + 1)^2} = \\sqrt{${(H[0] + 1) ** 2 + (H[1] + 1) ** 2}} ${Number.isInteger(d) ? '=' : '\\approx'} ${k2(d)}`} /></p>
      <Unsol><p className="muted" style={{ margin: 0 }}>{Math.abs(d - R) < 1e-9 ? 'Nhà nằm đúng mép vùng phủ sóng.' : d < R ? 'Nhà nằm trong vùng phủ sóng.' : 'Nhà nằm ngoài vùng phủ sóng.'} Tìm thêm vài vị trí nằm đúng mép. Tọa độ <M t="(x;\,y)" /> của mọi điểm trên mép vùng phủ sóng thỏa mãn chung một hệ thức nào?</p></Unsol>
      <Sol><p className={Math.abs(d - R) < 1e-9 ? 'fig-eq' : 'muted'} style={{ margin: 0 }}>{Math.abs(d - R) < 1e-9 ? <>Đúng mép: <M t="IH = 4" />, tức là <M t="(x + 1)^2 + (y + 1)^2 = 16" />.</> : d < R ? 'Nhà nằm trong vùng phủ sóng.' : 'Nhà nằm ngoài vùng phủ sóng.'} Thử tìm các điểm như <M t="(3;\,-1)" />, <M t="(-1;\,3)" />, <M t="(-5;\,-1)" />.</p></Sol>
    </div>
  );
}

/* ---------- Phòng thực hành: kéo tâm, đổi bán kính, vẽ tiếp tuyến ---------- */
export function CircleLab() {
  const [I, setI] = useState<V>([1, 0]), [R, setR] = useState(3), [tan, setTan] = useState(false), [th, setTh] = useState(53);
  const a = I[0], b = I[1], c = a * a + b * b - R * R;
  const t = th * Math.PI / 180, Mx = a + R * Math.cos(t), My = b + R * Math.sin(t);
  const nx = Math.cos(t), ny = Math.sin(t);
  return (
    <div className="fig nw">
      <Plane v={V7}>
        <Circ x={a} y={b} r={R} />
        {tan && <><LineL l={[nx, ny, -(nx * Mx + ny * My)]} cls="ln l2" /><Seg x1={a} y1={b} x2={Mx} y2={My} cls="sg-r" /><Dot x={Mx} y={My} r={6} label="M" dx={10} dy={-12} cls="dt dt-v" /></>}
        <Drag x={a} y={b} on={(x, y) => setI([cl(x, -4, 4), cl(y, -3, 3)])} label="I" />
      </Plane>
      <div className="fig-ctl">
        <Slider label={<>Bán kính <M t={`R = ${R}`} /></>} v={R} set={setR} min={1} max={4} step={1} />
        {tan && <Slider label={<>Vị trí của <M t="M" /> trên đường tròn</>} v={th} set={setTh} min={0} max={359} step={1} />}
      </div>
      <div className="fig-btns"><Toggle on={tan} set={setTan}>Vẽ tiếp tuyến tại một điểm <M t="M" /></Toggle></div>
      <p className="fig-eq"><M t={`I${P(a, b)},\\ R = ${R}:\\qquad ${sq('x', a)} + ${sq('y', b)} = ${R * R}`} /></p>
      <p className="fig-eq"><M t={`\\text{Khai triển: } ${genTex(a, b, c)}\\quad(a = ${a},\\ b = ${b},\\ c = ${c})`} /></p>
      {tan && <p className="fig-eq"><M t={`M(${k2(Mx)};\\,${k2(My)}),\\quad \\overrightarrow{IM} = (${k2(Mx - a)};\\,${k2(My - b)})\\ \\text{là pháp tuyến của tiếp tuyến}`} /></p>}
      <p className="muted" style={{ margin: 0 }}>Kéo tâm <M t="I" /> và xem các số <M t="a, b, c" /> đổi theo. Khi bật tiếp tuyến, đường tím luôn vuông góc với bán kính <M t="IM" />.</p>
    </div>
  );
}

/* ---------- Khi nào x² + y² − 2ax − 2by + c = 0 là đường tròn? ---------- */
export function CondLab() {
  const [a, setA] = useState(1), [b, setB] = useState(-1), [c, setC] = useState(-2);
  const k = a * a + b * b - c;
  return (
    <div className="fig nw">
      <div className="fig-ctl">
        <Slider label={<span style={{ color: 'var(--accent)' }}><M t={`a = ${a}`} /></span>} v={a} set={setA} min={-3} max={3} step={1} />
        <Slider label={<span style={{ color: 'var(--grape)' }}><M t={`b = ${b}`} /></span>} v={b} set={setB} min={-3} max={3} step={1} />
        <Slider label={<span style={{ color: 'var(--ok)' }}><M t={`c = ${c}`} /></span>} v={c} set={setC} min={-8} max={12} step={1} />
      </div>
      <p className="fig-eq"><M t={genTex(a, b, c)} /></p>
      <Plane v={V7}>
        {k > 0 && <Circ x={a} y={b} r={Math.sqrt(k)} />}
        <Dot x={a} y={b} r={k === 0 ? 7 : 5} cls={k === 0 ? 'dt dt-v' : 'dt'} label="I" />
      </Plane>
      <p className={k > 0 ? 'fig-eq' : 'fig-eq no'}><span><M t={`a^2 + b^2 - c = ${a * a} + ${b * b} ${c < 0 ? '+' : '-'} ${Math.abs(c)} = ${k}`} />{k > 0 ? <> {'>'} 0: đường tròn tâm <M t={`I${P(a, b)}`} />, bán kính <M t={`R = ${Number.isInteger(Math.sqrt(k)) ? Math.sqrt(k) : `\\sqrt{${k}}`}`} />.</> : k === 0 ? <> = 0: chỉ có đúng một điểm <M t={`I${P(a, b)}`} />, không phải đường tròn.</> : <> {'<'} 0: không có điểm nào, phương trình vô nghiệm.</>}</span></p>
    </div>
  );
}
