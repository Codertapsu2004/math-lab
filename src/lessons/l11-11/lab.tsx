import { useState } from 'react';
import { useWarm } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Space, Solid, Line3, Pt3, Poly3, Plane3, Names, meet, lerp, add, mul, type P3 } from '../../ui/Space';
import { CUBE, CN, CC, SEGS, cv, rel, REL_NAME, segTex, type Rel } from '../../ui/Cube';
import { pickOne } from '../../ui/kit';

const ext = (a: P3, b: P3, k = 0.35): [P3, P3] => [lerp(a, b, -k), lerp(a, b, 1 + k)];

function newPair(): [[string, string], [string, string]] {
  for (;;) {
    const a = pickOne(SEGS), b = pickOne(SEGS);
    if (a === b) continue;
    if (rel(cv(a[0]), cv(a[1]), cv(b[0]), cv(b[1])) === 'trung') continue;
    return [a, b];
  }
}

/** Khởi động: hai đường thẳng trên hình lập phương ở vị trí nào? */
export function EdgePair() {
  const [p, setP] = useState(() => newPair());
  const [pick, setPick] = useState<Rel | null>(null);
  const warm = useWarm();
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const [a, b] = p, r = rel(cv(a[0]), cv(a[1]), cv(b[0]), cv(b[1]));
  const [a1, a2] = ext(cv(a[0]), cv(a[1])), [b1, b2] = ext(cv(b[0]), cv(b[1]));
  const X = r === 'cat' ? meet(cv(a[0]), cv(a[1]), cv(b[0]), cv(b[1])) : null;
  const answer = (x: Rel) => { if (pick) return; setPick(x); setScore(([s, n]) => [s + (x === r ? 1 : 0), n + 1]); };
  return <div className="fig nw">
    <Space c={CC} k={78} H={360} aria="Hình lập phương">
      <Solid V={CUBE.V} F={CUBE.F} />
      <Line3 a={a1} b={a2} cls="e3 r3" />
      <Line3 a={b1} b={b2} cls="e3 a3" />
      {X && pick && !warm && <Pt3 p={X} cls="pt3 ok" r={5} />}
      <Names pts={CUBE.V.map((v, i) => [v, CN[i]] as [P3, string])} c={CC} />
    </Space>
    <p>Đường thẳng <b style={{ color: 'var(--brand)' }}><M t={segTex(a)} /></b> và đường thẳng <b style={{ color: 'var(--accent)' }}><M t={segTex(b)} /></b> ở vị trí nào?</p>
    <div className="fig-btns">
      {(['cat', 'song-song', 'cheo'] as Rel[]).map(x => <button key={x} type="button" className={'tg' + (pick === x ? ' on' : '')} onClick={() => answer(x)}>{REL_NAME[x]}</button>)}
      <button type="button" className="tg" onClick={() => { setP(newPair()); setPick(null); }}>Cặp khác</button>
    </div>
    {pick && warm && <p className="fig-eq no"><span>Em chọn: {REL_NAME[pick]}. Hai đường thẳng không cắt nhau thì có phải luôn song song không? Học xong bài, em quay lại kiểm tra ở cuối bài.</span></p>}
    {pick && !warm && <p className={'fig-eq ' + (pick === r ? 'ok' : 'no')}><span>{pick === r ? 'Đúng' : 'Chưa đúng'}: hai đường thẳng {REL_NAME[r]}. {r === 'cheo' ? 'Không có mặt phẳng nào chứa cả hai, kéo dài mãi cũng không gặp nhau.' : r === 'song-song' ? 'Chúng cùng nằm trong một mặt phẳng và không có điểm chung.' : 'Chúng có đúng một điểm chung.'} Đúng {score[0]}/{score[1]} câu.</span></p>}
  </div>;
}

