import { useState } from 'react';
import { Sol, Unsol, useSolved } from '../../ui/Open';
import { M } from '../../ui/M';
import { Slider, Toggle } from '../../ui/Slider';

export const fact = (n: number): number => n <= 1 ? 1 : n * fact(n - 1);
export const A = (n: number, k: number) => fact(n) / fact(n - k);
export const C = (n: number, k: number) => k < 0 || k > n ? 0 : Math.round(fact(n) / (fact(k) * fact(n - k)));
const L = 'ABCDEF';
/** Mọi dãy k phần tử khác nhau lấy từ n chữ cái đầu. */
function arr(n: number, k: number): string[] {
  const out: string[] = [], go = (s: string) => { if (s.length === k) { out.push(s); return; } for (const c of L.slice(0, n)) if (!s.includes(c)) go(s + c); };
  go(''); return out;
}

/* ---------- Khởi động: bục trao giải ---------- */
const RUN = ['An', 'Bình', 'Chi', 'Dũng'];
export function Podium() {
  const [pick, setPick] = useState<number[]>([]), [found, setFound] = useState<string[]>([]);
  const solved = useSolved();
  const tap = (i: number) => {
    if (pick.includes(i)) return;
    const p = [...pick, i];
    if (p.length === 3) { const key = p.map(j => RUN[j][0]).join(''); setFound(f => f.includes(key) ? f : [...f, key]); setPick([]); } else setPick(p);
  };
  return (
    <div className="fig nw">
      <p style={{ margin: 0 }}>Bốn bạn chạy chung kết. Có bao nhiêu cách trao huy chương vàng, bạc, đồng? Bấm lần lượt ba bạn về nhất, nhì, ba.</p>
      <div className="fig-btns">{RUN.map((r, i) => <button key={r} type="button" className={'tg' + (pick.includes(i) ? ' on' : '')} onClick={() => tap(i)}>{pick.includes(i) ? ['🥇', '🥈', '🥉'][pick.indexOf(i)] + ' ' : ''}{r}</button>)}</div>
      <p className="fig-eq">Đã tìm được <b>{found.length}</b>{solved ? ' / 24' : ''} cách{found.length ? ': ' : ''}<span className="mono">{found.join(' ')}</span></p>
      <div className="fig-btns">{solved && <button type="button" className="tg" onClick={() => setFound(arr(4, 3).map(s => s.replace(/[A-D]/g, c => RUN['ABCD'.indexOf(c)][0])))}>Hiện tất cả</button>}<button type="button" className="tg" onClick={() => { setFound([]); setPick([]); }}>Làm lại</button></div>
      <Unsol><p className="muted" style={{ margin: 0 }}>Liệt kê hết có mệt không? Nếu có 10 bạn chạy chung kết thì sao? Thử tìm một cách đếm mà không cần liệt kê.</p></Unsol>
      <Sol><p className="muted" style={{ margin: 0 }}>Vàng có 4 cách chọn, bạc còn 3, đồng còn 2: <M t="4 \cdot 3 \cdot 2 = 24" />. Thứ tự ở đây quan trọng: An vàng, Bình bạc khác Bình vàng, An bạc.</p></Sol>
    </div>
  );
}

/* ---------- Phòng thực hành: có thứ tự và không có thứ tự ---------- */
export function OrderLab() {
  const [n, setN] = useState(4), [k, setK] = useState(2), [grp, setGrp] = useState(false);
  const kk = Math.min(k, n), all = arr(n, kk);
  const groups: Record<string, string[]> = {};
  for (const s of all) { const key = [...s].sort().join(''); (groups[key] ||= []).push(s); }
  return (
    <div className="fig nw">
      <div className="fig-ctl">
        <Slider label={<M t={`n = ${n}`} />} v={n} set={v => { setN(v); if (k > v) setK(v); }} min={2} max={5} step={1} />
        <Slider label={<M t={`k = ${kk}`} />} v={kk} set={setK} min={1} max={n} step={1} />
      </div>
      <div className="fig-btns"><Toggle on={grp} set={setGrp}>Bỏ qua thứ tự: gom các cách có cùng các chữ cái</Toggle></div>
      {!grp ? <div className="chips">{all.map(s => <span key={s} className="chip">{s}</span>)}</div>
        : <div className="chips">{Object.entries(groups).map(([g, ss]) => <span key={g} className="chip grp"><b>{'{' + [...g].join(', ') + '}'}</b> {ss.join(' ')}</span>)}</div>}
      <p className="fig-eq"><span>{!grp
        ? <M t={`${kk === n ? `P_{${n}} = ${n}!` : `A_{${n}}^{${kk}} = \\frac{${n}!}{(${n} - ${kk})!}`} = ${all.length}`} />
        : <M t={`C_{${n}}^{${kk}} = \\frac{A_{${n}}^{${kk}}}{${kk}!} = \\frac{${all.length}}{${fact(kk)}} = ${C(n, kk)}`} />}</span></p>
      <p className="muted" style={{ margin: 0 }}>{!grp ? <>Mỗi ô là một cách xếp <M t="k" /> chữ cái khác nhau <b>có thứ tự</b> lấy từ <M t="n" /> chữ cái đầu bảng chữ cái.</> : <>Mỗi nhóm là một <b>tổ hợp</b>; trong nhóm có đúng <M t={`${kk}! = ${fact(kk)}`} /> cách sắp thứ tự, nên số tổ hợp bằng số chỉnh hợp chia cho <M t={`${kk}!`} />.</>}</p>
    </div>
  );
}
