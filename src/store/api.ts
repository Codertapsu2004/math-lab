/** Đọc và ghi dữ liệu học tập trên máy chủ (dữ liệu của Math Lab có mã bài bắt đầu bằng chữ m). Mọi hàm trả về kết quả thật từ máy chủ; khi chưa đăng nhập thì báo rõ, không giả vờ đã lưu. */
import { useEffect, useState, useSyncExternalStore } from 'react'
import { getClient } from './client'
import { useAuth } from './auth'
import { duMuc } from './muc'

type Res<T> = { ok: true; data: T } | { ok: false; msg: string }
const fail = (e: unknown): { ok: false; msg: string } => { const m = String((e as Error)?.message ?? e); return { ok: false, msg: /fetch|network/i.test(m) ? 'Chưa kết nối được máy chủ.' : /lesson_progress_(lesson_id|last_step)_check/.test(m) ? 'Máy chủ chưa được cập nhật để lưu tiến trình bài Toán (cần chạy tệp supabase/cai_dat_math_lab.sql).' : 'Máy chủ chưa nhận: ' + m } }
async function db() {
  const c = await getClient(), uid = useAuth.getState().uid
  if (!c || !uid) throw new Error('Cần đăng nhập để lưu')
  return { c, uid }
}
async function go<T>(f: () => Promise<T>): Promise<Res<T>> { try { return { ok: true, data: await f() } } catch (e) { return fail(e) } }
/** Mã bài của Math Lab trên máy chủ: thêm chữ m để không lẫn với bài cùng số của Physics Lab. */
export const mid = (id: string) => 'm' + id
export const unm = (id: string) => id.replace(/^m/, '')
const chk = <T,>(r: { data: T; error: unknown }) => { if (r.error) throw r.error; return r.data }

/* ───── tín hiệu "dữ liệu vừa đổi" để các trang đọc lại ───── */
const subs = new Set<() => void>(); let ver = 0
export const bump = () => { ver++; subs.forEach(f => f()) }
export const useVer = () => useSyncExternalStore(f => { subs.add(f); return () => subs.delete(f) }, () => ver)

/** Đọc một danh sách khi đã đăng nhập; đọc lại mỗi khi dữ liệu đổi. */
export function useData<T>(f: () => Promise<Res<T>>, deps: unknown[] = []): { st: 'off' | 'loading' | 'ok' | 'err'; data: T | null; msg: string } {
  const uid = useAuth(s => s.uid), v = useVer()
  const [s, setS] = useState<{ st: 'off' | 'loading' | 'ok' | 'err'; data: T | null; msg: string }>({ st: uid ? 'loading' : 'off', data: null, msg: '' })
  useEffect(() => {
    if (!uid) { setS({ st: 'off', data: null, msg: '' }); return }
    let on = true; setS(x => ({ ...x, st: x.data ? x.st : 'loading' }))
    const t = setTimeout(() => { if (on) setS(x => x.st === 'loading' ? { st: 'err', data: null, msg: 'Máy chủ phản hồi chậm. Bạn tải lại trang sau ít phút.' } : x) }, 12000)
    void f().then(r => { if (!on) return; clearTimeout(t); setS(r.ok ? { st: 'ok', data: r.data, msg: '' } : { st: 'err', data: null, msg: r.msg }) })
    return () => { on = false; clearTimeout(t) }
  }, [uid, v, ...deps]) // eslint-disable-line react-hooks/exhaustive-deps
  return s
}

/* ───── tiến trình bài học ───── */
export interface LessonProg { lesson_id: string; status: 'dang-hoc' | 'hoan-thanh'; steps_seen: number[]; last_step: number; started_at: string; last_active_at: string; completed_at: string | null }
export const listProgress = () => go(async () => { const { c } = await db(); return chk(await c.from('lesson_progress').select('*').like('lesson_id', 'm%').order('last_active_at', { ascending: false }).limit(200)) as LessonProg[] })
export const getProgress = (id: string) => go(async () => { const { c } = await db(); return chk(await c.from('lesson_progress').select('*').eq('lesson_id', id).maybeSingle()) as LessonProg | null })
export const saveProgress = (id: string, step: number, seen: number[], done: boolean) => go(async () => {
  const { c, uid } = await db()
  const row: Record<string, unknown> = { user_id: uid, lesson_id: id, last_step: step, steps_seen: [...new Set(seen)].sort((a, b) => a - b), last_active_at: new Date().toISOString() }
  if (done) { row.status = 'hoan-thanh'; row.completed_at = new Date().toISOString() }
  const r = chk(await c.from('lesson_progress').upsert(row, { onConflict: 'user_id,lesson_id' }).select('*').single()) as LessonProg
  bump(); return r
})

/* ───── hoạt động gần đây ───── */
export type EventKind = 'mo-bai' | 'xong-bai' | 'luyen-tap' | 'lam-de' | 'mo-hinh' | 'ghi-chu' | 'on-cau-sai'
export interface Ev { id: number; kind: EventKind; ref: string; title: string; data: Record<string, unknown>; created_at: string }
export const addEvent = (kind: EventKind, ref: string, title: string, data: Record<string, unknown> = {}) => go(async () => { const { c } = await db(); chk(await c.from('learning_events').insert({ kind, ref, title: title.slice(0, 160), data })); return true })
export const listEvents = (n = 30) => go(async () => { const { c } = await db(); return chk(await c.from('learning_events').select('*').like('ref', 'm%').order('created_at', { ascending: false }).limit(n)) as Ev[] })

