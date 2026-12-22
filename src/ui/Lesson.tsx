import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { withOpening } from './Open';
import { withDerive } from './Derive';
import { withApply } from './Apply';
import { APPLY } from '../data/apply';
import { DERIVE } from '../data/derive';
import { LessonCtx, NotesBox, ProgressLine, useProgressSync } from './Sync';
export type Part = { id: string; t: string; el: React.ReactNode };

/** Tìm các "điểm dừng" trong một phần: mỗi lần bấm Tiếp hiện thêm đến điểm dừng kế tiếp.
 *  Tiêu đề nhỏ và câu dẫn ngắn đi liền với mục ngay sau nó, để không có bước chỉ hiện một dòng chữ. */
function stopsOf(b: HTMLElement | null): number[] {
  if (!b) return [1];
  const kids = Array.from(b.children) as HTMLElement[];
  const out: number[] = [];
  kids.forEach((k, i) => {
    const nx = kids[i + 1];
    const tag = k.tagName;
    const lead = /^H[3-6]$/.test(tag) || (tag === 'P' && !!nx && nx.tagName !== 'P' && (k.textContent ?? '').length < 260);
    if (lead && nx) return;
    out.push(i + 1);
  });
  return out.length ? out : [1];
}

/** Khung một bài dạng trình chiếu: thanh các phần, mỗi lần một phần, các ý trong phần hiện dần theo nút Tiếp. */
export function LessonShell(p0: { crumbs: [string, string?][]; title: string; lead: React.ReactNode; chips: string[]; parts: Part[]; jump?: string }) {
  const lid0 = (/#\/bai\/(\d+-\d+)/.exec(location.hash) || [])[1];
  const p = { ...p0, parts: withOpening(withApply(withDerive(p0.parts, lid0 ? DERIVE[lid0] : undefined), lid0 ? APPLY[lid0] : undefined), p0.title) };
  const N = p.parts.length;
  const startAt = Math.max(0, p.parts.findIndex(x => x.id === p.jump));
  // Mở từ Phòng thực hành: vào phần thao tác từ bước đầu, không hiện sẵn cả phần.
  const fromLab = /[?&]lab=1\b/.test(location.hash);
  const labG = (/#\/bai\/(\d+)-/.exec(location.hash) || [])[1] || '10';
  const [cur, setCur] = useState(startAt);
  const [all, setAll] = useState(false); // đọc liền mạch cả bài
  const [fs, setFs] = useState(false);
  const [step, setStep] = useState<Record<string, number>>(() => (p.jump ? { [p.jump]: fromLab ? 0 : 99 } : {}));
  const [stops, setStops] = useState<number[]>([1]);
  const lec = useRef<HTMLDivElement>(null);
  const body = useRef<Record<string, HTMLDivElement | null>>({});
  const moved = useRef(false);
  const part = p.parts[cur];
  const si = Math.min(step[part.id] ?? 0, stops.length - 1);
  const shown = stops[si];
  const more = si < stops.length - 1;
  const lid = (/#\/bai\/(\d+-\d+)/.exec(location.hash) || [])[1];
  // Chế độ xem cả bài: phần nào cuộn tới màn hình thì tính là đã xem.
  const [seenAll, setSeenAll] = useState<number[]>([]);
  useEffect(() => {
    if (!all || !lid) return;
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const i = p.parts.findIndex(x => 'p-' + x.id === e.target.id); if (i >= 0) setSeenAll(a => a.includes(i) ? a : [...a, i]); } }), { rootMargin: '0px 0px -40% 0px' });
    lec.current?.querySelectorAll('section.sec').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [all, lid]); // eslint-disable-line react-hooks/exhaustive-deps
  const sync = useProgressSync(lid, p0.title, N, cur, seenAll);

  // Đo lại các điểm dừng mỗi lần vẽ (nội dung có thể đổi, ví dụ bấm Bắt đầu kiểm tra).
  useLayoutEffect(() => {
    const s = stopsOf(body.current[part.id]);
    if (s.join() !== stops.join()) setStops(s);
  });
  useEffect(() => {
    if (!p.jump) return;
    const i = p.parts.findIndex(x => x.id === p.jump);
    if (i >= 0) { setCur(i); setStep(o => ({ ...o, [p.jump!]: fromLab ? 0 : 99 })); moved.current = true; }
  }, [p.jump]); // eslint-disable-line react-hooks/exhaustive-deps

  // Khi chuyển phần: đưa khung trình chiếu lên đầu màn hình. Khi hiện thêm ý: cuộn tới ý mới.
  const last = useRef({ cur, shown });
  useEffect(() => {
    const was = last.current; last.current = { cur, shown };
    if (all) return;
    if (was.cur !== cur || moved.current) {
      moved.current = false;
      if (was.cur !== cur || p.jump) lec.current?.scrollIntoView({ behavior: was.cur !== cur ? 'smooth' : 'auto', block: 'start' });
    } else if (shown > was.shown) {
      const el = body.current[part.id]?.children[shown - 1] as HTMLElement | undefined;
      el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [cur, shown, all]); // eslint-disable-line react-hooks/exhaustive-deps

  const goPart = useCallback((i: number, full = false) => {
    if (i < 0 || i >= N) return;
    setCur(i);
    if (full) setStep(o => ({ ...o, [p.parts[i].id]: 99 }));
  }, [N, p.parts]);
  const next = useCallback(() => {
    if (more) setStep(o => ({ ...o, [part.id]: si + 1 }));
    else goPart(cur + 1);
  }, [more, part.id, si, cur, goPart]);
  const prev = useCallback(() => goPart(cur - 1, true), [cur, goPart]);

  useEffect(() => {
    const b = lec.current?.querySelector('.lec-steps button.on') as HTMLElement | null;
    const ol = b?.closest('ol');
    if (b && ol) ol.scrollTo({ left: b.offsetLeft - ol.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' });
  }, [cur, all]);
  useEffect(() => {
    if (all) return;
    const on = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); next(); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prev(); }
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [next, prev, all]);
  useEffect(() => {
    const on = () => setFs(document.fullscreenElement === lec.current);
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);
  const toggleFs = () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else lec.current?.requestFullscreen?.().catch(() => {});
  };

  const pct = all ? 100 : Math.round(((cur + shown / stops[stops.length - 1]) / N) * 100);
  const hide = all ? '' : `#p-${part.id}>.sec-b>:nth-child(n+${shown + 1}){display:none}`;

  return (
    <LessonCtx.Provider value={lid ? { id: lid, title: p0.title } : null}>
    <article className="wrap ls">
      {fromLab && <a className="btn btn-s lab-back" href={`#/thuc-hanh/${labG}`}>← Về Phòng thực hành lớp {labG}</a>}
      <nav className="crumbs" aria-label="Đường dẫn">
        {p.crumbs.map(([t, h], i) => <span key={i}>{h ? <a href={h}>{t}</a> : t}{i < p.crumbs.length - 1 && <i>›</i>}</span>)}
      </nav>
      <header className="ls-head">
        <h1>{p.title}</h1>
        <p className="lead">{p.lead}</p>
        <div className="chips">{p.chips.map(c => <span key={c}>{c}</span>)}</div>
        {lid && <ProgressLine st={sync} N={N} />}
      </header>
      <div ref={lec} className={'lecture' + (fs ? ' fs' : '') + (all ? ' lec-all' : '')}>
        <div className="lec-bar">
          <ol className="lec-steps" aria-label="Các phần của bài">
            {p.parts.map((x, i) => (
              <li key={x.id}>
                <button type="button" className={!all && i === cur ? 'on' : i < cur || all ? 'past' : ''} aria-current={!all && i === cur ? 'step' : undefined}
                  onClick={() => { if (all) document.getElementById('p-' + x.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); else goPart(i); }}>
                  <span>{i + 1}</span>{x.t}
                </button>
              </li>
            ))}
          </ol>
          <div className="lec-tools">
            <button type="button" className="btn btn-s" aria-pressed={all} onClick={() => setAll(a => !a)}>{all ? 'Trình chiếu từng phần' : 'Xem cả bài'}</button>
            {!all && document.fullscreenEnabled && <button type="button" className="btn btn-s" onClick={toggleFs}>{fs ? 'Thoát trình chiếu' : 'Trình chiếu'}</button>}
          </div>
          <div className="lec-prog" aria-hidden="true"><i style={{ width: pct + '%' }} /></div>
        </div>
        {hide && <style>{hide}</style>}
        <div className="secs">
          {p.parts.map((x, i) => (
            <section key={x.id} id={'p-' + x.id} className={all ? 'sec' : 'sec lec-slide'} hidden={!all && i !== cur} aria-live={!all && i === cur ? 'polite' : undefined}>
              {all
                ? <h2 className="sec-h"><span>{i + 1}</span>{x.t}</h2>
                : <header className="lec-h"><span className="lec-k">Phần {i + 1}/{N}</span><h2>{x.t}</h2></header>}
              <div className="sec-b" ref={el => { body.current[x.id] = el; }}>{x.el}</div>
            </section>
          ))}
        </div>
        {!all && (
          <nav className="lec-nav" aria-label="Chuyển phần">
            <button type="button" className="btn" disabled={cur === 0} onClick={prev}>← {cur > 0 ? p.parts[cur - 1].t : 'Trước'}</button>
            <span className="muted small">{more ? `Ý ${si + 1}/${stops.length} · dùng phím ← →` : 'Có thể dùng phím ← →'}</span>
            <div className="lec-go">
              {more && <button type="button" className="btn btn-s lec-allbtn" onClick={() => setStep(o => ({ ...o, [part.id]: 99 }))}>Hiện cả phần</button>}
              {more
                ? <button type="button" className="btn btn-p" onClick={next}>Tiếp ↓</button>
                : cur < N - 1
                  ? <button type="button" className="btn btn-p" onClick={next}>{p.parts[cur + 1].t} →</button>
                  : <a className="btn btn-p" href={[...p.crumbs].reverse().find(c => c[1])?.[1] ?? '#/lo-trinh'}>Xong bài · về danh sách</a>}
            </div>
          </nav>
        )}
      </div>
      {lid && <NotesBox id={lid} title={p0.title} />}
    </article>
    </LessonCtx.Provider>
  );
}

/** Một bước thao tác: lời hướng dẫn và hình tương tác đặt cạnh nhau. */
export function Step(p: { n: number | string; t: string; children: React.ReactNode; fig: React.ReactNode; tag?: string }) {
  return (
    <div className="step">
      <div className="step-txt">
        <div className="step-h"><b>{p.tag ?? 'Bước'} {p.n}</b><span>{p.t}</span></div>
        {p.children}
      </div>
      <div className="step-fig">{p.fig}</div>
    </div>
  );
}

export function Box({ k = 'note', t, children }: { k?: 'note' | 'key' | 'warn' | 'ok'; t?: string; children: React.ReactNode }) {
  return <div className={'box box-' + k}>{t && <b className="box-t">{t}</b>}{children}</div>;
}
