import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Plane, Drag, Dot, Path, Tag } from '../../ui/Plane';
import { Arrow, add, sub, mul, len, type V } from '../../ui/Vec';
import { num } from '../../lib/fmt';

const f2 = (v: number) => num(Math.round(v * 100) / 100);
const sn = (v: number) => Math.round(v * 2) / 2;
const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/* ---------- Khởi động: thuyền qua sông ---------- */
export function River() {
  const [w, setW] = useState(2);
  const [b, setB] = useState<V>([0, 4]);
  const O: V = [-1, -3.5], r = add(b, [w, 0]);
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Thuyền mũi hướng theo mũi tên xanh, dòng nước đẩy theo mũi tên hồng. Thuyền thật sự đi theo mũi tên đen. Kéo mũi xanh và đổi tốc độ dòng nước.</p>
      <Slider label="dòng nước" v={w} min={0} max={4} step={0.5} set={setW} />
      <Plane v={{ x0: -6, x1: 7, y0: -4.5, y1: 4.5 }} H={320} bare>
        <rect x="0" y="40" width="600" height="230" className="river" />
        <Arrow a={O} b={add(O, b)} cls="v1" label="thuyền" lx={-0.9} />
        {w > 0 && <Arrow a={add(O, b)} b={add(O, r)} cls="v2" label="nước" ly={0.35} />}
        <Arrow a={O} b={add(O, r)} cls="vs" label="thực tế" lx={0.9} ly={-0.3} />
        <Drag x={O[0] + b[0]} y={O[1] + b[1]} on={(x, y) => setB([cl(sn(x - O[0]), -4.5, 4.5), cl(sn(y - O[1]), 1, 7.5)])} />
      </Plane>
      <p className="fig-eq"><span>Tốc độ thật: <M t={`${f2(len(r))}`} />.<Unsol> Muốn thuyền sang <b>thẳng</b> bờ bên kia thì phải hướng mũi thuyền thế nào? Mũi tên đen liên quan gì tới hai mũi tên còn lại?</Unsol><Sol> Mũi tên đen là tổng của hai mũi tên xanh và hồng. Muốn sang thẳng bờ bên kia, mũi thuyền phải chếch ngược dòng sao cho tổng đó thẳng đứng.</Sol></span></p>
    </div>
  );
}

/* ---------- Cộng, trừ hai vectơ ---------- */
type Mode = 'tg' | 'hbh' | 'hieu';
export function AddLab() {
  const [u, setU] = useState<V>([3, 1]), [v, setV] = useState<V>([1, 2.5]), [m, setM] = useState<Mode>('tg');
  const O: V = [-3, -2.5];
  const s = add(u, v), d = sub(u, v);
  const on = (set: (p: V) => void) => (x: number, y: number) => set([cl(sn(x - O[0]), -2.5, 8.5), cl(sn(y - O[1]), -1.5, 6.5)]);
  return (
    <div className="fig nw">
      <div className="fig-btns"><Toggle on={m === 'tg'} set={() => setM('tg')}>Quy tắc ba điểm</Toggle><Toggle on={m === 'hbh'} set={() => setM('hbh')}>Quy tắc hình bình hành</Toggle><Toggle on={m === 'hieu'} set={() => setM('hieu')}>Hiệu hai vectơ</Toggle></div>
      <Plane v={{ x0: -6, x1: 6.5, y0: -4.5, y1: 4.5 }} H={330} step={0.5} label={1} noAxes noNums>
        {m === 'hbh' && <Path pts={[O, add(O, u), add(O, s), add(O, v)]} cls="pgram" close />}
        <Arrow a={O} b={add(O, u)} cls="v1" label="u" ly={-0.35} />
        {m !== 'tg' && <Arrow a={O} b={add(O, v)} cls="v2" label="v" lx={-0.35} />}
        {m === 'tg' && <Arrow a={add(O, u)} b={add(O, s)} cls="v2" label="v" lx={0.35} />}
        {m === 'hbh' && <><Arrow a={add(O, v)} b={add(O, s)} cls="vg" /><Arrow a={add(O, u)} b={add(O, s)} cls="vg" /></>}
        {m !== 'hieu' && <Arrow a={O} b={add(O, s)} cls="vs" label="u + v" lx={-0.6} ly={0.2} />}
        {m === 'hieu' && <><Arrow a={add(O, v)} b={add(O, u)} cls="v3" label="u − v" lx={0.5} /><Arrow a={O} b={add(O, mul(-1, v))} cls="vg" dash label="−v" lx={-0.4} /></>}
        <Tag x={O[0] - 0.3} y={O[1] - 0.4} anchor="end">O</Tag>
        <Drag x={O[0] + u[0]} y={O[1] + u[1]} on={on(setU)} />
        {m === 'tg' ? <Drag x={O[0] + s[0]} y={O[1] + s[1]} on={(x, y) => on(p => setV(sub(p, u)))(x, y)} /> : <Drag x={O[0] + v[0]} y={O[1] + v[1]} on={on(setV)} />}
      </Plane>
      {m !== 'hieu'
        ? <p className="fig-eq"><M t={`|\\vec u| = ${f2(len(u))},\\ |\\vec v| = ${f2(len(v))},\\ |\\vec u + \\vec v| = ${f2(len(s))} \\le ${f2(len(u) + len(v))} = |\\vec u| + |\\vec v|`} /></p>
        : <p className="fig-eq"><span>Mũi tên xanh lá nối <b>đầu mút của v</b> đến <b>đầu mút của u</b>: <M t={`|\\vec u - \\vec v| = ${f2(len(d))}`} />. Nó bằng <M t="\vec u + (-\vec v)" />.</span></p>}
    </div>
  );
}

