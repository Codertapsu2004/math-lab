/** Thống kê lượt truy cập, chỉ tài khoản quản trị hoặc giáo viên xem được. Số liệu chỉ là số lượt, không có tên người xem. */
import { useEffect, useState } from 'react'
import { loadStats, type SiteStats } from '../store/stats'
import { titleOf } from '../data/curriculum'
import { useAuth } from '../store/auth'

const NAMES: Record<string, string> = {
  '/trang-chu': 'Trang chủ', '/kham-pha': 'Khám phá', '/lo-trinh': 'Lộ trình học', '/thuc-hanh': 'Phòng thực hành', '/luyen-tap': 'Góc luyện tập',
  '/so-tay': 'Sổ tay của tôi', '/tai-khoan': 'Tài khoản', '/tai-khoan/dang-ki': 'Tạo tài khoản', '/thong-ke': 'Thống kê',
}
export function pathName(p0: string): string {
  const p = p0.replace(/^\/m/, '')
  if (NAMES[p]) return NAMES[p]
  let m = p.match(/^\/bai\/(\d+)-(\d+)$/)
  if (m) return `Bài ${m[2]} lớp ${m[1]}. ${titleOf(m[1] + '-' + m[2])}`
  m = p.match(/^\/(thuc-hanh|lo-trinh|luyen-tap|on-bai|luyen-thi)\/(\d+)$/); if (m) return (NAMES['/' + m[1]] ?? m[1]) + ' lớp ' + m[2]
  m = p.match(/^\/de\/(.+)$/); if (m) return 'Đề ' + m[1]
  m = p.match(/^\/doi-song\/(.+)$/); if (m) return 'Toán đời sống: ' + m[1].replace(/-/g, ' ')
  m = p.match(/^\/so-tay\/(.+)$/); if (m) return 'Sổ tay: ' + m[1].replace(/-/g, ' ')
  return p
}

const fmtDay = (d: string) => { const [, mo, da] = d.split('-'); return `${+da}/${+mo}` }

function Bars({ days }: { days: SiteStats['days'] }) {
  const W = 640, H = 170, pad = 22, max = Math.max(1, ...days.map(d => Math.max(d.visitors, d.views)))
  const bw = (W - pad) / days.length
  const step = Math.ceil(days.length / 10)
  return (
    <svg viewBox={`0 0 ${W} ${H + 24}`} role="img" aria-label="Lượt xem và số khách theo ngày" style={{ width: '100%', height: 'auto' }}>
      <line x1={pad} y1={H} x2={W} y2={H} stroke="currentColor" opacity=".25" />
      <text x={2} y={12} fontSize="11" fill="currentColor" opacity=".6">{max}</text>
      {days.map((d, i) => { const x = pad + i * bw, hv = d.views / max * (H - 16), hk = d.visitors / max * (H - 16); return (
        <g key={d.day}><title>{`${fmtDay(d.day)}: ${d.visitors} khách, ${d.views} lượt xem trang`}</title>
          <rect x={x + bw * .12} y={H - hv} width={bw * .76} height={hv} rx="2" fill="var(--c-accent, #6b5cff)" opacity=".28" />
          <rect x={x + bw * .3} y={H - hk} width={bw * .4} height={hk} rx="2" fill="var(--c-accent, #6b5cff)" />
          {i % step === 0 && <text x={x + bw / 2} y={H + 16} fontSize="11" textAnchor="middle" fill="currentColor" opacity=".65">{fmtDay(d.day)}</text>}
        </g>) })}
    </svg>
  )
}

function StatsBody() {
  const [n, setN] = useState(30), [s, setS] = useState<SiteStats | null>(null), [err, setErr] = useState('')
  useEffect(() => { let live = true; setErr(''); loadStats(n).then(x => live && setS(x), e => live && setErr(String(e?.message ?? e))); return () => { live = false } }, [n])
  if (err) return <div className="card note-box warn"><p>{err}</p></div>
  if (!s) return <p className="muted">Đang tải số liệu…</p>
  const d = s.days, sum = (k: 'visitors' | 'views', last: number) => d.slice(-last).reduce((a, x) => a + x[k], 0)
  const grades = Object.entries(s.users_by_grade).sort()
  return (
    <div style={{ display: 'grid', gap: 18 }}>
      <div className="row">{[7, 30, 90].map(k => <button key={k} type="button" className={'btn btn-s' + (n === k ? ' btn-p' : '')} onClick={() => setN(k)}>{k} ngày</button>)}</div>
      <div className="stat-row">
        <div className="card stat"><b>{sum('visitors', 1)}</b><span>khách hôm nay, {sum('views', 1)} lượt xem trang</span></div>
        <div className="card stat"><b>{sum('visitors', 7)}</b><span>lượt khách 7 ngày qua</span></div>
        <div className="card stat"><b>{sum('visitors', n)}</b><span>lượt khách {n} ngày qua, {sum('views', n)} lượt xem trang</span></div>
        <div className="card stat"><b>{s.users_total}</b><span>tài khoản, {s.users_new} tài khoản mới trong {n} ngày</span></div>
      </div>
      <section className="card" style={{ padding: 18 }}>
        <h3 style={{ marginTop: 0 }}>Theo ngày</h3>
        <Bars days={d} />
        <p className="muted small">Cột đậm là số khách (mỗi máy tính hay điện thoại tính một lần mỗi ngày), cột nhạt là số lượt mở trang. Di chuột lên cột để xem số.</p>
      </section>
      <div className="split">
        <section className="card" style={{ padding: 18 }}>
          <h3 style={{ marginTop: 0 }}>Trang được mở nhiều nhất</h3>
          {s.top.length ? <ol className="small">{s.top.map(t => <li key={t.path}>{pathName(t.path)} <span className="muted">· {t.views} lượt</span></li>)}</ol> : <p className="muted">Chưa có lượt nào trong khoảng này.</p>}
        </section>
        <section className="card" style={{ padding: 18 }}>
          <h3 style={{ marginTop: 0 }}>Người học</h3>
          <p>{s.active_learners} tài khoản có hoạt động học trong {n} ngày qua.</p>
          <ul className="small">{grades.map(([g, k]) => <li key={g}>{g === 'chua-chon' ? 'Chưa chọn lớp' : 'Lớp ' + g}: {k} tài khoản</li>)}</ul>
        </section>
      </div>
      <p className="muted small">Bộ đếm chỉ ghi số lượt theo ngày và theo trang, không ghi ai mở, không lưu địa chỉ IP. Bản xem thử trên máy và lượt mở trước khi chạy tệp SQL không được tính.</p>
    </div>
  )
}

export default function Stats() {
  const mode = useAuth(s => s.mode), role = useAuth(s => s.profile?.role)
  useEffect(() => { document.title = 'Thống kê · Math Lab' }, [])
  return (
    <div className="wrap pg">
      <span className="kicker">Thống kê</span><h1>Lượt truy cập Math Lab</h1>
      {mode === 'user' && (role === 'admin' || role === 'teacher') ? <StatsBody />
        : mode === 'user' && !role ? <p className="muted">Đang tải hồ sơ…</p>
        : <p className="card note-box">Trang này chỉ dành cho tài khoản quản trị hoặc giáo viên. {mode === 'guest' && <a href="#/tai-khoan">Đăng nhập</a>}</p>}
    </div>
  )
}
