import { useState } from 'react';
import { Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Space, Solid, Line3, Pt3, Poly3, Plane3, Names, meet, lerp, type P3 } from '../../ui/Space';

/** Khởi động: bàn bốn chân dễ kênh, ghế ba chân thì không. */
export function Stool() {
  const [h, setH] = useState(0.3);
  const [three, setThree] = useState(false);
  const top = 1.6;
  const tips: P3[] = three ? [[-1.3, -1, 0], [1.3, -1, 0], [0, 1.3, 0]] : [[-1.2, -1, 0], [1.2, -1, 0], [1.2, 1, 0], [-1.2, 1, h]];
  const tops: P3[] = tips.map(p => [p[0] * 0.92, p[1] * 0.92, top]);
  const flat = three || Math.abs(h) < 0.005;
  return <div className="fig nw">
    <Space c={[0, 0, 0.7]} k={70} H={340} aria="Bàn đặt trên sàn">
      <Plane3 o={[0, 0, 0]} u={[2.3, 0, 0]} v={[0, 1.9, 0]} label="sàn" />
      <Poly3 pts={tops} cls="pl3b" />
      {tips.map((p, i) => <Line3 key={i} a={p} b={tops[i]} cls={'e3' + (!three && i === 3 && !flat ? ' a3' : '')} />)}
      {tips.map((p, i) => <Pt3 key={'p' + i} p={p} cls={'pt3' + (!three && i === 3 && !flat ? ' on' : '')} label={'ABCD'[i]} from={[0, 0, 0.8]} r={4} />)}
    </Space>
    <div className="fig-btns"><Toggle on={three} set={setThree}>Ghế ba chân</Toggle></div>
    <div className="fig-ctl">
      {!three && <Slider label="Chân D lệch so với sàn" v={h} set={setH} min={-0.4} max={0.4} step={0.05} show={(h > 0 ? '+' : '') + h.toFixed(2).replace('.', ',')} />}
    </div>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Vì sao ghế ba chân không bao giờ kênh, còn bàn bốn chân thì có thể? Cần mấy điểm để xác định đúng một mặt phẳng?</p></Unsol>
    <p className={'fig-eq ' + (flat ? 'ok' : 'no')}><span>{three ? 'Ba đầu chân A, B, C luôn cùng nằm trên sàn: ghế không bao giờ kênh.' : flat ? 'Bốn đầu chân cùng nằm trên sàn: bàn đứng vững.' : 'Đầu chân D không nằm trên mặt phẳng qua A, B, C: bàn bị kênh.'}</span></p>
  </div>;
}

type Shape = 'tu-dien' | 'chop-4' | 'chop-5';
function pyr(kind: Shape): { V: P3[]; F: number[][]; names: string[] } {
  const n = kind === 'tu-dien' ? 3 : kind === 'chop-4' ? 4 : 5;
  const base: P3[] = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 - Math.PI / n + (2 * Math.PI * i) / n; return [1.5 * Math.cos(a), 1.3 * Math.sin(a), 0] as P3; });
  const V: P3[] = [[0.1, 0.1, 2.5], ...base];
  const F = [base.map((_, i) => i + 1), ...base.map((_, i) => [0, i + 1, ((i + 1) % n) + 1])];
  return { V, F, names: ['S', ...'ABCDE'.slice(0, n).split('')] };
}

/** Thao tác: hình chóp, tứ diện xoay được, đếm đỉnh, cạnh, mặt. */
export function PyrLab() {
  const [kind, setKind] = useState<Shape>('chop-4');
  const [base, setBase] = useState(true);
  const { V, F, names } = pyr(kind);
  const n = V.length - 1;
  return <div className="fig nw">
    <div className="seg-tabs">{([['tu-dien', 'Tứ diện'], ['chop-4', 'Chóp tứ giác'], ['chop-5', 'Chóp ngũ giác']] as [Shape, string][]).map(([k, t]) => <button key={k} type="button" className={kind === k ? 'on' : ''} onClick={() => setKind(k)}>{t}</button>)}</div>
    <Space c={[0, 0, 1.1]} k={88} H={380} aria="Hình chóp">
      {base && <Poly3 pts={F[0].map(i => V[i])} cls="fc3-a" />}
      <Solid V={V} F={F} />
      <Names pts={V.map((p, i) => [p, names[i]] as [P3, string])} c={[0, 0, 1]} />
    </Space>
    <div className="fig-btns"><Toggle on={base} set={setBase}>Tô mặt đáy</Toggle></div>
    <p className="fig-eq"><span>{n + 1} đỉnh, {2 * n} cạnh, {n + 1} mặt ({n} mặt bên và 1 mặt đáy).{kind === 'tu-dien' ? ' Tứ diện có thể lấy mặt nào làm đáy cũng được.' : ''}</span></p>
  </div>;
}

const A: P3 = [-1.4, -1.3, 0], B: P3 = [0.8, -0.5, 0], C: P3 = [0.8, 0.5, 0], D: P3 = [-1.4, 1.3, 0], S: P3 = [-0.4, 0, 2.4];
const VQ = [S, A, B, C, D], FQ = [[1, 2, 3, 4], [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1]];

