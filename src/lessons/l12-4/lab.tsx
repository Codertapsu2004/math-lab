import { useState } from 'react';
import { Sol, Unsol, useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Plane, Curve, Dot, Seg } from '../../ui/Plane';
import { nf, nt } from '../../ui/Fn';

const SH: { a: number; t: string; f: (x: number) => number; note: string }[] = [
  { a: 1, t: 'x^3 - 3x', f: x => x ** 3 - 3 * x, note: "a > 0, y' có hai nghiệm: đi lên, xuống, rồi lên; hai cực trị." },
  { a: 1, t: 'x^3', f: x => x ** 3, note: "a > 0, y' có nghiệm kép: luôn đi lên, chững lại ở gốc; không cực trị." },
  { a: 1, t: 'x^3 + x', f: x => x ** 3 + x, note: "a > 0, y' vô nghiệm: luôn đi lên; không cực trị." },
  { a: -1, t: '-x^3 + 3x', f: x => -(x ** 3) + 3 * x, note: "a < 0, y' có hai nghiệm: xuống, lên, rồi xuống; hai cực trị." },
  { a: -1, t: '-x^3', f: x => -(x ** 3), note: "a < 0, y' có nghiệm kép: luôn đi xuống, chững lại ở gốc." },
  { a: -1, t: '-x^3 - x', f: x => -(x ** 3) - x, note: "a < 0, y' vô nghiệm: luôn đi xuống." },
];
/** Khởi động: sáu dáng đồ thị bậc ba. */
export function ShapeLab() {
  const [k, setK] = useState(0), S = SH[k];
  const solved = useSolved();
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Mọi đồ thị bậc ba <M t="y = ax^3 + bx^2 + cx + d" /><Sol> chỉ có sáu dáng. Dấu của <M t="a" /> quyết định hai đầu, số nghiệm của <M t="y'" /> quyết định có cực trị hay không.</Sol><Unsol> trông khá khác nhau. Bấm qua từng đồ thị và để ý hai đầu, chỗ có đỉnh, có đáy.</Unsol></p>
    <Tabs items={SH.map(s => <M t={`y = ${s.t}`} />)} k={k} set={setK} />
    <Plane v={{ x0: -3, x1: 3, y0: -4, y1: 4 }} H={300} W={420} step={1} label={1} aria="Dáng đồ thị bậc ba">
      <Curve f={S.f} />
      {solved && <Dot x={0} y={S.f(0)} cls="dt dt-c" label="tâm đối xứng" dx={10} dy={24} />}
    </Plane>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Chỉ nhìn các hệ số, có đoán trước được dáng đồ thị không? Điều gì quyết định đồ thị có hay không có đỉnh và đáy?</p></Unsol>
    <Sol><p className="fig-eq ok"><span>{S.note.split(/(a [<>] 0|y')/).map((p, i) => (p === "y'" || /^a [<>] 0$/.test(p)) ? <M key={i} t={p} /> : p)} Đồ thị bậc ba luôn có một tâm đối xứng là điểm uốn.</span></p></Sol>
  </div>;
}

const f = (x: number) => x ** 3 - 3 * x + 1;
const STEPS = ['Tập xác định, đạo hàm', 'Cực trị', 'Điểm uốn', 'Giao trục', 'Nối thành đồ thị'];
/** Thao tác: vẽ đồ thị từng bước. */
export function DrawSteps() {
  const [k, setK] = useState(0);
  return <div className="fig nw">
    <Tabs items={STEPS.map((s, i) => `${i + 1}. ${s}`)} k={k} set={setK} />
    <Plane v={{ x0: -3, x1: 3, y0: -3, y1: 5 }} H={320} W={420} step={1} label={1} aria="Vẽ đồ thị từng bước">
      {k >= 1 && <><Dot x={-1} y={3} cls="dt dt-v" label="CĐ (−1; 3)" dx={-40} /><Dot x={1} y={-1} cls="dt dt-y" label="CT (1; −1)" dy={24} /></>}
      {k >= 2 && <Dot x={0} y={1} cls="dt dt-c" label="U (0; 1)" />}
      {k >= 3 && <><Dot x={-1.879} y={0} cls="dt" /><Dot x={0.347} y={0} cls="dt" /><Dot x={1.532} y={0} cls="dt" /><Dot x={2} y={3} cls="dt" label="(2; 3)" /><Dot x={-2} y={-1} cls="dt" label="(−2; −1)" dx={-70} /></>}
      {k >= 4 && <Curve f={f} from={-2.3} to={2.3} />}
    </Plane>
    <p className="fig-eq ok"><span>{[
      <>Khảo sát <M t="y = x^3 - 3x + 1" />. Tập xác định <M t="\mathbb R" />, <M t="y' = 3x^2 - 3" />, <M t="y' = 0 \Leftrightarrow x = \pm1" />. Giới hạn: <M t="y \to \pm\infty" /> khi <M t="x \to \pm\infty" />.</>,
      <>Dấu <M t="y'" />: +, −, +. Cực đại <M t="(-1;\,3)" />, cực tiểu <M t="(1;\,-1)" />.</>,
      <><M t="y'' = 6x = 0" /> tại <M t="x = 0" />: điểm uốn <M t="U(0;\,1)" />, là tâm đối xứng của đồ thị (trung điểm của hai cực trị).</>,
      <>Giao trục tung <M t="(0;\,1)" />. Phương trình <M t="x^3 - 3x + 1 = 0" /> có ba nghiệm (máy tính cho gần đúng). Thêm vài điểm như <M t="(2;3)" />, <M t="(-2;-1)" />.</>,
      <>Nối các điểm theo đúng chiều trong bảng biến thiên: lên tới cực đại, xuống qua điểm uốn tới cực tiểu, rồi lên.</>,
    ][k]}</span></p>
  </div>;
}

const RF = [
  { t: 'x^3 - 3x', f: (x: number) => x ** 3 - 3 * x, ext: [2, -2], v: [-3, 3, -5, 5] as const },
  { t: 'x^4 - 2x^2', f: (x: number) => x ** 4 - 2 * x * x, ext: [0, -1], v: [-2.3, 2.3, -2, 4] as const },
];
const roots = (g: (x: number) => number, m: number, a: number, b: number) => { const r: number[] = []; const N = 4000; for (let i = 0; i < N; i++) { const x1 = a + ((b - a) * i) / N, x2 = a + ((b - a) * (i + 1)) / N; const u = g(x1) - m, v = g(x2) - m; if (u === 0) r.push(x1); else if (u * v < 0) r.push((x1 + x2) / 2); } return r; };
/** Quan sát: đếm nghiệm bằng đường thẳng y = m. */
export function RootLab() {
  const [k, setK] = useState(0), [m, setM] = useState(1), F = RF[k];
  const rs = roots(F.f, m, F.v[0] - 2, F.v[1] + 2).filter((x, i, a) => i === 0 || x - a[i - 1] > 1e-3);
  const touch = F.ext.some(e => Math.abs(e - m) < 1e-9);
  return <div className="fig nw">
    <Tabs items={RF.map(r => <M t={`${r.t} = m`} />)} k={k} set={i => { setK(i); setM(i ? -0.5 : 1); }} />
    <Plane v={{ x0: F.v[0], x1: F.v[1], y0: F.v[2], y1: F.v[3] }} H={320} W={420} step={1} label={1} aria="Số nghiệm theo m">
      <Curve f={F.f} />
      <Seg x1={F.v[0]} y1={m} x2={F.v[1]} y2={m} cls="sg-r" />
      {rs.filter(x => x > F.v[0] && x < F.v[1]).map((x, i) => <Dot key={i} x={x} y={m} cls="dt dt-v" />)}
    </Plane>
    <div className="fig-ctl"><Slider label={<M t="m" />} v={m} set={setM} min={k ? -1.5 : -4} max={k ? 3 : 4} step={0.25} show={nf(m)} /></div>
    <p className={'fig-eq ' + (touch ? 'ok' : '')}><span>Phương trình <M t={`${F.t} = ${nt(m)}`} /> có <b>{rs.length} nghiệm</b>. {touch ? 'Đường ngang đi qua đúng một điểm cực trị: số nghiệm đổi tại đây.' : <>Số nghiệm chỉ thay đổi khi <M t="m" /> đi qua giá trị cực trị ({F.ext.map(nf).join(' và ')}).</>}</span></p>
  </div>;
}
