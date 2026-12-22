/** Lộ trình học · Dạng nâng cao: mỗi dạng câu phân loại mức 8+ chia hai phía,
 *  bên trái là kiến thức cơ bản phải vững (bài SGK, công thức), bên phải là cách làm dạng nâng cao và ví dụ. */
import { useEffect } from 'react';
import { ADV, advBySlug } from '../data/advanced';
import { READY, titleOf } from '../data/curriculum';
import { M, MB } from '../ui/M';
import { Ask } from '../ui/Ask';
import { Reveal } from '../ui/Reveal';
import { Fig } from '../ui/Quiz';
import { useAuth } from '../store/auth';
import { useLearn, STATE_NAME } from '../store/learn';
import { PathTabs } from './GradeTabs';

/** Chuỗi có $…$ thành chữ xen công thức. */
function R({ s }: { s: string }) {
  const p = s.split('$');
  return <>{p.map((x, i) => i % 2 ? <M key={i} t={x} /> : <span key={i}>{x}</span>)}</>;
}
const short = (id: string) => `Bài ${id.split('-')[1]} lớp ${id.split('-')[0]}`;

export default function Advanced({ id }: { id: string }) {
  const A = advBySlug(id) ?? ADV[0];
  const mode = useAuth(s => s.mode);
  const L = useLearn();
  const known = mode === 'user' && L.st === 'ok';
  useEffect(() => { document.title = `Dạng nâng cao: ${A.short} · Math Lab`; }, [A.slug]);
  return (
    <div className="wrap pg adv">
      <span className="kicker">Lộ trình học</span>
      <h1>Các dạng nâng cao mức 8+</h1>
      <p className="lead">Bảy dạng câu phân loại gặp nhiều nhất trong đề thi thử tốt nghiệp THPT 2025–2026 của các Sở và trường. Mỗi dạng chia hai phía: phía xanh là kiến thức cơ bản phải vững trước, phía cam là cách nhận dạng, hướng tư duy, các bước làm và ví dụ có ô nhập đáp số.</p>
      <PathTabs on="adv" />
      <nav className="adv-pick" aria-label="Chọn dạng">
        {ADV.map(a => (
          <a key={a.slug} href={'#/lo-trinh/nang-cao/' + a.slug} className={'adv-chip' + (a.slug === A.slug ? ' on' : '')} aria-current={a.slug === A.slug ? 'page' : undefined}>
            <span className="adv-n">{a.n}</span>{a.short}
          </a>
        ))}
      </nav>

      <header className="adv-head">
        <span className="kick">Dạng {A.n} · gặp {A.freq}</span>
        <h2>{A.t}</h2>
        <p className="muted" style={{ margin: 0 }}>{A.seen}</p>
      </header>

      <div className="adv-split" key={A.slug}>
        <section className="card adv-side adv-base" aria-labelledby="adv-base-h">
          <span className="adv-tag base">Kiến thức cơ bản</span>
          <h3 id="adv-base-h">Phải vững trước khi luyện dạng này</h3>
          <h4>Bài học nền</h4>
          <ul className="adv-ls">
            {A.lessons.map(l => {
              const st = known ? L.info(l).state : null;
              return <li key={l}>{READY[l] ? <a href={READY[l]}>{short(l)}. {titleOf(l)}</a> : <span>{short(l)}. {titleOf(l)} <span className="muted small">(đang soạn)</span></span>}{st && <> <span className={'st st-' + st}>{STATE_NAME[st]}</span></>}</li>;
            })}
          </ul>
          <h4>Công thức cốt lõi</h4>
          <div className="adv-fs">
            {A.formulas.map(f => <div key={f.k} className="adv-f"><span className="muted small">{f.k}</span><MB t={f.tex} /></div>)}
          </div>
          <h4>Kĩ năng cần có</h4>
          <ul>{A.know.map((k, i) => <li key={i}><R s={k} /></li>)}</ul>
        </section>

        <section className="card adv-side adv-up" aria-labelledby="adv-up-h">
          <span className="adv-tag up">Dạng nâng cao</span>
          <h3 id="adv-up-h">Cách làm và hướng tư duy</h3>
          <h4>Nhận dạng đề</h4>
          <ul>{A.sign.map((k, i) => <li key={i}><R s={k} /></li>)}</ul>
          <h4>Hướng tư duy: tự hỏi mình</h4>
          <ul className="adv-think">{A.think.map((k, i) => <li key={i}><R s={k} /></li>)}</ul>
          <h4>Các bước làm</h4>
          <ol>{A.steps.map((k, i) => <li key={i}><R s={k} /></li>)}</ol>
          <h4>Bẫy thường gặp</h4>
          <ul className="adv-trap">{A.traps.map((k, i) => <li key={i}><R s={k} /></li>)}</ul>

          {A.ex.map((e, i) => (
            <article key={i} className="adv-ex">
              <div className="adv-ex-h"><b>Ví dụ {i + 1}</b><a className="muted small" href={e.href} target="_blank" rel="noopener noreferrer">{e.src}</a></div>
              <Ask q={<><R s={e.q} />{e.fig && <Fig n={e.fig} />}</>} ans={e.ans} tol={e.tol} unit={e.unit} hint={<R s={'Gợi ý: ' + e.hint} />} />
              <Reveal q="Xem lời giải từng bước">
                {e.solFig && <Fig n={e.solFig} />}
                <ol>{e.sol.map((s, j) => <li key={j}><R s={s} /></li>)}</ol>
              </Reveal>
            </article>
          ))}
          <p className="muted small" style={{ margin: '14px 0 0' }}>Ví dụ phỏng theo ý tưởng câu trong đề thi thử nêu ở đầu mỗi ví dụ; số liệu và lời văn do Math Lab soạn lại, đáp số đã kiểm tra.</p>
        </section>
      </div>

      <nav className="adv-nav">
        {A.n > 1 && <a className="btn btn-s" href={'#/lo-trinh/nang-cao/' + ADV[A.n - 2].slug}>← Dạng {A.n - 1}. {ADV[A.n - 2].short}</a>}
        {A.n < ADV.length && <a className="btn btn-s btn-p" href={'#/lo-trinh/nang-cao/' + ADV[A.n].slug}>Dạng {A.n + 1}. {ADV[A.n].short} →</a>}
      </nav>
    </div>
  );
}
