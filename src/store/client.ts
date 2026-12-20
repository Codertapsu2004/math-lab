/** Kết nối Supabase, chỉ nạp thư viện khi trang có cấu hình máy chủ. */
import type { SupabaseClient } from '@supabase/supabase-js'
import { loadConfig } from './config'

let p: Promise<SupabaseClient | null> | null = null
export function getClient(): Promise<SupabaseClient | null> {
  return p ??= loadConfig().then(async c => {
    if (!c) return null
    const { createClient } = await import('@supabase/supabase-js')
    return createClient(c.supabaseUrl, c.supabaseAnonKey, {
      auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'pl-auth' },
    })
  })
}
/** Đường quay về sau khi bấm liên kết trong thư (xác minh, đặt lại mật khẩu): trang Math Lab, không có dấu #,
 *  vì Supabase gắn ?code=... vào sau địa chỉ. */
export const returnUrl = () => location.origin + location.pathname
