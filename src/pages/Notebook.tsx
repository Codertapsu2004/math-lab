/** Sổ tay của tôi: tổng quan việc học, ghi chú, câu sai cần ôn, lịch sử câu đã làm.
 *  Mọi thứ đọc từ máy chủ khi đã đăng nhập; khách chưa đăng nhập không có dữ liệu giả. */
import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../store/auth';
import { useLearn, STATE_NAME } from '../store/learn';
import { CATS, answersOf, deleteNote, editMistake, editNote, listEvents, listNotes, unm, useData, type Mistake, type Note } from '../store/api';
import { recordAnswer } from '../store/outbox';
import { GRADES, titleOf } from '../data/curriculum';
import { Rich, Tab, Fig } from '../ui/Quiz';
import { M } from '../ui/M';
import { parse } from '../ui/Ask';
import { useGiai, khoa, type Giai } from '../giai';
import { LoiGiai, Hinh } from '../giai/LoiGiai';
import { Sol } from '../ui/Quiz';

const when = (s: string) => new Date(s).toLocaleDateString('vi-VN', { day: 'numeric', month: 'numeric', year: 'numeric' });
const vn = (x: number) => String(Math.round(x * 100) / 100).replace('.', ',');
type QP = { t: 'mc'; q: string; opts: string[]; ans: number; sol: string; fig?: string; tab?: string[][]; ve?: string }
  | { t: 'tf'; q: string; it: [string, boolean][]; sol: string; fig?: string; tab?: string[][] }
  | { t: 'sa'; q: string; ans: number; sol: string; fig?: string; tab?: string[][] };
const TABS: [string, string][] = [['tong-quan', 'Tổng quan'], ['cau-sai', 'Câu sai cần ôn'], ['ghi-chu', 'Ghi chú'], ['lich-su', 'Lịch sử làm bài']];
const SRC: Record<string, string> = { 'bai-hoc': 'trong bài học', 'luyen-tap': 'luyện tập', 'kiem-tra': 'kiểm tra 15 phút', de: 'đề luyện', 'on-tap': 'ôn câu sai' };
const lessonName = (lid: string, title: string) => /^\d+-\d+$/.test(unm(lid)) ? `Bài ${unm(lid).split('-')[1]} lớp ${unm(lid).split('-')[0]}. ${titleOf(unm(lid))}` : title;

function Chosen({ q, c }: { q: QP; c: unknown }) {
  if (q.t === 'mc' && typeof c === 'number') return <>Phương án {'ABCD'[c]}: <M t={q.opts[c]} /></>;
  if (q.t === 'tf' && Array.isArray(c)) return <>{c.map((x, j) => `${'abcd'[j]}) ${x === null ? 'bỏ trống' : x ? 'Đúng' : 'Sai'}`).join(', ')}</>;
  return <>{String(c ?? '')}</>;
}

