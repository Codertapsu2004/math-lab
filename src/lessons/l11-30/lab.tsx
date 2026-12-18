import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider } from '../../ui/Slider';
import { Tabs } from '../../ui/Tabs';

const n2 = (x: number) => x.toFixed(2).replace('.', '{,}');
const n3 = (x: number) => x.toFixed(3).replace('.', '{,}');
const sh = (x: number) => x.toFixed(2).replace('.', ',');

/** Khởi động: hai xạ thủ bắn độc lập. */
export function ShootSim() {
  const [p, setP] = useState(0.8), [q, setQ] = useState(0.7), [st, setSt] = useState({ n: 0, ab: 0 }), [last, setLast] = useState<boolean[][]>([]);
  const go = (m: number) => { const s = { ...st }, L: boolean[][] = []; for (let i = 0; i < m; i++) { const a = Math.random() < p, b = Math.random() < q; s.n++; if (a && b) s.ab++; if (i < 20) L.push([a, b]); } setSt(s); setLast(L); };
  const reset = () => { setSt({ n: 0, ab: 0 }); setLast([]); };
  return <div className="fig nw">
    <div className="fig-ctl">
      <Slider label="Xạ thủ 1 trúng" v={p} set={v => { setP(v); reset(); }} min={0.1} max={1} step={0.05} show={sh(p)} />
      <Slider label="Xạ thủ 2 trúng" v={q} set={v => { setQ(v); reset(); }} min={0.1} max={1} step={0.05} show={sh(q)} />
    </div>
    <div className="fig-btns">
      <button type="button" className="tg" onClick={() => go(20)}>Bắn 20 lượt</button>
      <button type="button" className="tg" onClick={() => go(1000)}>Bắn 1000 lượt</button>
      <button type="button" className="tg" onClick={reset}>Xóa</button>
    </div>
    {last.length > 0 && <div className="cardg" aria-label="Kết quả các lượt đầu">{last.map(([a, b], i) => <span key={i} className={a && b ? 'in' : ''}>{a ? '●' : '○'}{b ? '●' : '○'}</span>)}</div>}
    <p className="fig-eq"><span>{st.n ? <>Sau {st.n} lượt, tần suất cả hai cùng trúng là <M t={n3(st.ab / st.n)} />.</> : 'Chưa bắn lượt nào. Mỗi ô là một lượt: chấm đặc là trúng.'}</span></p>
    <Unsol><p className="fig-eq no" style={{ margin: 0 }}>Không cần bắn thử, có cách nào tính trước tần suất này chỉ từ hai khả năng trúng của mỗi xạ thủ không?</p></Unsol>
    <Sol><p className="fig-eq ok"><span>So sánh với tích <M t={`${n2(p)}\\cdot ${n2(q)} = ${n3(p * q)}`} />.</span></p></Sol>
  </div>;
}

