/** Math Lab dùng chung máy chủ tài khoản với Physics Lab. Physics Lab giờ chạy ở physics-lab-30i.pages.dev,
 *  nên đọc tệp cấu hình pl-config.json của Physics Lab ở đó (tệp cho phép trang Math Lab đọc qua _headers);
 *  vẫn thử địa chỉ cũ cùng tên miền để không hỏng khi Physics Lab quay lại GitHub Pages. Mã nguồn không chứa khóa.
 *  Không đọc được tệp nào (ví dụ khi chạy thử trên máy) thì web chạy ở chế độ không tài khoản. */
export interface Cfg { supabaseUrl: string; supabaseAnonKey: string }

const NGUON = ['https://physics-lab-30i.pages.dev/pl-config.json', '/physics-lab/pl-config.json']

function doc(u: string): Promise<Cfg | null> {
  return fetch(new URL(u, location.origin), { cache: 'no-store', credentials: 'omit' })
    .then(r => (r.ok && /json/.test(r.headers.get('content-type') ?? 'json') ? r.json() : null))
    .then(j => {
      if (!j || typeof j.supabaseUrl !== 'string' || typeof j.supabaseAnonKey !== 'string') return null
      const url = j.supabaseUrl.trim().replace(/\/+$/, '')
      if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) || j.supabaseAnonKey.trim().length < 20) return null
      return { supabaseUrl: url, supabaseAnonKey: j.supabaseAnonKey.trim() }
    })
    .catch(() => null)
}

let p: Promise<Cfg | null> | null = null
export function loadConfig(): Promise<Cfg | null> {
  return p ??= (async () => { for (const u of NGUON) { const c = await doc(u); if (c) return c; } return null; })()
}
