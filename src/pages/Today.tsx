/** Học hôm nay: một việc chính nên làm ngay, ba việc tiếp theo và tóm tắt tiến độ của lớp, giống Physics Lab. */
import { useEffect } from 'react';
import { useAuth } from '../store/auth';
import { useLearn } from '../store/learn';
import { plan, baiSo } from '../store/plan';
import { DERIVE } from '../data/derive';
import { LAB_LIST } from '../data/labs';
import { GoChon, Need } from './Progress';
import '../styles/goc-hoc.css';

const MuiTen = () => <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 16 16 4M5 4h11v11" /></svg>;

export default function Today({ g: g0 }: { g: number }) {
  const pg = useAuth(s => s.profile?.grade);
  const g = g0 || pg || 10;
  const L = useLearn();
  useEffect(() => { document.title = 'Học hôm nay · Math Lab'; }, []);
  const k = L.st === 'ok' ? plan(L, g) : null;
  const b = k && k.byId.get(k.trongTam!);
  return (
    <div className="wrap pg gh">
      <div className="gh-top">
        <div><span className="kicker">Học hôm nay</span><h1>Việc nên làm bây giờ</h1>
          <p className="lead">Math Lab xếp việc theo thứ tự: câu sai đến hẹn ôn, bài nền còn yếu, bài đang học dở, rồi bài tiếp theo trên lộ trình.</p></div>
        <GoChon g={g} tab="hom-nay" />
      </div>
      <Need L={L}>{k && b && (() => {
        const hen = k.hen.get(b.id), nenYeu = b.id === k.nenYeu, p = k.progOf(b.id), xong = k.xong.has(b.id);
        const hoc = k.hoc ? k.byId.get(k.hoc) : undefined;
        const lyDo = hen ? `Có ${hen} câu sai đến hẹn ôn trong bài này. Thử làm lại trước khi mở lời giải.`
          : nenYeu && hoc ? `Bài này là bài nền của ${baiSo(hoc)}. Ôn chắc phần này thì bài sau dễ hơn nhiều.`
          : xong ? 'Em đã học hết các bài của lớp này. Thử luyện thêm câu ở mức vận dụng.'
          : p ? `Em đã xem ${p.steps_seen.length} phần, đang ở phần ${p.last_step}. Học tiếp từ chỗ đang dở.` : b.chap;
        const dv = DERIVE[b.id], lab = LAB_LIST.find(x => x.id === b.id);
        const viec: [string, string, string][] = [];
        if (hoc && (hoc.id !== b.id || hen)) viec.push(['#/bai/' + hoc.id, hoc.id === (k.dang && k.dang.lesson_id.slice(1)) ? 'Học tiếp bài đang dở' : 'Bài tiếp theo', baiSo(hoc)]);
        const onKhac = k.uuTien.find(id => id !== b.id || !hen);
        if (onKhac) viec.push(['#/so-tay/cau-sai', `Ôn ${k.loi.get(onKhac)} câu sai`, baiSo(k.byId.get(onKhac)!)]);
        if (dv) viec.push(['#/bai/' + b.id + '?phan=cong-thuc', 'Xem công thức từ đâu ra', `${dv.cards.length} công thức, chứng minh từng bước`]);
        viec.push([`#/ngan-hang?lop=${g}&bai=${b.id}`, 'Luyện theo mức độ', b.t]);
        return <>
          <div className="gh-grid">
            <article className="gh-focus">
              <span className="gh-eyebrow">{hen ? 'Đến hẹn ôn' : nenYeu ? 'Củng cố bài nền' : p ? 'Tiếp tục học' : 'Gợi ý cho em'}</span>
              <h2>{baiSo(b)}</h2>
              <p>{lyDo}</p>
              <div className="row">
                <a className="btn btn-p" href={hen ? '#/so-tay/cau-sai' : xong ? `#/ngan-hang?lop=${g}&bai=${b.id}` : '#/bai/' + b.id}>{hen ? 'Ôn ngay' : nenYeu ? 'Xem bài nền' : xong ? 'Luyện thêm' : p ? 'Học tiếp' : 'Bắt đầu học'} →</a>
                <a href={`#/lo-trinh/${g}?bai=${b.id}`}>Xem trên lộ trình</a>
              </div>
            </article>
            <aside className="gh-next">
              <h2>Việc tiếp theo</h2>
              {viec.slice(0, 3).map(([href, label, t], i) => <a key={href} href={href}><span>0{i + 1}</span><div><small>{label}</small><b>{t}</b></div><MuiTen /></a>)}
            </aside>
          </div>
          <div className="gh-grid gh-under">
            {lab ? <a className="gh-lab" href={`#/bai/${b.id}?phan=thao-tac&lab=1`}><div><span className="gh-eyebrow">Phòng thực hành cùng bài · {lab.tool}</span><h3>{lab.t} <MuiTen /></h3><p className="muted">{lab.d}</p></div></a>
              : <a className="gh-lab" href="#/thuc-hanh"><div><span className="gh-eyebrow">Khám phá</span><h3>Mở phòng thực hành <MuiTen /></h3></div></a>}
            <a className="gh-summary" href={'#/tien-do?lop=' + g}>
              <b>{k.xong.size}/{k.ds.length} bài đã hoàn thành</b><span>{k.denHan.length} câu đến hạn ôn</span>
              <progress value={k.xong.size} max={k.ds.length} aria-label="Bài đã hoàn thành" />
              <span>Xem tiến độ và lỗi sai →</span>
            </a>
          </div>
        </>;
      })()}</Need>
    </div>
  );
}
