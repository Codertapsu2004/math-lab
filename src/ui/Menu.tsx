/** Thanh điều hướng và tên tài khoản ở đầu trang, cùng cách sắp như Physics Lab: hai nhóm Học tập và Luyện tập xổ xuống. */
import { useEffect, useRef, useState } from 'react';
import { signOut, useAuth } from '../store/auth';

type Item = [string, string, string?];
type Group = [string, string, Item[]?];
const NHOM: Group[] = [
  ['trang-chu', 'Trang chủ'],
  ['hoc-tap', 'Học tập', [
    ['hom-nay', 'Học hôm nay', 'Tiếp tục bài dở và ôn đúng hẹn'],
    ['lo-trinh', 'Lộ trình học', 'Bản đồ kiến thức lớp 10, 11, 12'],
    ['tien-do', 'Tiến độ học tập', 'Kết quả từng bài và nguyên nhân sai'],
    ['lo-trinh/nang-cao', 'Dạng nâng cao', 'Ôn HSG và thi đại học điểm cao, theo lớp 10, 11, 12'],
  ]],
  ['kham-pha', 'Khám phá'],
  ['thuc-hanh', 'Phòng thực hành'],
  ['luyen', 'Luyện tập', [
    ['ngan-hang', 'Ngân hàng câu hỏi', 'Lọc theo bài, mức độ và dạng câu'],
    ['luyen-tap', 'Đề luyện tập', 'Kiểm tra 15 phút, đề học kì, thi thử'],
    ['so-tay/cau-sai', 'Ôn câu sai', 'Xem lời giải và làm lại câu đã sai'],
  ]],
  ['so-tay', 'Sổ tay'],
];
const NET: Record<string, string> = {
  'hom-nay': 'M4 6h16v15H4z M8 3v5m8-5v5M4 11h16 M9 16l2 2 4-4',
  'lo-trinh': 'M7 6h9a3 3 0 0 1 0 6H8a3 3 0 0 0 0 6h9 M7 6a2 2 0 1 0-4 0 2 2 0 1 0 4 0 M21 18a2 2 0 1 0-4 0 2 2 0 1 0 4 0',
  'tien-do': 'M4 3v17h17 M9 16v-5m5 5V6m5 10V9',
  'lo-trinh/nang-cao': 'M4 20 12 4l8 16 M8 13h8',
  'ngan-hang': 'M6 3h15v14H6z M3 7v14h14 M10 7h7m-7 4h4',
  'luyen-tap': 'M5 4h14v17H5z M9 3h6v4H9z M9 11h6m-6 5h4',
  'so-tay/cau-sai': 'M4 5v6h6 M4 11a8 8 0 1 1 2 7 M10 12l2 2 4-4',
};
const Ico = ({ d, w = 20 }: { d: string; w?: number }) => <svg aria-hidden="true" width={w} height={w} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;

/** Mục đang mở, suy từ địa chỉ trang. */
function current(): string {
  const h = location.hash.replace(/^#\/?/, '').split('?')[0];
  if (!h || h === 'trang-chu') return 'trang-chu';
  if (h.startsWith('so-tay/cau-sai')) return 'so-tay/cau-sai';
  if (h.startsWith('lo-trinh/nang-cao')) return 'lo-trinh/nang-cao';
  if (/^(lo-trinh|on-bai|bai\/)/.test(h)) return /lab=1/.test(location.hash) ? 'thuc-hanh' : 'lo-trinh';
  if (/^(luyen-tap|luyen-thi|de\/)/.test(h)) return 'luyen-tap';
  if (h.startsWith('doi-song')) return 'kham-pha';
  return h.split('/')[0];
}

export function ThanhMuc() {
  const [open, setOpen] = useState(''), [mobile, setMobile] = useState(false), [, tick] = useState(0);
  const root = useRef<HTMLDivElement>(null), nut = useRef<HTMLButtonElement>(null);
  const user = useAuth(s => s.mode === 'user');
  useEffect(() => {
    const close = () => { setOpen(''); setMobile(false); tick(x => x + 1); };
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) { setOpen(''); setMobile(false); } };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { (root.current?.querySelector('[aria-expanded="true"]') as HTMLElement | null)?.focus(); setOpen(''); setMobile(false); } };
    const media = matchMedia('(max-width: 1020px)');
    document.addEventListener('pointerdown', outside); document.addEventListener('keydown', key);
    addEventListener('hashchange', close); media.addEventListener('change', close);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', key); removeEventListener('hashchange', close); media.removeEventListener('change', close); };
  }, []);
  const on = current();
  const link = ([id, label, desc]: Item) => <a key={id} href={'#/' + id} aria-current={id === on ? 'page' : undefined}>
    {desc ? <><Ico d={NET[id]} /><span><b>{label}</b><small>{desc}</small></span></> : label}
  </a>;
  return (
    <div ref={root} className="pl-menu" onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) { setOpen(''); setMobile(false); } }}>
      <button type="button" ref={nut} className="pl-toggle" aria-controls="pl-links" aria-expanded={mobile} aria-label={mobile ? 'Đóng menu' : 'Mở menu'} onClick={() => setMobile(!mobile)}><Ico w={24} d={mobile ? 'M5 5l14 14M19 5 5 19' : 'M3 5h18M3 12h18M3 19h18'} /></button>
      <nav id="pl-links" className={mobile ? 'pl-links show' : 'pl-links'} aria-label="Điều hướng chính">
        {NHOM.map(([id, label, kids]) => {
          if (!kids) return link([id, label]);
          const ds = kids.filter(([k]) => user || !['hom-nay', 'tien-do', 'so-tay/cau-sai'].includes(k));
          const active = ds.some(([k]) => k === on);
          return <div className="pl-group" key={id}>
            <button type="button" aria-expanded={open === id} aria-controls={'pl-' + id} className={active ? 'active' : ''} onClick={() => setOpen(open === id ? '' : id)}>{label}<Ico w={16} d="M6 9l6 6 6-6" /></button>
            <div className="pl-pop" id={'pl-' + id}><strong>{label}</strong>{ds.map(link)}</div>
          </div>;
        })}
      </nav>
    </div>
  );
}

