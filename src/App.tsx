import { lazy, Suspense, useEffect, useRef } from 'react';
import { useRoute, type Route } from './lib/route';
import Home from './pages/Home';
import Labs from './pages/Labs';
import Review from './pages/Review';
import Exams from './pages/Exams';
import Life from './pages/Life';
import ExamPage from './pages/ExamPage';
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
  ['#/thuc-hanh', 'Phòng thực hành', ['lab']],
  ['#/on-bai/10', 'Ôn bài 10 · 11 · 12', ['review', 'lesson']],
  ['#/luyen-thi/10', 'Luyện thi', ['exam', 'de']],
  ['#/doi-song', 'Toán đời sống', ['life', 'lifeapp']],
];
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
        <nav aria-label="Điều hướng chính">{links}</nav>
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
  useEffect(() => { if (!((r.k === 'lesson' || r.k === 'lifeapp') && r.part)) window.scrollTo(0, 0); }, [r.k, (r as { g?: number }).g, (r as { id?: string }).id]);
  let page: React.ReactNode;
  switch (r.k) {
    case 'home': page = <Home />; break;
    case 'lab': page = <Labs g={r.g} />; break;
    case 'review': page = <Review g={r.g} />; break;
    case 'exam': page = <Exams g={r.g} />; break;
    case 'life': page = <Life />; break;
    case 'lesson': { const L = LESSONS[r.id]; page = L ? <Suspense fallback={<div className="wrap pg"><p className="muted">Đang mở bài…</p></div>}><L part={r.part} /></Suspense> : <Missing />; break; }
    case 'lifeapp': { const L = LIFE[r.id]; page = L ? <Suspense fallback={<div className="wrap pg"><p className="muted">Đang mở…</p></div>}><L part={r.part} /></Suspense> : <Missing />; break; }
    case 'de': page = <ExamPage id={r.id} />; break;
    default: page = <Missing />;
  }
  return (
    <>
      <Head k={r.k === 'lesson' && r.lab ? 'lab' : r.k} />
      <main>{page}</main>
      <footer className="foot"><div className="wrap">Math Lab · Toán THPT theo SGK Kết nối tri thức với cuộc sống. © 2026 Math Lab, bảo lưu mọi quyền.</div></footer>
    </>
  );
}
function Missing() {
  return <div className="wrap pg"><h1>Trang này chưa có</h1><p>Bài này đang được soạn. <a href="#/trang-chu">Về trang chủ</a></p></div>;
}
