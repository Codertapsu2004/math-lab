import { useState } from 'react';
import { Sol, Unsol } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Plane, Drag, Dot } from '../../ui/Plane';
import { Out, Line, holds, ineqTex, lhs, signTex, type Ineq, type Sign } from '../../ui/Half';
import { num } from '../../lib/fmt';

const subst = (a: number, b: number, x: number, y: number) => `${a}\\cdot ${x < 0 ? `(${x})` : x} ${b < 0 ? '-' : '+'} ${Math.abs(b)}\\cdot ${y < 0 ? `(${y})` : y}`;
const snap = (v: number, k = 0.5) => Math.round(v / k) * k;

/* ---------- Khởi động: đi chợ với 200 nghìn ---------- */
export function Budget() {
  const [p, setP] = useState<[number, number]>([4, 2]);
  const [show, setShow] = useState(false);
  const cost = 20 * p[0] + 40 * p[1];
  const ok = cost <= 200;
  const q: Ineq = { a: 20, b: 40, c: 200, s: '<=' };
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Bạn có <b>200 nghìn đồng</b>. Cam giá 20 nghìn/kg, táo giá 40 nghìn/kg. Kéo điểm vàng: hoành độ là số kg cam <M t="x" />, tung độ là số kg táo <M t="y" />.</p>
      <Plane v={{ x0: -1, x1: 12, y0: -1, y1: 7 }} H={340}>
        {show && <><Out q={q} /><Out q={{ a: -1, b: 0, c: 0, s: '<=' }} /><Out q={{ a: 0, b: -1, c: 0, s: '<=' }} /></>}
        {show && <Line a={20} b={40} c={200} label="20x + 40y = 200" />}
        <Drag x={p[0]} y={p[1]} on={(x, y) => setP([Math.max(0, Math.min(11, snap(x))), Math.max(0, Math.min(6.5, snap(y)))])} cls={ok ? 'dg' : 'dg dg-bad'} label={`(${num(p[0])}; ${num(p[1])})`} />
      </Plane>
      <p className={'fb ' + (ok ? 'ok' : 'no')}>Tiền phải trả: <M t={`20\\cdot ${num(p[0])} + 40 \\cdot ${num(p[1])} = ${num(cost)}`} /> nghìn. {ok ? 'Đủ tiền.' : 'Không đủ tiền!'}</p>
      <Unsol><p className="fig-eq"><span>Có bao nhiêu cách mua mà đủ tiền? Thử kéo điểm tới nhiều chỗ: các điểm "đủ tiền" nằm ở đâu trên mặt phẳng, có hình dạng gì?</span></p></Unsol>
      <Sol><div className="fig-btns"><Toggle on={show} set={setShow}>Hiện vùng mua được</Toggle></div></Sol>
    </div>
  );
}

