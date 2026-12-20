import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Plane, Curve, Dot, Seg, Band } from '../../ui/Plane';
import { tx } from '../../ui/Seq';

/* ---------- Khởi động: bao lâu thì tiền gấp đôi ---------- */
export function DoubleLab() {
  const [r, setR] = useState(7);
  const t = Math.log(2) / Math.log(1 + r / 100);
  const v = { x0: -1.5, x1: 21, y0: -25, y1: 420 };
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Gửi 100 triệu đồng, lãi kép <M t="r\%" /> một năm. Sau bao nhiêu năm số tiền gấp đôi? Ta cần giải phương trình <M t="100(1 + r)^t = 200" />, ẩn nằm ở số mũ.</p>
      <Plane v={v} H={280} step={1} label={5} ystep={25} ylabel={100}>
        <Seg x1={v.x0} y1={200} x2={v.x1} y2={200} cls="lim-l" />
        <Curve f={x => 100 * (1 + r / 100) ** x} from={0} />
        <Seg x1={t} y1={0} x2={t} y2={200} cls="sg-dash" />
        <Dot x={t} y={200} r={7} cls="dt dt-v" />
      </Plane>
      <div className="fig-ctl"><Slider label={<>Lãi suất <M t={`r = ${r}\\%`} /></>} v={r} set={setR} min={3} max={15} step={1} /></div>
      <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Đồ thị cho thấy có một thời điểm tiền gấp đôi. Nhưng ẩn <M t="t" /> nằm ở số mũ: làm sao tính ra nó cho đúng, không cần dò trên hình?</p></Unsol>
      <Sol><p className="fig-eq ok" style={{ margin: 0 }}><span><M t={`1{,}${String(r).padStart(2, '0')}^t = 2 \\iff t = \\log_{1{,}${String(r).padStart(2, '0')}} 2 \\approx ${tx(t, 2)}`} /> năm. Mẹo nhẩm "quy tắc 72": <M t={`72 : ${r} \\approx ${tx(72 / r, 1)}`} />, khá sát.</span></p></Sol>
    </div>
  );
}

/* ---------- Thao tác: giải bằng đồ thị ---------- */
const AS: [number, string][] = [[2, '2'], [3, '3'], [0.5, '\\tfrac12']];
export function SolveLab() {
  const [k, setK] = useState(0), [ai, setAi] = useState(0), [b, setB] = useState(4);
  const [a, at] = AS[ai];
  const expo = k === 0;
  const sol = expo ? (b > 0 ? Math.log(b) / Math.log(a) : NaN) : a ** b;
  const v = expo ? { x0: -4.5, x1: 4.5, y0: -2.5, y1: 9 } : { x0: -1, x1: 9.5, y0: -4.5, y1: 4.5 };
  const bv = expo ? b : b / 2;
  const x = expo ? sol : a ** bv;
  return (
    <div className="fig nw">
      <div className="seg-tabs">
        <button type="button" className={expo ? 'on' : ''} onClick={() => { setK(0); setB(4); }}>Phương trình mũ</button>
        <button type="button" className={!expo ? 'on' : ''} onClick={() => { setK(1); setB(2); }}>Phương trình lôgarit</button>
        {AS.map(([, t], i) => <button key={i} type="button" className={i === ai ? 'on' : ''} onClick={() => setAi(i)}>Cơ số <M t={t} /></button>)}
      </div>
      <Plane v={v} H={300} step={0.5} label={1} ystep={0.5} ylabel={1}>
        <Seg x1={v.x0} y1={bv} x2={v.x1} y2={bv} cls="lim-l" />
        {expo ? <Curve f={t => a ** t} n={400} /> : <Curve f={t => Math.log(t) / Math.log(a)} from={0.001} n={600} cls="cv-3" />}
        {isFinite(x) && x > v.x0 && x < v.x1 && <><Seg x1={x} y1={0} x2={x} y2={bv} cls="sg-dash" /><Dot x={x} y={bv} r={7} cls="dt dt-v" /><Dot x={x} y={0} r={6} cls="dt dt-ok" /></>}
      </Plane>
      <div className="fig-ctl">{expo
        ? <Slider label={<>Vế phải <M t={`b = ${b}`} /></>} v={b} set={setB} min={-2} max={8} step={1} />
        : <Slider label={<>Vế phải <M t={`b = ${tx(bv, 1)}`} /></>} v={b} set={setB} min={-6} max={6} step={1} show={tx(bv, 1).replace('{,}', ',')} />}</div>
      <p className={'fig-eq' + (isFinite(x) ? ' ok' : '')} style={{ margin: 0 }}><span>{expo
        ? (b > 0 ? <><M t={`${at}^x = ${b} \\iff x = \\log_{${at}} ${b} ${Math.abs(sol - Math.round(sol)) < 1e-9 ? '=' : '\\approx'} ${tx(sol, 3)}`} />. Đường ngang luôn cắt đồ thị đúng một lần khi <M t="b > 0" />.</> : <><M t={`${at}^x = ${b}`} /> vô nghiệm vì <M t={`${at}^x > 0`} /> với mọi <M t="x" />: đường ngang nằm dưới đồ thị.</>)
        : <><M t={`\\log_{${at}} x = ${tx(bv, 1)} \\iff x = ${at}^{${tx(bv, 1)}} ${Math.abs(x * 1000 - Math.round(x * 1000)) < 1e-6 ? '=' : '\\approx'} ${tx(x, 3)}`} />. Với mọi <M t="b" />, phương trình lôgarit cơ bản luôn có đúng một nghiệm.</>}</span></p>
    </div>
  );
}

/* ---------- Quan sát: chiều của bất phương trình ---------- */
export function IneqLab() {
  const [up, setUp] = useState(true), [b, setB] = useState(4);
  const a = up ? 2 : 0.5, at = up ? '2' : '\\tfrac12';
  const c = Math.log(b) / Math.log(a);
  const v = { x0: -4.5, x1: 4.5, y0: -1.5, y1: 9 };
  const right = up;
  return (
    <div className="fig nw">
      <div className="fig-btns">
        <button type="button" className={'tg' + (up ? ' on' : '')} onClick={() => setUp(true)}>Cơ số 2</button>
        <button type="button" className={'tg' + (!up ? ' on' : '')} onClick={() => setUp(false)}>Cơ số 1/2</button>
      </div>
      <Plane v={v} H={300} step={0.5} label={1} ystep={0.5} ylabel={1}>
        <Seg x1={v.x0} y1={b} x2={v.x1} y2={b} cls="lim-l" />
        <Curve f={t => a ** t} n={300} from={right ? v.x0 : c} to={right ? c : v.x1} cls="cv-ghost" />
        <Curve f={t => a ** t} n={300} from={right ? c : v.x0} to={right ? v.x1 : c} />
        <Band from={right ? c : -99} to={right ? 99 : c} openL={right} openR={!right} cls="bd bd-y" />
      </Plane>
      <div className="fig-ctl"><Slider label={<M t={`b = ${b}`} />} v={b} set={setB} min={1} max={8} step={1} /></div>
      <p className="fig-eq ok" style={{ margin: 0 }}><span>Phần đồ thị nằm trên đường <M t={`y = ${b}`} /> ứng với nghiệm của <M t={`${at}^x > ${b}`} />: <M t={right ? `x > ${tx(c, 3)}` : `x < ${tx(c, 3)}`} />. {up ? 'Cơ số lớn hơn 1: giữ chiều bất đẳng thức.' : 'Cơ số nhỏ hơn 1: đổi chiều bất đẳng thức.'}</span></p>
    </div>
  );
}
