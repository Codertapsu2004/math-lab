/** Nối bài học với tài khoản: lưu tiến trình từng phần, ghi câu trả lời, ghi chú của bài.
 *  Chỉ báo "Đã lưu" khi máy chủ xác nhận. Khách chưa đăng nhập được mời đăng nhập, không có gì được giả vờ lưu. */
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { useAuth } from '../store/auth';
import { addEvent, addNote, deleteNote, editNote, getProgress, listNotes, mid, saveProgress, useData, type Note } from '../store/api';
import { recordAnswer, type AnswerIn, type SaveState } from '../store/outbox';

export const LessonCtx = createContext<{ id: string; title: string } | null>(null);
export const useLesson = () => useContext(LessonCtx);
/** Mã ngắn ổn định của một câu hỏi, dựng từ nội dung câu. */
export const qkey = (s: string) => (([...s].reduce((h, c) => Math.imul(h, 31) + c.charCodeAt(0) | 0, 7)) >>> 0).toString(36);

/** Lưu tiến trình bài học: phần đã xem, phần đang học; xong bài khi đã xem đủ mọi phần. */
export function useProgressSync(id: string | undefined, title: string, N: number, cur: number, seenNow: number[]) {
  const uid = useAuth(s => s.uid);
  const seen = useRef<Set<number>>(new Set());
  const ready = useRef(false), wasDone = useRef(false), t = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [st, setSt] = useState<{ s: '' | 'saving' | 'ok' | 'err'; msg?: string; n: number; done: boolean }>({ s: '', n: 0, done: false });
  const push = () => {
    if (!id || !uid || !ready.current) return;
    clearTimeout(t.current);
    t.current = setTimeout(async () => {
      const all = seen.current.size >= N;
      setSt(x => ({ ...x, s: 'saving' }));
      const r = await saveProgress(mid(id), Math.min(20, cur + 1), [...seen.current], all && !wasDone.current);
      if (r.ok) {
        if (all && !wasDone.current) { wasDone.current = true; void addEvent('xong-bai', mid(id), title); }
        setSt({ s: 'ok', n: r.data.steps_seen.length, done: r.data.status === 'hoan-thanh' });
      } else setSt(x => ({ ...x, s: 'err', msg: r.msg }));
    }, 900);
  };
  useEffect(() => {
    seen.current = new Set(); ready.current = false; wasDone.current = false; setSt({ s: '', n: 0, done: false });
    if (!id || !uid) return;
    void addEvent('mo-bai', mid(id), title);
    void getProgress(mid(id)).then(r => {
      if (r.ok && r.data) { r.data.steps_seen.forEach(x => seen.current.add(x)); wasDone.current = r.data.status === 'hoan-thanh'; setSt({ s: 'ok', n: r.data.steps_seen.length, done: wasDone.current }); }
      ready.current = true; seen.current.add(cur + 1); push();
    });
    return () => clearTimeout(t.current);
  }, [id, uid]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    let grew = !seen.current.has(cur + 1);
    seen.current.add(cur + 1);
    seenNow.forEach(i => { if (!seen.current.has(i + 1)) { seen.current.add(i + 1); grew = true; } });
    if (grew || ready.current) push();
  }, [cur, seenNow.join()]); // eslint-disable-line react-hooks/exhaustive-deps
  return st;
}

/** Dòng trạng thái lưu tiến trình, đặt dưới thanh các phần. */
export function ProgressLine({ st, N }: { st: ReturnType<typeof useProgressSync>; N: number }) {
  const mode = useAuth(s => s.mode);
  if (mode === 'guest') return <p className="sync-line"><a href="#/tai-khoan">Đăng nhập</a> để lưu tiến trình học, câu đã làm và ghi chú của bạn.</p>;
  if (mode !== 'user' || !st.s) return null;
  return <p className={'sync-line' + (st.s === 'err' ? ' no' : '')} role="status">{st.s === 'saving' ? 'Đang lưu tiến trình…' : st.s === 'err' ? 'Chưa lưu được tiến trình. ' + (st.msg ?? '') : st.done ? 'Đã học xong bài. Tiến trình đã lưu vào tài khoản.' : `Đã lưu tiến trình: đã xem ${st.n}/${N} phần.`}</p>;
}

/** Ghi nhiều câu trả lời một lần (khi nộp bài); trả về trạng thái chung. */
export async function recordAll(list: AnswerIn[]): Promise<SaveState> {
  if (useAuth.getState().mode !== 'user') return 'off';
  const rs = await Promise.all(list.map(recordAnswer));
  return rs.includes('error') ? 'error' : rs.includes('queued') ? 'queued' : 'saved';
}

