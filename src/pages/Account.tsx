/** Tài khoản: đăng nhập, đăng kí, quên và đặt lại mật khẩu, hồ sơ, đổi mật khẩu, đăng xuất và đăng xuất khỏi thiết bị khác.
 *  Chỉ hỏi những thông tin cần cho việc học: tên hiển thị, email, lớp, mục tiêu và chủ đề quan tâm. */
import { useEffect, useState, type FormEvent } from 'react'
import { saveProfile, setPassword, signIn, signOut, signUp, useAuth } from '../store/auth'
import { laRieng } from '../store/config'

type R = { ok: boolean; msg?: string } | null
function Msg({ r }: { r: R }) { return r?.msg ? <p className={'msg ' + (r.ok ? 'ok' : 'no')} role="status">{r.msg}</p> : null }

function useBusy() {
  const [busy, setBusy] = useState(false), [r, setR] = useState<R>(null)
  const run = async (f: () => Promise<{ ok: boolean; msg?: string }>) => { setBusy(true); setR(null); try { setR(await f()) } finally { setBusy(false) } }
  return { busy, r, run, setR }
}

export function Login() {
  const [email, setEmail] = useState(''), [pw, setPw] = useState('')
  const b = useBusy()
  return (
    <form className="form card" style={{ padding: 22 }} onSubmit={(e: FormEvent) => { e.preventDefault(); void b.run(() => signIn(email.trim(), pw)) }}>
      <h2 style={{ margin: 0 }}>Đăng nhập</h2>
      <label>Email<input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
      <label>Mật khẩu<input type="password" autoComplete="current-password" required value={pw} onChange={e => setPw(e.target.value)} /></label>
      <Msg r={b.r} />
      <button className="btn btn-p" disabled={b.busy}>{b.busy ? 'Đang đăng nhập…' : 'Đăng nhập'}</button>
      <p className="small"><a href="#/tai-khoan/quen-mat-khau">Quên mật khẩu?</a> · Chưa có tài khoản? <a href="#/tai-khoan/dang-ki">Tạo tài khoản</a></p>
    </form>
  )
}

export function Register() {
  const [email, setEmail] = useState(''), [pw, setPw] = useState(''), [pw2, setPw2] = useState(''), [name, setName] = useState(''), [grade, setGrade] = useState(0)
  const b = useBusy()
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (pw.length < 8) return b.setR({ ok: false, msg: 'Mật khẩu cần ít nhất 8 kí tự.' })
    if (pw !== pw2) return b.setR({ ok: false, msg: 'Hai lần nhập mật khẩu chưa giống nhau.' })
    void b.run(() => signUp(email.trim(), pw, name, grade || null))
  }
  return (
    <form className="form card" style={{ padding: 22 }} onSubmit={submit}>
      <h2 style={{ margin: 0 }}>Tạo tài khoản</h2>
      <p className="muted small" style={{ margin: 0 }}>Math Lab chỉ cần những thông tin dưới đây. Tên hiển thị có thể là biệt danh, không cần họ tên thật. {laRieng() ? 'Bạn đã có tài khoản Math Lab hoặc Physics Lab từ trước thì đăng nhập luôn bằng email và mật khẩu đó, không cần tạo lại.' : 'Tài khoản này dùng chung cho Math Lab và Physics Lab.'}</p>
      <label>Tên hiển thị<input required maxLength={60} autoComplete="nickname" value={name} onChange={e => setName(e.target.value)} /></label>
      <label>Email<input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} /><small>Dùng để đăng nhập và nhận thư đặt lại mật khẩu.</small></label>
      <label>Lớp đang học<select value={grade} onChange={e => setGrade(+e.target.value)}><option value={0}>Chưa chọn</option><option value={10}>Lớp 10</option><option value={11}>Lớp 11</option><option value={12}>Lớp 12</option></select></label>
      <label>Mật khẩu<input type="password" autoComplete="new-password" required minLength={8} value={pw} onChange={e => setPw(e.target.value)} /><small>Ít nhất 8 kí tự, nên có cả chữ và số.</small></label>
      <label>Nhập lại mật khẩu<input type="password" autoComplete="new-password" required value={pw2} onChange={e => setPw2(e.target.value)} /></label>
      <label className="vao-dong-y"><input type="checkbox" required name="dongY" /><span>Tôi đồng ý với <a href="./chinh-sach/dieu-khoan-su-dung.html" target="_blank" rel="noopener">Điều khoản sử dụng</a> và cho phép xử lý dữ liệu của tôi theo <a href="./chinh-sach/bao-ve-du-lieu-ca-nhan.html" target="_blank" rel="noopener">Chính sách bảo vệ dữ liệu cá nhân</a>.</span></label>
      <Msg r={b.r} />
      <button className="btn btn-p" disabled={b.busy}>{b.busy ? 'Đang tạo…' : 'Tạo tài khoản'}</button>
      <p className="small">Đã có tài khoản? <a href="#/tai-khoan">Đăng nhập</a></p>
    </form>
  )
}

