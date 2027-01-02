/** Lộ trình học · Dạng nâng cao.
 *  #/lo-trinh/nang-cao/lop-10 (11, 12): danh sách dạng của lớp, lọc theo mục tiêu thi đại học hoặc HSG.
 *  #/lo-trinh/nang-cao/<slug>: một dạng, gồm kiến thức nền, cách nghĩ và các bài mẫu có gợi ý, lời giải mở dần.
 *  #/lo-trinh/nang-cao/luyen-<slug>: bộ luyện 15 câu trả lời ngắn của dạng đó (AdvPractice.tsx). */
import { useEffect, useRef, useState } from 'react';
import { ADV, advBySlug, advOf, loadAdv, type AdvBody, type AdvEx, type AdvMeta, type Goal } from '../data/advanced';
import { READY, titleOf } from '../data/curriculum';
import { coBo, docLuu, soDung, SO_CAU } from '../data/luyen';
import { MV } from '../ui/M';
import { Lines, R } from '../ui/AdvText';
import { Ask } from '../ui/Ask';
import { Fig } from '../ui/Quiz';
import { useAuth } from '../store/auth';
import { useLearn, STATE_NAME } from '../store/learn';
import { PathTabs } from './GradeTabs';
import { HaiThe, Luyen, TranL } from './AdvPractice';

const TEN: Record<Goal, string> = { dh: 'Thi đại học', hsg: 'Ôn HSG' };
const URL = '#/lo-trinh/nang-cao/';
const tenBai = (id: string) => `Bài ${id.split('-')[1]} lớp ${id.split('-')[0]}`;

export const Nhan = ({ goal }: { goal: Goal[] }) => <>{goal.map(g => <span key={g} className={'adv-g g-' + g}>{TEN[g]}</span>)}</>;

/** Số câu em đã tự làm đúng trong bộ luyện, chỉ hiện khi đã bắt đầu. */
const DaLuyen = ({ slug }: { slug: string }) => { const l = docLuu(slug); return l.s.some(Boolean) || l.x.some(Boolean) ? <span className="adv-g lt-xong">Đúng {soDung(l)}/{SO_CAU}</span> : null; };

function GradeCards({ g }: { g: number }) {
  return (
    <nav className="adv-grades" aria-label="Dạng nâng cao theo lớp">
      {[10, 11, 12].map(x => {
        const a = advOf(x), n = (k: Goal) => a.filter(y => y.goal.includes(k)).length;
        return <a key={x} className={'card adv-grade' + (x === g ? ' on' : '')} aria-current={x === g ? 'page' : undefined} href={`${URL}lop-${x}`}><b>Nâng cao lớp {x}</b><span>{a.length} dạng: {n('dh')} thi đại học, {n('hsg')} ôn HSG</span></a>;
      })}
    </nav>
  );
}

