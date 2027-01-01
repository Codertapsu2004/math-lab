/** Địa chỉ máy chủ tài khoản của Math Lab.
 *  1. ml-config.json nằm cạnh trang này: dự án Supabase RIÊNG của Math Lab. Điền đủ hai dòng là web dùng máy chủ riêng.
 *  2. Tệp đó còn để trống (hoặc điền sai dạng) thì web dùng tạm máy chủ chung, đọc từ pl-config.json của Physics Lab.
 *  Khoá trong hai tệp là khoá công khai (anon / publishable), ai mở web cũng thấy được. Khoá bí mật thì web từ chối dùng.
 *  Không đọc được tệp nào (ví dụ khi chạy thử trên máy) thì web chạy ở chế độ không tài khoản. */
export interface Cfg { supabaseUrl: string; supabaseAnonKey: string; rieng: boolean }

const CHUNG = ['https://physics-lab-30i.pages.dev/pl-config.json', '/physics-lab/pl-config.json']

function khoaBiMat(k: string) {
  if (k.startsWith('sb_secret_')) return true
  try { return JSON.parse(atob(k.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).role === 'service_role' } catch { return false }
}
export function kiem(j: unknown, rieng: boolean): Cfg | null {
  const o = j as { supabaseUrl?: unknown; supabaseAnonKey?: unknown } | null
  if (!o || typeof o.supabaseUrl !== 'string' || typeof o.supabaseAnonKey !== 'string') return null
  const url = o.supabaseUrl.trim().replace(/\/+$/, '').replace(/\/rest\/v1$/, ''), khoa = o.supabaseAnonKey.trim()
  if (!url && !khoa) return null
  if (khoaBiMat(khoa)) { console.error('Tệp cấu hình đang chứa khoá BÍ MẬT của Supabase. Xoá ngay, tạo khoá mới, và chỉ dùng khoá anon hoặc publishable.'); return null }
  if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) || khoa.length < 20) { if (rieng) console.error('ml-config.json chưa đúng dạng, web dùng tạm máy chủ chung.'); return null }
  return { supabaseUrl: url, supabaseAnonKey: khoa, rieng }
}
function doc(u: string, rieng: boolean): Promise<Cfg | null> {
  return fetch(new URL(u, rieng ? document.baseURI : location.origin), { cache: 'no-store', credentials: 'omit' })
    .then(r => (r.ok && /json/.test(r.headers.get('content-type') ?? 'json') ? r.json() : null))
    .then(j => kiem(j, rieng))
    .catch(() => null)
}

let chung: Promise<Cfg | null> | null = null
/** Máy chủ chung với Physics Lab: dùng khi chưa có máy chủ riêng, và để chuyển tài khoản cũ sang máy chủ riêng. */
export const cauHinhChung = () => chung ??= (async () => { for (const u of CHUNG) { const c = await doc(u, false); if (c) return c } return null })()

let p: Promise<Cfg | null> | null = null, rieng = false
export function loadConfig(): Promise<Cfg | null> {
  return p ??= (async () => { const c = (await doc('ml-config.json', true)) ?? (await cauHinhChung()); rieng = !!c?.rieng; return c })()
}
/** true khi Math Lab đã có máy chủ riêng (chỉ đúng sau khi loadConfig chạy xong). */
export const laRieng = () => rieng