/** Quan sát: giao tuyến của hai mặt phẳng là đường thẳng qua hai điểm chung. */
export function MeetLab() {
  const [k, setK] = useState(0);
  const O = meet(A, C, B, D)!, E = meet(A, B, D, C)!;
  const P = k === 0 ? O : E;
  return <div className="fig nw">
    <div className="seg-tabs"><button type="button" className={k === 0 ? 'on' : ''} onClick={() => setK(0)}>(SAC) và (SBD)</button><button type="button" className={k === 1 ? 'on' : ''} onClick={() => setK(1)}>(SAB) và (SCD)</button></div>
    <Space c={[0.3, 0, 1]} k={80} H={380} yaw={-96} pitch={32} aria="Giao tuyến hai mặt phẳng">
      {k === 0 ? <><Poly3 pts={[S, A, C]} cls="fc3-a" /><Poly3 pts={[S, B, D]} cls="fc3-b" /></> : <><Poly3 pts={[S, A, E]} cls="fc3-a" /><Poly3 pts={[S, D, E]} cls="fc3-b" /></>}
      <Solid V={VQ} F={FQ} shade={false} extra={k === 0 ? [{ a: A, b: C, cls: 'e3 x3' }, { a: B, b: D, cls: 'e3 x3' }, { a: S, b: O, cls: 'e3 r3' }] : []} />
      {k === 1 && <><Line3 a={B} b={E} cls="e3 x3" dash /><Line3 a={C} b={E} cls="e3 x3" dash /><Line3 a={S} b={lerp(S, E, 1.15)} cls="e3 r3" /></>}
      <Names pts={[[S, 'S'], [A, 'A'], [B, 'B'], [C, 'C'], [D, 'D']]} c={[-0.2, 0, 0.9]} />
      <Pt3 p={P} label={k === 0 ? 'O' : 'E'} cls="pt3 on" from={S} />
    </Space>
    <p className="fig-eq ok"><span>{k === 0
      ? <>S là điểm chung thứ nhất. Trong đáy, <M t="AC" /> cắt <M t="BD" /> tại <M t="O" />, mà <M t="AC\subset(SAC)" />, <M t="BD\subset(SBD)" />, nên <M t="O" /> là điểm chung thứ hai. Giao tuyến là <M t="SO" />.</>
      : <>S là điểm chung thứ nhất. Kéo dài <M t="AB" /> và <M t="DC" /> cắt nhau tại <M t="E" />, nên <M t="E" /> là điểm chung thứ hai. Giao tuyến là <M t="SE" />.</>}</span></p>
  </div>;
}

/** Ứng dụng giao tuyến: tìm giao điểm của AM với (SBD) bằng mặt phẳng phụ (SAC). */
export function HitLab() {
  const [t, setT] = useState(0.5);
  const A2: P3 = [-1, -1, 0], B2: P3 = [1.3, -1, 0], C2: P3 = [1, 1, 0], D2: P3 = [-1.3, 1, 0], S2: P3 = [0, 0, 2.5];
  const O = meet(A2, C2, B2, D2)!, Mp = lerp(S2, C2, t), I = meet(A2, Mp, S2, O)!;
  return <div className="fig nw">
    <Space c={[0, 0, 1]} k={82} H={380} aria="Giao điểm đường thẳng và mặt phẳng">
      <Poly3 pts={[S2, A2, C2]} cls="fc3-a" />
      <Poly3 pts={[S2, B2, D2]} cls="fc3-b" />
      <Solid V={[S2, A2, B2, C2, D2]} F={FQ} shade={false} extra={[{ a: A2, b: C2, cls: 'e3 x3' }, { a: B2, b: D2, cls: 'e3 x3' }, { a: S2, b: O, cls: 'e3 g3' }, { a: A2, b: Mp, cls: 'e3 r3' }]} />
      <Names pts={[[S2, 'S'], [A2, 'A'], [B2, 'B'], [C2, 'C'], [D2, 'D']]} c={[0, 0, 0.9]} />
      <Pt3 p={O} label="O" from={S2} />
      <Pt3 p={Mp} label="M" cls="pt3 br" dx={10} dy={-6} />
      <Pt3 p={I} label="I" cls="pt3 on" dx={-12} dy={-10} anchor="end" />
    </Space>
    <div className="fig-ctl"><Slider label={<>Vị trí <M t="M" /> trên <M t="SC" /></>} v={t} set={setT} min={0.1} max={0.9} step={0.05} show={'SM = ' + t.toFixed(2).replace('.', ',') + '·SC'} /></div>
    <p className="fig-eq ok"><span>Trong mặt phẳng phụ <M t="(SAC)" /> (vàng), đường <M t="AM" /> cắt giao tuyến <M t="SO" /> tại <M t="I" />. Vì <M t="SO\subset(SBD)" /> nên <M t="I = AM\cap(SBD)" />.</span></p>
  </div>;
}