function Overview({ g }: { g: number }) {
  const [f, setF] = useState<Goal | null>(null);
  useEffect(() => { document.title = `Dạng nâng cao lớp ${g} · Math Lab`; }, [g]);
  const all = advOf(g), ds = all.filter(a => !f || a.goal.includes(f));
  return (
    <div className="wrap pg adv">
      <span className="kicker">Lộ trình học</span>
      <h1>Dạng nâng cao</h1>
      <p className="lead">{ADV.length} dạng cho ba lớp, chọn từ đề thi đại học gần đây, đề thi học sinh giỏi của các tỉnh, của Việt Nam và nhiều nước. Mỗi dạng có cách nhận ra, cách nghĩ và bài mẫu với lời giải mở dần từng bước; {ADV.every(a => coBo(a.slug)) ? 'mỗi dạng' : `${ADV.filter(a => coBo(a.slug)).length} dạng`} có thêm bộ luyện riêng {SO_CAU} câu trả lời ngắn.</p>
      <PathTabs on="adv" />
      <GradeCards g={g} />
      <div className="adv-loc" role="group" aria-label="Lọc theo mục tiêu">
        {([null, 'dh', 'hsg'] as (Goal | null)[]).map(k => <button key={k ?? 'all'} type="button" className={'tg' + (f === k ? ' on' : '')} aria-pressed={f === k} onClick={() => setF(k)}>{k ? TEN[k] : 'Tất cả'} ({k ? all.filter(a => a.goal.includes(k)).length : all.length})</button>)}
      </div>
      <ol className="adv-list">
        {ds.map(a => (
          <li key={a.slug}><a className="card adv-item" href={URL + a.slug}>
            <span className="adv-n">{a.n}</span>
            <b>{a.t}</b>
            <span className="adv-brief"><R s={a.brief} /></span>
            <span className="adv-meta"><Nhan goal={a.goal} />{a.out && <span className="adv-g g-out">Có phần ngoài SGK</span>}<span className="muted small">{a.ex} bài mẫu{coBo(a.slug) && `, ${SO_CAU} câu luyện`}</span><DaLuyen slug={a.slug} /></span>
          </a></li>
        ))}
      </ol>
      <details className="card adv-nguon">
        <summary>Các dạng này lấy từ đâu?</summary>
        <p>Math Lab đọc khoảng 60 đề từ năm học 2022–2023 đến 2026–2027: đề HSG tỉnh, thành phố, cụm trường của cả ba lớp, đề Olympic, đề tốt nghiệp THPT 2026, đề tham khảo đánh giá năng lực và đề thi thử. Gần 30 đề đọc được trọn hoặc gần trọn, số còn lại chỉ đọc được một vài câu trích.</p>
        <p>Vì vậy danh sách cho biết dạng nào đã gặp trong các đề đó, chưa phải thống kê đầy đủ của mọi tỉnh. Cấu trúc đề HSG mỗi tỉnh mỗi khác, em nên xem thêm đề các năm trước của tỉnh mình.</p>
        <p>Các dạng tổ hợp và xác suất khác thường được lọc thêm từ gần 1 000 bài AIME của Mỹ (1983–2026), khoảng 3 300 bài của các kì thi quốc gia và khu vực (Canada, Ấn Độ, Bắc Âu, Baltic, châu Á – Thái Bình Dương, olympic toán quốc tế cho nữ...), đề HSG quốc gia hai năm gần nhất và một số đề olympic khác. Việc lọc dùng từ khóa, sau đó đọc những bài trúng, nên có thể còn sót.</p>
        <p>Đề bài trong phần này do Math Lab tự soạn theo dạng đã gặp, không chép lại câu trong đề thi. Mọi đáp số đều được tính lại bằng máy.</p>
      </details>
    </div>
  );
}

/** Câu đúng sai 4 ý như Phần II của đề tốt nghiệp. */
function DungSai({ it }: { it: [string, boolean][] }) {
  const [pick, setPick] = useState<(boolean | null)[]>(() => it.map(() => null));
  const [sh, setSh] = useState(false);
  const right = it.filter(([, v], j) => pick[j] === v).length;
  return (
    <div className="ask">
      <div className="tf">
        {it.map(([s, v], j) => (
          <div key={j} className={'tf-row' + (sh ? (pick[j] === v ? ' ok' : ' no') : '')}>
            <span><b>{'abcd'[j]})</b> <R s={s} /></span>
            <span className="tf-b">
              {[true, false].map(b => <button key={String(b)} type="button" aria-pressed={pick[j] === b} className={'tg' + (pick[j] === b ? ' on' : '')} onClick={() => { setPick(pick.map((c, y) => y === j ? b : c)); setSh(false); }}>{b ? 'Đúng' : 'Sai'}</button>)}
            </span>
          </div>
        ))}
      </div>
      <div className="ask-row"><button type="button" className="tg on" disabled={pick.some(c => c === null)} onClick={() => setSh(true)}>Kiểm tra</button></div>
      {sh && right === it.length && <p className="fb ok">Chính xác cả 4 ý!</p>}
      {sh && right < it.length && <p className="fb no">Đúng {right}/4 ý, xem lại các ý viền đỏ. Mở gợi ý bên dưới nếu cần.</p>}
    </div>
  );
}

