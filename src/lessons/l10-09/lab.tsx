import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Plane, Drag, Dot, Seg, Tag } from '../../ui/Plane';
import { Arrow, add, mul, len, type V } from '../../ui/Vec';
import { num } from '../../lib/fmt';

const f2 = (v: number) => num(Math.round(v * 100) / 100);
const sn = (v: number) => Math.round(v * 2) / 2;
const cl = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/* ---------- Khởi động: bước chân ---------- */
export function Steps() {
  const [n, setN] = useState(3);
  const a: V = [1.5, 0.5], O: V = [-5.5, -2.5];
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Mỗi bước chân dịch chuyển đúng vectơ <M t="\vec a" />. Đi <M t="n" /> bước liền nhau thì dịch chuyển tổng cộng là bao nhiêu?</p>
      <Slider label="số bước n" v={n} min={1} max={6} step={1} set={setN} />
      <Plane v={{ x0: -6.5, x1: 5.5, y0: -3.5, y1: 3 }} H={230} step={0.5} label={1} noAxes noNums>
        {Array.from({ length: n }, (_, i) => <Arrow key={i} a={add(O, mul(i, a))} b={add(O, mul(i + 1, a))} cls="v1" label={i === 0 ? 'a' : undefined} ly={0.4} />)}
        <Arrow a={[O[0], O[1] - 0.6]} b={add([O[0], O[1] - 0.6], mul(n, a))} cls="vs" label={`${n}a`} ly={-0.5} />
      </Plane>
      <Unsol><p className="fig-eq"><span>Mũi tên dưới cùng so với <M t="\vec a" /> thì dài gấp mấy lần, cùng hướng hay ngược hướng? Có cách nào viết gọn tổng <M t="\vec a + \vec a + \dots + \vec a" /> không?</span></p></Unsol>
      <Sol><p className="fig-eq ok"><M t={`\\underbrace{\\vec a + \\vec a + \\dots + \\vec a}_{${n}} = ${n}\\vec a,\\quad |${n}\\vec a| = ${n}|\\vec a|`} /></p></Sol>
    </div>
  );
}

/* ---------- Thanh trượt k ---------- */
export function ScaleLab() {
  const [u, setU] = useState<V>([2, 1]), [k, setK] = useState(1.5);
  const O: V = [0, 0], ku = mul(k, u);
  return (
    <div className="fig nw">
      <Slider label={<M t="k" />} v={k} min={-3} max={3} step={0.5} set={setK} />
      <Plane v={{ x0: -7, x1: 7, y0: -4.5, y1: 4.5 }} H={330} step={0.5} label={1} noAxes noNums>
        <Seg x1={-7 * u[0] * 3} y1={-7 * u[1] * 3} x2={7 * u[0] * 3} y2={7 * u[1] * 3} cls="sg-d" />
        <Arrow a={O} b={ku} cls="v2" label={`${num(k)}u`} lx={0.5} ly={-0.4} />
        <Arrow a={O} b={u} cls="v1" label="u" lx={-0.35} ly={0.35} />
        <Dot x={0} y={0} label="O" dx={-18} dy={18} />
        <Drag x={u[0]} y={u[1]} on={(x, y) => setU([cl(sn(x), -3.5, 3.5), cl(sn(y), -2.5, 2.5)])} />
      </Plane>
      <p className="fig-eq"><span><M t={`|${num(k)}\\vec u| = ${f2(Math.abs(k))}\\cdot ${f2(len(u))} = ${f2(len(ku))}`} />. {k > 0 ? 'Cùng hướng với u.' : k < 0 ? 'Ngược hướng với u.' : <>Bằng <M t="\vec 0" />.</>} Luôn nằm trên giá của <M t="\vec u" /> (đường nét đứt).</span></p>
    </div>
  );
}

/* ---------- Phân tích vectơ theo hai vectơ không cùng phương ---------- */
export function Decomp() {
  const a: V = [2, 0.5], b: V = [0.6, 1.6];
  const [P, setP] = useState<V>([4.6, 2.6]);
  const det = a[0] * b[1] - a[1] * b[0];
  const x = (P[0] * b[1] - P[1] * b[0]) / det, y = (a[0] * P[1] - a[1] * P[0]) / det;
  const xa = mul(x, a);
  const lines = [];
  for (let i = -6; i <= 6; i++) {
    lines.push(<Seg key={'a' + i} x1={i * b[0] - 8 * a[0]} y1={i * b[1] - 8 * a[1]} x2={i * b[0] + 8 * a[0]} y2={i * b[1] + 8 * a[1]} cls="lat" />);
    lines.push(<Seg key={'b' + i} x1={i * a[0] - 8 * b[0]} y1={i * a[1] - 8 * b[1]} x2={i * a[0] + 8 * b[0]} y2={i * a[1] + 8 * b[1]} cls="lat" />);
  }
  return (
    <div className="fig nw">
      <Plane v={{ x0: -6.5, x1: 6.5, y0: -4.5, y1: 4.5 }} H={330} bare>
        {lines}
        <Arrow a={[0, 0]} b={xa} cls="v1" label={`${f2(x)}a`} ly={-0.4} />
        <Arrow a={xa} b={P} cls="v2" label={`${f2(y)}b`} lx={0.6} />
        <Arrow a={[0, 0]} b={P} cls="vs" />
        <Arrow a={[0, 0]} b={a} cls="v1" /><Arrow a={[0, 0]} b={b} cls="v2" />
        <Tag x={-0.3} y={-0.45} anchor="end">O</Tag>
        <Drag x={P[0]} y={P[1]} on={(x, y) => { const h = (x * b[1] - y * b[0]) / det, k = (a[0] * y - a[1] * x) / det; const H = Math.abs(h - Math.round(h)) < 0.15 ? Math.round(h) : h, K = Math.abs(k - Math.round(k)) < 0.15 ? Math.round(k) : k; setP([cl(H * a[0] + K * b[0], -6, 6), cl(H * a[1] + K * b[1], -4, 4)]); }} label="P" />
      </Plane>
      <p className="fig-eq"><M t={`\\overrightarrow{OP} = ${f2(x)}\\,\\vec a ${y < 0 ? '-' : '+'} ${f2(Math.abs(y))}\\,\\vec b`} /></p>
      <p className="muted" style={{ margin: 0 }}>Lưới xiên dựng từ <M t="\vec a" /> (xanh) và <M t="\vec b" /> (hồng). Kéo P đến một nút lưới: hai hệ số thành số nguyên. Mỗi điểm chỉ có đúng một cặp số.</p>
    </div>
  );
}
