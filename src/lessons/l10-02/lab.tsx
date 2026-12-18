import { useState } from 'react';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';
import { Sol, Unsol } from '../../ui/Open';
import { NumLine, toIvs, ivTex, type Iv } from '../../ui/NumLine';

/* ---------- Phép toán trên khoảng, đoạn ---------- */
type S = { a: number; b: number; ca: boolean; cb: boolean; ia: boolean; ib: boolean };
const mem = (s: S) => (x: number) => (s.ia || x > s.a || (s.ca && x === s.a)) && (s.ib || x < s.b || (s.cb && x === s.b));
const one = (s: S): Iv[] => [{ a: s.ia ? -Infinity : s.a, b: s.ib ? Infinity : s.b, ca: !s.ia && s.ca, cb: !s.ib && s.cb }];
const OPS: [string, string, (p: boolean, q: boolean) => boolean][] = [
  ['A \\cap B', 'giao', (p, q) => p && q],
  ['A \\cup B', 'hợp', (p, q) => p || q],
  ['A \\setminus B', 'hiệu A trừ B', (p, q) => p && !q],
  ['B \\setminus A', 'hiệu B trừ A', (p, q) => q && !p],
  ['C_{\\mathbb{R}}A', 'phần bù của A', p => !p],
];
function SetCtl({ name, s, set, cls }: { name: string; s: S; set: (s: S) => void; cls: string }) {
  return (
    <div className={'ivc ' + cls}>
      <b>{name}</b>
      <div className="fig-btns">
        <Toggle on={s.ia} set={v => set({ ...s, ia: v })}><M t="-\infty" /></Toggle>
        {!s.ia && <Toggle on={s.ca} set={v => set({ ...s, ca: v })}>{s.ca ? 'Lấy mút trái [' : 'Bỏ mút trái ('}</Toggle>}
        {!s.ib && <Toggle on={s.cb} set={v => set({ ...s, cb: v })}>{s.cb ? 'Lấy mút phải ]' : 'Bỏ mút phải )'}</Toggle>}
        <Toggle on={s.ib} set={v => set({ ...s, ib: v })}><M t="+\infty" /></Toggle>
      </div>
      {!s.ia && <Slider label="mút trái" v={s.a} min={-6} max={6} step={1} set={v => set({ ...s, a: Math.min(v, s.b) })} />}
      {!s.ib && <Slider label="mút phải" v={s.b} min={-6} max={6} step={1} set={v => set({ ...s, b: Math.max(v, s.a) })} />}
    </div>
  );
}
export function IntervalLab() {
  const [A, setA] = useState<S>({ a: -3, b: 2, ca: true, cb: false, ia: false, ib: false });
  const [B, setB] = useState<S>({ a: 0, b: 4, ca: false, cb: true, ia: false, ib: false });
  const [k, setK] = useState(0);
  const [, , f] = OPS[k];
  const pts = [A.a, A.b, B.a, B.b].filter((_, i) => !(i === 0 && A.ia) && !(i === 1 && A.ib) && !(i === 2 && B.ia) && !(i === 3 && B.ib));
  const R = toIvs(x => f(mem(A)(x), mem(B)(x)), pts);
  const rows = k === 4 ? [{ ivs: one(A), label: 'A', cls: 'c1' }, { ivs: R, label: 'Kq', cls: 'c3' }] : [{ ivs: one(A), label: 'A', cls: 'c1' }, { ivs: one(B), label: 'B', cls: 'c2' }, { ivs: R, label: 'Kq', cls: 'c3' }];
  return (
    <div className="fig">
      <div className="ivc-row"><SetCtl name="Tập A" s={A} set={setA} cls="c1" /><SetCtl name="Tập B" s={B} set={setB} cls="c2" /></div>
      <div className="fig-btns">{OPS.map(([t], i) => <Toggle key={i} on={k === i} set={() => setK(i)}><M t={t} /></Toggle>)}</div>
      <NumLine lo={-7} hi={7} rows={rows} />
      <p className="fig-eq"><span><M t={`A = ${ivTex(one(A))}`} />{k !== 4 && <>,&nbsp; <M t={`B = ${ivTex(one(B))}`} /></>}</span></p>
      <p className="fig-eq"><b><M t={`${OPS[k][0]} = ${ivTex(R)}`} /></b></p>
    </div>
  );
}

