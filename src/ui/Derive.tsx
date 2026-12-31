/** Phần "Công thức từ đâu ra": mỗi định lí, công thức có bản chất, nguồn gốc, chứng minh từng bước và lúc nào dùng. */
import { useState } from 'react';
import { Rich } from './Quiz';
import { M, MB } from './M';
import type { DeriveSet, DKind } from '../data/derive';

const KIND: Record<DKind, string> = { def: 'Định nghĩa', thm: 'Định lí, có chứng minh', derived: 'Suy ra từ kiến thức đã có', rule: 'Quy tắc, cách làm', ax: 'Tính chất thừa nhận' };
const SUB: Record<DKind, string> = { def: 'Hiểu định nghĩa từng bước', thm: 'Chứng minh từng bước', derived: 'Suy ra từng bước', rule: 'Vì sao làm như vậy', ax: 'Vì sao thừa nhận' };

function Txt({ s }: { s: string }) { return <Rich s={s} />; }

/** Các bước chứng minh hiện dần, mỗi lần bấm một bước. */
function Steps({ steps }: { steps: { t?: string; x: string }[] }) {
  const [k, setK] = useState(1);
  return (
    <div className="dv-steps">
      <ol>{steps.slice(0, k).map((s, i) => <li key={i}>{s.t && <MB t={s.t} />}{s.x && <p><Txt s={s.x} /></p>}</li>)}</ol>
      <div className="fig-btns">
        <button type="button" className="tg on" disabled={k >= steps.length} onClick={() => setK(k + 1)}>Bước tiếp</button>
        <button type="button" className="tg" disabled={k >= steps.length} onClick={() => setK(steps.length)}>Hiện hết</button>
        <button type="button" className="tg" disabled={k <= 1} onClick={() => setK(1)}>Xem lại từ đầu</button>
        <span className="muted small">Bước {k}/{steps.length}</span>
      </div>
    </div>
  );
}

export function FormulaCards({ set }: { set: DeriveSet }) {
  return (
    <div className="dv">
      <p className="dv-intro"><Txt s={set.intro} /></p>
      <p className="dv-road muted small">Mỗi thẻ đi theo bốn câu hỏi: <b>bản chất</b> là gì, <b>từ đâu ra</b>, <b>vì sao đúng</b> (các bước hiện dần), và <b>dùng khi nào</b>.</p>
      {set.cards.map((c, i) => (
        <section key={i} className="dv-card card">
          <header className="dv-h"><span className="dv-n">{i + 1}</span><h3><Txt s={c.name} /></h3><span className={'dv-kind k-' + c.kind}>{KIND[c.kind]}</span></header>
          <div className="dv-f"><MB t={c.tex} /></div>
          <p><b>Bản chất.</b> <Txt s={c.essence} /></p>
          {c.from && <p><b>Từ đâu ra.</b> <Txt s={c.from} /></p>}
          {c.steps && c.steps.length > 0 && <><p className="dv-sub">{SUB[c.kind]}</p><Steps steps={c.steps} /></>}
          {c.when && <p className="dv-when"><b>Dùng khi nào.</b> <Txt s={c.when} /></p>}
        </section>
      ))}
    </div>
  );
}

/** Thêm phần "Công thức từ đâu ra" vào bài, ngay trước phần Cách làm (hoặc Ví dụ). */
export function withDerive<T extends { id: string; t: string; el: React.ReactNode }>(parts: T[], set: DeriveSet | undefined): T[] {
  if (!set || parts.some(x => x.id === 'cong-thuc')) return parts;
  const part = { id: 'cong-thuc', t: 'Công thức từ đâu ra', el: <FormulaCards set={set} /> } as T;
  const order = ['cach-giai', 'cach-lam', 'vi-du', 'ung-dung', 'luyen-tap'];
  let at = -1;
  for (const k of order) { at = parts.findIndex(x => x.id === k); if (at >= 0) break; }
  if (at < 0) at = Math.min(parts.length, Math.max(1, parts.findIndex(x => x.id === 'khai-niem') + 1));
  const out = parts.slice(); out.splice(at, 0, part); return out;
}

export { M };