/** Bài mẫu: tự làm trước, mở dần gợi ý, rồi mở dần từng bước của lời giải. */
function Bai({ e, i }: { e: AdvEx; i: number }) {
  const mo = /mo|tran/.test(location.search) ? 99 : 0;
  const [h, setH] = useState(mo);
  const [k, setK] = useState(mo);
  const N = e.steps.length, xong = k >= N;
  return (
    <article className="card adv-ex" aria-labelledby={'adv-ex-' + i}>
      <header className="adv-ex-h"><span className="adv-stt">Bài mẫu {i + 1}</span><span className={'adv-g ' + (e.goal === 'HSG' ? 'g-hsg' : 'g-dh')}>{e.goal === 'HSG' ? 'Mức HSG' : 'Mức đề đại học'}</span></header>
      <h3 id={'adv-ex-' + i}><R s={e.t} /></h3>
      <div className={e.fig ? 'adv-de co-hinh' : 'adv-de'}>
        <p className="adv-q"><R s={e.q} /></p>
        {e.fig && <Fig n={e.fig} />}
        {e.tf ? <DungSai it={e.tf} />
          : e.ans !== undefined ? <Ask q={e.ask ? <R s={e.ask} /> : 'Đáp số của em:'} ans={e.ans} tol={e.tol} unit={e.unit ? <R s={e.unit} /> : undefined} hint="Mở gợi ý bên dưới nếu cần." />
          : <p className="adv-note">Bài chứng minh: em viết thử ra giấy trước, rồi mở lời giải để so từng bước.</p>}
      </div>

      {h > 0 && <ol className="adv-hints">{e.hints.slice(0, h).map((s, j) => <li key={j}><b>Gợi ý {j + 1}.</b> <R s={s} /></li>)}</ol>}
      <div className="adv-btns">
        {h < e.hints.length && <button type="button" className="tg" onClick={() => setH(h + 1)}>{h ? 'Gợi ý tiếp' : 'Xem gợi ý'} ({h}/{e.hints.length})</button>}
        {k === 0 && <button type="button" className="tg on" onClick={() => setK(1)}>Mở lời giải từng bước</button>}
      </div>

      {k > 0 && (
        <div className="adv-sol">
          <h4>Lời giải</h4>
          <div className={e.solFig ? 'adv-giai co-hinh' : 'adv-giai'}>
            {e.solFig && <Fig n={e.solFig} />}
            <div>
              <ol className="adv-steps">{e.steps.slice(0, k).map((s, j) => <li key={j}><h5><R s={s.h} /></h5><Lines b={s.b} /></li>)}</ol>
              {xong && <p className="adv-end"><b>Kết luận.</b> <R s={e.end} /></p>}
              {xong && e.look.length > 0 && <div className="adv-look"><b>Nhìn lại</b>{e.look.map((s, j) => <p key={j}><R s={s} /></p>)}</div>}
              <div className="adv-btns">
                {!xong && <button type="button" className="tg on" onClick={() => setK(k + 1)}>Bước tiếp</button>}
                {!xong && <button type="button" className="tg" onClick={() => setK(N)}>Hiện hết</button>}
                <button type="button" className="tg" onClick={() => setK(0)}>Đóng lời giải</button>
                <span className="muted small">Bước {Math.min(k, N)}/{N}</span>
              </div>
            </div>
          </div>
        </div>
      )}
      {e.src && <p className="muted small adv-src">{e.href ? <a href={e.href} target="_blank" rel="noopener noreferrer">{e.src}</a> : e.src}. Số liệu và lời văn do Math Lab soạn lại.</p>}
    </article>
  );
}

export function Pick({ A, luyen }: { A: AdvMeta; luyen?: boolean }) {
  const box = useRef<HTMLElement>(null);
  // Trên điện thoại hàng này cuộn ngang: đưa dạng đang mở vào tầm nhìn.
  useEffect(() => { const b = box.current, on = b?.querySelector<HTMLElement>('.on'); if (b && on) b.scrollLeft = on.offsetLeft - b.offsetLeft - 12; }, [A.slug]);
  return (
    <nav className="adv-pick" aria-label={`Các dạng nâng cao lớp ${A.g}`} ref={box}>
      {advOf(A.g).map(a => <a key={a.slug} href={URL + (luyen && coBo(a.slug) ? 'luyen-' : '') + a.slug} className={'adv-chip' + (a.slug === A.slug ? ' on' : '')} aria-current={a.slug === A.slug ? 'page' : undefined}><span className="adv-n">{a.n}</span>{a.short}</a>)}
    </nav>
  );
}