/* ---------- Biểu đồ Ven: tô đúng vùng ---------- */
// bốn vùng: 0 chỉ A, 1 A∩B, 2 chỉ B, 3 ngoài cả hai (trong U)
const TARGET: [string, string, boolean[]][] = [
  ['A \\cap B', 'giao', [false, true, false, false]],
  ['A \\cup B', 'hợp', [true, true, true, false]],
  ['A \\setminus B', 'hiệu', [true, false, false, false]],
  ['B \\setminus A', 'hiệu', [false, false, true, false]],
  ['C_U A', 'phần bù của A trong U', [false, false, true, true]],
  ['C_U (A \\cup B)', 'phần bù của hợp', [false, false, false, true]],
];
export function VennPaint() {
  const [k, setK] = useState(0);
  const [on, setOn] = useState([false, false, false, false]);
  const [done, setDone] = useState(false);
  const tg = TARGET[k][2];
  const ok = on.every((v, i) => v === tg[i]);
  const flip = (i: number) => { if (!done) setOn(on.map((v, j) => j === i ? !v : v)); };
  const cls = (i: number) => 'vn-r' + (on[i] ? ' on' : '') + (done ? (on[i] === tg[i] ? '' : ' bad') : '');
  const go = (i: number) => { setK(i); setOn([false, false, false, false]); setDone(false); };
  return (
    <div className="fig">
      <div className="fig-btns">{TARGET.map(([t], i) => <Toggle key={i} on={k === i} set={() => go(i)}><M t={t} /></Toggle>)}</div>
      <p style={{ margin: '4px 0' }}>Bấm vào các vùng để tô tập <M t={TARGET[k][0]} />, rồi bấm <b>Kiểm tra</b>.</p>
      <svg className="vn" viewBox="0 0 520 300" role="img" aria-label="Biểu đồ Ven hai tập A, B trong U">
        <defs>
          <clipPath id="vA"><circle cx="205" cy="150" r="105" /></clipPath>
          <clipPath id="vB"><circle cx="315" cy="150" r="105" /></clipPath>
          <mask id="mNotB"><rect width="520" height="300" fill="#fff" /><circle cx="315" cy="150" r="105" fill="#000" /></mask>
          <mask id="mNotA"><rect width="520" height="300" fill="#fff" /><circle cx="205" cy="150" r="105" fill="#000" /></mask>
          <mask id="mOut"><rect width="520" height="300" fill="#fff" /><circle cx="205" cy="150" r="105" fill="#000" /><circle cx="315" cy="150" r="105" fill="#000" /></mask>
        </defs>
        <rect x="10" y="10" width="500" height="280" rx="18" className={cls(3)} mask="url(#mOut)" onClick={() => flip(3)} />
        <circle cx="205" cy="150" r="105" className={cls(0)} mask="url(#mNotB)" onClick={() => flip(0)} />
        <circle cx="315" cy="150" r="105" className={cls(2)} mask="url(#mNotA)" onClick={() => flip(2)} />
        <circle cx="315" cy="150" r="105" className={cls(1)} clipPath="url(#vA)" onClick={() => flip(1)} />
        <rect x="10" y="10" width="500" height="280" rx="18" className="vn-e" />
        <circle cx="205" cy="150" r="105" className="vn-e" /><circle cx="315" cy="150" r="105" className="vn-e" />
        <text x="30" y="40" className="vn-t">U</text><text x="140" y="80" className="vn-t">A</text><text x="370" y="80" className="vn-t">B</text>
      </svg>
      <div className="fig-btns">
        {!done ? <button type="button" className="tg on" onClick={() => setDone(true)}>Kiểm tra</button>
          : <><b className={'fb ' + (ok ? 'ok' : 'no')}>{ok ? 'Chính xác!' : 'Chưa đúng. Vùng viền đỏ là chỗ tô sai.'}</b><button type="button" className="tg" onClick={() => go(k)}>Làm lại</button>{ok && k < TARGET.length - 1 && <button type="button" className="tg" onClick={() => go(k + 1)}>Câu tiếp</button>}</>}
      </div>
    </div>
  );
}

