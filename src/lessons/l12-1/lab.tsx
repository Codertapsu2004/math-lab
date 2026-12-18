import { useState } from 'react';
import { Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Plane, Curve, Dot, Drag } from '../../ui/Plane';
import { Bbt, type Ycell } from '../../ui/Bbt';
import { nf, SignStrip } from '../../ui/Fn';

const H = (x: number) => 3 + 1.4 * Math.sin(0.9 * x) + 0.7 * Math.sin(2.1 * x + 0.4);
const dH = (x: number) => 1.26 * Math.cos(0.9 * x) + 1.47 * Math.cos(2.1 * x + 0.4);
const crit = (() => { const r: { x: number; up: boolean }[] = []; for (let x = 0.02; x < 10; x += 0.01) { if (Math.sign(dH(x)) !== Math.sign(dH(x - 0.01))) r.push({ x, up: dH(x - 0.01) > 0 }); } return r; })();

/** Khởi động: người đi bộ trên đường đèo. */
export function HikeLab() {
  const [x, setX] = useState(1.6), m = dH(x);
  const near = crit.find(c => Math.abs(c.x - x) < 0.12);
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Đồ thị là độ cao của một con đường đèo theo khoảng cách đi được. Kéo người đi bộ từ trái sang phải.</p>
    <Plane v={{ x0: -0.3, x1: 10.2, y0: -0.4, y1: 6 }} H={300} W={520} step={1} label={2} aria="Độ cao con đường">
      <Curve f={H} from={0} to={10} />
      {crit.map((c, i) => <Dot key={i} x={c.x} y={H(c.x)} cls={'dt ' + (c.up ? 'dt-v' : 'dt-y')} label={c.up ? 'đỉnh' : 'đáy'} dx={-14} dy={c.up ? -14 : 26} />)}
      <Drag x={x} y={H(x)} on={vx => setX(Math.min(10, Math.max(0, vx)))} label="bạn" />
    </Plane>
    <p className={'fig-eq ' + (near ? 'ok' : '')}><span>{near ? <>Bạn đang ở một <b>{near.up ? 'đỉnh' : 'đáy'}</b>: ngay trước đó đường {near.up ? 'đi lên' : 'đi xuống'}, ngay sau đó {near.up ? 'đi xuống' : 'đi lên'}. Độ dốc ở đây bằng 0.</> : <>Độ dốc tại chỗ bạn đứng: <M t={nf(m).replace('−', '-').replace(',', '{,}')} />. Đường đang <b>{m > 0 ? 'lên dốc' : 'xuống dốc'}</b>.</>} Để ý: đỉnh đầu tiên không phải chỗ cao nhất cả đoạn đường.</span></p>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Không có đồ thị, chỉ có công thức độ cao, làm sao biết trước đoạn nào lên dốc, đoạn nào xuống dốc, và đỉnh, đáy nằm ở đâu?</p></Unsol>
  </div>;
}

