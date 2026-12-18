import { useEffect } from 'react';
export type Part = { id: string; t: string; el: React.ReactNode };

/** Khung một bài: đầu bài, khung "Trong bài này", các phần đánh số đọc từ trên xuống. */
export function LessonShell(p: { crumbs: [string, string?][]; title: string; lead: React.ReactNode; chips: string[]; parts: Part[]; jump?: string }) {
  const go = (id: string) => document.getElementById('p-' + id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  useEffect(() => { if (p.jump) setTimeout(() => document.getElementById('p-' + p.jump)?.scrollIntoView({ block: 'start' }), 60); }, [p.jump]);
  return (
    <article className="wrap ls">
      <nav className="crumbs" aria-label="Đường dẫn">
        {p.crumbs.map(([t, h], i) => <span key={i}>{h ? <a href={h}>{t}</a> : t}{i < p.crumbs.length - 1 && <i>›</i>}</span>)}
      </nav>
      <header className="ls-head">
        <h1>{p.title}</h1>
        <p className="lead">{p.lead}</p>
        <div className="chips">{p.chips.map(c => <span key={c}>{c}</span>)}</div>
      </header>
      <div className="toc">
        <b className="toc-t">Trong bài này</b>
        <ol>{p.parts.map((x, i) => <li key={x.id}><button type="button" onClick={() => go(x.id)}><b>{i + 1}</b>{x.t}</button></li>)}</ol>
      </div>
      <div className="secs">
        {p.parts.map((x, i) => (
          <section key={x.id} id={'p-' + x.id} className="sec">
            <h2 className="sec-h"><span>{i + 1}</span>{x.t}</h2>
            <div className="sec-b">{x.el}</div>
          </section>
        ))}
      </div>
    </article>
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
