import { useState } from 'react';

export const parse = (s: string) => { const v = parseFloat(s.trim().replace(',', '.').replace('−', '-')); return isNaN(v) ? null : v; };

/** Ô nhập đáp số có chấm. */
export function Ask({ q, ans, tol = 0.01, unit, after, hint = 'Gợi ý: nhìn kĩ hình bên.' }: { q: React.ReactNode; ans: number; tol?: number; unit?: string; after?: React.ReactNode; hint?: React.ReactNode }) {
  const [v, setV] = useState('');
  const [st, setSt] = useState<'' | 'ok' | 'no'>('');
  const check = () => { const x = parse(v); setSt(x !== null && Math.abs(x - ans) <= tol ? 'ok' : 'no'); };
  return (
    <div className={'ask ' + st}>
      <div className="ask-q">{q}</div>
      <div className="ask-row">
        <input inputMode="decimal" value={v} onChange={e => { setV(e.target.value); setSt(''); }} onKeyDown={e => e.key === 'Enter' && check()} placeholder="Nhập số" aria-label="Đáp số" />
        {unit && <span>{unit}</span>}
        <button type="button" className="tg on" onClick={check}>Kiểm tra</button>
      </div>
      {st === 'ok' && <p className="fb ok">Chính xác!</p>}
      {st === 'no' && <p className="fb no">Chưa đúng, thử lại nhé. {hint}</p>}
      {st === 'ok' && after}
    </div>
  );
}

