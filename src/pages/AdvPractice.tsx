/** Bộ luyện của một dạng nâng cao: 15 câu trả lời ngắn, tự chấm từng câu hoặc chấm cả bộ, lời giải mở dần từng bước.
 *  Bài làm giữ trên máy của em nên đóng trang rồi mở lại vẫn còn. */
import { useEffect, useRef, useState } from 'react';
import { advOf, type AdvMeta } from '../data/advanced';
import { buoc, cham, coBo, docLuu, ghiLuu, loadBo, soDung, SO_CAU, trong, type Bo, type Cau, type Cham, type Luu } from '../data/luyen';
import { Lines, R } from '../ui/AdvText';
import { Fig } from '../ui/Quiz';
import { Nhan, Pick } from './Advanced';

const URL = '#/lo-trinh/nang-cao/';
const MUC = { 1: 'Vận dụng', 2: 'Vận dụng cao', 3: 'Mức HSG' } as const;

/** Hai thẻ của một dạng: phần học và phần luyện. */
export function HaiThe({ A, on }: { A: AdvMeta; on: 'dang' | 'luyen' }) {
  const l = docLuu(A.slug), bd = l.s.some(Boolean) || l.x.some(Boolean);
  return (
    <nav className="gtabs lt-the" aria-label="Hai phần của dạng này">
      <a href={URL + A.slug} className={on === 'dang' ? 'on' : ''} aria-current={on === 'dang' ? 'page' : undefined}>Cách làm và bài mẫu</a>
      <a href={`${URL}luyen-${A.slug}`} className={on === 'luyen' ? 'on' : ''} aria-current={on === 'luyen' ? 'page' : undefined}>Bộ luyện {SO_CAU} câu{on === 'dang' && bd && <> <span className="lt-nw">(đúng {soDung(l)})</span></>}</a>
    </nav>
  );
}

const LOI: Record<Exclude<Cham, 'ok'>, string> = {
  tron: 'Giá trị đúng, nhưng em chưa làm tròn như đề yêu cầu.',
  no: 'Chưa đúng. Em đọc lại đề, rồi xem lại lập luận và phép tính.',
  so: 'Đáp số là một số, ví dụ 12 hoặc 3,46 hoặc −2.',
};