function Dang({ A }: { A: AdvMeta }) {
  const [B, setB] = useState<AdvBody | null>(null);
  const [err, setErr] = useState(false);
  const mode = useAuth(s => s.mode);
  const L = useLearn();
  const known = mode === 'user' && L.st === 'ok';
  useEffect(() => {
    document.title = `Dạng nâng cao: ${A.short} · Math Lab`;
    let on = true; setB(null); setErr(false);
    loadAdv(A.g).then(x => { if (on) setB(x.find(b => b.slug === A.slug) ?? null); }, () => { if (on) setErr(true); });
    return () => { on = false; };
  }, [A]);
  const cung = advOf(A.g), truoc = cung[A.n - 2], sau = cung[A.n];
  return (
    <div className="wrap pg adv">
      <p className="adv-crumb"><a href={`${URL}lop-${A.g}`}>← Dạng nâng cao lớp {A.g}</a></p>
      <Pick A={A} />
      <header className="adv-head">
        <span className="adv-meta"><span className="kick">Lớp {A.g} · Dạng {A.n}</span><Nhan goal={A.goal} /></span>
        <h1>{A.t}</h1>
        {B && <p className="lead"><R s={B.lead} /></p>}
      </header>
      {coBo(A.slug) && <HaiThe A={A} on="dang" />}
      {err && <p className="msg no">Chưa tải được nội dung. Em kiểm tra mạng rồi <a href={URL + A.slug} onClick={e => { e.preventDefault(); location.reload(); }}>tải lại trang</a>.</p>}
      {!B && !err && <p className="muted">Đang mở…</p>}
      {B && <>
        {B.out && <p className="card adv-out"><b>Ngoài sách giáo khoa.</b> <R s={B.out} /></p>}
        <div className="adv-split">
          <section className="card adv-side adv-base" aria-labelledby="adv-base-h">
            <span className="adv-tag base">Kiến thức cơ bản</span>
            <h2 id="adv-base-h">Phải vững trước khi luyện</h2>
            <h4>Bài học nền</h4>
            <ul className="adv-ls">
              {B.lessons.map(l => {
                const st = known ? L.info(l).state : null;
                return <li key={l}>{READY[l] ? <a href={READY[l]}>{tenBai(l)}. {titleOf(l)}</a> : <span>{tenBai(l)}. {titleOf(l)} <span className="muted small">(đang soạn)</span></span>}{st && <> <span className={'st st-' + st}>{STATE_NAME[st]}</span></>}</li>;
              })}
            </ul>
            <h4>Công thức cốt lõi</h4>
            <div className="adv-fs">{B.formulas.map(f => <div key={f.k} className="adv-f"><span className="muted small">{f.k}</span><MV t={f.tex} d /></div>)}</div>
            <h4>Kĩ năng cần có</h4>
            <ul>{B.know.map((k, i) => <li key={i}><R s={k} /></li>)}</ul>
          </section>
          <section className="card adv-side adv-up" aria-labelledby="adv-up-h">
            <span className="adv-tag up">Cách nghĩ</span>
            <h2 id="adv-up-h">Nhận ra dạng và tìm hướng giải</h2>
            <h4>Nhận dạng đề</h4>
            <ul>{B.sign.map((k, i) => <li key={i}><R s={k} /></li>)}</ul>
            <h4>Tự hỏi mình</h4>
            <ul className="adv-think">{B.think.map((k, i) => <li key={i}><R s={k} /></li>)}</ul>
            <h4>Các bước làm</h4>
            <ol>{B.steps.map((k, i) => <li key={i}><R s={k} /></li>)}</ol>
            <h4>Bẫy thường gặp</h4>
            <ul className="adv-trap">{B.traps.map((k, i) => <li key={i}><R s={k} /></li>)}</ul>
            <h4>Đã gặp ở</h4>
            <p className="small adv-seen"><R s={B.seen} /></p>
          </section>
        </div>
        <h2 className="adv-exs">Bài mẫu có lời giải</h2>
        <p className="muted">Em tự làm trước. Bí thì mở từng gợi ý, rồi mới mở lời giải; mỗi lần bấm hiện thêm một bước.</p>
        {B.ex.map((e, i) => <Bai key={A.slug + i} e={e} i={i} />)}
        {coBo(A.slug) && <p className="card lt-moi"><span><b>Đến lượt em.</b> Bộ luyện của dạng này có {SO_CAU} câu trả lời ngắn với nhiều tình huống khác nhau, xếp từ vận dụng đến mức HSG.</span><a className="btn btn-p" href={`${URL}luyen-${A.slug}`}>Vào bộ luyện {SO_CAU} câu</a></p>}
      </>}
      <nav className="adv-nav" aria-label="Dạng trước và dạng sau">
        {truoc && <a className="btn btn-s" href={URL + truoc.slug}>← {truoc.short}</a>}
        {sau && <a className="btn btn-s btn-p" href={URL + sau.slug}>{sau.short} →</a>}
      </nav>
    </div>
  );
}

