/** Math Lab dùng chung máy chủ tài khoản với Physics Lab. Hai trang cùng nằm trên một tên miền,
 *  nên đọc cấu hình ở tệp pl-config.json mà thầy đã đặt cho Physics Lab; mã nguồn không chứa khóa.
 *  Không đọc được tệp (ví dụ khi chạy thử trên máy) thì web chạy ở chế độ không tài khoản. */
export interface Cfg { supabaseUrl: string; supabaseAnonKey: string }

let p: Promise<Cfg | null> | null = null
export function loadConfig(): Promise<Cfg | null> {
  return p ??= fetch(new URL('/physics-lab/pl-config.json', location.origin), { cache: 'no-store' })
    .then(r => (r.ok && /json/.test(r.headers.get('content-type') ?? 'json') ? r.json() : null))
    .then(j => {
      if (!j || typeof j.supabaseUrl !== 'string' || typeof j.supabaseAnonKey !== 'string') return null
      const url = j.supabaseUrl.trim().replace(/\/+$/, '')
      if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) || j.supabaseAnonKey.trim().length < 20) return null
      return { supabaseUrl: url, supabaseAnonKey: j.supabaseAnonKey.trim() }
    })
    .catch(() => null)
}
