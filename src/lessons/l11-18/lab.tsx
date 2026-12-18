import { useState } from 'react';
import { Unsol, useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Plane, Curve, Dot, Seg } from '../../ui/Plane';
import { tx, frac } from '../../ui/Seq';

const expTex = (t: number) => frac(Math.round(t * 4), 4);

/* ---------- Khởi động: vi khuẩn nhân đôi ---------- */
export function Bacteria() {
  const [t, setT] = useState(1.5);
  const solved = useSolved();
  const N = 2 ** t;
  const v = { x0: -0.6, x1: 6.4, y0: -6, y1: 70 };
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Một mẻ vi khuẩn cứ mỗi giờ nhân đôi. Ban đầu có 1 nghìn con. Sau <M t="t" /> giờ có <M t="2^t" /> nghìn con. Nhưng <M t="2^{1{,}5}" /> nghĩa là gì?</p>
      <Plane v={v} H={280} step={0.5} label={1} ystep={10} ylabel={20}>
        <Curve f={x => 2 ** x} from={0} />
        {[0, 1, 2, 3, 4, 5, 6].map(k => <Dot key={k} x={k} y={2 ** k} r={5} cls="dt dt-c" />)}
        <Seg x1={t} y1={0} x2={t} y2={N} cls="sg-dash" /><Seg x1={0} y1={N} x2={t} y2={N} cls="sg-dash" />
        <Dot x={t} y={N} r={8} cls="dt dt-v" />
      </Plane>
      <div className="fig-ctl"><Slider label={<>Thời gian <M t={`t = ${tx(t, 2)}`} /> giờ</>} v={t} set={setT} min={0} max={6} step={0.25} /></div>
      <p className="fig-eq ok" style={{ margin: 0 }}><span><M t={`2^{${expTex(t)}} \\approx ${tx(N, 3)}`} />{solved && Math.abs(t * 4 - Math.round(t) * 4) > 0.01 && <>. Ví dụ <M t="2^{1{,}5} = 2^{\tfrac32} = \sqrt{2^3} = \sqrt8 \approx 2{,}83" />: sau một giờ rưỡi, số vi khuẩn gấp <M t="\sqrt8" /> lần ban đầu.</>}</span></p>
      <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Máy tính cho ra con số, nhưng nhân 2 với chính nó "một lần rưỡi" là làm thế nào? Lũy thừa với số mũ không nguyên có nghĩa gì?</p></Unsol>
    </div>
  );
}

/* ---------- Thao tác: căn bậc n ---------- */
export function RootLab() {
  const [n, setN] = useState(2), [b, setB] = useState(4);
  const even = n % 2 === 0;
  const r = Math.abs(b) ** (1 / n) * (b < 0 ? -1 : 1);
  const roots = even ? (b > 0 ? [-r, r] : b === 0 ? [0] : []) : [r];
  const v = { x0: -3.2, x1: 3.2, y0: -9.5, y1: 9.5 };
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Căn bậc <M t="n" /> của <M t="b" /> là số <M t="a" /> sao cho <M t="a^n = b" />: đó là hoành độ giao điểm của đường <M t="y = x^n" /> với đường ngang <M t="y = b" />.</p>
      <Plane v={v} H={300} step={0.5} label={1} ystep={1} ylabel={2}>
        <Seg x1={v.x0} y1={b} x2={v.x1} y2={b} cls="lim-l" />
        <Curve f={x => x ** n} n={400} />
        {roots.map((x, i) => <g key={i}><Seg x1={x} y1={0} x2={x} y2={b} cls="sg-dash" /><Dot x={x} y={b} r={7} cls="dt dt-v" /></g>)}
      </Plane>
      <div className="fig-ctl">
        <Slider label={<>Bậc <M t={`n = ${n}`} /></>} v={n} set={setN} min={2} max={6} step={1} />
        <Slider label={<M t={`b = ${b}`} />} v={b} set={setB} min={-8} max={8} step={1} />
      </div>
      <p className={'fig-eq' + (roots.length ? ' ok' : '')} style={{ margin: 0 }}><span>{roots.length === 0
        ? <><M t={`n = ${n}`} /> chẵn và <M t={`b = ${b} < 0`} />: đường ngang không cắt đồ thị, nên không có căn bậc {n} của {b}.</>
        : even && b > 0
          ? <><M t={`n`} /> chẵn, <M t="b > 0" />: có hai căn trái dấu <M t={`\\pm ${tx(r, 3)}`} />. Kí hiệu <M t={`\\sqrt[${n}]{${b}} = ${tx(r, 3)}`} /> chỉ căn dương.</>
          : <><M t={`\\sqrt[${n}]{${b}} = ${tx(r, 3)}`} />{even ? '' : <>. Với <M t="n" /> lẻ, luôn có đúng một căn bậc {n}, kể cả khi <M t="b < 0" /></>}.</>}</span></p>
    </div>
  );
}

/* ---------- Quan sát: số mũ vô tỉ ---------- */
const R2 = ['1', '1{,}4', '1{,}41', '1{,}414', '1{,}4142', '1{,}41421', '1{,}414213'];
export function IrrLab() {
  const [k, setK] = useState(2);
  const rows = R2.slice(0, k + 1).map(s => { const r = +s.replace('{,}', '.'); return [s, 2 ** r] as [string, number]; });
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Muốn hiểu <M t="2^{\sqrt2}" />, ta lấy các số hữu tỉ <M t="r_n" /> ngày càng sát <M t="\sqrt2 = 1{,}41421\ldots" />. Với số mũ hữu tỉ, <M t="2^{r_n}" /> đã tính được.</p>
      <div className="vt-w"><table className="vt"><tbody>
        <tr><th><M t="r_n" /></th>{rows.map(([s], i) => <td key={i} className={i === k ? 'on' : ''}><M t={s} /></td>)}</tr>
        <tr><th><M t="2^{r_n}" /></th>{rows.map(([, y], i) => <td key={i} className={i === k ? 'on' : ''}><M t={tx(y, 6)} /></td>)}</tr>
      </tbody></table></div>
      <div className="fig-ctl"><Slider label={<>Số chữ số sau dấu phẩy: {k}</>} v={k} set={setK} min={0} max={R2.length - 1} step={1} /></div>
      <p className="fig-eq ok" style={{ margin: 0 }}><span>Dãy <M t="2^{r_n}" /> dần ổn định ở <M t={`${tx(2 ** Math.SQRT2, 6)}\\ldots`} />. Giới hạn đó chính là <M t="2^{\sqrt2}" />.</span></p>
    </div>
  );
}
