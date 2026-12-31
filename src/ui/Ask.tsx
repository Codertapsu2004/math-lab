import { useState } from 'react';
import { useWarm } from './Open';

export const parse = (s: string) => { const v = parseFloat(s.trim().replace(',', '.').replace('−', '-')); return isNaN(v) ? null : v; };

/** Ô nhập đáp số có chấm. */
export function Ask({ q, ans, tol = 0.01, unit, after, hint = 'Gợi ý: nhìn kĩ hình bên.' }: { q: React.ReactNode; ans: number; tol?: number; unit?: React.ReactNode; after?: React.ReactNode; hint?: React.ReactNode }) {
  const [v, setV] = useState('');
  const [st, setSt] = useState<'' | 'ok' | 'no'>('');
  const check = () => { const x = parse(v); setSt(x !== null && Math.abs(x - ans) <= tol ? 'ok' : 'no'); };
  const warm = useWarm();
  if (warm) return (
    <div className="ask">
      <div className="ask-q">{q}</div>
      <div className="ask-row">
        <input inputMode="decimal" value={v} onChange={e => setV(e.target.value)} placeholder="Em đoán…" aria-label="Dự đoán của em" />
        {unit && <span>{unit}</span>}
      </div>
      <p className="muted small" style={{ margin: '4px 0 0' }}>Đây là câu hỏi mở đầu, chưa cần đúng. Học xong bài em sẽ giải được và kiểm tra ở phần <b>Giải bài toán mở đầu</b>.</p>
    </div>
  );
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

