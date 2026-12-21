import { useLayoutEffect, useRef, useState } from 'react';
import { Rich } from './Quiz';
import { M } from './M';
import type { MapData } from '../data/maps';

const COL: Record<string, string> = { brand: 'var(--brand)', mint: 'var(--mint)', accent: 'var(--accent)', grape: 'var(--grape)', sun: 'var(--sun)', pink: 'var(--pink)', sky: 'var(--sky)', ok: 'var(--ok)' };

/** Một ý trong nhánh: chữ có công thức trong \( \); ý bắt đầu bằng "$$" là một công thức đứng riêng. */
function Item({ s }: { s: string }) {
  if (s.startsWith('$$')) return <li className="mm-f"><M t={s.slice(2)} /></li>;
  return <li><Rich s={s} /></li>;
}

/** Sơ đồ tư duy cuối bài: tâm là tên bài, các nhánh màu tỏa sang hai bên, có nút tải ảnh và in. */
export function MindMap({ data, id }: { data: MapData; id: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<{ d: string; c: string; x: number; y: number }[]>([]);
  const [busy, setBusy] = useState<'' | 'png' | 'print'>('');
  const [exp, setExp] = useState(false);
  const [msg, setMsg] = useState('');
  const n = data.branches.length;
  const nl = Math.ceil(n / 2);
  const left = data.branches.slice(0, nl), right = data.branches.slice(nl);

  // Vẽ các đường nối từ tâm tới từng nhánh, đo lại mỗi khi khung đổi cỡ.
  useLayoutEffect(() => {
    const el = wrap.current; if (!el) return;
    const draw = () => {
      const box = el.getBoundingClientRect();
      const c = el.querySelector('.mm-center')?.getBoundingClientRect();
      if (!c) return;
      const wide = getComputedStyle(el).getPropertyValue('--mm-wide').trim() === '1';
      const out: { d: string; c: string; x: number; y: number }[] = [];
      el.querySelectorAll<HTMLElement>('.mm-br').forEach(b => {
        const r = b.getBoundingClientRect(), h = b.querySelector('.mm-bh')!.getBoundingClientRect();
        const raw = b.dataset.c!, vm = /var\((--[a-z]+)\)/.exec(raw);
        const col = vm ? getComputedStyle(el).getPropertyValue(vm[1]).trim() || raw : raw;
        if (wide) {
          const isL = r.right < c.left + 1;
          const x0 = (isL ? c.left : c.right) - box.left, y0 = c.top + c.height / 2 - box.top;
          const x1 = (isL ? r.right : r.left) - box.left, y1 = h.top + h.height / 2 - box.top;
          const k = (x1 - x0) * 0.55;
          out.push({ d: `M${x0},${y0} C${x0 + k},${y0} ${x1 - k},${y1} ${x1},${y1}`, c: col, x: x1, y: y1 });
        } else {
          const x = c.left + 22 - box.left, y0 = c.bottom - box.top;
          const y1 = h.top + h.height / 2 - box.top, x1 = r.left - box.left;
          out.push({ d: `M${x},${y0} L${x},${y1 - 14} Q${x},${y1} ${x + 14},${y1} L${x1},${y1}`, c: col, x: x1, y: y1 });
        }
      });
      setPaths(out);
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
    await new Promise(r => setTimeout(r, 60));
    try {
      const el = wrap.current!;
      const bg = getComputedStyle(document.body).getPropertyValue('--bg').trim() || '#fff7ea';
      return await toPng(el, { pixelRatio: 2, backgroundColor: bg, filter: n => !(n instanceof HTMLElement && n.classList.contains('mm-tools')) });
    } finally { setExp(false); }
  };
  const file = `so-do-tu-duy-bai-${id}.png`;
  const png = async () => {
    setBusy('png'); setMsg('');
    try {
      const url = await snap();
      const a = document.createElement('a'); a.href = url; a.download = file; a.click();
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
      w.document.write(`<!doctype html><html><head><title>Sơ đồ tư duy · Bài ${id}</title><style>@page{size:A4 landscape;margin:8mm}html,body{margin:0}img{display:block;width:100%;height:auto}</style></head><body><img src="${url}" onload="setTimeout(()=>print(),200)"></body></html>`);
      w.document.close();
    } catch { w?.close(); setMsg('Chưa tạo được bản in. Bạn thử lại.'); }
    finally { setBusy(''); }
  };

  const Br = ({ b, i }: { b: MapData['branches'][number]; i: number }) => (
    <section className="mm-br" data-c={COL[b.c] ?? b.c} style={{ ['--c' as string]: COL[b.c] ?? b.c }}>
      <header className="mm-bh"><span>{i + 1}</span><b>{b.t}</b></header>
      <ul>{b.items.map((s, k) => <Item key={k} s={s} />)}</ul>
    </section>
  );

  return (
    <div className="mm">
      <div ref={wrap} className={'mm-wrap' + (exp ? ' mm-exp' : '')}>
        <svg className="mm-lines" aria-hidden="true">
          {paths.map((p, i) => <g key={i}><path d={p.d} fill="none" stroke={p.c} strokeWidth={4} strokeLinecap="round" /><circle cx={p.x} cy={p.y} r={5} fill={p.c} /></g>)}
        </svg>
        <div className="mm-col mm-l">{left.map((b, i) => <Br key={i} b={b} i={i} />)}</div>
        <div className="mm-center">
          <small>Sơ đồ tư duy · {data.sub}</small>
          <h3>{data.center}</h3>
          {data.key && <div className="mm-key"><M t={data.key} /></div>}
          {data.idea && <p><Rich s={data.idea} /></p>}
        </div>
        <div className="mm-col mm-r">{right.map((b, i) => <Br key={i} b={b} i={i + nl} />)}</div>
        <div className="mm-tools">
          <button type="button" className="btn btn-p btn-s" disabled={!!busy} onClick={png}>{busy === 'png' ? 'Đang tạo ảnh…' : 'Tải ảnh PNG'}</button>
          <button type="button" className="btn btn-s" disabled={!!busy} onClick={print}>{busy === 'print' ? 'Đang chuẩn bị…' : 'In hoặc lưu PDF'}</button>
          {msg && <span className="muted small" role="status">{msg}</span>}
        </div>
      </div>
    </div>
  );
}