const EVS: { t: string; tex: string; on: [boolean, boolean][] }[] = [
  { t: 'cả hai', tex: 'AB', on: [[true, true]] },
  { t: 'đúng một', tex: 'A\\overline{B}\\cup\\overline{A}B', on: [[true, false], [false, true]] },
  { t: 'ít nhất một', tex: 'A\\cup B', on: [[true, true], [true, false], [false, true]] },
  { t: 'không ai', tex: '\\overline{A}\\,\\overline{B}', on: [[false, false]] },
];
/** Thao tác: sơ đồ cây. */
export function TreeLab() {
  const [p, setP] = useState(0.6), [q, setQ] = useState(0.5), [k, setK] = useState(0);
  const E = EVS[k], has = (a: boolean, b: boolean) => E.on.some(([x, y]) => x === a && y === b);
  const W = 520, H = 300, x0 = 40, x1 = 210, x2 = 380;
  const ya = (a: boolean) => (a ? 85 : 215), yb = (a: boolean, b: boolean) => ya(a) + (b ? -48 : 48);
  const pr = (a: boolean, b: boolean) => (a ? p : 1 - p) * (b ? q : 1 - q);
  const total = E.on.reduce((s, [a, b]) => s + pr(a, b), 0);
  const L = [true, false];
  return <div className="fig nw">
    <Tabs items={EVS.map(e => e.t)} k={k} set={setK} />
    <svg className="sc tree" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Sơ đồ cây hai lần bắn">
      <rect width={W} height={H} rx="10" className="pl-bg" />
      {L.map(a => <g key={String(a)}>
        <line x1={x0} y1={150} x2={x1} y2={ya(a)} className={'br' + (L.some(b => has(a, b)) ? ' on' : '')} />
        <text x={(x0 + x1) / 2 - 6} y={(150 + ya(a)) / 2 + (a ? -10 : 22)}>{sh(a ? p : 1 - p)}</text>
        {L.map(b => <g key={String(b)}>
          <line x1={x1} y1={ya(a)} x2={x2} y2={yb(a, b)} className={'br' + (has(a, b) ? ' on' : '')} />
          <text x={(x1 + x2) / 2} y={(ya(a) + yb(a, b)) / 2 + (b ? -8 : 18)}>{sh(b ? q : 1 - q)}</text>
          <circle cx={x2} cy={yb(a, b)} r={7} className={'nd' + (has(a, b) ? ' on' : '')} />
          <text x={x2 + 14} y={yb(a, b) + 5}>{a ? 'T' : 'X'}{b ? 'T' : 'X'}: {sh(pr(a, b))}</text>
        </g>)}
        <circle cx={x1} cy={ya(a)} r={7} className="nd" />
        <text x={x1 - 6} y={ya(a) + (a ? -14 : 26)}>{a ? 'A' : 'Ā'}</text>
      </g>)}
      <circle cx={x0} cy={150} r={7} className="nd" />
    </svg>
    <div className="fig-ctl">
      <Slider label={<><M t="P(A)" /></>} v={p} set={setP} min={0.1} max={0.9} step={0.05} show={sh(p)} />
      <Slider label={<><M t="P(B)" /></>} v={q} set={setQ} min={0.1} max={0.9} step={0.05} show={sh(q)} />
    </div>
    <p className="fig-eq ok"><span>T là trúng, X là trượt. Nhân dọc theo mỗi nhánh, cộng các nhánh được tô: <M t={`P(${E.tex}) = ${E.on.map(([a, b]) => `${n2(a ? p : 1 - p)}\\cdot ${n2(b ? q : 1 - q)}`).join(' + ')} = ${n3(total)}`} />.</span></p>
  </div>;
}

/** Quan sát: mô hình diện tích. */
export function AreaLab() {
  const [p, setP] = useState(0.6), [q, setQ] = useState(0.4);
  const S = 260, x0 = 40, y0 = 20;
  return <div className="fig nw">
    <svg className="sc" viewBox="0 0 420 310" role="img" aria-label="Hình vuông đơn vị chia theo P(A) và P(B)">
      <rect width={420} height={310} rx="10" className="pl-bg" />
      <rect x={x0} y={y0} width={S} height={S} className="vn-u" />
      <rect x={x0} y={y0} width={S * p} height={S} fill="color-mix(in oklab,var(--brand) 22%,transparent)" />
      <rect x={x0} y={y0} width={S} height={S * q} fill="color-mix(in oklab,var(--accent) 22%,transparent)" />
      <rect x={x0} y={y0} width={S * p} height={S * q} className="vn-hl" stroke="var(--ink)" strokeWidth={2} />
      <text x={x0 + (S * p) / 2} y={y0 + S + 22} textAnchor="middle" className="vn-t a">A: {sh(p)}</text>
      <text x={x0 + S + 12} y={y0 + (S * q) / 2 + 6} className="vn-t b">B: {sh(q)}</text>
      <text x={x0 + (S * p) / 2} y={y0 + (S * q) / 2 + 6} textAnchor="middle" className="vn-t">AB</text>
    </svg>
    <div className="fig-ctl">
      <Slider label={<M t="P(A)" />} v={p} set={setP} min={0.1} max={0.9} step={0.05} show={sh(p)} />
      <Slider label={<M t="P(B)" />} v={q} set={setQ} min={0.1} max={0.9} step={0.05} show={sh(q)} />
    </div>
    <p className="fig-eq ok"><span>Hình vuông có diện tích 1. <M t="A" /> chiếm dải dọc rộng <M t={n2(p)} />, <M t="B" /> chiếm dải ngang cao <M t={n2(q)} />. Vì hai cách chia không phụ thuộc nhau, phần chung là hình chữ nhật có diện tích <M t={`${n2(p)}\\cdot ${n2(q)} = ${n3(p * q)}`} />.</span></p>
  </div>;
}
