import { useState } from 'react';
import { Sol, Unsol, useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';
import { Space, Pt3, Vec3, Axes3, Line3, Patch, Arc3, Right3, add, mul, dot, len, angLines, type P3 } from '../../ui/Space';
import { nf, nt } from '../../ui/Fn';

const T = (p: P3) => `(${p.map(v => nt(v, 2)).join(';\\ ')})`;
const O: P3 = [0, 0, 0];
const unit = (v: P3) => mul(v, 1 / (len(v) || 1));

/** Khởi động: con dốc trượt. */
export function SlideLab() {
  const [h, setH] = useState(1.5);
  const solved = useSolved();
  const A: P3 = [0, 0, h], B: P3 = [2.5, 0, 0], F: P3 = [0, 0, 0];
  const ang = (Math.atan2(h, 2.5) * 180) / Math.PI;
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Cầu trượt từ đỉnh <M t="A" /> xuống chân <M t="B" /> trên mặt sân. Dốc nghiêng bao nhiêu độ so với mặt sân? Đó là góc giữa đường thẳng <M t="AB" /> và mặt phẳng sân.</p>
    <Space c={[1.2, 0.4, 0.6]} k={66} H={300} aria="Góc giữa cầu trượt và mặt sân">
      <Patch p={[1.2, 0.3, 0]} n={[0, 0, 1]} s={1.9} cls="pp3b" />
      <Line3 a={A} b={F} cls="e3 hid" /><Line3 a={F} b={B} cls="e3 g3" />
      <Line3 a={A} b={B} cls="e3 a3" />
      {solved && <><Right3 o={F} a={A} b={B} s={0.2} />
      <Arc3 o={B} a={A} b={F} r={0.6} label={<>{Math.round(ang)}°</>} lr={1.6} /></>}
      <Pt3 p={A} label="A" cls="pt3 br" dx={-10} anchor="end" /><Pt3 p={F} label="H" cls="pt3" dx={-10} dy={16} anchor="end" /><Pt3 p={B} label="B" cls="pt3 on" dx={10} dy={16} />
    </Space>
    <div className="fig-ctl"><Slider label="Chiều cao AH" v={h} set={setH} min={0.4} max={2.6} step={0.1} show={nf(h, 1) + ' m'} /></div>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Dốc nghiêng bao nhiêu độ? Một đường thẳng và một mặt phẳng thì góc giữa chúng là góc nào, đặt thước đo ở đâu?</p></Unsol>
    <Sol><p className="fig-eq ok"><span><M t="BH" /> là hình chiếu của <M t="AB" /> lên mặt sân. Góc cần tìm là <M t="\widehat{ABH}" />, <M t={`\\tan\\widehat{ABH} = \\tfrac{${nt(h, 1)}}{2{,}5}`} />, khoảng <b>{nf(ang, 1)}°</b>.</span></p></Sol>
  </div>;
}

/** Thao tác: góc giữa hai đường thẳng. */
export function TwoLab() {
  const [b, setB] = useState(1), [c, setC] = useState(0);
  const u: P3 = [1, 0, 0], v: P3 = [1, b, c];
  const cs = Math.abs(dot(u, v)) / (len(u) * len(v)), ang = angLines(u, v);
  return <div className="fig nw">
    <Space c={[0.6, 0.6, 0.6]} k={66} H={300} aria="Góc giữa hai đường thẳng">
      <Axes3 n={2} ticks={false} neg={0} />
      <Line3 a={mul(u, -1.5)} b={mul(u, 2.2)} cls="e3 r3" />
      <Line3 a={mul(unit(v), -1.5)} b={mul(unit(v), 2.2)} cls="e3 g3" />
      <Vec3 a={O} b={u} cls="r3" label="u" /><Vec3 a={O} b={unit(v)} cls="g3" label="v" />
      <Arc3 o={O} a={u} b={unit(v)} r={0.55} label={<>{Math.round(ang)}°</>} />
    </Space>
    <div className="fig-ctl">
      <Slider label={<>Tọa độ <M t="b" /> của <M t="\vec v" /></>} v={b} set={setB} min={-3} max={3} step={1} show={nf(b)} />
      <Slider label={<>Tọa độ <M t="c" /> của <M t="\vec v" /></>} v={c} set={setC} min={-3} max={3} step={1} show={nf(c)} />
    </div>
    <p className="fig-eq ok"><span><M t={`\\vec u = (1;\\ 0;\\ 0)`} />, <M t={`\\vec v = ${T(v)}`} />: <M t={`\\cos\\varphi = \\dfrac{|\\vec u\\cdot\\vec v|}{|\\vec u|\\,|\\vec v|} = \\dfrac{1}{\\sqrt{${1 + b * b + c * c}}} \\approx ${nt(cs, 3)}`} />, <M t={`\\varphi \\approx ${nt(ang, 1)}^\\circ`} />.</span></p>
  </div>;
}

const KINDS = [
  { t: 'Hai đường thẳng', f: '\\cos\\varphi = \\dfrac{|\\vec u\\cdot\\vec v|}{|\\vec u|\\,|\\vec v|}', note: 'Lấy trị tuyệt đối vì góc giữa hai đường thẳng không quá 90°.' },
  { t: 'Đường thẳng và mặt phẳng', f: '\\sin\\varphi = \\dfrac{|\\vec u\\cdot\\vec n|}{|\\vec u|\\,|\\vec n|}', note: 'Dùng sin vì góc với pháp tuyến bằng 90° trừ góc cần tìm.' },
  { t: 'Hai mặt phẳng', f: '\\cos\\varphi = \\dfrac{|\\vec n_1\\cdot\\vec n_2|}{|\\vec n_1|\\,|\\vec n_2|}', note: 'Góc giữa hai mặt phẳng bằng góc giữa hai pháp tuyến (hoặc bù với nó).' },
];
/** Quan sát: ba loại góc. */
export function KindLab() {
  const [k, setK] = useState(0), [t, setT] = useState(40);
  const r = (t * Math.PI) / 180, w: P3 = [Math.cos(r), 0, Math.sin(r)];
  const K = KINDS[k];
  return <div className="fig nw">
    <Tabs items={KINDS.map(x => x.t)} k={k} set={setK} />
    <Space c={[0.3, 0.3, 0.6]} k={70} H={300} aria={K.t}>
      {k === 0 && <>
        <Line3 a={[-1.6, 0, 0]} b={[2, 0, 0]} cls="e3 r3" /><Line3 a={mul(w, -1.6)} b={mul(w, 2)} cls="e3 g3" />
        <Arc3 o={O} a={[1, 0, 0]} b={w} r={0.6} label={<>{t}°</>} />
      </>}
      {k === 1 && <>
        <Patch p={[0.4, 0.3, 0]} n={[0, 0, 1]} s={1.8} cls="pp3b" />
        <Line3 a={O} b={mul(w, 2)} cls="e3 a3" /><Line3 a={O} b={[2 * w[0], 0, 0]} cls="e3 g3" />
        <Line3 a={mul(w, 2)} b={[2 * w[0], 0, 0]} cls="e3 hid" />
        <Vec3 a={O} b={[0, 0, 1.4]} cls="p3" label="n" />
        <Arc3 o={O} a={[1, 0, 0]} b={w} r={0.6} label={<>{t}°</>} />
      </>}
      {k === 2 && <>
        <Patch p={[0.9, 0.6, 0]} n={[0, 0, 1]} s={1} cls="pp3b" />
        <Patch p={add(mul(w, 0.9), [0, 0.6, 0])} n={[-w[2], 0, w[0]]} s={1} cls="pp3" />
        <Line3 a={[0, -0.4, 0]} b={[0, 1.6, 0]} cls="e3 r3" />
        <Line3 a={O} b={[1.8, 0, 0]} cls="e3 g3" /><Line3 a={O} b={mul(w, 1.8)} cls="e3 a3" />
        <Arc3 o={O} a={[1, 0, 0]} b={w} r={0.6} label={<>{t}°</>} />
      </>}
    </Space>
    <div className="fig-ctl"><Slider label="Góc" v={t} set={setT} min={10} max={90} step={5} show={t + '°'} /></div>
    <p className="fig-eq ok"><span><M t={K.f} />. {K.note}</span></p>
  </div>;
}

/** Ứng dụng: nghiêng tấm pin mặt trời đón nắng. */
export function SunLab() {
  const [tilt, setTilt] = useState(10), [sun, setSun] = useState(45);
  const r = (tilt * Math.PI) / 180, s = (sun * Math.PI) / 180;
  const n: P3 = [-Math.sin(r), 0, Math.cos(r)], L: P3 = [-Math.cos(s), 0, Math.sin(s)];
  const P: P3 = [1, 0.8, 0.6], hit = (Math.acos(Math.max(-1, Math.min(1, dot(n, L)))) * 180) / Math.PI;
  const eff = Math.max(0, Math.cos((hit * Math.PI) / 180));
  return <div className="fig nw">
    <p style={{ margin: 0 }}>Tấm pin thu được nhiều điện nhất khi tia nắng chiếu vuông góc với mặt tấm, tức tia nắng cùng phương với pháp tuyến. Công suất tỉ lệ với <M t="\cos" /> của góc giữa tia nắng và pháp tuyến.</p>
    <Space c={[0.6, 0.8, 0.9]} k={72} H={300} yaw={-90} pitch={10} aria="Tấm pin mặt trời và tia nắng">
      <Patch p={[1, 0.8, 0]} n={[0, 0, 1]} s={1.6} cls="pp3b" />
      <Patch p={P} n={n} s={1} cls="pp3c" />
      <Vec3 a={P} b={add(P, mul(n, 1.3))} cls="p3" label="n" />
      <Vec3 a={add(P, mul(L, 1.8))} b={add(P, mul(L, 0.15))} cls="a3" label="nắng" dx={-12} dy={-6} anchor="end" />
      <Arc3 o={P} a={add(P, n)} b={add(P, L)} r={0.5} label={<>{Math.round(hit)}°</>} lr={1.7} />
    </Space>
    <div className="fig-ctl">
      <Slider label="Độ nghiêng tấm pin" v={tilt} set={setTilt} min={0} max={70} step={5} show={tilt + '°'} />
      <Slider label="Độ cao mặt trời" v={sun} set={setSun} min={15} max={90} step={5} show={sun + '°'} />
    </div>
    <p className={'fig-eq' + (eff > 0.95 ? ' ok' : '')}><span>Góc giữa tia nắng và pháp tuyến khoảng {Math.round(hit)}°, tấm pin chạy <b>{Math.round(eff * 100)}%</b> công suất. Nghiêng tấm {Math.max(0, 90 - sun)}° là tối ưu.</span></p>
  </div>;
}
