import { GradeTabs } from './GradeTabs';
import { EXAMS } from '../exams';
import { GRADES, READY } from '../data/curriculum';
const PARTS = [
  ['Phần I', 'Trắc nghiệm nhiều phương án', '12 câu, mỗi câu chọn 1 trong 4 phương án, 0,25 điểm một câu.'],
  ['Phần II', 'Trắc nghiệm đúng sai', '4 câu, mỗi câu 4 ý a, b, c, d. Đúng 1 ý được 0,1 điểm, 2 ý 0,25 điểm, 3 ý 0,5 điểm, cả 4 ý 1 điểm.'],
  ['Phần III', 'Trả lời ngắn', '6 câu, điền đáp số, 0,5 điểm một câu.'],
];

export default function Exams({ g }: { g: number }) {
  const list = EXAMS.filter(x => x.g === g);
  return (
    <div className="wrap pg">
      <span className="kicker">Luyện thi</span>
      <h1>Luyện thi Toán lớp {g}</h1>
      <p className="lead">Đề làm theo cấu trúc đề thi tốt nghiệp THPT môn Toán từ năm 2025, có đồng hồ đếm giờ, chấm tự động và lời giải từng câu.</p>
      <GradeTabs g={g} base="luyen-thi" />
      <h2 className="mt">Cấu trúc một đề</h2>
      <div className="ex-parts">{PARTS.map(([a, b, c]) => <div key={a} className="card ex-part"><span className="pill">{a}</span><b>{b}</b><span className="muted">{c}</span></div>)}</div>
      <h2 className="mt">Các loại đề</h2>
      <div className="lab-grid">
        {list.map(x => <a key={x.id} className="card lab ready" href={`#/de/${x.id}`}><span className="pill">90 phút · thang điểm 10</span><b>{x.t}</b><span className="muted">{x.sub}. Đủ 3 phần theo cấu trúc mới.</span><span className="go">Làm đề →</span></a>)}
      </div>
      <h2 className="mt">Kiểm tra 15 phút theo bài</h2>
      <p className="muted">Mỗi bài học có một bài kiểm tra 10 câu, thang điểm 10. Bấm vào bài để làm ngay.</p>
      <div className="q15">
        {GRADES[g].chaps.map(c => (
          <div key={c.n} className="q15-row"><b>Chương {c.n}. {c.t}</b>
            <div className="q15-chips">{c.ls.filter(([n]) => READY[`${g}-${n}`]).map(([n, t]) => <a key={n} href={`#/bai/${g}-${n}?phan=kiem-tra`} title={t}>Bài {n}. {t}</a>)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