/** Giống Physics Lab: quên mật khẩu thì gửi thư cho quản trị viên để được cấp mật khẩu tạm. */
export function Forgot() {
  return (
    <div className="form card" style={{ padding: 22 }}>
      <h2 style={{ margin: 0 }}>Quên mật khẩu</h2>
      <p style={{ margin: 0 }}>Em gửi thư đến <a href="mailto:cr7beo12@gmail.com?subject=Math%20Lab%20-%20quen%20mat%20khau">cr7beo12@gmail.com</a> từ đúng địa chỉ đã dùng để đăng kí, ghi rõ là em quên mật khẩu. Quản trị viên sẽ gửi lại cho em một mật khẩu tạm.</p>
      <p className="muted small" style={{ margin: 0 }}>Đăng nhập xong, em đổi mật khẩu mới ở trang Tài khoản.</p>
      <p className="small"><a href="#/tai-khoan">Quay lại đăng nhập</a></p>
    </div>
  )
}

function NewPassword({ title = 'Đặt mật khẩu mới' }: { title?: string }) {
  const [pw, setPw] = useState(''), [pw2, setPw2] = useState('')
  const b = useBusy()
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (pw.length < 8) return b.setR({ ok: false, msg: 'Mật khẩu cần ít nhất 8 kí tự.' })
    if (pw !== pw2) return b.setR({ ok: false, msg: 'Hai lần nhập mật khẩu chưa giống nhau.' })
    void b.run(() => setPassword(pw))
  }
  return (
    <form className="form card" style={{ padding: 22 }} onSubmit={submit}>
      <h2 style={{ margin: 0 }}>{title}</h2>
      <label>Mật khẩu mới<input type="password" autoComplete="new-password" minLength={8} required value={pw} onChange={e => setPw(e.target.value)} /></label>
      <label>Nhập lại<input type="password" autoComplete="new-password" required value={pw2} onChange={e => setPw2(e.target.value)} /></label>
      <Msg r={b.r} />
      <button className="btn btn-p" disabled={b.busy}>{b.busy ? 'Đang lưu…' : 'Lưu mật khẩu mới'}</button>
    </form>
  )
}