/** Thao tác: nâng đường thẳng b khỏi mặt phẳng chứa a. */
export function RelLab() {
  const [z, setZ] = useState(0.8);
  const [ang, setAng] = useState(35);
  const a1: P3 = [-2.2, -0.6, 0], a2: P3 = [2.2, -0.6, 0];
  const t = (ang * Math.PI) / 180, dir: P3 = [Math.cos(t), Math.sin(t), 0];
  const P: P3 = [0, 0.7, z];
  const b1 = add(P, mul(dir, -2.3)), b2 = add(P, mul(dir, 2.3));
  const r = rel(a1, a2, b1, b2);
  const X = r === 'cat' ? meet(a1, a2, b1, b2) : null;
  const foot: P3 = [P[0], P[1], 0];
  return <div className="fig nw">
    <Space c={[0, 0, 0.4]} k={70} H={340} aria="Hai đường thẳng">
      <Plane3 o={[0, 0, 0]} u={[2.6, 0, 0]} v={[0, 1.8, 0]} label="(P)" />
      <Line3 a={a1} b={a2} cls="e3 r3" />
      {Math.abs(z) > 0.01 && <><Plane3 o={[0, 0, z]} u={[2.6, 0, 0]} v={[0, 1.8, 0]} cls="pp3b" /><Line3 a={foot} b={P} cls="e3 x3" dash /></>}
      <Line3 a={b1} b={b2} cls="e3 a3" />
      <Pt3 p={P} label="M" cls="pt3" dx={8} dy={-10} />
      {X && <Pt3 p={X} cls="pt3 ok" r={5} />}
      <Pt3 p={a1} label="a" cls="pt3 br" r={0.1} dx={-8} dy={-8} anchor="end" />
      <Pt3 p={b2} label="b" cls="pt3" r={0.1} dx={6} dy={-6} />
    </Space>
    <div className="fig-ctl">
      <Slider label={<>Độ cao của <M t="b" /> so với <M t="(P)" /></>} v={z} set={setZ} min={0} max={1.2} step={0.1} show={z.toFixed(1).replace('.', ',')} />
      <Slider label={<>Góc giữa hướng của <M t="b" /> và <M t="a" /></>} v={ang} set={setAng} min={0} max={90} step={5} show={ang + '°'} />
    </div>
    <p className={'fig-eq ' + (r === 'cheo' ? 'no' : 'ok')}><span><M t="a" /> và <M t="b" /> {REL_NAME[r]}. {r === 'cheo' ? 'Không cùng nằm trong một mặt phẳng.' : r === 'song-song' ? 'Cùng nằm trong một mặt phẳng, không có điểm chung.' : 'Cùng nằm trong (P), có một điểm chung.'}</span></p>
  </div>;
}

/** Quan sát: ba mặt phẳng cắt nhau theo ba giao tuyến đồng quy hoặc song song. */
export function ThreeLab() {
  const [k, setK] = useState(0);
  const S: P3 = [-0.3, 0, 2.4];
  const A: P3 = [-1.5, -1.2, 0], B: P3 = k === 0 ? [1.4, -1.2, 0] : [1.4, -0.7, 0];
  const C: P3 = k === 0 ? [0.8, 1.1, 0] : [0.7, 0.4, 0], D: P3 = k === 0 ? [-0.9, 1.1, 0] : [-1.0, 1.25, 0];
  const E = k === 1 ? meet(A, B, D, C) : null;
  const d1 = add(S, [-1.4, 0, 0]), d2 = add(S, [2.2, 0, 0]);
  return <div className="fig nw">
    <div className="seg-tabs"><button type="button" className={k === 0 ? 'on' : ''} onClick={() => setK(0)}>Đáy hình thang, AB ∥ CD</button><button type="button" className={k === 1 ? 'on' : ''} onClick={() => setK(1)}>AB cắt CD</button></div>
    <Space c={[0.3, 0, 1.1]} k={74} H={380} yaw={-80} pitch={24} aria="Ba mặt phẳng và ba giao tuyến">
      <Poly3 pts={[S, A, B]} cls="fc3-a" />
      <Poly3 pts={[S, C, D]} cls="fc3-b" />
      <Solid V={[S, A, B, C, D]} F={[[1, 2, 3, 4], [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1]]} shade={false} />
      {k === 0 ? <><Line3 a={d1} b={d2} cls="e3 r3" /><Line3 a={A} b={B} cls="e3 g3" /><Line3 a={C} b={D} cls="e3 g3" /></>
        : E && <><Line3 a={B} b={E} cls="e3 x3" dash /><Line3 a={C} b={E} cls="e3 x3" dash /><Line3 a={S} b={lerp(S, E, 1.1)} cls="e3 r3" /><Pt3 p={E} label="E" cls="pt3 on" from={S} /></>}
      <Names pts={[[S, 'S'], [A, 'A'], [B, 'B'], [C, 'C'], [D, 'D']]} c={[0, 0, 0.9]} />
      {k === 0 && <Pt3 p={d2} label="d" cls="pt3 br" r={0.1} dx={4} dy={-8} />}
    </Space>
    <p className="fig-eq ok"><span>{k === 0
      ? <>Ba mặt phẳng <M t="(SAB)" />, <M t="(SCD)" />, <M t="(ABCD)" /> cắt nhau theo ba giao tuyến <M t="d" />, <M t="AB" />, <M t="CD" />. Vì <M t="AB\parallel CD" /> nên giao tuyến <M t="d" /> qua <M t="S" /> cũng song song với chúng.</>
      : <>Ba giao tuyến <M t="SE" />, <M t="AB" />, <M t="CD" /> cùng đi qua điểm <M t="E" />: chúng đồng quy.</>}</span></p>
  </div>;
}
