import { useState } from 'react';
import { useWarm } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Path, Seg } from '../../ui/Plane';
import { Hist, GTable, gN, gMean, gQ, gMode, gEdge, gMid, ivl, tex, type G } from '../../ui/Group';
import { HEIGHTS, groupOf } from '../../ui/heights';

const H5 = groupOf(HEIGHTS, 150, 5, 5);
/** Số giá trị (xấp xỉ) nhỏ hơn x, coi các giá trị trải đều trong nhóm. */
function below(g: G, x: number) {
  let C = 0;
  for (let i = 0; i < g.c.length; i++) {
    const a = gEdge(g, i), b = gEdge(g, i + 1);
    if (x >= b) C += g.c[i]; else { if (x > a) C += (g.c[i] * (x - a)) / g.h; break; }
  }
  return C;
}
function Fill({ g, x }: { g: G; x: number }) {
  return <>{g.c.map((k, i) => {
    const a = gEdge(g, i), b = Math.min(gEdge(g, i + 1), x);
    return b > a ? <Path key={i} close cls="bar-fill" pts={[[a, 0], [b, 0], [b, k], [a, k]]} /> : null;
  })}</>;
}

/* ---------- Khởi động: chia đôi biểu đồ ---------- */
export function HalfGuess() {
  const [x, setX] = useState(170);
  const warm = useWarm();
  const L = below(H5, x), N = gN(H5), ok = Math.abs(L - N / 2) < 0.6;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Kéo vạch đứng để chia 40 bạn thành hai nửa bằng nhau: 20 bạn thấp hơn, 20 bạn cao hơn. Vạch phải đặt ở đâu?</p>
      <Hist g={H5} H={250} marks={[{ x, label: `${tex(x, 1).replace('{,}', ',')}`, cls: ok ? 'mk-b' : 'mk-a' }]}><Fill g={H5} x={x} /></Hist>
      <div className="fig-ctl"><Slider label={<>Vạch tại <M t={`x = ${tex(x, 1)}`} /></>} v={x} set={setX} min={150} max={175} step={0.5} /></div>
      <p className={'fig-eq ' + (ok ? 'ok' : '')} style={{ margin: 0 }}>Bên trái vạch có khoảng <M t={tex(L, 1)} /> bạn, bên phải khoảng <M t={tex(N - L, 1)} /> bạn. {ok ? warm ? <>Đã cân! Nhưng phải thử mãi mới được. Có cách nào tính thẳng ra vị trí này không?</> : <>Đây chính là trung vị của mẫu ghép nhóm, khoảng <M t={`${tex(gQ(H5, 0.5).v)}`} /> cm.</> : 'Chưa cân, thử dịch vạch tiếp.'}</p>
    </div>
  );
}

/* ---------- Thao tác: tính trung vị và tứ phân vị ---------- */
const PS: [string, number, string][] = [['Q_1', 0.25, '\\tfrac{n}{4}'], ['M_e = Q_2', 0.5, '\\tfrac{n}{2}'], ['Q_3', 0.75, '\\tfrac{3n}{4}']];
export function QLab() {
  const [t, setT] = useState(1);
  const [name, p, pt] = PS[t], q = gQ(H5, p), N = gN(H5);
  const u = gEdge(H5, q.m);
  return (
    <div className="fig nw">
      <div className="seg-tabs">{PS.map((x, i) => <button key={i} type="button" className={i === t ? 'on' : ''} onClick={() => setT(i)}><M t={x[0]} /></button>)}</div>
      <Hist g={H5} H={260} hi={[q.m]} marks={[{ x: q.v, label: name.split(' ')[0].replace('_', ''), cls: 'mk-b' }]}><Fill g={H5} x={q.v} /></Hist>
      <GTable g={H5} cum hi={[q.m]} />
      <ol className="todo">
        <li><M t={`${pt} = ${tex(p * N)}`} />. Tần số tích lũy vượt <M t={tex(p * N)} /> lần đầu ở nhóm <M t={ivl(H5, q.m)} />: đó là nhóm chứa <M t={name.split(' ')[0]} />.</li>
        <li>Trước nhóm này có <M t={`C = ${q.C}`} /> giá trị; nhóm có <M t={`n_m = ${H5.c[q.m]}`} /> giá trị, cần lấy thêm <M t={`${tex(p * N)} - ${q.C} = ${tex(p * N - q.C)}`} /> giá trị nữa.</li>
        <li>Coi các giá trị trải đều trong nhóm: <M t={`${name.split(' ')[0]} = ${u} + \\dfrac{${tex(p * N - q.C)}}{${H5.c[q.m]}}\\cdot ${H5.h} = ${tex(q.v)}`} />.</li>
      </ol>
    </div>
  );
}

/* ---------- Quan sát: trung bình, trung vị, mốt ---------- */
export function CenterLab() {
  const [c, setC] = useState([2, 5, 12, 8, 4, 2]);
  const g: G = { a: 0, h: 10, c };
  const mean = gMean(g), med = gQ(g, 0.5).v, mo = gMode(g);
  const set = (i: number, d: number) => setC(c.map((x, j) => (j === i ? Math.max(0, Math.min(20, x + d)) : x)));
  const m = mo.m, L = gEdge(g, m), R = gEdge(g, m + 1), pl = c[m - 1] ?? 0, pr = c[m + 1] ?? 0;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Điểm thi (thang 60) của một nhóm học sinh. Dùng nút + và − để đổi tần số, xem ba số đặc trưng di chuyển.</p>
      <Hist g={g} H={280} ymax={24} ystep={4} marks={[{ x: mean, label: 'x̄', cls: 'mk-a' }, { x: med, label: 'Me', cls: 'mk-b' }, { x: mo.v, label: 'Mo', cls: 'mk-c' }]}>
        <Seg x1={L} y1={c[m]} x2={R} y2={pr} cls="sg-d" />
        <Seg x1={R} y1={c[m]} x2={L} y2={pl} cls="sg-d" />
      </Hist>
      <div className="pm-row">{c.map((k, i) => <span key={i}><button type="button" className="tg" onClick={() => set(i, -1)}>−</button><b>{`[${gEdge(g, i)};${gEdge(g, i + 1)})`}</b><button type="button" className="tg" onClick={() => set(i, 1)}>+</button></span>)}</div>
      <p className="fig-eq" style={{ margin: 0 }}><M t={`\\bar x = \\dfrac{\\sum n_i c_i}{n} \\approx ${tex(mean)}`} />, <M t={`M_e \\approx ${tex(med)}`} />, <M t={`M_o = ${L} + \\dfrac{${c[m]} - ${pl}}{(${c[m]} - ${pl}) + (${c[m]} - ${pr})}\\cdot 10 \\approx ${tex(mo.v)}`} />.</p>
      <p className="muted" style={{ margin: 0 }}>Mốt nằm ở giao điểm hai đoạn chéo trong cột cao nhất. Kéo dài đuôi bên phải (tăng hai nhóm cuối): trung bình bị kéo theo nhiều nhất, mốt gần như đứng yên.</p>
      <p className="muted" style={{ margin: 0 }}>Giá trị đại diện các nhóm: {c.map((_, i) => gMid(g, i)).join('; ')}.</p>
    </div>
  );
}