function Tran() {
  const [bs, setBs] = useState<AdvBody[]>([]), [out, setOut] = useState<string[] | null>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { void Promise.all([10, 11, 12].map(loadAdv)).then(x => setBs(x.flat())); }, []);
  useEffect(() => {
    if (!bs.length) return;
    void document.fonts.ready.then(() => setTimeout(() => {
      const r: string[] = []; let n = 0;
      box.current?.querySelectorAll<HTMLElement>('[data-s]').forEach(d => {
        const lim = d.getBoundingClientRect().right;
        d.querySelectorAll<HTMLElement>('.katex-base').forEach(b => { n++; if (b.closest('.mb')) { const m = b.closest('.mb')!; if (m.scrollWidth > m.clientWidth + 4 && !r.some(x => x.includes((m.textContent ?? '').slice(0, 30)))) r.push(d.dataset.s + ' [MB +' + (m.scrollWidth - m.clientWidth) + '] ' + (m.textContent ?? '').slice(0, 30)); return; }
          const over = Math.round(b.getBoundingClientRect().right - lim); if (over > 1) r.push(d.dataset.s + ' [+' + over + '] ' + (b.textContent ?? '').slice(0, 60)); });
        if (d.scrollWidth > d.clientWidth + 1) r.push(d.dataset.s + ' KHUNG +' + (d.scrollWidth - d.clientWidth));
        d.querySelectorAll('.katex-error').forEach(x => r.push(d.dataset.s + ' LỖI ' + x.textContent));
      });
      setOut([bs.length + ' dạng, ' + n + ' mẩu công thức', ...r]);
    }, 1500));
  }, [bs]);
  if (out) return <pre style={{ whiteSpace: 'pre-wrap', fontSize: 11 }}>{out.join('\n')}</pre>;
  return <div className="wrap adv" ref={box}>{bs.map(b => <div key={b.slug} data-s={b.slug}>{b.ex.map((e, i) => <Bai key={i} e={e} i={i} />)}<div className="adv-side card">{b.formulas.map(f => <div key={f.k} className="adv-f"><MV t={f.tex} d /></div>)}{[b.lead, b.seen, ...b.know, ...b.sign, ...b.think, ...b.steps, ...b.traps].map((s, i) => <p key={i}><R s={s} /></p>)}</div></div>)}</div>;
}
export default function Advanced({ id }: { id: string }) {
  const tl = location.search.match(/tranl=(\d+)/); if (tl) return <TranL g={+tl[1]} />;
  if (location.search.includes('tran')) return <Tran />;
  const pg = useAuth(s => s.profile?.grade);
  const A = advBySlug(id), P = id.startsWith('luyen-') ? advBySlug(id.slice(6)) : undefined, m = id.match(/^lop-(10|11|12)$/);
  if (A) return <Dang A={A} />;
  if (P) return coBo(P.slug) ? <Luyen key={P.slug} A={P} /> : <Dang A={P} />;
  return <Overview g={m ? +m[1] : pg || 10} />;
}
