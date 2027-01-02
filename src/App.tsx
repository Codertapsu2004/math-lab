import { lazy, Suspense, useEffect } from 'react';
import { useRoute, type Route } from './lib/route';
import Home from './pages/Home';
import Labs from './pages/Labs';
import ExamPage from './pages/ExamPage';
import { startAuth, useAuth } from './store/auth';
import { ThanhMuc, Ten } from './ui/Menu';
import Vao from './pages/Vao';
import { Logo } from './ui/Logo';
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
const Today = lazy(() => import('./pages/Today'));
const Progress = lazy(() => import('./pages/Progress'));
const Bank = lazy(() => import('./pages/Bank'));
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

function Head({ k, khach }: { k: Route['k']; khach: boolean }) {
  return (
    <header className="head">
      <div className="head-in">
        <a className="logo" href="#/trang-chu" aria-label="Math Lab, về trang chủ"><Logo /><span><b>Math Lab</b><small>Phòng thực hành Toán</small></span></a>
        {!khach && <ThanhMuc />}
        <Ten on={k === 'account'} />
      </div>
    </header>
  );
}

/** Báo việc chuyển dữ liệu học cũ sang máy chủ riêng, hiện ở mọi trang cho tới khi học sinh đóng. */
function Chuyen() {
  const c = useAuth(s => s.chuyen);
  if (!c) return null;
  return <div className={'chuyen ' + c.st} role="status"><p>{c.msg}</p>{c.st !== 'dang' && <button type="button" className="btn btn-s" onClick={() => useAuth.setState({ chuyen: null })}>Đóng</button>}</div>;
}

function Foot() {
  return (
    <footer className="foot"><div className="wrap">
      <div className="foot-cot">
        <div><b>Math Lab</b><p>Không gian học Toán THPT lớp 10, 11, 12 theo sách Kết nối tri thức với cuộc sống. Mỗi công thức có bản chất, nguồn gốc và chứng minh từng bước.</p></div>
        <nav aria-label="Giới thiệu"><a href="./chinh-sach/">Giới thiệu và chính sách</a><a href="./giay-phep/">Giấy phép và ghi nguồn</a><a href="./chinh-sach/thong-tin-chu-so-huu.html">Thông tin chủ sở hữu</a><a href="./chinh-sach/khieu-nai.html">Khiếu nại</a></nav>
        <nav aria-label="Chính sách"><a href="./chinh-sach/bao-ve-du-lieu-ca-nhan.html">Bảo vệ dữ liệu cá nhân</a><a href="./chinh-sach/dieu-khoan-su-dung.html">Điều khoản sử dụng</a><a href="./chinh-sach/gia-va-thanh-toan.html">Giá và thanh toán</a></nav>
      </div>
      <p className="foot-cp">© 2026 Math Lab. Bài giảng, câu hỏi, đề luyện, hình vẽ và giao diện thuộc bản quyền của tác giả. Không sao chép, đăng lại hay dùng cho mục đích thương mại khi chưa được tác giả đồng ý bằng văn bản. Math Lab không liên kết với Nhà xuất bản Giáo dục Việt Nam.</p>
    </div></footer>
  );
}

/** Khách chưa đăng nhập xem thử được một bài học, phòng thực hành của bài đó và một bài Toán đời sống, giống Physics Lab. */
const xemThu = (r: Route) => r.k === 'adv' || (r.k === 'lesson' && r.id === '10-16') || (r.k === 'lifeapp' && r.id === 'gia-ban');
const nho = (k: string) => { try { return sessionStorage.getItem(k) || ''; } catch { return ''; } };

const chi = new URLSearchParams(location.search).get('mo'), hep = location.search.includes('hep');
export default function App() {
  const r = useRoute();
  const mode = useAuth(st => st.mode);
  useEffect(() => startAuth(), []);
  // Vừa đăng nhập: về lại trang khách đã định mở.
  useEffect(() => {
    if (mode !== 'user') return;
    const ve = nho('ml-ve');
    if (ve) { try { sessionStorage.removeItem('ml-ve'); } catch { /* bỏ qua */ } if (/^#\//.test(ve) && ve !== location.hash) location.hash = ve; }
  }, [mode]);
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
    case 'today': page = <Today g={r.g} />; break;
    case 'progress': page = <Progress g={r.g} />; break;
    case 'bank': page = <Bank g={r.g} id={r.id} />; break;
    case 'lesson': { const L = LESSONS[r.id]; page = L ? <Suspense fallback={<div className="wrap pg"><p className="muted">Đang mở bài…</p></div>}><L part={r.part} /></Suspense> : <Missing />; break; }
    case 'lifeapp': { const L = LIFE[r.id]; page = L ? <Suspense fallback={<div className="wrap pg"><p className="muted">Đang mở…</p></div>}><L part={r.part} /></Suspense> : <Missing />; break; }
    case 'de': page = <ExamPage id={r.id} />; break;
    default: page = <Missing />;
  }
  const khach = mode === 'guest';
  if (mode === 'loading') return <><Head k={r.k} khach /><main><div className="wrap pg"><p className="muted">Đang mở…</p></div></main></>;
  if (khach && !xemThu(r)) {
    const can = !['home', 'account', '404'].includes(r.k);
    if (can) { try { sessionStorage.setItem('ml-ve', location.hash); } catch { /* bỏ qua */ } }
    return <Vao sub={r.k === 'account' ? r.sub : ''} can={can} />;
  }
  return (
    <div className={khach ? 'khach' : ''}>
      <Head k={r.k === 'lesson' && r.lab ? 'lab' : r.k} khach={khach} />
      {khach && <div className="khach-bar"><div className="wrap">Bản thử phần Dạng nâng cao. Các phần khác xem ở trang chính.</div></div>}
      <main>{hep && <style>{`body{width:375px}`}</style>}{chi && <style>{`.adv-split,.adv-head,.adv-pick,.adv-crumb,.adv-exs,.adv-exs+p,.adv-nav,.foot,.head,.khach-bar,.adv-out{display:none!important}.adv-ex:not(:has(#adv-ex-${+chi - 1})){display:none}.pg{padding-top:0!important}`}</style>}<Suspense fallback={<div className="wrap pg"><p className="muted">Đang mở…</p></div>}>{page}</Suspense></main>
      <Foot />
      <Chuyen />
    </div>
  );
}
function Missing() {
  return <div className="wrap pg"><h1>Trang này chưa có</h1><p>Bài này đang được soạn. <a href="#/trang-chu">Về trang chủ</a></p></div>;
}