/* ---------- Các bước biểu diễn miền nghiệm ---------- */
const PRE: Ineq[] = [
  { a: 1, b: 2, c: 4, s: '<=' },
  { a: 2, b: -1, c: 2, s: '>' },
  { a: 1, b: 1, c: -2, s: '<' },
  { a: 3, b: 2, c: 6, s: '>=' },
];
export function DrawHP() {
  const [k, setK] = useState(0);
  const [st, setSt] = useState(1);
  const q = PRE[k];
  const onLine = Math.abs(q.c) < 1e-9;
  const T: [number, number] = onLine ? [1, 0] : [0, 0];
  const tOk = holds(q, T[0], T[1]);
  const strict = q.s === '<' || q.s === '>';
  const go = (i: number) => { setK(i); setSt(1); };
  return (
    <div className="fig nw">
      <div className="fig-btns">{PRE.map((x, i) => <Toggle key={i} on={k === i} set={() => go(i)}><M t={ineqTex(x)} /></Toggle>)}</div>
      <Plane v={{ x0: -5, x1: 6, y0: -4, y1: 5 }} H={360}>
        {st >= 3 && <Out q={q} />}
        <Line a={q.a} b={q.b} c={q.c} dash={strict} label="d" />
        {st >= 2 && <Dot x={T[0]} y={T[1]} cls={'dt ' + (tOk ? 'dt-v' : 'dt-y')} label={onLine ? 'M(1; 0)' : 'O'} dx={8} dy={18} />}
      </Plane>
      <ol className="tight">
        <li>Vẽ đường thẳng <M t={`d:\\ ${lhs(q.a, q.b)} = ${q.c}`} />{strict ? ' bằng nét đứt, vì dấu ngặt nên bờ không thuộc miền nghiệm.' : ' bằng nét liền, vì bờ thuộc miền nghiệm.'}</li>
        {st >= 2 && <li>Lấy điểm {onLine ? <><M t="M(1;\,0)" /> (vì O nằm trên d)</> : <>gốc <M t="O(0;\,0)" /></>} không nằm trên <M t="d" />. Thay vào: <M t={`${subst(q.a, q.b, T[0], T[1])} = ${q.a * T[0] + q.b * T[1]}`} />, so với <M t={`${q.c}`} />: bất đẳng thức <b>{tOk ? 'đúng' : 'sai'}</b>.</li>}
        {st >= 3 && <li>Vậy nửa mặt phẳng {tOk ? 'chứa' : 'không chứa'} điểm thử là miền nghiệm. Tô phần còn lại (phần bị loại). Miền nghiệm là phần <b>không bị tô</b>{strict ? ', không kể bờ d' : ', kể cả bờ d'}.</li>}
      </ol>
      <div className="fig-btns">
        <button type="button" className="tg on" disabled={st >= 3} onClick={() => setSt(st + 1)}>Bước tiếp</button>
        <button type="button" className="tg" disabled={st <= 1} onClick={() => setSt(st - 1)}>Quay lại</button>
        <span className="muted">Bước {st}/3</span>
      </div>
    </div>
  );
}

/* ---------- Tự do: hệ số, dấu, điểm thử kéo được ---------- */
const SIGNS: Sign[] = ['<', '<=', '>', '>='];
export function HalfLab() {
  const [a, setA] = useState(1), [b, setB] = useState(-1), [c, setC] = useState(1);
  const [s, setS] = useState<Sign>('<=');
  const [M0, setM] = useState<[number, number]>([2, 3]);
  const q: Ineq = { a, b, c, s };
  const v = a * M0[0] + b * M0[1];
  const ok = holds(q, M0[0], M0[1]);
  const deg = a === 0 && b === 0;
  return (
    <div className="fig nw">
      <p className="fig-eq"><M t={deg ? `0 ${signTex(s)} ${c}` : ineqTex(q)} /></p>
      <div className="fig-btns">{SIGNS.map(x => <Toggle key={x} on={s === x} set={() => setS(x)}><M t={signTex(x)} /></Toggle>)}</div>
      <Slider label={<M t="a" />} v={a} min={-4} max={4} step={1} set={setA} />
      <Slider label={<M t="b" />} v={b} min={-4} max={4} step={1} set={setB} />
      <Slider label={<M t="c" />} v={c} min={-6} max={6} step={1} set={setC} />
      <Plane v={{ x0: -5, x1: 6, y0: -4, y1: 5 }} H={360}>
        {!deg && <><Out q={q} /><Line a={a} b={b} c={c} dash={s === '<' || s === '>'} label="d" /></>}
        <Drag x={M0[0]} y={M0[1]} on={(x, y) => setM([snap(x), snap(y)])} cls={ok ? 'dg' : 'dg dg-bad'} label="M" />
      </Plane>
      <p className={'fb ' + (ok ? 'ok' : 'no')}>Tại <M t={`M(${num(M0[0])};\\,${num(M0[1])})`} />: <M t={`${lhs(a, b)} = ${num(v)}`} />. {ok ? 'M thuộc miền nghiệm.' : 'M không thuộc miền nghiệm.'}</p>
      {deg && <p className="muted">Khi <M t="a = b = 0" /> đây không còn là bất phương trình bậc nhất hai ẩn.</p>}
    </div>
  );
}