/** Làm lại một câu đã sai; kết quả ghi lên máy chủ và máy chủ tự dời lịch ôn. */
/** Lời giải của câu đã lưu: đề kiểm tra 15 phút lưu lời giải ở dạng công thức, các nguồn khác ở dạng chữ. */
const Ngan = ({ q }: { q: QP }) => q.t === 'mc' && /\\text\{/.test(q.sol) && !/\\\(/.test(q.sol) ? <Sol t={q.sol} /> : <Rich s={q.sol} />;
function Cham({ q, g, chon, dung }: { q: QP; g?: Giai; chon: unknown; dung: boolean }) {
  return q.t === 'mc' ? <LoiGiai kieu="mc" g={g} dung={dung} opts={q.opts} ans={q.ans} chon={typeof chon === 'number' ? chon : null} ngan={<Ngan q={q} />} />
    : q.t === 'tf' ? <LoiGiai kieu="tf" g={g} dung={dung} it={q.it} chon={Array.isArray(chon) ? chon as (boolean | null)[] : q.it.map(() => null)} ngan={<Ngan q={q} />} />
    : <LoiGiai kieu="sa" g={g} dung={dung} ans={vn(q.ans)} chon={String(chon ?? '')} ngan={<Ngan q={q} />} />;
}
function Retry({ m, q, g }: { m: Mistake; q: QP; g?: Giai }) {
  const [a, setA] = useState<number | null>(null), [tf, setTf] = useState<(boolean | null)[]>([null, null, null, null]), [s, setS] = useState('');
  const [done, setDone] = useState<null | boolean>(null), [st, setSt] = useState('');
  const check = () => {
    const ok = q.t === 'mc' ? a === q.ans : q.t === 'tf' ? q.it.every(([, v], j) => tf[j] === v) : (() => { const v = parse(s); return v !== null && Math.abs(v - q.ans) < 0.005 + 1e-9; })();
    setDone(ok); setSt('saving');
    void recordAnswer({ question_key: m.question_key, lesson_id: m.lesson_id, lesson_title: m.lesson_title, source: 'on-tap', level: m.level, question: m.question, chosen: q.t === 'mc' ? a : q.t === 'tf' ? tf : s, is_correct: ok }).then(setSt);
  };
  return (
    <div className="mk-retry">
      {q.t === 'mc' && <div className="qz-o">{q.opts.map((o, j) => <button key={j} type="button" disabled={done !== null} className={(a === j ? 'sel ' : '') + (done !== null && j === q.ans ? 'right' : '')} onClick={() => setA(j)}><b>{'ABCD'[j]}.</b> <M t={'\\displaystyle ' + o} /></button>)}</div>}
      {q.t === 'tf' && <div className="tf">{q.it.map(([t, v], j) => <div key={j} className={'tf-row' + (done !== null ? (tf[j] === v ? ' ok' : ' no') : '')}><span><b>{'abcd'[j]})</b> <Rich s={t} /></span><span className="tf-b">{[true, false].map(b => <button key={String(b)} type="button" disabled={done !== null} className={'tg' + (tf[j] === b ? ' on' : '') + (done !== null && v === b ? ' right' : '')} onClick={() => setTf(x => x.map((y, k) => k === j ? b : y))}>{b ? 'Đúng' : 'Sai'}</button>)}</span></div>)}</div>}
      {q.t === 'sa' && <input className="sa-in" inputMode="decimal" disabled={done !== null} value={s} placeholder="Đáp số" aria-label="Đáp số" onChange={e => setS(e.target.value)} />}
      {done === null ? <button type="button" className="btn btn-s btn-p" disabled={q.t === 'mc' ? a === null : q.t === 'tf' ? tf.some(x => x === null) : !s.trim()} onClick={check}>Kiểm tra</button>
        : <><p className={'msg ' + (done ? 'ok' : 'no')}><b>{done ? 'Chính xác. Lịch ôn của câu này được giãn ra.' : 'Vẫn chưa đúng. Câu này được hẹn ôn lại sau 1 ngày.'}</b></p><Cham q={q} g={g} dung={done} chon={q.t === 'mc' ? a : q.t === 'tf' ? tf : s} /></>}
      {st && <p className="sync-line" role="status">{st === 'saved' ? 'Đã lưu lần làm lại vào tài khoản.' : st === 'saving' ? 'Đang lưu…' : st === 'queued' ? 'Mạng đang chập chờn, lần làm này sẽ tự gửi lại khi có mạng; chưa lưu xong.' : 'Máy chủ chưa nhận lần làm này.'}</p>}
    </div>
  );
}

function MistakeCard({ m }: { m: Mistake }) {
  const [open, setOpen] = useState(false), [retry, setRetry] = useState(false), [note, setNote] = useState(m.note), [msg, setMsg] = useState('');
  const q = m.question as QP, ma = unm(m.lesson_id), kho = useGiai(open ? ma : undefined, open && /^\d+-\d+$/.test(ma) ? 'bai-' + ma : undefined), g = q?.t ? kho[khoa(q as { q: string })] : undefined;
  const hist = useData(() => open ? answersOf(m.question_key) : Promise.resolve({ ok: true as const, data: [] }), [open, m.question_key]);
  const save = async (p: Parameters<typeof editMistake>[1], ok: string) => { setMsg('Đang lưu…'); const r = await editMistake(m.id, p); setMsg(r.ok ? ok : r.msg); };
  if (!q || !q.t) return null;
  return (
    <li className="card mk">
      <button type="button" className="mk-head" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <span className="row" style={{ gap: 6 }}><span className="chip">{lessonName(m.lesson_id, m.lesson_title)}</span>{m.level && <span className="chip">{m.level}</span>}<span className="chip">Sai {m.wrong_count} lần</span>{m.status !== 'can-on' && <span className="st st-vung">{m.status === 'da-vung' ? 'Đã vững' : 'Đã hiểu'}</span>}</span>
        <span className="mk-stem"><Rich s={q.q.length > 240 ? q.q.slice(0, 237) + '…' : q.q} /></span>
        <span className="muted small">Hẹn ôn: {new Date(m.due_at) <= new Date() ? 'hôm nay' : when(m.due_at)}</span>
      </button>
      {open && <div className="mk-detail">
        <p><Rich s={q.q} /></p>{q.tab && <Tab t={q.tab} />}{q.fig && <Fig n={q.fig} />}{q.t === 'mc' && q.ve && <Hinh s={q.ve} />}
        {!retry ? <>
          {q.t === 'mc' && <ol className="mk-opts" type="A">{q.opts.map((o, j) => <li key={j} className={j === q.ans ? 'right' : m.last_chosen === j ? 'wrong' : ''}><M t={o} />{j === q.ans && <b> · đáp án đúng</b>}{m.last_chosen === j && <b> · bạn đã chọn</b>}</li>)}</ol>}
          {q.t === 'tf' && <ol className="mk-opts" type="a">{q.it.map(([t, v], j) => <li key={j}><Rich s={t} /> <b>{v ? 'Đúng' : 'Sai'}</b></li>)}</ol>}
          <p><b>Lần gần nhất bạn trả lời:</b> <Chosen q={q} c={m.last_chosen} /></p>
          <Cham q={q} g={g} dung={false} chon={m.last_chosen} />
          <div className="row"><button type="button" className="btn btn-s btn-p" onClick={() => setRetry(true)}>Làm lại câu này</button>{/^\d+-\d+$/.test(unm(m.lesson_id)) && <a className="btn btn-s" href={'#/bai/' + unm(m.lesson_id)}>Xem lại bài</a>}</div>
        </> : <><Retry m={m} q={q} g={g} /><button type="button" className="linkbtn" onClick={() => setRetry(false)}>Đóng phần làm lại</button></>}
        <div className="mk-meta">
          <label className="small"><b>Vì sao bạn sai?</b> <span className="muted">Bạn tự chọn; hệ thống không tự đoán nguyên nhân.</span>
            <select value={m.category ?? ''} onChange={e => void save({ category: (e.target.value || null) as Mistake['category'] }, 'Đã lưu nguyên nhân.')}>
              <option value="">Chưa phân loại</option>{CATS.filter(([k]) => k !== 'don-vi').map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></label>
          <label className="small"><b>Ghi chú</b><textarea rows={2} maxLength={2000} value={note} onChange={e => setNote(e.target.value)} placeholder="Ví dụ: quên đổi dấu khi chuyển vế" /></label>
          <div className="row">
            <button type="button" className="btn btn-s" disabled={note === m.note} onClick={() => void save({ note }, 'Đã lưu ghi chú.')}>Lưu ghi chú</button>
            {m.status !== 'da-hieu' && <button type="button" className="btn btn-s" onClick={() => void save({ status: 'da-hieu' }, 'Đã đánh dấu là bạn đã hiểu. Câu vẫn được hẹn làm lại để kiểm chứng.')}>Mình đã hiểu</button>}
            <button type="button" className="btn btn-s" onClick={() => void save({ status: 'can-on', due_at: new Date().toISOString() }, 'Đã đưa vào danh sách cần ôn hôm nay.')}>Cần ôn lại ngay</button>
          </div>
          {msg && <p className="sync-line" role="status">{msg}</p>}
          {hist.st === 'ok' && hist.data && hist.data.length > 0 && <details><summary className="small">Các lần làm câu này</summary><ul className="small">{hist.data.map((h, i) => <li key={i}>{when(h.created_at)} · {h.is_correct ? 'Đúng' : 'Sai'} · {SRC[h.source] ?? h.source}</li>)}</ul></details>}
        </div>
      </div>}
    </li>
  );
}

function Mistakes() {
  const L = useLearn();
  const [f, setF] = useState<'on' | 'all' | 'done'>('on');
  const now = Date.now();
  const list = useMemo(() => {
    let x = L.mistakes;
    if (f === 'on') x = x.filter(m => m.status === 'can-on' && new Date(m.due_at).getTime() <= now);
    if (f === 'all') x = x.filter(m => m.status === 'can-on');
    if (f === 'done') x = x.filter(m => m.status !== 'can-on');
    return [...x].sort((a, b) => b.wrong_count - a.wrong_count || +new Date(a.due_at) - +new Date(b.due_at));
  }, [L.mistakes, f]); // eslint-disable-line react-hooks/exhaustive-deps
  return <>
    <p className="muted">Câu bạn làm sai ở kiểm tra 15 phút và các đề được ghi lại ở đây. Mỗi câu được hẹn làm lại sau 1, 3, 7 và 14 ngày; làm đúng thì lịch giãn ra, sai thì bắt đầu lại.</p>
    <div className="filters">{([['on', `Đến hẹn hôm nay (${L.due.length})`], ['all', 'Mọi câu cần ôn'], ['done', 'Đã hiểu hoặc đã vững']] as const).map(([k, t]) => <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}>{t}</button>)}</div>
    {list.length ? <ul className="list">{list.map(m => <MistakeCard key={m.id} m={m} />)}</ul> : <p className="card note-box">{f === 'on' ? 'Hôm nay không có câu nào đến hẹn ôn.' : 'Chưa có câu nào trong mục này.'}</p>}
  </>;
}

function Notes() {
  const r = useData(() => listNotes());
  const [edit, setEdit] = useState<{ id: string; body: string } | null>(null), [msg, setMsg] = useState('');
  if (r.st === 'loading') return <p className="muted">Đang tải ghi chú…</p>;
  if (r.st === 'err') return <p className="msg no">{r.msg}</p>;
  const notes = (r.data ?? []) as Note[];
  if (!notes.length) return <p className="card note-box">Chưa có ghi chú nào. Cuối mỗi bài học có ô <b>Ghi chú của bạn</b>; dự đoán ở phần Khởi động cũng được lưu ở đây.</p>;
  const groups = new Map<string, Note[]>();
  for (const n of notes) groups.set(n.lesson_id, [...(groups.get(n.lesson_id) ?? []), n]);
  return <div style={{ display: 'grid', gap: 14 }}>
    {msg && <p className="sync-line" role="status">{msg}</p>}
    {[...groups].map(([lid, ns]) => (
      <section key={lid} className="card notes-box" style={{ marginTop: 0 }}>
        <h2><a href={'#/bai/' + unm(lid)}>{lessonName(lid, ns[0].lesson_title)}</a></h2>
        <ul className="notes-list">{ns.map(n => <li key={n.id}>{edit?.id === n.id
          ? <><textarea rows={3} value={edit.body} onChange={e => setEdit({ id: n.id, body: e.target.value })} aria-label="Sửa ghi chú" /><div className="row"><button type="button" className="btn btn-s btn-p" disabled={!edit.body.trim()} onClick={async () => { const x = await editNote(n.id, edit.body.trim()); setMsg(x.ok ? 'Đã lưu ghi chú.' : x.msg); if (x.ok) setEdit(null); }}>Lưu</button><button type="button" className="btn btn-s" onClick={() => setEdit(null)}>Thôi</button></div></>
          : <><p>{n.lesson_title === 'Dự đoán mở đầu' && <b>Dự đoán mở đầu: </b>}{n.body}</p><div className="row"><small className="muted">{when(n.updated_at)}</small><button type="button" className="linkbtn" onClick={() => setEdit({ id: n.id, body: n.body })}>Sửa</button><button type="button" className="linkbtn" onClick={async () => { if (!confirm('Xoá ghi chú này?')) return; const x = await deleteNote(n.id); setMsg(x.ok ? 'Đã xoá ghi chú.' : x.msg); }}>Xoá</button></div></>}</li>)}</ul>
      </section>
    ))}
  </div>;
}

function History() {
  const L = useLearn();
  if (!L.answers.length) return <p className="card note-box">Chưa có câu nào. Câu bạn làm ở kiểm tra 15 phút, đề luyện và khi ôn câu sai đều được ghi ở đây.</p>;
  const days = new Map<string, typeof L.answers>();
  for (const a of L.answers.slice(0, 300)) { const d = when(a.created_at); days.set(d, [...(days.get(d) ?? []), a]); }
  return <div style={{ display: 'grid', gap: 12 }}>{[...days].map(([d, as]) => {
    const by = new Map<string, { n: number; ok: number; src: string }>();
    for (const a of as) { const k = a.lesson_id + '|' + a.source; const x = by.get(k) ?? { n: 0, ok: 0, src: a.source }; x.n++; if (a.is_correct) x.ok++; by.set(k, x); }
    return <section key={d} className="card" style={{ padding: '12px 16px' }}><b>{d}</b><ul className="small" style={{ margin: '6px 0 0' }}>{[...by].map(([k, x]) => <li key={k}>{lessonName(k.split('|')[0], '')}{!/^\d+-\d+$/.test(unm(k.split('|')[0])) && 'Đề ' + unm(k.split('|')[0])} · {SRC[x.src] ?? x.src}: đúng {x.ok}/{x.n} câu</li>)}</ul></section>;
  })}</div>;
}

function Overview() {
  const L = useLearn();
  const ev = useData(() => listEvents(12));
  const g = useAuth(s => s.profile?.grade) || 10;
  const ids = GRADES[g].chaps.flatMap(c => c.ls.map(([n]) => `${g}-${n}`));
  const st = ids.map(id => L.info(id));
  const doneN = st.filter(x => ['co-ban', 'vung'].includes(x.state)).length, goingN = st.filter(x => x.state === 'dang-hoc').length, weakN = st.filter(x => x.state === 'can-on').length;
  const right = L.answers.filter(a => a.is_correct).length;
  return <div style={{ display: 'grid', gap: 18 }}>
    <div className="stat-row">
      <div className="card stat"><b>{doneN}/{ids.length}</b><span>bài lớp {g} đã học xong</span></div>
      <div className="card stat"><b>{goingN}</b><span>bài đang học dở</span></div>
      <div className="card stat"><b>{L.answers.length}</b><span>câu đã làm, đúng {right}</span></div>
      <a className="card stat" href="#/so-tay/cau-sai" style={{ textDecoration: 'none', color: 'inherit' }}><b>{L.due.length}</b><span>câu sai đến hẹn ôn hôm nay{weakN ? `, ${weakN} bài cần ôn` : ''}</span></a>
    </div>
    <section className="card" style={{ padding: 18 }}>
      <h2 style={{ marginTop: 0, fontSize: 20 }}>Hoạt động gần đây</h2>
      {ev.st === 'ok' && ev.data && ev.data.length ? <ul className="small">{ev.data.map(e => <li key={e.id}>{when(e.created_at)} · {({ 'mo-bai': 'Mở bài', 'xong-bai': 'Học xong bài', 'lam-de': 'Làm đề', 'luyen-tap': 'Luyện tập', 'ghi-chu': 'Ghi chú', 'on-cau-sai': 'Ôn câu sai', 'mo-hinh': 'Thực hành' } as Record<string, string>)[e.kind] ?? e.kind}: {/^m\d+-\d+$/.test(e.ref) ? <a href={'#/bai/' + unm(e.ref)}>{e.title}</a> : e.title}</li>)}</ul>
        : ev.st === 'err' ? <p className="msg no">{ev.msg}</p> : ev.st === 'loading' ? <p className="muted">Đang tải…</p> : <p className="muted">Chưa có hoạt động nào. Mở một bài học để bắt đầu.</p>}
      <p className="small"><a href={'#/lo-trinh/' + g}>Xem bản đồ lộ trình lớp {g}</a> để biết bài nào nên học tiếp.</p>
    </section>
    {st.some(x => x.state !== 'chua-hoc') && <section className="card" style={{ padding: 18 }}>
      <h2 style={{ marginTop: 0, fontSize: 20 }}>Tiến độ từng bài lớp {g}</h2>
      <ul className="small prog-list">{ids.map((id, i) => st[i].state !== 'chua-hoc' && <li key={id}><a href={'#/bai/' + id}>Bài {id.split('-')[1]}. {titleOf(id)}</a> <span className={'st st-' + st[i].state}>{STATE_NAME[st[i].state]}</span> <span className="muted">{st[i].why}</span></li>)}</ul>
    </section>}
  </div>;
}

export default function Notebook({ tab }: { tab: string }) {
  const mode = useAuth(s => s.mode);
  const L = useLearn();
  useEffect(() => { document.title = 'Sổ tay của tôi · Math Lab'; }, []);
  const t = TABS.some(([k]) => k === tab) ? tab : 'tong-quan';
  let body;
  if (mode === 'loading') body = <p className="muted">Đang kiểm tra đăng nhập…</p>;
  else if (mode === 'off') body = <p className="card note-box">Trang này chưa nối được với máy chủ tài khoản, nên chưa có sổ tay. Bạn vẫn học và luyện tập đầy đủ.</p>;
  else if (mode === 'guest') body = <div className="card note-box"><p>Sổ tay gom mọi thứ bạn làm trên Math Lab: bài đã học, ghi chú, câu sai cần ôn và lịch sử làm bài. Mọi thứ lưu trên tài khoản, mở máy khác vẫn thấy.</p><p><a className="btn btn-p" href="#/tai-khoan">Đăng nhập hoặc tạo tài khoản</a></p><p className="muted small">Tài khoản Physics Lab dùng được luôn ở đây.</p></div>;
  else if (L.st === 'err') body = <p className="msg no">{L.msg}</p>;
  else body = t === 'cau-sai' ? <Mistakes /> : t === 'ghi-chu' ? <Notes /> : t === 'lich-su' ? <History /> : <Overview />;
  return (
    <div className="wrap pg">
      <span className="kicker">Sổ tay của tôi</span>
      <h1>Sổ tay học Toán</h1>
      {mode === 'user' && <div className="tabs" role="tablist">{TABS.map(([k, n]) => <a key={k} role="tab" aria-selected={t === k} className={t === k ? 'on' : ''} href={'#/so-tay/' + k}>{n}{k === 'cau-sai' && L.due.length > 0 && <span className="cnt">{L.due.length}</span>}</a>)}</div>}
      {body}
    </div>
  );
}