function LoiGiai({ c, dong }: { c: Cau; dong: () => void }) {
  const B = buoc(c.sol), N = B.length;
  const [k, setK] = useState(/mo|tran/.test(location.search) ? 99 : 1);
  const xong = k >= N;
  return (
    <div className="adv-sol">
      <h4>Lời giải</h4>
      <div className={c.sfig ? 'adv-giai co-hinh' : 'adv-giai'}>
        {c.sfig && <Fig n={c.sfig} />}
        <div>
          <ol className="adv-steps lt-buoc">{B.slice(0, k).map((b, i) => <li key={i}><Lines b={b} /></li>)}</ol>
          {xong && <p className="adv-end"><b>Đáp số:</b> {c.ans.replace('-', '−')}{c.unit ? <> <R s={c.unit} /></> : null}</p>}
          <div className="adv-btns">
            {!xong && <button type="button" className="tg on" onClick={() => setK(k + 1)}>Bước tiếp</button>}
            {!xong && <button type="button" className="tg" onClick={() => setK(N)}>Hiện hết</button>}
            <button type="button" className="tg" onClick={dong}>Đóng lời giải</button>
            <span className="muted small">Bước {k}/{N}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CauHoi({ c, i, l, dat }: { c: Cau; i: number; l: Luu; dat: (i: number, d: { v?: string; s?: Luu['s'][number]; x?: boolean }) => void }) {
  const [mo, setMo] = useState(/mo|tran/.test(location.search));
  const [kq, setKq] = useState<Cham | null>(null);
  const s = l.s[i], v = l.v[i], id = 'cau-' + (i + 1);
  const kiem = () => { const r = cham(v, c); setKq(r); if (r !== 'so') dat(i, { s: r === 'ok' ? 'ok' : 'no' }); };
  return (
    <article className="card adv-ex lt-cau" id={id} aria-labelledby={id + '-t'}>
      <header className="adv-ex-h"><span className={'lt-n ' + trangThai(l, i)}>{i + 1}</span><h3 id={id + '-t'}><span className="lt-doc">Câu {i + 1}. </span>{c.t}</h3><span className={'adv-g lv-' + c.lv}>{MUC[c.lv]}</span></header>
      <div className={c.fig ? 'adv-de co-hinh' : 'adv-de'}>
        <div className="adv-q">{c.q.map((x, j) => <p key={j}><R s={x} /></p>)}</div>
        {c.fig && <Fig n={c.fig} />}
        <div>
          <div className={'ask ' + s}>
            <div className="ask-row">
              <label htmlFor={id + '-o'}><b>Đáp số</b></label>
              <input id={id + '-o'} inputMode="text" autoComplete="off" maxLength={12} value={v} placeholder="Nhập số" onChange={e => { dat(i, { v: e.target.value, s: '' }); setKq(null); }} onKeyDown={e => { if (e.key === 'Enter') kiem(); }} />
              {c.unit && <span><R s={c.unit} /></span>}
              <button type="button" className="tg on" disabled={!v.trim()} onClick={kiem}>Kiểm tra</button>
            </div>
            <div aria-live="polite">
              {s === 'ok' && <p className="fb ok">Chính xác!{l.x[i] ? ' Câu này em đã xem lời giải trước khi làm đúng.' : ''}</p>}
              {s !== 'ok' && (kq || s === 'no') && <p className="fb no">{LOI[kq && kq !== 'ok' ? kq : 'no']}{(!kq || kq === 'no') && /làm tròn/.test(c.q.join(' ')) && ' Chú ý đơn vị và cách làm tròn đề yêu cầu.'}</p>}
            </div>
          </div>
          {!mo && <div className="adv-btns"><button type="button" className="tg" onClick={() => { setMo(true); if (s !== 'ok' && !l.x[i]) dat(i, { x: true }); }}>{s === 'ok' ? 'So với lời giải' : 'Mở lời giải từng bước'}</button></div>}
        </div>
      </div>
      {mo && <LoiGiai c={c} dong={() => setMo(false)} />}
    </article>
  );
}

const trangThai = (l: Luu, i: number) => l.s[i] === 'ok' ? (l.x[i] ? 'xem' : 'ok') : l.s[i] === 'no' ? 'no' : l.x[i] ? 'xem' : '';
const NOI: Record<string, string> = { '': 'chưa làm', ok: 'tự làm đúng', no: 'chưa đúng', xem: 'đã xem lời giải' };

export function Luyen({ A }: { A: AdvMeta }) {
  const [B, setB] = useState<Bo | null>(null);
  const [err, setErr] = useState(false);
  const [l, setL] = useState<Luu>(() => docLuu(A.slug));
  const [lan, setLan] = useState(0);
  const [hoi, setHoi] = useState(false);
  const ket = useRef<HTMLElement>(null);
  useEffect(() => {
    document.title = `Luyện 15 câu: ${A.short} · Math Lab`;
    let on = true;
    loadBo(A.slug).then(b => { if (on) setB(b); }, () => { if (on) setErr(true); });
    return () => { on = false; };
  }, [A]);
  const luu = (f: (o: Luu) => Luu) => setL(o => { const n = f(o); ghiLuu(A.slug, n); return n; });
  const dat = (i: number, d: { v?: string; s?: Luu['s'][number]; x?: boolean }) => luu(o => {
    const thay = <T,>(a: T[], x: T | undefined) => x === undefined ? a : a.map((y, j) => j === i ? x : y);
    return { v: thay(o.v, d.v), s: thay(o.s, d.s), x: thay(o.x, d.x) };
  });
  const chamHet = () => { if (!B) return; luu(o => ({ ...o, s: o.s.map((s, i) => o.v[i].trim() ? (cham(o.v[i], B.qs[i]) === 'ok' ? 'ok' : 'no') : s) })); ket.current?.focus(); };
  const toi = (i: number) => document.getElementById('cau-' + (i + 1))?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  const dem = (t: string) => l.s.filter((_, i) => trangThai(l, i) === t).length;
  const cung = advOf(A.g).filter(a => coBo(a.slug)), vt = cung.findIndex(a => a.slug === A.slug), truoc = cung[vt - 1], sau = cung[vt + 1];
  return (
    <div className="wrap pg adv lt">
      <p className="adv-crumb"><a href={`${URL}lop-${A.g}`}>← Dạng nâng cao lớp {A.g}</a></p>
      <Pick A={A} luyen />
      <header className="adv-head">
        <span className="adv-meta"><span className="kick">Lớp {A.g} · Dạng {A.n}</span><Nhan goal={A.goal} /></span>
        <h1>{A.t}</h1>
        {B && <p className="lead"><R s={B.intro} /></p>}
      </header>
      <HaiThe A={A} on="luyen" />
      {err && <p className="msg no">Chưa tải được bộ luyện. Em kiểm tra mạng rồi <a href={`${URL}luyen-${A.slug}`} onClick={e => { e.preventDefault(); location.reload(); }}>tải lại trang</a>.</p>}
      {!B && !err && <p className="muted">Đang mở…</p>}
      {B && <>
        <p className="muted lt-luat">Mỗi đáp số là một số, viết không quá 4 kí tự kể cả dấu trừ và dấu phẩy, như phần trả lời ngắn của đề thi. Em làm ra giấy trước, rồi kiểm tra từng câu hoặc điền hết rồi chấm cả bộ. Bài làm được giữ trên máy này.</p>
        <nav className="lt-thanh" aria-label="Đến câu">
          <div className="lt-so">{B.qs.map((c, i) => { const t = trangThai(l, i); return <button key={i} type="button" className={'lt-n ' + t} aria-label={`Câu ${i + 1}: ${NOI[t]}`} title={c.t} onClick={() => toi(i)}>{i + 1}</button>; })}</div>
          <span className="lt-diem">Đúng <b>{soDung(l)}</b>/{SO_CAU}</span>
        </nav>
        {B.qs.map((c, i) => <CauHoi key={lan + '-' + i} c={c} i={i} l={l} dat={dat} />)}
        <section className="card lt-ket" ref={ket} tabIndex={-1} aria-labelledby="lt-ket-h">
          <h2 id="lt-ket-h">Kết quả bộ luyện</h2>
          <p className="lt-to"><b>{soDung(l)}</b>/{SO_CAU} câu tự làm đúng</p>
          <p className="muted">{dem('no')} câu chưa đúng, {dem('xem')} câu đã xem lời giải, {dem('')} câu chưa làm.</p>
          <div className="adv-btns">
            <button type="button" className="tg on" disabled={!l.v.some(x => x.trim())} onClick={chamHet}>Chấm cả bộ</button>
            {!hoi && <button type="button" className="tg" disabled={!l.v.some(Boolean) && !l.x.some(Boolean)} onClick={() => setHoi(true)}>Làm lại từ đầu</button>}
            {hoi && <><span>Xóa hết bài làm của bộ này?</span><button type="button" className="tg" onClick={() => { luu(trong); setLan(lan + 1); setHoi(false); scrollTo(0, 0); }}>Xóa và làm lại</button><button type="button" className="tg" onClick={() => setHoi(false)}>Giữ lại</button></>}
          </div>
        </section>
      </>}
      <nav className="adv-nav" aria-label="Bộ luyện trước và sau">
        {truoc && <a className="btn btn-s" href={`${URL}luyen-${truoc.slug}`}>← {truoc.short}</a>}
        {sau && <a className="btn btn-s btn-p" href={`${URL}luyen-${sau.slug}`}>{sau.short} →</a>}
      </nav>
    </div>
  );
}

export function TranL({ g }: { g: number }) {
  const [bs, setBs] = useState<{ s: string; b: Bo }[]>([]), [out, setOut] = useState<string[] | null>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { void Promise.all(advOf(g).map(a => loadBo(a.slug).then(b => ({ s: a.slug, b })))).then(setBs); }, []);
  useEffect(() => {
    if (!bs.length) return;
    void document.fonts.ready.then(() => setTimeout(() => {
      const r: string[] = []; let n = 0;
      box.current?.querySelectorAll<HTMLElement>('[data-s]').forEach(d => d.querySelectorAll<HTMLElement>('article').forEach(a => {
        const ten = d.dataset.s + ' ' + a.id, lim = a.getBoundingClientRect().right - 10;
        a.querySelectorAll<HTMLElement>('.katex-base').forEach(b => { n++; const m = b.closest('.mb'); if (m) { if (m.scrollWidth > m.clientWidth + 4 && !r.some(x => x.startsWith(ten + ' [MB') && x.includes((m.textContent ?? '').slice(0, 30)))) r.push(ten + ' [MB +' + (m.scrollWidth - m.clientWidth) + '] ' + (m.textContent ?? '').slice(0, 30)); return; }
          const over = Math.round(b.getBoundingClientRect().right - lim); if (over > 1) r.push(ten + ' [+' + over + '] ' + (b.textContent ?? '').slice(0, 60)); });
        if (a.scrollWidth > a.clientWidth + 1) r.push(ten + ' KHUNG +' + (a.scrollWidth - a.clientWidth));
        a.querySelectorAll('.katex-error').forEach(x => r.push(ten + ' LỖI ' + x.textContent));
      }));
      setOut([bs.length + ' bộ, ' + n + ' mẩu công thức', ...r]);
    }, 2500));
  }, [bs]);
  if (out) return <pre style={{ whiteSpace: 'pre-wrap', fontSize: 11 }}>{out.join('\n')}</pre>;
  return <div className="wrap adv" ref={box}>{bs.map(x => <div key={x.s} data-s={x.s}>{x.b.qs.map((c, i) => <CauHoi key={i} c={c} i={i} l={trong()} dat={() => {}} />)}</div>)}</div>;
}
