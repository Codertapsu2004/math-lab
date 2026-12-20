/** Bức tranh học tập của một học sinh trên Math Lab, tính từ dữ liệu thật trên máy chủ: tiến trình bài, câu đã làm, câu sai.
 *  Trạng thái của một bài chỉ dựa vào việc đã học và kết quả làm bài, không dựa vào việc mở trang. */
import { useMemo } from 'react'
import { listAnswers, listMistakes, listProgress, mid, useData, type AnswerRow, type LessonProg, type Mistake } from './api'

export type LState = 'chua-hoc' | 'dang-hoc' | 'co-ban' | 'can-on' | 'vung'
export const STATE_NAME: Record<LState, string> = { 'chua-hoc': 'Chưa học', 'dang-hoc': 'Đang học', 'co-ban': 'Xong phần cơ bản', 'can-on': 'Cần ôn tập', vung: 'Đã nắm vững' }
export interface LInfo { state: LState; why: string; prog?: LessonProg; answered: number; right: number; open: number }

/** id là mã bài trên máy chủ (m10-1). */
export function lessonInfo(id: string, prog: LessonProg | undefined, answers: AnswerRow[], mistakes: Mistake[]): LInfo {
  const mine = answers.filter(a => a.lesson_id === id)
  const recent = mine.slice(0, 10)
  const right = recent.filter(a => a.is_correct).length
  const open = mistakes.filter(m => m.lesson_id === id && m.status === 'can-on').length
  const base = { prog, answered: mine.length, right, open }
  if (open >= 2 || (recent.length >= 4 && right / recent.length < 0.6))
    return { ...base, state: 'can-on', why: open ? `${open} câu sai chưa làm lại đúng` : `Đúng ${right}/${recent.length} câu gần nhất` }
  if (prog?.status === 'hoan-thanh' && recent.length >= 6 && right / recent.length >= 0.8 && open === 0)
    return { ...base, state: 'vung', why: `Học xong bài, đúng ${right}/${recent.length} câu gần nhất` }
  if (prog?.status === 'hoan-thanh') return { ...base, state: open ? 'can-on' : 'co-ban', why: open ? `Học xong bài, còn ${open} câu sai cần làm lại` : recent.length ? `Học xong bài, đúng ${right}/${recent.length} câu` : 'Học xong các phần, chưa làm câu kiểm tra nào' }
  if (prog || mine.length) return { ...base, state: 'dang-hoc', why: prog ? `Đã xem ${prog.steps_seen.length} phần, đang ở phần ${prog.last_step}` : `Đã làm ${mine.length} câu, chưa học bài` }
  return { ...base, state: 'chua-hoc', why: 'Chưa có hoạt động' }
}

export function useLearn() {
  const p = useData(listProgress), a = useData(() => listAnswers(1000)), m = useData(listMistakes)
  const st = [p.st, a.st, m.st].includes('off') ? 'off' : [p.st, a.st, m.st].includes('err') ? 'err' : [p.st, a.st, m.st].includes('loading') ? 'loading' : 'ok'
  return useMemo(() => {
    const prog = p.data ?? [], answers = a.data ?? [], mistakes = m.data ?? []
    const byId = new Map(prog.map(x => [x.lesson_id, x]))
    /** id là mã bài trên web (10-1). */
    const info = (id: string) => lessonInfo(mid(id), byId.get(mid(id)), answers, mistakes)
    const due = mistakes.filter(x => x.status === 'can-on' && new Date(x.due_at) <= new Date())
    return { st: st as 'off' | 'loading' | 'ok' | 'err', msg: p.msg || a.msg || m.msg, prog, answers, mistakes, due, info }
  }, [p.data, a.data, m.data, st, p.msg, a.msg, m.msg])
}
