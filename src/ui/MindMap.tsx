import { useLayoutEffect, useRef, useState } from 'react';
import { Rich } from './Quiz';
import { M } from './M';
import type { MapData, MapNode } from '../data/maps';

const COL: Record<string, string> = { brand: '--brand', mint: '--mint', accent: '--accent', grape: '--grape', sun: '--sun', pink: '--pink', sky: '--sky', ok: '--ok' };

/** Nội dung một nút: chữ có công thức trong \( \); chuỗi bắt đầu bằng "$$" là một công thức đứng riêng. */
function Txt({ s }: { s: string }) {
  return s.startsWith('$$') ? <M t={'\\displaystyle ' + s.slice(2)} /> : <Rich s={s} />;
}

type Line = { d: string; c: string; w: number };

/** Một nhánh con và các nhánh nhỏ hơn mọc ra từ nó. */
function Kid({ n, k, p, c, lv }: { n: MapNode; k: string; p: string; c: string; lv: number }) {
  const t = typeof n === 'string' ? n : n.t;
  const sub = typeof n === 'string' ? [] : n.sub;
  const cls = 'tr-n tr-l' + (t.startsWith('$$') ? ' tr-f' : '') + (lv > 2 ? ' tr-s' : '');
  return (
    <div className="tr-sub">
      <div className={cls} data-k={k} data-p={p} data-c={c} data-lv={lv}><Txt s={t} /></div>
      {sub.length > 0 && <div className="tr-kids">{sub.map((x, i) => <Kid key={i} n={x} k={`${k}.${i}`} p={k} c={c} lv={lv + 1} />)}</div>}
    </div>
  );
}

/** Sơ đồ tư duy cuối bài dạng cây: gốc là tên bài, mỗi nhánh lớn tách thành các nhánh con. Có nút tải ảnh và in. */
export function MindMap({ data, id }: { data: MapData; id: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<Line[]>([]);
  const [busy, setBusy] = useState<'' | 'png' | 'print'>('');
  const [exp, setExp] = useState(false);
  const [msg, setMsg] = useState('');

  // Nối mỗi nút với nút cha của nó; đo lại mỗi khi khung đổi cỡ.
  useLayoutEffect(() => {
    const el = wrap.current; if (!el) return;
    const draw = () => {
      const box = el.getBoundingClientRect();
      const sx = el.scrollLeft;
      const cs = getComputedStyle(el);
      const wide = cs.getPropertyValue('--mm-wide').trim() === '1';
      const out: Line[] = [];
      el.querySelectorAll<HTMLElement>('[data-p]').forEach(n => {
        const p = el.querySelector<HTMLElement>(`[data-k="${n.dataset.p}"]`); if (!p) return;
        const a = p.getBoundingClientRect(), b = n.getBoundingClientRect();
        const col = cs.getPropertyValue(n.dataset.c || '--brand').trim() || '#4338ff';
        const lv = +(n.dataset.lv || 1), w = lv === 1 ? 6 : lv === 2 ? 3.5 : 2.5;
        if (wide) {
          const x0 = a.right - box.left + sx - 2, y0 = a.top + a.height / 2 - box.top;
          const x1 = b.left - box.left + sx, y1 = b.top + b.height / 2 - box.top;
          const k = (x1 - x0) * 0.6;
          out.push({ d: `M${x0},${y0} C${x0 + k},${y0} ${x1 - k},${y1} ${x1},${y1}`, c: col, w });
        } else {
          const x0 = a.left - box.left + 16, y0 = a.bottom - box.top;
          const x1 = b.left - box.left, y1 = b.top + Math.min(b.height / 2, 20) - box.top;
          out.push({ d: `M${x0},${y0} L${x0},${y1 - 10} Q${x0},${y1} ${x0 + 10},${y1} L${x1},${y1}`, c: col, w: Math.min(w, 4) });
        }
      });
      setLines(out);
    };
    draw();
    const ro = new ResizeObserver(draw); ro.observe(el);
    return () => ro.disconnect();
  }, [data, exp]);

  /** Dựng ảnh PNG của sơ đồ ở khổ ngang rộng, dù đang xem trên điện thoại. */
  const snap = async () => {
    const { toPng } = await import('html-to-image');
    setExp(true);
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    await new Promise(r => setTimeout(r, 80));
    try {
      const el = wrap.current!;
      const bg = getComputedStyle(document.body).getPropertyValue('--bg').trim() || '#fff7ea';
      return await toPng(el, { pixelRatio: 2, backgroundColor: bg, filter: n => !(n instanceof HTMLElement && n.classList.contains('mm-tools')) });
    } finally { setExp(false); }
  };
  const png = async () => {
    setBusy('png'); setMsg('');
    try {
      const url = await snap();
      const a = document.createElement('a'); a.href = url; a.download = `so-do-tu-duy-bai-${id}.png`; a.click();
      setMsg('Ảnh đã được tải về máy.');
    } catch { setMsg('Chưa tạo được ảnh. Bạn thử lại hoặc dùng nút In.'); }
    setBusy('');
  };
  const print = async () => {
    const w = window.open('', '_blank');
    setBusy('print'); setMsg('');
    try {
      const url = await snap();
      if (!w) { setMsg('Trình duyệt đã chặn cửa sổ in. Bạn cho phép cửa sổ bật lên rồi thử lại.'); return; }
      w.document.write(`<!doctype html><html><head><title>Sơ đồ tư duy · Bài ${id}</title><style>@page{size:A4 landscape;margin:8mm}html,body{margin:0}img{display:block;max-width:100%;max-height:190mm;margin:auto}</style></head><body><img src="${url}" onload="setTimeout(()=>print(),200)"></body></html>`);
      w.document.close();
    } catch { w?.close(); setMsg('Chưa tạo được bản in. Bạn thử lại.'); }
    finally { setBusy(''); }
  };

  return (
    <div className="mm">
      <div ref={wrap} className={'mm-wrap' + (exp ? ' mm-exp' : '')}>
        <svg className="mm-lines" aria-hidden="true">
          {lines.map((l, i) => <path key={i} d={l.d} fill="none" stroke={l.c} strokeWidth={l.w} strokeLinecap="round" />)}
        </svg>
        <div className="tr-tree">
          <div className="tr-n tr-root" data-k="r">
            <small>Sơ đồ tư duy · {data.sub}</small>
            <h3>{data.center}</h3>
            {data.key && <div className="mm-key"><M t={data.key} /></div>}
          </div>
          <div className="tr-kids tr-top">
            {data.branches.map((b, i) => {
              const c = COL[b.c] ?? '--brand';
              return (
                <div key={i} className="tr-sub" style={{ ['--c' as string]: `var(${c})` }}>
                  <div className={'tr-n tr-b' + (b.c === 'sun' ? ' tr-dark' : '')} data-k={'b' + i} data-p="r" data-c={c} data-lv={1}><i className="tr-no">{i + 1}</i><b><Txt s={b.t} /></b></div>
                  <div className="tr-kids">{b.items.map((x, j) => <Kid key={j} n={x} k={`b${i}.${j}`} p={'b' + i} c={c} lv={2} />)}</div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="mm-tools">
          <button type="button" className="btn btn-p btn-s" disabled={!!busy} onClick={png}>{busy === 'png' ? 'Đang tạo ảnh…' : 'Tải ảnh PNG'}</button>
          <button type="button" className="btn btn-s" disabled={!!busy} onClick={print}>{busy === 'print' ? 'Đang chuẩn bị…' : 'In hoặc lưu PDF'}</button>
          {msg && <span className="muted small" role="status">{msg}</span>}
        </div>
      </div>
    </div>
  );
}
