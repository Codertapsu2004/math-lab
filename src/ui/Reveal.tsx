import { useState } from 'react';
/** Nút "Bạn thấy gì?" mở lời nhận xét. */
export function Reveal({ q = 'Xem nhận xét', children }: { q?: string; children: React.ReactNode }) {
  const [o, setO] = useState(false);
  return (
    <div className={'rv' + (o ? ' open' : '')}>
      <button type="button" className="rv-b" onClick={() => setO(!o)} aria-expanded={o}>{o ? 'Ẩn' : q}</button>
      {o && <div className="rv-c">{children}</div>}
    </div>
  );
}