const MUC: [string, string][] = [['#/tai-khoan', 'Thông tin cá nhân'], ['#/so-tay/lich-su', 'Lịch sử học'], ['#/so-tay/ghi-chu', 'Ghi chú của em']];

/** Tên người dùng: bấm hoặc Tab tới thì xổ ra các mục tài khoản. Quản trị viên và giáo viên thấy thêm mục thống kê truy cập. */
export function Ten({ on }: { on: boolean }) {
  const { mode, profile, email } = useAuth();
  const [mo, setMo] = useState(false), [dang, setDang] = useState(false);
  const o = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!mo) return;
    const ngoai = (e: PointerEvent) => { if (!o.current?.contains(e.target as Node)) setMo(false); };
    const phim = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMo(false); o.current?.querySelector('button')?.focus(); } };
    const doi = () => setMo(false);
    document.addEventListener('pointerdown', ngoai); document.addEventListener('keydown', phim); addEventListener('hashchange', doi);
    return () => { document.removeEventListener('pointerdown', ngoai); document.removeEventListener('keydown', phim); removeEventListener('hashchange', doi); };
  }, [mo]);
  if (mode === 'off') return null;
  if (mode === 'loading') return <span className="acct ghost" aria-hidden="true" />;
  if (mode !== 'user') return <a className={'acct' + (on ? ' on' : '')} href="#/tai-khoan">Đăng nhập</a>;
  const ten = profile?.display_name || email.split('@')[0];
  const muc: [string, string][] = profile && (profile.role === 'admin' || profile.role === 'teacher') ? [...MUC, ['#/thong-ke', 'Thống kê lượt truy cập']] : MUC;
  return (
    <div className={'ten' + (mo ? ' mo' : '')} ref={o} onBlur={e => { if (e.relatedTarget && !o.current?.contains(e.relatedTarget as Node)) setMo(false); }}>
      <button type="button" className={'acct' + (on ? ' on' : '')} aria-label={'Tài khoản của ' + ten} aria-expanded={mo} aria-controls="ten-bang" onClick={() => setMo(!mo)}>
        <span className="acct-av" aria-hidden="true">{(ten[0] ?? '?').toUpperCase()}</span>
        <span className="acct-n">{ten}</span>
        <svg width="10" height="7" viewBox="0 0 10 7" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
      </button>
      <div className="ten-bang" id="ten-bang">
        <p><b>{ten}</b><span>{email}</span></p>
        <ul>{muc.map(([h, t]) => <li key={h}><a href={h} onClick={() => setMo(false)}>{t}</a></li>)}</ul>
        <button type="button" disabled={dang} onClick={async () => { setDang(true); await signOut(false); setDang(false); setMo(false); location.hash = '#/trang-chu'; }}>{dang ? 'Đang đăng xuất…' : 'Đăng xuất'}</button>
      </div>
    </div>
  );
}
