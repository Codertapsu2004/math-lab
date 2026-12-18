import { useState } from 'react';
import { useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Plane, Curve, Dot, Seg, VLine } from '../../ui/Plane';
import { nf, nt } from '../../ui/Fn';

/** Khởi động: rào vườn sát tường. */
export function FenceLab() {
  const [x, setX] = useState(6), L = 40, y = L - 2 * x, S = x * y;
  const solved = useSolved();
  const K = 7, ox = 40, oy = 40;
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Có 40 m lưới để rào một mảnh vườn hình chữ nhật sát bức tường (cạnh sát tường không cần rào). Chọn chiều rộng <M t="x" /> thế nào để diện tích lớn nhất?</p>
    <div className="duo">
      <svg className="sc" viewBox="10 10 320 185" role="img" aria-label="Mảnh vườn sát tường">
        <rect x={ox - 12} y={oy - 14} width={300} height={12} className="wall" />
        <rect x={ox} y={oy} width={y * K} height={x * K} className="garden" />
        <text x={ox + (y * K) / 2} y={oy + x * K + 20} textAnchor="middle" className="lbl">{nf(y)} m</text>
        <text x={ox + y * K + 8} y={oy + (x * K) / 2 + 5} className="lbl">x = {nf(x)}</text>
      </svg>
      <Plane v={{ x0: -3.5, x1: 21, y0: -20, y1: 225 }} H={260} W={300} step={5} label={5} ystep={50} ylabel={50} aria="Diện tích theo x">
        <Curve f={t => t * (L - 2 * t)} from={0} to={20} />
        {solved && <Dot x={10} y={200} cls="dt dt-v" label="200" dx={-14} />}
        <Dot x={x} y={S} cls="dt dt-c" />
      </Plane>
    </div>
    <div className="fig-ctl"><Slider label={<>Chiều rộng <M t="x" /></>} v={x} set={setX} min={1} max={19} step={0.5} show={nf(x) + ' m'} /></div>
    <p className={'fig-eq ' + (x === 10 ? 'ok' : '')}><span><M t={`S(x) = x(40 - 2x) = ${nt(S)}`} /> m². {x === 10 && !solved ? 'Có vẻ đây là lớn nhất. Nhưng làm sao chắc chắn, mà không phải thử từng giá trị?' : x === 10 ? <>Đây là giá trị lớn nhất: <M t="S'(x) = 40 - 4x = 0" /> tại <M t="x = 10" />.</> : 'Thử tìm x cho diện tích lớn nhất.'}</span></p>
  </div>;
}

