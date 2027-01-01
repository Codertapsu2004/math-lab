/** Bộ đếm lượt truy cập của Math Lab (đường dẫn bắt đầu bằng /m/, khách đếm ở dòng _khach_m): chỉ gửi đường dẫn trang lên máy chủ, không gửi gì về người xem.
 *  Mỗi máy được đếm là một khách mỗi ngày nhờ một dấu ngày lưu trong máy (không phải dữ liệu học tập). */
import { getClient } from './client'

/** Đổi đường dẫn trong trang (#/hoc/10-9?x=1) thành dạng gọn để đếm (/hoc/10-9). */
export function viewPath(hashPath: string): string {
  const p = hashPath.split('?')[0].toLowerCase().replace(/[^a-z0-9/-]/g, '').replace(/\/+$/, '')
  const q = p === '' || p === '/' ? '/trang-chu' : p.startsWith('/') ? p : '/' + p
  return ('/m' + q).slice(0, 80)
}

const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' })
const live = () => /\.(github\.io|pages\.dev)$/.test(location.hostname)
let last = ''

export function logView(hashPath: string) {
  if (!live()) return
  const p = viewPath(hashPath)
  if (p === last) return
  last = p
  getClient().then(c => {
    if (!c) return
    c.rpc('log_view', { p_path: p }).then(() => {}, () => {})
    try {
      const d = today()
      if (localStorage.getItem('ml-khach') !== d) {
        localStorage.setItem('ml-khach', d)
        c.rpc('log_view', { p_path: '_khach_m' }).then(() => {}, () => {})
      }
    } catch { /* trình duyệt chặn bộ nhớ: bỏ qua đếm khách */ }
  }, () => {})
}

export interface SiteStats {
  days: { day: string; visitors: number; views: number }[]
  top: { path: string; views: number }[]
  users_total: number
  users_new: number
  users_by_grade: Record<string, number>
  active_learners: number
}

export async function loadStats(days: number): Promise<SiteStats> {
  const c = await getClient()
  if (!c) throw new Error('Web chưa nối máy chủ.')
  const { data, error } = await c.rpc('site_stats_math', { p_days: days })
  if (error) {
    if (/does not exist|could not find/i.test(error.message)) throw new Error('Máy chủ chưa có bộ đếm. Thầy chạy tệp supabase/cai_dat_math_lab.sql trong Supabase trước nhé.')
    if (/quản trị|thầy cô/i.test(error.message)) throw new Error('Tài khoản này chưa được đặt làm quản trị.')
    throw new Error('Không tải được số liệu: ' + error.message)
  }
  return data as SiteStats
}
