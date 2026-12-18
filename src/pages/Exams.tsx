import { GradeTabs } from './GradeTabs';
const PARTS = [
  ['Phần I', 'Trắc nghiệm nhiều phương án', '12 câu, mỗi câu chọn 1 trong 4 phương án, 0,25 điểm một câu.'],
  ['Phần II', 'Trắc nghiệm đúng sai', '4 câu, mỗi câu 4 ý a, b, c, d. Đúng 1 ý được 0,1 điểm, 2 ý 0,25 điểm, 3 ý 0,5 điểm, cả 4 ý 1 điểm.'],
  ['Phần III', 'Trả lời ngắn', '6 câu, điền đáp số, 0,5 điểm một câu.'],
];
const Q15: [string, string][] = [['10-15', 'Hàm số'], ['10-16', 'Hàm số bậc hai'], ['10-17', 'Dấu của tam thức bậc hai'], ['10-18', 'Phương trình quy về bậc hai']];

export default function Exams({ g }: { g: number }) {
  const kinds = g === 12 ? ['Đề sau mỗi bài', 'Đề giữa kì I, II', 'Đề cuối kì I, II', 'Đề thi thử tốt nghiệp'] : ['Đề sau mỗi bài', 'Đề giữa kì I, II', 'Đề cuối kì I, II'];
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
        {kinds.map(k => <div key={k} className="card lab"><b>{k}</b><span className="muted">Đang soạn cho lớp {g}.</span><span className="soon">Sắp có</span></div>)}
        {g === 10 && Q15.map(([id, t]) => <a key={id} className="card lab ready" href={`#/bai/${id}?phan=kiem-tra`}><span className="pill">Có thể làm ngay</span><b>Kiểm tra 15 phút: {t}</b><span className="muted">10 câu, thang điểm 10, nằm cuối bài học.</span><span className="go">Làm bài →</span></a>)}
      </div>
    </div>
  );
}
