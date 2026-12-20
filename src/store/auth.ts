/** Trạng thái đăng nhập dùng chung cho cả web.
 *  off: trang chưa nối máy chủ (không có tài khoản); guest: có máy chủ nhưng chưa đăng nhập; user: đã đăng nhập. */
import { create } from 'zustand'
import { getClient, returnUrl } from './client'

export interface Profile { id: string; display_name: string; grade: number | null; goal: string; interests: string[]; role: 'student' | 'teacher' | 'admin' }
interface S {
  mode: 'loading' | 'off' | 'guest' | 'user'
  uid: string | null
  email: string
  profile: Profile | null
  recovering: boolean
}
export const useAuth = create<S>(() => ({ mode: 'loading', uid: null, email: '', profile: null, recovering: false }))

/** Thông báo lỗi tiếng Việt cho các lỗi thường gặp của Supabase Auth. */
export function viError(e: unknown): string {
  const m = String((e as { message?: string })?.message ?? e ?? '')
  if (/invalid login credentials/i.test(m)) return 'Email hoặc mật khẩu chưa đúng.'
  if (/email not confirmed/i.test(m)) return 'Email chưa được xác minh. Bạn mở thư xác minh trong hộp thư và bấm liên kết trước.'
  if (/already registered|already exists/i.test(m)) return 'Email này đã có tài khoản. Bạn đăng nhập hoặc dùng "Quên mật khẩu". Tài khoản Physics Lab cũng dùng được ở đây.'
  if (/password should be|weak/i.test(m)) return 'Mật khẩu cần ít nhất 8 kí tự, nên có cả chữ và số.'
  if (/rate limit|too many/i.test(m)) return 'Bạn thử quá nhiều lần. Đợi vài phút rồi thử lại.'
  if (/failed to fetch|network/i.test(m)) return 'Không kết nối được máy chủ. Bạn kiểm tra mạng rồi thử lại.'
  if (/same.*password|different from the old/i.test(m)) return 'Mật khẩu mới cần khác mật khẩu cũ.'
  return m ? 'Có lỗi: ' + m : 'Có lỗi chưa rõ, bạn thử lại sau.'
}

async function loadProfile(uid: string) {
  const c = await getClient(); if (!c) return
  const { data } = await c.from('profiles').select('id,display_name,grade,goal,interests,role').eq('id', uid).maybeSingle()
  if (useAuth.getState().uid === uid) useAuth.setState({ profile: (data as Profile | null) ?? null })
}

let started = false
export function startAuth() {
  if (started) return; started = true
  void getClient().then(async c => {
    if (!c) { useAuth.setState({ mode: 'off' }); return }
    const apply = (s: { user: { id: string; email?: string } } | null) => {
      const prev = useAuth.getState().uid
      if (s?.user) { useAuth.setState({ mode: 'user', uid: s.user.id, email: s.user.email ?? '' }); if (prev !== s.user.id) void loadProfile(s.user.id) }
      else useAuth.setState({ mode: 'guest', uid: null, email: '', profile: null })
    }
    c.auth.onAuthStateChange((ev, s) => {
      apply(s)
      if (ev === 'PASSWORD_RECOVERY') { useAuth.setState({ recovering: true }); location.hash = '#/tai-khoan/dat-lai' }
    })
    const { data } = await c.auth.getSession()
    apply(data.session)
    // Vừa bấm liên kết trong thư: bỏ ?code khỏi địa chỉ để tải lại trang không gửi lại mã cũ.
    if (location.search.includes('code=')) {
      history.replaceState(null, '', location.pathname + (location.hash || (useAuth.getState().recovering ? '#/tai-khoan/dat-lai' : '#/so-tay')))
      dispatchEvent(new HashChangeEvent('hashchange'))
    }
  })
}

type R = { ok: true; msg?: string } | { ok: false; msg: string }
const need = async () => { const c = await getClient(); if (!c) throw new Error('Trang này chưa nối máy chủ tài khoản.'); return c }
const run = async (f: () => Promise<R>): Promise<R> => { try { return await f() } catch (e) { return { ok: false, msg: viError(e) } } }

export const signUp = (email: string, password: string, name: string, grade: number | null) => run(async () => {
  const c = await need()
  const { data, error } = await c.auth.signUp({ email, password, options: { emailRedirectTo: returnUrl(), data: { display_name: name.trim().slice(0, 60), grade: grade ? String(grade) : '' } } })
  if (error) throw error
  if (data.user && data.user.identities && data.user.identities.length === 0) return { ok: false, msg: viError('already registered') }
  return { ok: true, msg: data.session ? 'Đã tạo tài khoản và đăng nhập.' : 'Đã tạo tài khoản. Bạn mở hộp thư, bấm liên kết xác minh rồi đăng nhập. Thư có thể ghi tên Physics Lab vì hai trang dùng chung tài khoản.' }
})
export const signIn = (email: string, password: string) => run(async () => {
  const c = await need(); const { error } = await c.auth.signInWithPassword({ email, password }); if (error) throw error; return { ok: true }
})
export const signOut = (others = false) => run(async () => {
  const c = await need(); const { error } = await c.auth.signOut({ scope: others ? 'others' : 'local' }); if (error) throw error
  return { ok: true, msg: others ? 'Đã đăng xuất khỏi các thiết bị khác.' : 'Đã đăng xuất.' }
})
export const sendReset = (email: string) => run(async () => {
  const c = await need(); const { error } = await c.auth.resetPasswordForEmail(email, { redirectTo: returnUrl() }); if (error) throw error
  return { ok: true, msg: 'Nếu email này có tài khoản, hệ thống đã gửi thư có liên kết đặt lại mật khẩu.' }
})
export const setPassword = (password: string) => run(async () => {
  const c = await need(); const { error } = await c.auth.updateUser({ password }); if (error) throw error
  useAuth.setState({ recovering: false }); return { ok: true, msg: 'Đã đổi mật khẩu.' }
})
export const saveProfile = (p: Pick<Profile, 'display_name' | 'grade' | 'goal' | 'interests'>) => run(async () => {
  const c = await need(); const uid = useAuth.getState().uid; if (!uid) throw new Error('Cần đăng nhập')
  const { data, error } = await c.from('profiles').update(p).eq('id', uid).select('id,display_name,grade,goal,interests,role').single()
  if (error) throw error
  useAuth.setState({ profile: data as Profile }); return { ok: true, msg: 'Đã lưu hồ sơ.' }
})
