import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Plane, Drag, Dot, Seg } from '../../ui/Plane';
import { LineL, type V } from '../../ui/Vec';
import { byTwo, eqTex, P, dist, val, type L3 } from '../../ui/Line';
import { num } from '../../lib/fmt';

const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, Math.round(v)));
const k2 = (v: number) => num(v).replace(',', '{,}').replace('−', '-');
export function foot([a, b, c]: L3, x: number, y: number): V { const t = (a * x + b * y + c) / (a * a + b * b); return [x - a * t, y - b * t]; }
export function relate(l1: L3, l2: L3) {
  const D = l1[0] * l2[1] - l2[0] * l1[1];
  if (Math.abs(D) > 1e-9) {
    const x = (l1[1] * l2[2] - l2[1] * l1[2]) / D, y = (l2[0] * l1[2] - l1[0] * l2[2]) / D;
    const cos = Math.abs(l1[0] * l2[0] + l1[1] * l2[1]) / (Math.hypot(l1[0], l1[1]) * Math.hypot(l2[0], l2[1]));
    return { kind: 'cut' as const, x, y, ang: Math.acos(Math.min(1, cos)) * 180 / Math.PI, cos };
  }
  const same = Math.abs(l1[0] * l2[2] - l2[0] * l1[2]) < 1e-9 && Math.abs(l1[1] * l2[2] - l2[1] * l1[2]) < 1e-9;
  return { kind: same ? 'same' as const : 'par' as const, x: NaN, y: NaN, ang: 0, cos: 1 };
}

/* ---------- Khởi động: đường ngắn nhất ra con đường ---------- */
const ROAD: L3 = [1, -2, 2];
export function House() {
  const [H, setH] = useState<V>([3, 3]);
  const F = foot(ROAD, H[0], H[1]), d = dist(ROAD, H[0], H[1]);
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Nhà bạn ở điểm <M t="H" />, con đường thẳng có phương trình <M t="x - 2y + 2 = 0" /> (đơn vị: trăm mét). Kéo ngôi nhà đi, đường ngắn nhất ra tới đường lớn luôn có đặc điểm gì?</p>
      <Plane v={{ x0: -6.5, x1: 6.5, y0: -4.5, y1: 4.5 }} H={330}>
        <LineL l={ROAD} cls="ln l3" />
        <Seg x1={H[0]} y1={H[1]} x2={F[0]} y2={F[1]} cls="sg-r" />
        <Dot x={F[0]} y={F[1]} r={5} label="K" dx={10} dy={18} />
        <Drag x={H[0]} y={H[1]} on={(x, y) => setH([cl(x, -6, 6), cl(y, -4, 4)])} label="H" />
      </Plane>
      <Unsol><p className="fig-eq"><span>Đoạn <M t="HK" /> ngắn nhất luôn có đặc điểm gì so với con đường? Nếu chỉ biết tọa độ của <M t="H" /> và phương trình con đường, làm sao tính độ dài <M t="HK" /> mà không cần vẽ?</span></p></Unsol>
      <Sol><p className="fig-eq ok"><M t={`H${P(H[0], H[1])},\\quad HK = \\frac{|${H[0]} - 2\\cdot ${H[1] < 0 ? `(${H[1]})` : H[1]} + 2|}{\\sqrt{1^2 + (-2)^2}} = \\frac{${Math.abs(val(ROAD, H[0], H[1]))}}{\\sqrt5} \\approx ${k2(d)}`} /></p>
      <p className="muted" style={{ margin: 0 }}>{d < 1e-9 ? 'Nhà nằm ngay trên đường: khoảng cách bằng 0.' : <>Đoạn ngắn nhất <M t="HK" /> luôn <b>vuông góc</b> với con đường. Độ dài của nó là khoảng cách từ <M t="H" /> tới đường thẳng.</>}</p></Sol>
    </div>
  );
}

/* ---------- Hai đường thẳng: cắt, song song, trùng; góc ---------- */
export function TwoLines() {
  const [A, setA] = useState<V>([-4, -2]), [B, setB] = useState<V>([3, 2]), [C, setC] = useState<V>([-3, 3]), [D, setD] = useState<V>([2, -3]);
  const ok1 = A[0] !== B[0] || A[1] !== B[1], ok2 = C[0] !== D[0] || C[1] !== D[1];
  const l1 = byTwo(A[0], A[1], B[0], B[1]), l2 = byTwo(C[0], C[1], D[0], D[1]), r = relate(l1, l2);
  const on = (set: (p: V) => void) => (x: number, y: number) => set([cl(x, -6, 6), cl(y, -4, 4)]);
  return (
    <div className="fig nw">
      <Plane v={{ x0: -6.5, x1: 6.5, y0: -4.5, y1: 4.5 }} H={330}>
        {ok1 && <LineL l={l1} />}{ok2 && <LineL l={l2} cls="ln l2" />}
        {ok1 && ok2 && r.kind === 'cut' && <Dot x={r.x} y={r.y} cls="dt dt-v" r={7} />}
        <Drag x={A[0]} y={A[1]} on={on(setA)} label="A" /><Drag x={B[0]} y={B[1]} on={on(setB)} label="B" />
        <Drag x={C[0]} y={C[1]} on={on(setC)} label="C" cls="dg dg2" /><Drag x={D[0]} y={D[1]} on={on(setD)} label="D" cls="dg dg2" />
      </Plane>
      {ok1 && ok2 ? <>
        <p className="fig-eq"><M t={`\\Delta_1: ${eqTex(l1)}\\qquad \\Delta_2: ${eqTex(l2)}`} /></p>
        <p className="fig-eq"><M t={`a_1b_2 - a_2b_1 = ${l1[0]}\\cdot ${l2[1] < 0 ? `(${l2[1]})` : l2[1]} - ${l2[0] < 0 ? `(${l2[0]})` : l2[0]}\\cdot ${l1[1] < 0 ? `(${l1[1]})` : l1[1]} = ${l1[0] * l2[1] - l2[0] * l1[1]}`} /></p>
        <p className={r.kind === 'cut' ? 'fig-eq' : 'fig-eq no'}><span>{r.kind === 'cut' ? <><M t={`\\text{Cắt nhau tại } \\left(${k2(r.x)};\\,${k2(r.y)}\\right),\\quad \\cos\\varphi = \\frac{|a_1a_2 + b_1b_2|}{\\sqrt{a_1^2 + b_1^2}\\sqrt{a_2^2 + b_2^2}} \\approx ${k2(r.cos)},\\ \\varphi \\approx ${k2(r.ang)}^\\circ`} />{Math.abs(r.ang - 90) < 1e-6 && <b> Vuông góc!</b>}</> : r.kind === 'par' ? 'Hai đường thẳng song song (hệ phương trình vô nghiệm).' : 'Hai đường thẳng trùng nhau (hệ vô số nghiệm).'}</span></p>
      </> : <p className="no" style={{ margin: 0 }}>Kéo hai điểm của cùng một đường ra xa nhau.</p>}
      <p className="muted" style={{ margin: 0 }}>Thử đặt <M t="C(-4;\,0)" />, <M t="D(3;\,4)" /> để có hai đường song song; đặt <M t="C" /> trùng <M t="A" />, <M t="D" /> trùng <M t="B" /> để có hai đường trùng nhau; đặt <M t="C(1;\,-3)" />, <M t="D(-3;\,4)" /> để có hai đường vuông góc.</p>
    </div>
  );
}
