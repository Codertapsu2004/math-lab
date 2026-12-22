import { lazy, Suspense, useEffect, useRef } from 'react';
import { useRoute, type Route } from './lib/route';
import Home from './pages/Home';
import Labs from './pages/Labs';
import ExamPage from './pages/ExamPage';
import { startAuth, useAuth } from './store/auth';
import { logView } from './store/stats';
import './store/outbox';
import './styles/hub.css';
const Explore = lazy(() => import('./pages/Explore'));
const Path = lazy(() => import('./pages/Path'));
const Advanced = lazy(() => import('./pages/Advanced'));
const Practice = lazy(() => import('./pages/Practice'));
const Notebook = lazy(() => import('./pages/Notebook'));
const Account = lazy(() => import('./pages/Account'));
const Stats = lazy(() => import('./pages/Stats'));
import { LESSON_LOADERS } from './data/curriculum';

type LP = { part?: string };
/** Mỗi bài là một gói riêng, chỉ tải khi mở bài. */
const LIFE: Record<string, React.LazyExoticComponent<(p: LP) => React.ReactElement>> = {
  'gia-ban': lazy(() => import('./life/gia-ban')),
  'tiet-kiem': lazy(() => import('./life/tiet-kiem')),
  'trung-thuong': lazy(() => import('./life/trung-thuong')),
  'hop-giay': lazy(() => import('./life/hop-giay')),
  'chieu-cao': lazy(() => import('./life/chieu-cao')),
};
const LESSONS = Object.fromEntries(Object.entries(LESSON_LOADERS).map(([k, f]) => [k, lazy(f as () => Promise<{ default: (p: LP) => React.ReactElement }>)]));

const NAV: [string, string, Route['k'][]][] = [
  ['#/kham-pha', 'Khám phá', ['explore', 'life', 'lifeapp']],
  ['#/lo-trinh', 'Lộ trình học', ['path', 'review', 'lesson', 'adv']],
  ['#/thuc-hanh', 'Phòng thực hành', ['lab']],
  ['#/luyen-tap', 'Góc luyện tập', ['practice', 'exam', 'de']],
  ['#/so-tay', 'Sổ tay của tôi', ['notebook']],
];

function Acct({ on }: { on: boolean }) {
  const { mode, profile, email } = useAuth();
  if (mode === 'off') return null;
  if (mode === 'loading') return <span className="acct ghost" aria-hidden="true" />;
  if (mode === 'user') {
    const name = profile?.display_name || email.split('@')[0];
    return <a className={'acct' + (on ? ' on' : '')} href="#/tai-khoan" title="Tài khoản của bạn"><span className="acct-av" aria-hidden="true">{(name[0] ?? '?').toUpperCase()}</span><span className="acct-n">{name}</span></a>;
  }
  return <a className={'acct in' + (on ? ' on' : '')} href="#/tai-khoan">Đăng nhập</a>;
}
export const Logo = () => (
  <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true">
    <rect width="40" height="40" rx="11" fill="var(--brand)" />
    <path d="M7 31h26M12 8v26" stroke="#fff" strokeOpacity=".55" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M9 12q11 32 22 0" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
    <circle cx="20" cy="27.5" r="3.8" fill="#ffc23d" stroke="#1d1536" strokeWidth="1.4" />
  </svg>
);

function Head({ k }: { k: Route['k'] }) {
  const det = useRef<HTMLDetailsElement>(null);
  const links = NAV.map(([h, t, ks]) => <a key={h} href={h} className={ks.includes(k) ? 'on' : ''} aria-current={ks.includes(k) ? 'page' : undefined}>{t}</a>);
  return (
    <header className="head">
      <div className="head-in">
        <a className="logo" href="#/trang-chu" aria-label="Math Lab, về trang chủ"><Logo /><span><b>Math Lab</b><small>Phòng thực hành Toán</small></span></a>
        <nav aria-label="Điều hướng chính"><a href="#/trang-chu" className={k === 'home' ? 'on' : ''} aria-current={k === 'home' ? 'page' : undefined}>Trang chủ</a>{links}</nav>
        <Acct on={k === 'account'} />
        <details className="mnav" ref={det} onClick={e => { if ((e.target as HTMLElement).tagName === 'A') det.current!.open = false; }}>
          <summary aria-label="Mở menu"><span /><span /><span /></summary>
          <div className="mnav-panel"><a href="#/trang-chu" className={k === 'home' ? 'on' : ''}>Trang chủ</a>{links}</div>
        </details>
      </div>
    </header>
  );
}

export default function App() {
  const r = useRoute();
  useEffect(() => startAuth(), []);
  const rk = JSON.stringify(r);
  useEffect(() => logView(location.hash.replace(/^#/, '')), [rk]);
  useEffect(() => { if (!((r.k === 'lesson' || r.k === 'lifeapp') && r.part)) window.scrollTo(0, 0); }, [r.k, (r as { g?: number }).g, (r as { id?: string }).id]);
  let page: React.ReactNode;
  switch (r.k) {
    case 'home': page = <Home />; break;
    case 'lab': page = <Labs g={r.g} />; break;
    case 'explore': case 'life': page = <Explore />; break;
    case 'path': case 'review': page = <Path g={(r as { g: number }).g} />; break;
    case 'adv': page = <Advanced id={r.id} />; break;
    case 'practice': case 'exam': page = <Practice g={(r as { g: number }).g} />; break;
    case 'notebook': page = <Notebook tab={r.tab} />; break;
    case 'account': page = <Account sub={r.sub} />; break;
    case 'stats': page = <Stats />; break;
    case 'lesson': { const L = LESSONS[r.id]; page = L ? <Suspense fallback={<div className="wrap pg"><p className="muted">Đang mở bài…</p></div>}><L part={r.part} /></Suspense> : <Missing />; break; }
    case 'lifeapp': { const L = LIFE[r.id]; page = L ? <Suspense fallback={<div className="wrap pg"><p className="muted">Đang mở…</p></div>}><L part={r.part} /></Suspense> : <Missing />; break; }
    case 'de': page = <ExamPage id={r.id} />; break;
    default: page = <Missing />;
  }
  return (
    <>
      <Head k={r.k === 'lesson' && r.lab ? 'lab' : r.k} />
      <main><Suspense fallback={<div className="wrap pg"><p className="muted">Đang mở…</p></div>}>{page}</Suspense></main>
      <footer className="foot"><div className="wrap">Math Lab · Toán THPT theo SGK Kết nối tri thức với cuộc sống. © 2026 Math Lab, bảo lưu mọi quyền.</div></footer>
    </>
  );
}
function Missing() {
  return <div className="wrap pg"><h1>Trang này chưa có</h1><p>Bài này đang được soạn. <a href="#/trang-chu">Về trang chủ</a></p></div>;
}