/* ---------- Đếm bằng biểu đồ Ven ---------- */
export function VennCount() {
  const [a, setA0] = useState(25), [b, setB0] = useState(20), [i, setI0] = useState(8);
  // Giữ số "cả hai" luôn hợp lệ ngay trong state, để con trượt và con số luôn khớp nhau.
  const setA = (v: number) => { setA0(v); setI0(x => Math.min(x, v, b)); };
  const setB = (v: number) => { setB0(v); setI0(x => Math.min(x, a, v)); };
  const setI = (v: number) => setI0(Math.min(v, a, b));
  const u = a + b - i;
  const ra = 13 * Math.sqrt(a), rb = 13 * Math.sqrt(b), far = ra + rb + 14, near = Math.abs(ra - rb) + 4;
  const d = far - (i / Math.max(1, Math.min(a, b))) * (far - near);
  const ax = 260 - d / 2, bx = 260 + d / 2;
  const mid = (Math.max(ax - ra, bx - rb) + Math.min(ax + ra, bx + rb)) / 2;
  return (
    <div className="fig">
      <p style={{ margin: 0 }}>Lớp 10A: <M t={`${a}`} /> bạn thích bóng đá, <M t={`${b}`} /> bạn thích cầu lông, trong đó <M t={`${i}`} /> bạn thích cả hai.</p>
      <Slider label="Thích bóng đá" v={a} min={5} max={35} step={1} set={setA} />
      <Slider label="Thích cầu lông" v={b} min={5} max={35} step={1} set={setB} />
      <Slider label="Thích cả hai" v={i} min={0} max={20} step={1} set={setI} />
      <svg className="vn" viewBox="0 0 520 240" role="img" aria-label="Số học sinh trong từng vùng">
        <circle cx={ax} cy="128" r={ra} className="vn-f a" /><circle cx={bx} cy="128" r={rb} className="vn-f b" />
        <text x={Math.min(ax - ra * 0.45, mid - 30)} y="136" className="vn-n" textAnchor="middle">{a - i}</text>
        {i > 0 && <text x={mid} y="136" className="vn-n" textAnchor="middle">{i}</text>}
        <text x={Math.max(bx + rb * 0.45, mid + 30)} y="136" className="vn-n" textAnchor="middle">{b - i}</text>
        <text x={ax - ra * 0.7} y={128 - ra - 8} className="vn-t" textAnchor="middle">Bóng đá</text><text x={bx + rb * 0.7} y={128 - rb - 8} className="vn-t" textAnchor="middle">Cầu lông</text>
      </svg>
      <Unsol><p className="fig-eq"><span>Cả lớp có bao nhiêu bạn thích <b>ít nhất một</b> trong hai môn? Lấy <M t={`${a} + ${b}`} /> có đúng không? Nhìn phần giữa hai vòng tròn khi em kéo thanh "Thích cả hai".</span></p></Unsol>
      <Sol>
        <p className="fig-eq ok"><M t={`n(A \\cup B) = n(A) + n(B) - n(A \\cap B) = ${a} + ${b} - ${i} = ${u}`} /></p>
        <p className="muted" style={{ margin: 0 }}>Cộng thẳng <M t={`${a} + ${b}`} /> thì <M t={`${i}`} /> bạn ở phần giao bị đếm hai lần, nên phải trừ đi một lần.</p>
      </Sol>
    </div>
  );
}