/** Thao tác: hàm bậc ba, bảng biến thiên sống. */
export function CubicLab() {
  const [neg, setNeg] = useState(false), [b, setB] = useState(0), [c, setC] = useState(-3), [show, setShow] = useState(true);
  const a = neg ? -1 : 1, f = (x: number) => a * x ** 3 + b * x * x + c * x, d = (x: number) => 3 * a * x * x + 2 * b * x + c;
  const D = b * b - 3 * a * c;
  const inf = (s: number) => (s > 0 ? '+∞' : '−∞');
  let tbl;
  if (D > 1e-9) {
    const r1 = (-b - Math.sqrt(D)) / (3 * a), r2 = (-b + Math.sqrt(D)) / (3 * a), x1 = Math.min(r1, r2), x2 = Math.max(r1, r2);
    const s0: '+' | '-' = a > 0 ? '+' : '-', s1: '+' | '-' = a > 0 ? '-' : '+';
    const ys: Ycell[] = [{ t: inf(-a), up: a < 0 }, { t: nf(f(x1)), up: a > 0 }, { t: nf(f(x2)), up: a < 0 }, { t: inf(a), up: a > 0 }];
    tbl = { xs: ['−∞', nf(x1), nf(x2), '+∞'], d: [s0, s1, s0], dz: ['', '0', '0', ''], ys, x1, x2 };
  } else {
    tbl = { xs: ['−∞', '+∞'], d: [(a > 0 ? '+' : '-') as '+' | '-'], dz: [], ys: [{ t: inf(-a), up: a < 0 }, { t: inf(a), up: a > 0 }] as Ycell[], x1: NaN, x2: NaN };
  }
  const cd = a > 0 ? tbl.x1 : tbl.x2, ct = a > 0 ? tbl.x2 : tbl.x1;
  return <div className="fig nw">
    <Plane v={{ x0: -4, x1: 4, y0: -7, y1: 7 }} H={340} W={420} step={1} label={2} ystep={1} ylabel={2} aria="Đồ thị hàm bậc ba">
      {show && <SignStrip d={d} from={-4} to={4} />}
      {show && <Curve f={d} cls="cv-3" />}
      <Curve f={f} />
      {D > 1e-9 && <><Dot x={cd} y={f(cd)} cls="dt dt-v" label="CĐ" /><Dot x={ct} y={f(ct)} cls="dt dt-y" label="CT" dy={24} /></>}
    </Plane>
    <div className="fig-btns"><Toggle on={neg} set={setNeg}>Hệ số <M t="a = -1" /></Toggle><Toggle on={show} set={setShow}>Hiện <M t="f'(x)" /> (tím) và dấu</Toggle></div>
    <div className="fig-ctl">
      <Slider label={<M t="b" />} v={b} set={setB} min={-3} max={3} step={0.5} show={nf(b)} />
      <Slider label={<M t="c" />} v={c} set={setC} min={-4} max={4} step={0.5} show={nf(c)} />
    </div>
    <p className="fig-eq"><span><M t={`f(x) = ${a < 0 ? '-' : ''}x^3 ${b ? (b > 0 ? '+' : '-') + Math.abs(b).toString().replace('.', '{,}') + 'x^2' : ''} ${c ? (c > 0 ? '+' : '-') + Math.abs(c).toString().replace('.', '{,}') + 'x' : ''}`} />, <M t={`\\Delta' = b^2 - 3ac = ${nf(D).replace('−', '-').replace(',', '{,}')}`} /></span></p>
    <Bbt xs={tbl.xs} d={tbl.d} dz={tbl.dz} ys={tbl.ys} />
    <p className={'fig-eq ' + (D > 1e-9 ? 'ok' : '')}><span>{D > 1e-9 ? <>Đạo hàm có hai nghiệm và đổi dấu qua mỗi nghiệm, nên hàm số có hai điểm cực trị.</> : <>Đạo hàm không đổi dấu, hàm số luôn {a > 0 ? 'đồng biến' : 'nghịch biến'} và không có cực trị.</>}</span></p>
  </div>;
}

const FS: { t: string; f: (x: number) => number; d: (x: number) => number; pts: { x: number; k: string }[]; note: React.ReactNode }[] = [
  { t: 'x^3 - 3x', f: x => x ** 3 - 3 * x, d: x => 3 * x * x - 3, pts: [{ x: -1, k: 'CĐ' }, { x: 1, k: 'CT' }], note: <>Đạo hàm đổi dấu từ + sang − tại <M t="x=-1" /> (cực đại), từ − sang + tại <M t="x = 1" /> (cực tiểu).</> },
  { t: 'x^4 - 2x^2', f: x => x ** 4 - 2 * x * x, d: x => 4 * x ** 3 - 4 * x, pts: [{ x: -1, k: 'CT' }, { x: 0, k: 'CĐ' }, { x: 1, k: 'CT' }], note: <>Ba điểm cực trị: hai cực tiểu, một cực đại. Hàm bậc bốn trùng phương có một hoặc ba cực trị.</> },
  { t: 'x^3', f: x => x ** 3, d: x => 3 * x * x, pts: [{ x: 0, k: 'không' }], note: <>Tại <M t="x = 0" />, <M t="f'(0) = 0" /> nhưng đạo hàm không đổi dấu (vẫn dương hai bên). Đây <b>không</b> phải điểm cực trị.</> },
  { t: '|x|', f: Math.abs, d: x => Math.sign(x), pts: [{ x: 0, k: 'CT' }], note: <>Tại <M t="x = 0" /> hàm không có đạo hàm, nhưng đạo hàm đổi dấu từ − sang +, nên vẫn là điểm cực tiểu.</> },
];
/** Quan sát: dấu đạo hàm quyết định cực trị. */
export function SignLab() {
  const [k, setK] = useState(0), F = FS[k];
  return <div className="fig nw">
    <Tabs items={FS.map(f => <M t={`y = ${f.t}`} />)} k={k} set={setK} />
    <Plane v={{ x0: -2.5, x1: 2.5, y0: -2.6, y1: 3 }} H={320} W={420} step={1} label={1} aria="Đồ thị và dấu đạo hàm">
      <SignStrip d={F.d} from={-2.5} to={2.5} />
      <Curve f={F.f} />
      {F.pts.map((p, i) => <Dot key={i} x={p.x} y={F.f(p.x)} cls={'dt ' + (p.k === 'CĐ' ? 'dt-v' : p.k === 'CT' ? 'dt-y' : 'dt-c')} label={p.k === 'không' ? 'không cực trị' : p.k} dy={p.k === 'CT' ? 24 : -12} />)}
    </Plane>
    <p className="fig-eq ok"><span>Dải xanh trên trục hoành: <M t="f' > 0" />, dải đỏ: <M t="f' < 0" />. {F.note}</span></p>
  </div>;
}