function ProfileForm() {
  const p = useAuth(s => s.profile), email = useAuth(s => s.email)
  const [name, setName] = useState(p?.display_name ?? ''), [grade, setGrade] = useState(p?.grade ?? 0), [goal, setGoal] = useState(p?.goal ?? '')
  useEffect(() => { if (p) { setName(p.display_name); setGrade(p.grade ?? 0); setGoal(p.goal) } }, [p])
  const b = useBusy()
  return (
    <form className="form card" style={{ padding: 22, maxWidth: 'none' }} onSubmit={e => { e.preventDefault(); void b.run(() => saveProfile({ display_name: name.trim(), grade: grade || null, goal: goal.trim(), interests: p?.interests ?? [] })) }}>
      <h2 style={{ margin: 0 }}>Hồ sơ học tập</h2>
      <p className="muted small" style={{ margin: 0 }}>Đăng nhập bằng {email}. Hồ sơ chỉ bạn xem được.</p>
      <label>Tên hiển thị<input required maxLength={60} value={name} onChange={e => setName(e.target.value)} /></label>
      <label>Lớp đang học<select value={grade} onChange={e => setGrade(+e.target.value)}><option value={0}>Chưa chọn</option><option value={10}>Lớp 10</option><option value={11}>Lớp 11</option><option value={12}>Lớp 12</option></select></label>
      <label>Mục tiêu học tập<input maxLength={200} value={goal} placeholder="Ví dụ: vững phần khảo sát hàm số trước kì thi" onChange={e => setGoal(e.target.value)} /></label>
      <Msg r={b.r} />
      <button className="btn btn-p" disabled={b.busy || !p}>{b.busy ? 'Đang lưu…' : 'Lưu hồ sơ'}</button>
      {!p && <p className="muted small">Đang tải hồ sơ…</p>}
    </form>
  )
}

function Signed() {
  const b = useBusy()
  return (
    <div className="split">
      <ProfileForm />
      <div className="stack" style={{ display: 'grid', gap: 18, alignContent: 'start' }}>
        <NewPassword title="Đổi mật khẩu" />
        <div className="card" style={{ padding: 22, display: 'grid', gap: 10 }}>
          <h2 style={{ margin: 0 }}>Phiên đăng nhập</h2>
          <p className="muted small" style={{ margin: 0 }}>Nếu bạn từng đăng nhập trên máy ở trường hoặc máy người khác, bấm nút dưới để đăng xuất ở mọi nơi trừ máy này.</p>
          <Msg r={b.r} />
          <div className="row"><button type="button" className="btn" disabled={b.busy} onClick={() => void b.run(() => signOut(true))}>Đăng xuất khỏi thiết bị khác</button>
            <button type="button" className="btn btn-p" disabled={b.busy} onClick={() => void b.run(() => signOut(false))}>Đăng xuất</button></div>
        </div>
      </div>
    </div>
  )
}

export default function Account({ sub }: { sub: string }) {
  const mode = useAuth(s => s.mode), recovering = useAuth(s => s.recovering)
  useEffect(() => { document.title = 'Tài khoản · Math Lab' }, [])
  let body
  if (mode === 'loading') body = <p className="muted">Đang kiểm tra đăng nhập…</p>
  else if (mode === 'off') body = <div className="card note-box"><h2>Tài khoản chưa bật trên trang này</h2><p>Trang bạn đang mở chưa nối được với máy chủ tài khoản, nên chưa đăng nhập và chưa lưu tiến trình được. Bạn vẫn học, thực hành và luyện tập đầy đủ.</p></div>
  else if (sub === 'dat-lai') body = mode === 'user' ? <NewPassword /> : <div className="card note-box">Liên kết đặt lại mật khẩu đã hết hạn hoặc đã dùng. Bạn <a href="#/tai-khoan/quen-mat-khau">gửi lại thư</a>.</div>
  else if (mode === 'user') body = recovering ? <NewPassword /> : <Signed />
  else body = sub === 'dang-ki' ? <Register /> : sub === 'quen-mat-khau' ? <Forgot /> : <Login />
  return (
    <div className="wrap pg">
      <span className="kicker">Tài khoản</span><h1>{mode === 'user' ? 'Tài khoản của bạn' : 'Học cùng Math Lab'}</h1>
      {mode === 'guest' && <p className="lead">Có tài khoản, bài bạn học, câu bạn làm, ghi chú và câu sai đều được lưu trên máy chủ. Học dở trên máy này, mở máy khác vẫn tiếp tục được. Đã có tài khoản Physics Lab thì đăng nhập luôn bằng tài khoản đó.</p>}
      {body}
    </div>
  )
}
