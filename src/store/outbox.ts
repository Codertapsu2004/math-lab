/** Ghi câu trả lời lên máy chủ. Mỗi câu có một mã riêng (client_id) nên gửi lại khi mạng chập chờn cũng không ghi trùng.
 *  Câu chưa gửi được nằm tạm trong hàng chờ trên máy và được gửi lại khi có mạng; giao diện chỉ báo "Đã lưu" khi máy chủ xác nhận. */
import { getClient } from './client'
import { useAuth } from './auth'
import { bump } from './api'
import { laRieng } from './config'
import { gonMuc } from './muc'

export interface AnswerIn {
  question_key: string; lesson_id: string; lesson_title: string
  source: 'bai-hoc' | 'luyen-tap' | 'kiem-tra' | 'de' | 'on-tap'
  level: string; question: unknown; chosen: unknown; is_correct: boolean; viewed_solution?: boolean
}
interface Job extends AnswerIn { client_id: string; at: number }
export type SaveState = 'off' | 'saving' | 'saved' | 'queued' | 'error'

const KEY = () => 'ml-outbox-' + (useAuth.getState().uid ?? '')
const read = (): Job[] => { try { return JSON.parse(localStorage.getItem(KEY()) ?? '[]') as Job[] } catch { return [] } }
const write = (j: Job[]) => { try { localStorage.setItem(KEY(), JSON.stringify(j.slice(-200))) } catch { /* máy không cho giữ tạm */ } }
const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => (Math.random() * 16 | 0).toString(16)))

/** Chỉ coi là mất mạng khi trình duyệt không tới được máy chủ; lỗi quyền hay lỗi dữ liệu thì báo thật, không xếp hàng chờ. */
export function isNetErr(e: { message?: string; code?: string | null }) {
  const code = String(e.code ?? '')
  if (/^5\d\d$/.test(code)) return true
  if (code !== '') return false
  return /fetch|network|timeout|load failed|abort/i.test(e.message ?? '')
}

async function send(j: Job): Promise<'saved' | 'queued' | 'error'> {
  const c = await getClient(); if (!c) return 'error'
  const { error } = await c.rpc('record_answer', {
    p_client_id: j.client_id, p_question_key: j.question_key, p_lesson_id: j.lesson_id, p_lesson_title: j.lesson_title, p_source: j.source,
    p_level: laRieng() ? j.level : gonMuc(j.level), p_question: j.question, p_chosen: j.chosen, p_is_correct: j.is_correct, p_viewed_solution: !!j.viewed_solution,
  })
  if (!error) return 'saved'
  return isNetErr(error) ? 'queued' : 'error'
}

/** Gửi một câu trả lời; trả về trạng thái thật. */
export async function recordAnswer(a: AnswerIn): Promise<SaveState> {
  if (useAuth.getState().mode !== 'user') return 'off'
  const j: Job = { ...a, client_id: uuid(), at: Date.now() }
  write([...read(), j])
  let r: 'saved' | 'queued' | 'error'
  try { r = await send(j) } catch { r = 'queued' }
  if (r !== 'queued') write(read().filter(x => x.client_id !== j.client_id))
  if (r === 'saved') bump()
  return r
}

let flushing = false
export async function flush() {
  if (flushing || useAuth.getState().mode !== 'user') return
  flushing = true
  try {
    let any = false
    for (const j of read()) {
      let r: 'saved' | 'queued' | 'error'
      try { r = await send(j) } catch { r = 'queued' }
      if (r === 'queued') break
      write(read().filter(x => x.client_id !== j.client_id)); if (r === 'saved') any = true
    }
    if (any) bump()
  } finally { flushing = false }
}
export const pending = () => read().length
if (typeof window !== 'undefined') {
  addEventListener('online', () => void flush())
  setInterval(() => void flush(), 60000)
  useAuth.subscribe((s, p) => { if (s.uid && s.uid !== p.uid) void flush() })
}
