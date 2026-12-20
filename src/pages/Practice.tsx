/** Góc luyện tập: luyện câu theo bài, kiểm tra 15 phút, đề luyện sau bài, đề tổng hợp theo học kì.
 *  Mặc định luyện không tính giờ; thi thử có giờ là lựa chọn riêng trong từng đề. */
import { useEffect } from 'react';
import { EXAMS } from '../exams';
import { GRADES, READY } from '../data/curriculum';
import { useAuth } from '../store/auth';
import { useLearn, STATE_NAME } from '../store/learn';

const PARTS = [
  ['Phần I', 'Trắc nghiệm nhiều phương án', '12 câu, chọn 1 trong 4 phương án, 0,25 điểm một câu.'],
  ['Phần II', 'Trắc nghiệm đúng sai', '4 câu, mỗi câu 4 ý. Đúng 1, 2, 3, 4 ý được 0,1; 0,25; 0,5; 1 điểm.'],
  ['Phần III', 'Trả lời ngắn', '6 câu, điền đáp số, 0,5 điểm một câu.'],
];

export default function Practice({ g: g0 }: { g: number }) {
  const mode = useAuth(s => s.mode), pg = useAuth(s => s.profile?.grade);
  const g = g0 || pg || 10;
  const L = useLearn();
  const known = mode === 'user' && L.st === 'ok';
  useEffect(() => { document.title = 'Góc luyện tập · Math Lab'; }, []);
  const term = EXAMS.filter(x => x.g === g && !x.id.startsWith('bai-'));
  return (
    <div className="wrap pg">
      <span className="kicker">Góc luyện tập</span>
      <h1>Tự kiểm tra xem mình đã hiểu chưa</h1>
      <p className="lead">Luyện không tính giờ: làm câu nào biết đúng sai câu đó, xem lời giải và làm lại. Khi muốn quen áp lực phòng thi, mỗi đề có chế độ thi thử tính giờ và bản in kèm đáp án.</p>
      {known && <div className="split" style={{ margin: '18px 0' }}>
        <a className="card tile" href="#/so-tay/cau-sai"><span className="kick">Ôn câu sai</span><b>{L.due.length ? `${L.due.length} câu đến hẹn ôn hôm nay` : 'Hôm nay chưa có câu nào đến hẹn ôn'}</b><span className="muted">Câu bạn từng làm sai được hẹn làm lại sau 1, 3, 7 và 14 ngày. Làm đúng thì lịch giãn ra, sai thì bắt đầu lại.</span></a>
        <a className="card tile" href="#/so-tay/lich-su"><span className="kick">Lịch sử</span><b>{L.answers.length} câu đã làm</b><span className="muted">{L.answers.length ? `Đúng ${L.answers.filter(a => a.is_correct).length} câu, ${L.mistakes.filter(m => m.status === 'can-on').length} câu sai còn cần làm lại.` : 'Câu bạn làm ở kiểm tra 15 phút và các đề đều được ghi ở đây.'}</span></a>
      </div>}
      {mode === 'guest' && <p className="card note-box" style={{ margin: '18px 0' }}><a href="#/tai-khoan">Đăng nhập</a> để Math Lab lưu câu bạn đã làm, tự ghi câu sai vào Sổ tay của tôi và nhắc bạn ôn lại đúng lúc.</p>}
      <div className="gtabs" role="tablist">{[10, 11, 12].map(x => <a key={x} role="tab" aria-selected={x === g} className={x === g ? 'on' : ''} href={`#/luyen-tap/${x}`}>Lớp {x}</a>)}</div>

      <section className="hsec">
        <h2>Đề tổng hợp theo học kì</h2>
        <p className="muted">Cấu trúc giống đề thi tốt nghiệp THPT môn Toán từ năm 2025, thang 10 điểm, 90 phút khi thi thử.</p>
        <div className="ex-parts">{PARTS.map(([a, b, c]) => <div key={a} className="card ex-part"><span className="pill">{a}</span><b>{b}</b><span className="muted">{c}</span></div>)}</div>
        <div className="lab-grid">{term.map(x => <a key={x.id} className="card lab ready" href={`#/de/${x.id}`}><span className="pill">Đề tổng hợp</span><b>{x.t}</b><span className="muted">{x.sub}. Luyện tập không giờ hoặc thi thử 90 phút; in được đề và đáp án.</span><span className="go">Làm đề →</span></a>)}</div>
      </section>

      {GRADES[g].chaps.map(c => (
        <section key={c.n} className="hsec">
          <h2>Chương {c.n}. {c.t}</h2>
          <div className="grid">{c.ls.map(([n, t]) => {
            const id = `${g}-${n}`, h = READY[id], s = known ? L.info(id) : null, ex = EXAMS.find(x => x.id === 'bai-' + id);
            return (
              <article key={id} className="card tile">
                <span className="row" style={{ gap: 6 }}><span className="chip">Bài {n}</span>{s && <span className={'st st-' + s.state} title={s.why}>{STATE_NAME[s.state]}</span>}</span>
                <b>{t}</b>
                {s && s.answered > 0 && <span className="muted small">{s.why}</span>}
                {h ? <span className="row" style={{ marginTop: 'auto', paddingTop: 8, gap: 6 }}>
                  <a className="btn btn-s btn-p" href={h + '?phan=luyen-tap'}>Luyện tập</a>
                  <a className="btn btn-s" href={h + '?phan=kiem-tra'}>Kiểm tra 15 phút</a>
                  {ex && <a className="btn btn-s" href={'#/de/' + ex.id}>Đề sau bài</a>}
                </span> : <span className="muted small">Bài này đang soạn.</span>}
              </article>
            );
          })}</div>
        </section>
      ))}
    </div>
  );
}