const FS: { t: string; f: (x: number) => number; crit: number[]; v: [number, number, number, number] }[] = [
  { t: 'x^3 - 3x + 1', f: x => x ** 3 - 3 * x + 1, crit: [-1, 1], v: [-3, 3, -5, 7] },
  { t: 'x^4 - 2x^2', f: x => x ** 4 - 2 * x * x, crit: [-1, 0, 1], v: [-2.2, 2.2, -2, 6] },
  { t: '\\sin x + \\cos x', f: x => Math.sin(x) + Math.cos(x), crit: [-3 * Math.PI / 4, Math.PI / 4], v: [-3.2, 3.2, -2, 2] },
];
/** Thao tác: GTLN, GTNN trên một đoạn. */
export function SegLab() {
  const [k, setK] = useState(0), [a, setA] = useState(-2), [b, setB] = useState(1.5);
  const F = FS[k], lo = Math.min(a, b), hi = Math.max(a, b);
  const cand = [lo, hi, ...F.crit.filter(c => c > lo && c < hi)];
  const vals = cand.map(F.f), mx = Math.max(...vals), mn = Math.min(...vals);
  const [x0, x1] = [F.v[0], F.v[1]];
  return <div className="fig nw">
    <Tabs items={FS.map(f => <M t={`y = ${f.t}`} />)} k={k} set={i => { setK(i); setA(-2); setB(1.5); }} />
    <Plane v={{ x0: F.v[0], x1: F.v[1], y0: F.v[2], y1: F.v[3] }} H={330} W={420} step={1} label={1} aria="GTLN, GTNN trên đoạn">
      <Curve f={F.f} cls="cv-ghost" />
      <Curve f={F.f} from={lo} to={hi} />
      <VLine x={lo} /><VLine x={hi} />
      {cand.map((c, i) => { const v = F.f(c), top = Math.abs(v - mx) < 1e-9, bot = Math.abs(v - mn) < 1e-9; return <Dot key={i} x={c} y={v} cls={'dt ' + (top ? 'dt-v' : bot ? 'dt-y' : 'dt-c')} label={top ? 'max' : bot ? 'min' : undefined} dy={bot ? 24 : -12} />; })}
    </Plane>
    <div className="fig-ctl">
      <Slider label={<>Đầu mút <M t="a" /></>} v={a} set={setA} min={x0} max={x1} step={0.1} show={nf(a)} />
      <Slider label={<>Đầu mút <M t="b" /></>} v={b} set={setB} min={x0} max={x1} step={0.1} show={nf(b)} />
    </div>
    <p className="fig-eq ok"><span>Ứng viên: hai đầu mút và {cand.length - 2 ? `${cand.length - 2} điểm tới hạn bên trong` : 'không có điểm tới hạn nào bên trong'}. Trên đoạn <M t={`[${nt(lo)};\\ ${nt(hi)}]`} />: <M t={`\\max = ${nt(mx)},\\ \\min = ${nt(mn)}`} />.</span></p>
  </div>;
}

const OS: { t: string; dom: string; f: (x: number) => number; from: number; to: number; v: [number, number, number, number]; note: React.ReactNode; m?: [number, number]; M?: [number, number] }[] = [
  { t: 'x + \\tfrac4x', dom: '(0;+\\infty)', f: x => x + 4 / x, from: 0.12, to: 8, v: [-0.5, 8, -1, 10], m: [2, 4], note: <>Có giá trị nhỏ nhất bằng 4 tại <M t="x = 2" />, nhưng <b>không có</b> giá trị lớn nhất: hàm lớn tùy ý khi <M t="x \to 0^+" /> hay <M t="x \to +\infty" />.</> },
  { t: '\\tfrac1x', dom: '(0;1]', f: x => 1 / x, from: 0.1, to: 1, v: [-0.3, 2, -1, 10], m: [1, 1], note: <>Nhỏ nhất bằng 1 tại <M t="x = 1" />. Không có giá trị lớn nhất vì đầu mút 0 không thuộc tập xét.</> },
  { t: 'x^2', dom: '[-1;2]', f: x => x * x, from: -1, to: 2, v: [-2, 3, -1, 5], m: [0, 0], M: [2, 4], note: <>Trên một đoạn, hàm liên tục luôn có cả giá trị lớn nhất và nhỏ nhất: max bằng 4 tại <M t="x = 2" />, min bằng 0 tại <M t="x = 0" />.</> },
];
/** Quan sát: không phải lúc nào cũng có max, min. */
export function OpenLab() {
  const [k, setK] = useState(0), F = OS[k];
  return <div className="fig nw">
    <Tabs items={OS.map(f => <M t={`${f.t} \\text{ trên } ${f.dom}`} />)} k={k} set={setK} />
    <Plane v={{ x0: F.v[0], x1: F.v[1], y0: F.v[2], y1: F.v[3] }} H={300} W={420} step={1} label={1} ystep={2} ylabel={2} aria="Hàm trên khoảng">
      <Curve f={F.f} from={F.from} to={F.to} />
      {k < 2 && <Seg x1={0} y1={-1} x2={0} y2={F.v[3]} cls="sg-d" />}
      {F.m && <Dot x={F.m[0]} y={F.m[1]} cls="dt dt-y" label="min" dy={24} />}
      {F.M && <Dot x={F.M[0]} y={F.M[1]} cls="dt dt-v" label="max" />}
    </Plane>
    <p className="fig-eq ok"><span>{F.note}</span></p>
  </div>;
}
