import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Plane, Curve, Dot, Seg } from '../../ui/Plane';
import { tx } from '../../ui/Seq';

/* ---------- Khởi động: bảng lũy thừa của 2 ---------- */
export function PowTable() {
  const [a, setA] = useState(3), [b, setB] = useState(5);
  const K = 11;
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Muốn nhân hai số trong hàng dưới, chỉ cần cộng hai số mũ ở hàng trên rồi tra ngược lại. Phép nhân khó được đổi thành phép cộng dễ.</p>
      <div className="vt-w"><table className="vt"><tbody>
        <tr><th>số mũ</th>{Array.from({ length: K }, (_, i) => <td key={i} className={i === a || i === b ? 'on' : i === a + b ? 'on2' : ''}>{i}</td>)}</tr>
        <tr><th>2 mũ</th>{Array.from({ length: K }, (_, i) => <td key={i} className={i === a || i === b ? 'on' : i === a + b ? 'on2' : ''}>{2 ** i}</td>)}</tr>
      </tbody></table></div>
      <div className="fig-ctl">
        <Slider label={<>Số thứ nhất <M t={`2^{${a}} = ${2 ** a}`} /></>} v={a} set={setA} min={0} max={5} step={1} />
        <Slider label={<>Số thứ hai <M t={`2^{${b}} = ${2 ** b}`} /></>} v={b} set={setB} min={0} max={5} step={1} />
      </div>
      <p className="fig-eq ok" style={{ margin: 0 }}><span><M t={`${2 ** a}\\cdot ${2 ** b} = 2^{${a} + ${b}} = 2^{${a + b}} = ${2 ** (a + b)}`} />.<Sol> Số mũ của 2 để được một số chính là <b>lôgarit cơ số 2</b> của số đó: <M t={`\\log_2 ${2 ** (a + b)} = ${a + b}`} />.</Sol></span></p>
      <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Hỏi ngược lại: 2 mũ mấy thì bằng 1000? Số mũ ấy không nằm trong bảng. Làm sao tìm ra nó?</p></Unsol>
    </div>
  );
}

/* ---------- Thao tác: lôgarit là số mũ ---------- */
const BS: [number, string][] = [[2, '2'], [10, '10'], [Math.E, 'e'], [0.5, '\\tfrac12']];
const XS = [0.125, 0.25, 0.5, 1, 2, 3, 4, 5, 8, 10, 16];
export function LogLab() {
  const [bi, setBi] = useState(0), [xi, setXi] = useState(8);
  const [a, at] = BS[bi], x = XS[xi], y = Math.log(x) / Math.log(a);
  const v = { x0: -4.2, x1: 4.2, y0: -1.5, y1: 17 };
  const xt = x < 1 ? tx(x, 3) : String(x);
  return (
    <div className="fig nw">
      <div className="seg-tabs">{BS.map(([, t], i) => <button key={i} type="button" className={i === bi ? 'on' : ''} onClick={() => setBi(i)}>Cơ số <M t={t} /></button>)}</div>
      <Plane v={v} H={300} step={0.5} label={1} ystep={1} ylabel={2}>
        <Seg x1={v.x0} y1={x} x2={v.x1} y2={x} cls="lim-l" />
        <Curve f={t => a ** t} n={400} />
        {Math.abs(y) < 4.2 && <><Seg x1={y} y1={0} x2={y} y2={x} cls="sg-dash" /><Dot x={y} y={x} r={7} cls="dt dt-v" /><Dot x={y} y={0} r={6} cls="dt dt-ok" /></>}
      </Plane>
      <div className="fig-ctl"><Slider label={<>Số <M t={`b = ${xt}`} /></>} v={xi} set={setXi} min={0} max={XS.length - 1} step={1} show={xt.replace('{,}', ',')} /></div>
      <p className="fig-eq ok" style={{ margin: 0 }}><span>Đi ngang từ <M t={`y = ${xt}`} /> tới đồ thị <M t={`y = ${at}^x`} />, rồi xuống trục hoành: <M t={`\\log_{${at}} ${xt} = ${tx(y, 3)}`} />, vì <M t={`${at}^{${tx(y, 3)}} ${Number.isInteger(+y.toFixed(6)) ? '=' : '\\approx'} ${xt}`} />.{Math.abs(y) >= 4.2 && ' (điểm nằm ngoài khung hình)'}</span></p>
    </div>
  );
}

/* ---------- Quan sát: thước lôgarit ---------- */
export function SlideRule() {
  const [a, setA] = useState(2), [b, setB] = useState(3);
  const W = 600, x0 = 20, L = 280, P = (v: number) => x0 + Math.log10(v) * L, off = Math.log10(a) * L;
  const ticks = [1, 1.5, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const bot = [...ticks, 15, 20, 30, 40, 50, 60, 80, 100];
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Hai thước chia vạch theo lôgarit: số <M t="v" /> đặt ở khoảng cách <M t="\log v" /> tính từ vạch 1. Trượt thước trên cho vạch 1 trùng với <M t="a" /> ở thước dưới.</p>
      <svg viewBox={`0 0 ${W} 150`} style={{ width: '100%', maxWidth: 600, display: 'block', margin: '0 auto' }} role="img" aria-label="Thước lôgarit">
        <rect x={x0 + off - 8} y={20} width={L + 16} height={44} rx={6} fill="var(--sun)" opacity={0.35} stroke="var(--edge)" strokeWidth={1.5} />
        {ticks.map(t => <g key={'t' + t}><line x1={P(t) + off} x2={P(t) + off} y1={64} y2={50} stroke="var(--edge)" strokeWidth={1.5} /><text x={P(t) + off} y={44} textAnchor="middle" className="pl-n">{t === 9 ? '' : String(t).replace('.', ',')}</text></g>)}
        <rect x={x0 - 8} y={66} width={2 * L + 16} height={44} rx={6} fill="var(--surface-2)" stroke="var(--edge)" strokeWidth={1.5} />
        {bot.map(t => <g key={'b' + t}><line x1={P(t)} x2={P(t)} y1={66} y2={80} stroke="var(--edge)" strokeWidth={1.5} /><text x={P(t)} y={96} textAnchor="middle" className="pl-n">{t === 9 || t === 7 ? '' : String(t).replace('.', ',')}</text></g>)}
        <line x1={P(b) + off} x2={P(b) + off} y1={10} y2={120} stroke="var(--accent)" strokeWidth={2.5} />
        <text x={P(b) + off} y={140} textAnchor="middle" className="pl-tag" style={{ fontSize: 15 }}>{tx(a * b, 2).replace('{,}', ',')}</text>
      </svg>
      <div className="fig-ctl">
        <Slider label={<M t={`a = ${tx(a, 1)}`} />} v={a} set={setA} min={1} max={9} step={0.5} />
        <Slider label={<M t={`b = ${tx(b, 1)}`} />} v={b} set={setB} min={1} max={9} step={0.5} />
      </div>
      <p className="fig-eq ok" style={{ margin: 0 }}><span>Đọc ở vạch đỏ: <M t={`\\log ${tx(a, 1)} + \\log ${tx(b, 1)} = \\log(${tx(a, 1)}\\cdot ${tx(b, 1)})`} />, nên thước dưới chỉ <M t={`${tx(a * b, 2)}`} />. Kĩ sư thời trước nhân chia bằng cách cộng trừ độ dài như vậy.</span></p>
    </div>
  );
}