/* ───── đã lưu ───── */
export type BmKind = 'bai' | 'mo-hinh' | 'thi-nghiem' | 'hien-tuong' | 'cong-thuc' | 'vi-du' | 'de'
export interface Bm { id: string; kind: BmKind; ref: string; title: string; href: string; list: string; created_at: string }
export const LISTS = ['Đã lưu', 'Cần ôn thi học kì', 'Kiến thức chưa vững', 'Công thức cần nhớ', 'Chủ đề bạn thích']
export const listBookmarks = () => go(async () => { const { c } = await db(); return chk(await c.from('bookmarks').select('*').like('ref', 'm%').order('created_at', { ascending: false }).limit(500)) as Bm[] })
export const addBookmark = (b: Omit<Bm, 'id' | 'created_at'>) => go(async () => { const { c } = await db(); const r = chk(await c.from('bookmarks').upsert(b, { onConflict: 'user_id,kind,ref,list', ignoreDuplicates: true }).select('*')); bump(); return r })
export const removeBookmark = (id: string) => go(async () => { const { c } = await db(); chk(await c.from('bookmarks').delete().eq('id', id)); bump(); return true })

/* ───── ghi chú ───── */
export interface Note { id: string; lesson_id: string; lesson_title: string; body: string; created_at: string; updated_at: string }
export const listNotes = (lesson?: string) => go(async () => { const { c } = await db(); let q = c.from('notes').select('*').like('lesson_id', 'm%').order('updated_at', { ascending: false }).limit(300); if (lesson) q = q.eq('lesson_id', lesson); return chk(await q) as Note[] })
export const addNote = (lesson_id: string, lesson_title: string, body: string) => go(async () => { const { c } = await db(); const r = chk(await c.from('notes').insert({ lesson_id, lesson_title, body }).select('*').single()) as Note; bump(); return r })
export const editNote = (id: string, body: string) => go(async () => { const { c } = await db(); const r = chk(await c.from('notes').update({ body, updated_at: new Date().toISOString() }).eq('id', id).select('*').single()) as Note; bump(); return r })
export const deleteNote = (id: string) => go(async () => { const { c } = await db(); chk(await c.from('notes').delete().eq('id', id)); bump(); return true })

/* ───── câu đã làm và sổ tay sai lầm ───── */
export interface AnswerRow { question_key: string; lesson_id: string; source: string; level: string; is_correct: boolean; created_at: string }
export const listAnswers = (n = 1000) => go(async () => { const { c } = await db(); return (chk(await c.from('answers').select('question_key,lesson_id,source,level,is_correct,created_at').like('lesson_id', 'm%').order('created_at', { ascending: false }).limit(n)) ?? []).map(x => ({ ...x, level: duMuc(x.level) })) as AnswerRow[] })
export const answersOf = (key: string) => go(async () => { const { c } = await db(); return chk(await c.from('answers').select('chosen,is_correct,created_at,source').eq('question_key', key).order('created_at', { ascending: false }).limit(50)) as { chosen: unknown; is_correct: boolean; created_at: string; source: string }[] })

export type MistakeCat = 'ly-thuyet' | 'cong-thuc' | 'ban-chat' | 'don-vi' | 'bien-doi' | 'dang-bai' | 'doc-de' | 'khai-niem' | 'doan'
export const CATS: [MistakeCat, string][] = [['ly-thuyet', 'Chưa hiểu lí thuyết'], ['cong-thuc', 'Nhầm công thức'], ['ban-chat', 'Chưa hiểu bản chất'], ['don-vi', 'Nhầm đơn vị'], ['bien-doi', 'Sai biến đổi toán học'], ['dang-bai', 'Nhận diện sai dạng bài'], ['doc-de', 'Đọc thiếu dữ kiện'], ['khai-niem', 'Nhầm khái niệm'], ['doan', 'Chọn do đoán']]
export interface Mistake { id: string; question_key: string; lesson_id: string; lesson_title: string; level: string; question: unknown; last_chosen: unknown; wrong_count: number; right_count: number; status: 'can-on' | 'da-hieu' | 'da-vung'; category: MistakeCat | null; note: string; review_step: number; due_at: string; first_wrong_at: string; last_attempt_at: string }
export const listMistakes = () => go(async () => { const { c } = await db(); return (chk(await c.from('mistakes').select('*').like('lesson_id', 'm%').order('last_attempt_at', { ascending: false }).limit(500)) ?? []).map(x => ({ ...x, level: duMuc(x.level) })) as Mistake[] })
export const editMistake = (id: string, p: Partial<Pick<Mistake, 'status' | 'category' | 'note' | 'due_at'>>) => go(async () => { const { c } = await db(); const r = chk(await c.from('mistakes').update(p).eq('id', id).select('*').single()) as Mistake; bump(); return r })

/* ───── lần chạy mô phỏng do học sinh lưu ───── */
export interface SimRun { id: string; model_slug: string; model_title: string; params: Record<string, number>; note: string; created_at: string }
export const listSims = () => go(async () => { const { c } = await db(); return chk(await c.from('sim_runs').select('*').order('created_at', { ascending: false }).limit(200)) as SimRun[] })
export const saveSim = (model_slug: string, model_title: string, params: Record<string, number>, note: string) => go(async () => { const { c } = await db(); const r = chk(await c.from('sim_runs').insert({ model_slug, model_title, params, note }).select('*').single()) as SimRun; bump(); return r })
export const deleteSim = (id: string) => go(async () => { const { c } = await db(); chk(await c.from('sim_runs').delete().eq('id', id)); bump(); return true })