/* ---------- Trọng tâm: ba vectơ nối đuôi quay về chỗ cũ ---------- */
export function Centroid() {
  const [A, setA] = useState<V>([-3.5, -2]), [B, setB] = useState<V>([3, -2.5]), [C, setC] = useState<V>([0.5, 3]);
  const [k, setK] = useState(0);
  const G: V = mul(1 / 3, add(add(A, B), C));
  const ga = sub(A, G), gb = sub(B, G), gc = sub(C, G);
  const p1 = add(G, ga), p2 = add(p1, gb), p3 = add(p2, gc);
  const on = (set: (p: V) => void) => (x: number, y: number) => set([cl(sn(x), -5.5, 5.5), cl(sn(y), -4, 4)]);
  return (
    <div className="fig nw">
      <div className="fig-btns"><Toggle on={k === 0} set={() => setK(0)}>Ba vectơ từ G</Toggle><Toggle on={k === 1} set={() => setK(1)}>Nối đuôi nhau</Toggle></div>
      <Plane v={{ x0: -6, x1: 6, y0: -4.5, y1: 4.5 }} H={340} bare>
        <Path pts={[A, B, C]} cls="tri" close />
        {k === 0 ? <><Arrow a={G} b={A} cls="v1" /><Arrow a={G} b={B} cls="v2" /><Arrow a={G} b={C} cls="v3" /></>
          : <><Arrow a={G} b={p1} cls="v1" /><Arrow a={p1} b={p2} cls="v2" /><Arrow a={p2} b={p3} cls="v3" /></>}
        <Dot x={G[0]} y={G[1]} label="G" />
        <Drag x={A[0]} y={A[1]} on={on(setA)} label="A" dx={-18} /><Drag x={B[0]} y={B[1]} on={on(setB)} label="B" /><Drag x={C[0]} y={C[1]} on={on(setC)} label="C" />
      </Plane>
      <p className="fig-eq"><span>{k === 0 ? <>Ba vectơ <M t="\overrightarrow{GA}, \overrightarrow{GB}, \overrightarrow{GC}" /> tỏa ra từ trọng tâm.</> : <>Đặt nối đuôi: mũi tên cuối luôn quay về đúng <M t="G" />, nên <M t="\overrightarrow{GA} + \overrightarrow{GB} + \overrightarrow{GC} = \vec 0" />.</>}</span></p>
    </div>
  );
}