/** Dòng báo kết quả ghi câu trả lời. */
export function SaveLine({ s, n }: { s: SaveState | 'saving' | ''; n?: number }) {
  const mode = useAuth(x => x.mode);
  if (mode === 'guest') return <p className="sync-line"><a href="#/tai-khoan">Đăng nhập</a> để lưu kết quả và tự ghi câu sai vào Sổ tay của tôi.</p>;
  if (mode !== 'user' || !s || s === 'off') return null;
  const t = s === 'saving' ? 'Đang lưu kết quả…' : s === 'saved' ? `Đã lưu kết quả${n ? ' ' + n + ' câu' : ''} vào tài khoản. Câu sai đã vào Sổ tay của tôi.` : s === 'queued' ? 'Mạng đang chập chờn. Kết quả đang chờ gửi, khi có mạng sẽ tự gửi lại; chưa lưu xong.' : 'Máy chủ chưa nhận kết quả. Bạn thử làm lại sau ít phút.';
  return <p className={'sync-line' + (s === 'error' ? ' no' : '')} role="status">{t}</p>;
}

/** Ghi chú của bạn cho một bài, lưu trên tài khoản. */
export function NotesBox({ id, title }: { id: string; title: string }) {
  const mode = useAuth(s => s.mode);
  const r = useData(() => listNotes(mid(id)), [id]);
  const [txt, setTxt] = useState(''), [busy, setBusy] = useState(false), [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const [edit, setEdit] = useState<{ id: string; body: string } | null>(null);
  if (mode === 'off' || mode === 'loading') return null;
  if (mode === 'guest') return <section className="card notes-box"><h2>Ghi chú của bạn</h2><p className="muted"><a href="#/tai-khoan">Đăng nhập</a> để ghi chú cho bài này. Ghi chú lưu trên tài khoản, mở máy khác vẫn thấy, và gom lại ở Sổ tay của tôi.</p></section>;
  const run = async (f: () => Promise<{ ok: boolean; msg?: string }>, okText: string) => { setBusy(true); setMsg(null); const x = await f(); setBusy(false); setMsg(x.ok ? { ok: true, t: okText } : { ok: false, t: x.msg ?? 'Chưa lưu được.' }); return x.ok; };
  const notes = (r.data ?? []) as Note[];
  return (
    <section className="card notes-box">
      <h2>Ghi chú của bạn</h2>
      {r.st === 'loading' && <p className="muted">Đang tải ghi chú…</p>}
      {r.st === 'err' && <p className="msg no">{r.msg}</p>}
      {notes.length > 0 && <ul className="notes-list">{notes.map(n => (
        <li key={n.id}>{edit?.id === n.id
          ? <><textarea rows={3} value={edit.body} onChange={e => setEdit({ id: n.id, body: e.target.value })} aria-label="Sửa ghi chú" /><div className="row"><button type="button" className="btn btn-s btn-p" disabled={busy || !edit.body.trim()} onClick={async () => { if (await run(() => editNote(n.id, edit.body.trim()), 'Đã lưu ghi chú.')) setEdit(null); }}>Lưu</button><button type="button" className="btn btn-s" onClick={() => setEdit(null)}>Thôi</button></div></>
          : <><p>{n.lesson_title && n.lesson_title !== title ? <b>{n.lesson_title}: </b> : null}{n.body}</p><div className="row"><small className="muted">{new Date(n.updated_at).toLocaleDateString('vi-VN')}</small><button type="button" className="linkbtn" onClick={() => setEdit({ id: n.id, body: n.body })}>Sửa</button><button type="button" className="linkbtn" onClick={() => { if (confirm('Xoá ghi chú này?')) void run(() => deleteNote(n.id), 'Đã xoá ghi chú.'); }}>Xoá</button></div></>}
        </li>))}</ul>}
      <textarea rows={3} value={txt} maxLength={20000} placeholder="Điều bạn muốn nhớ ở bài này…" onChange={e => setTxt(e.target.value)} aria-label="Ghi chú mới" />
      <div className="row"><button type="button" className="btn btn-s btn-p" disabled={busy || !txt.trim()} onClick={async () => { if (await run(() => addNote(mid(id), title, txt.trim()), 'Đã lưu ghi chú vào tài khoản.')) setTxt(''); }}>{busy ? 'Đang lưu…' : 'Lưu ghi chú'}</button>{msg && <span className={'msg ' + (msg.ok ? 'ok' : 'no')} role="status">{msg.t}</span>}</div>
    </section>
  );
}
