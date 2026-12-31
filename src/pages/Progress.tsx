/** Tiến độ học tập: kết quả từng bài của một lớp và thống kê vì sao làm sai, giống Physics Lab. */
import { useEffect, useState, type ReactNode } from 'react';
import { useAuth } from '../store/auth';
import { useLearn, STATE_NAME } from '../store/learn';
import { CATS } from '../store/api';
import { plan, baiSo } from '../store/plan';
import '../styles/goc-hoc.css';

/** Chọn lớp cho các trang Học hôm nay, Tiến độ, Ngân hàng câu hỏi. */
export function GoChon({ g, tab }: { g: number; tab: string }) {
  return <label className="gh-lop">Lớp<select value={g} onChange={e => { location.hash = `#/${tab}?lop=${e.target.value}`; }}>{[10, 11, 12].map(x => <option key={x} value={x}>Lớp {x}</option>)}</select></label>;
}

/** Trang cần tài khoản và dữ liệu học: báo đang tải hoặc lỗi trước khi vẽ nội dung. */
export function Need({ L, children }: { L: ReturnType<typeof useLearn>; children: ReactNode }) {
  const mode = useAuth(s => s.mode);
  if (mode === 'off') return <p className="card note-box">Trang này chưa nối được với máy chủ tài khoản, nên chưa có dữ liệu học để gợi ý.</p>;
  if (mode !== 'user') return <p className="card note-box"><a href="#/tai-khoan">Đăng nhập</a> để Math Lab tính tiến độ từ bài em đã học và câu em đã làm.</p>;
  if (L.st === 'err') return <p className="msg no">{L.msg}</p>;
  if (L.st !== 'ok') return <p className="muted">Đang tải dữ liệu học…</p>;
  return <>{children}</>;
}

export default function Progress({ g: g0 }: { g: number }) {
  const pg = useAuth(s => s.profile?.grade);
  const g = g0 || pg || 10;
  const L = useLearn();
  const [loc, setLoc] = useState('all');
  useEffect(() => { document.title = 'Tiến độ học tập · Math Lab'; }, []);
  const k = L.st === 'ok' ? plan(L, g) : null;
  return (
    <div className="wrap pg gh">
      <div className="gh-top">
        <div><span className="kicker">Tiến độ học tập</span><h1>Kết quả từng bài, lớp {g}</h1></div>
        <GoChon g={g} tab="tien-do" />
      </div>
      <Need L={L}>{k && (() => {
        const tk = new Map<string, number>();
        for (const m of k.canOn) { const t = CATS.find(([id]) => id === m.category)?.[1] || 'Chưa ghi nguyên nhân'; tk.set(t, (tk.get(t) || 0) + 1); }
        const ds = k.ds.filter(b => loc === 'all' || (loc === 'sai' ? k.loi.has(b.id) : loc === 'xong' ? k.xong.has(b.id) : !k.xong.has(b.id)));
        return <>
          <dl className="gh-numbers">
            {([[k.xong.size + '/' + k.ds.length, 'Bài hoàn thành'], [String(k.daLam.size), 'Câu khác nhau đã làm'], [k.daLam.size ? Math.round(100 * k.dung / k.daLam.size) + '%' : '—', 'Đúng ở lần gần nhất mỗi câu'], [String(k.canOn.length), 'Câu cần ôn']] as const).map(([n, t]) => <div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}
          </dl>
          <p className="small muted">Tính theo các bài lớp {g}, từ tối đa 1.000 lượt trả lời và 500 câu sai gần nhất của tài khoản. <a href="#/so-tay/lich-su">Lịch sử học</a></p>
          <div className="gh-grid">
            <div>
              <div className="gh-line"><h2>Tiến độ từng bài</h2><select aria-label="Lọc tiến độ" value={loc} onChange={e => setLoc(e.target.value)}>
                <option value="all">Tất cả bài</option><option value="sai">Có câu sai</option><option value="do">Chưa xong</option><option value="xong">Đã xong</option>
              </select></div>
              {!ds.length && <p>Chưa có bài nào trong nhóm này.</p>}
              {ds.map(b => {
                const s = L.info(b.id), loi = k.loi.get(b.id);
                return <div key={b.id} className="gh-lesson">
                  <div><a href={'#/bai/' + b.id}>{baiSo(b)}</a>
                    <small><span className={'st st-' + s.state}>{STATE_NAME[s.state]}</span> {s.why}{loi ? <a href="#/so-tay/cau-sai">Ôn {loi} câu sai</a> : null}</small>
                  </div>
                  <a className="btn btn-s" href={`#/ngan-hang?lop=${g}&bai=${b.id}`}>Luyện</a>
                </div>;
              })}
            </div>
            <aside className="gh-next">
              <h2>Vì sao mình sai?</h2>
              {k.canOn.length ? [...tk].sort((a, b) => b[1] - a[1]).map(([t, n]) => <div className="gh-stat" key={t}>
                <div className="gh-line"><span>{t}</span><b>{n}</b></div>
                <progress aria-label={t} max={k.canOn.length} value={n} />
              </div>) : <p>Chưa có câu cần ôn trong lớp này.</p>}
              <p className="small muted">Khi xem lại câu sai, em ghi nguyên nhân vào sổ tay để biết mình hay vấp ở đâu.</p>
              <a className="btn" href="#/so-tay/cau-sai">Mở câu sai cần ôn</a>
            </aside>
          </div>
        </>;
      })()}</Need>
    </div>
  );
}
