/** Chuyển dữ liệu học Toán của một học sinh từ máy chủ chung (Physics Lab + Math Lab) sang máy chủ riêng của Math Lab.
 *  Chạy một lần, ngay trong trình duyệt của học sinh, bằng chính tài khoản của em đó. Chỉ chép, không xoá gì ở máy chủ cũ.
 *  Chạy lại nhiều lần vẫn không sinh dòng trùng. */
import type { SupabaseClient } from '@supabase/supabase-js'

type Dong = Record<string, unknown>
const TRANG = 500
/** Dữ liệu của Math Lab có mã bài bắt đầu bằng chữ m. trung: cột phân biệt dòng đã chép rồi. boId: mã tự tăng, máy chủ mới tự đặt. */
const BANG = [
  { ten: 'lesson_progress', loc: 'lesson_id', sap: 'lesson_id', trung: 'user_id,lesson_id', boId: false },
  { ten: 'notes', loc: 'lesson_id', sap: 'id', trung: 'id', boId: false },
  { ten: 'bookmarks', loc: 'ref', sap: 'id', trung: 'user_id,kind,ref,list', boId: true },
  { ten: 'mistakes', loc: 'lesson_id', sap: 'id', trung: 'user_id,question_key', boId: true },
  { ten: 'answers', loc: 'lesson_id', sap: 'id', trung: 'user_id,client_id', boId: true },
  { ten: 'learning_events', loc: 'ref', sap: 'id', trung: '', boId: true },
] as const
export type KetQua = Record<(typeof BANG)[number]['ten'], number>

async function docHet(c: SupabaseClient, ten: string, loc: string, sap: string): Promise<Dong[]> {
  const ra: Dong[] = []
  for (let tu = 0; ; tu += TRANG) {
    const { data, error } = await c.from(ten).select('*').like(loc, 'm%').order(sap).range(tu, tu + TRANG - 1)
    if (error) throw error
    ra.push(...(data as Dong[])); if (data.length < TRANG) return ra
  }
}
/** Dấu riêng của một hoạt động, để lần chạy lại không chép đôi (bảng này không có cột chống trùng). */
const dau = (d: Dong) => [d.kind, d.ref, Date.parse(String(d.created_at))].join('|')

export async function chepDuLieu(cu: SupabaseClient, moi: SupabaseClient, uid: string): Promise<KetQua> {
  const kq = {} as KetQua
  for (const b of BANG) {
    let ds = await docHet(cu, b.ten, b.loc, b.sap)
    if (b.ten === 'learning_events' && ds.length) { const co = new Set((await docHet(moi, b.ten, b.loc, b.sap)).map(dau)); ds = ds.filter(d => !co.has(dau(d))) }
    const gui = ds.map(d => { const x: Dong = { ...d, user_id: uid }; if (b.boId) delete x.id; return x })
    for (let i = 0; i < gui.length; i += 200) {
      const lo = gui.slice(i, i + 200), q = moi.from(b.ten)
      const { error } = b.trung ? await q.upsert(lo, { onConflict: b.trung, ignoreDuplicates: true }) : await q.insert(lo)
      if (error) throw error
    }
    kq[b.ten] = ds.length
  }
  return kq
}
export const tomTat = (k: KetQua) => {
  const c = [[k.lesson_progress, 'bài học'], [k.answers, 'câu đã làm'], [k.mistakes, 'câu trong sổ tay sai lầm'], [k.notes, 'ghi chú'], [k.bookmarks, 'mục đã lưu']].filter(x => x[0]).map(x => x.join(' '))
  return c.length ? c.join(', ') : ''
}
