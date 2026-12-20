import { GRADES, READY, countLessons } from '../data/curriculum';
import '../styles/home.css';

const AREAS = [
  { k: 'lab', big: true, c: 'var(--brand)', t: 'Phòng thực hành', n: '79 phòng', chips: ['Đồ thị', 'Hình học', 'Không gian'], d: 'Mỗi bài là một phòng thực hành: kéo thanh trượt, kéo đỉnh, xoay hình và tự rút ra công thức.', h: '#/thuc-hanh', go: 'Vào phòng thực hành', ico: 'M5 26q11-36 22 0M4 27h24' },
  { k: 'path', big: true, c: 'var(--accent)', t: 'Lộ trình học', n: 'Theo SGK KNTT', chips: ['Bản đồ bài', 'Bài nền', 'Gợi ý học tiếp'], d: 'Mọi bài lớp 10, 11, 12 trên một bản đồ, xếp theo chương sách Kết nối tri thức, chỉ rõ bài nào nên học trước.', h: '#/lo-trinh', go: 'Xem lộ trình', ico: 'M6 24c6 0 6-16 12-16s6 10 8 10M6 24h0M26 18h0' },
  { k: 'practice', c: 'var(--pink)', t: 'Góc luyện tập', n: 'Không tính giờ', chips: ['Kiểm tra 15 phút', 'Đề học kì', 'In đề'], d: 'Luyện từng bài, đề giữa kì, cuối kì và thi thử theo cấu trúc đề tốt nghiệp môn Toán.', h: '#/luyen-tap', go: 'Vào góc luyện tập', ico: 'M7 16l5 5 13-13M5 27h22' },
  { k: 'explore', c: 'var(--sun)', t: 'Khám phá', n: 'Toán quanh ta', chips: ['Lãi suất', 'Xác suất', 'Tối ưu'], d: 'Chảo vệ tinh, tiền tiết kiệm, xét nghiệm y tế: câu hỏi đời thường mà Toán trả lời được.', h: '#/kham-pha', go: 'Khám phá', ico: 'M16 5l3.5 7 7.5 1-5.5 5.3 1.3 7.7L16 22.4 9.2 26l1.3-7.7L5 13l7.5-1z' },
  { k: 'notebook', c: 'var(--mint)', t: 'Sổ tay của tôi', n: 'Có tài khoản', chips: ['Ghi chú', 'Câu sai', 'Tiến độ'], d: 'Bài đã học, ghi chú, câu sai được hẹn ôn lại đúng lúc. Lưu trên tài khoản, dùng chung với Physics Lab.', h: '#/so-tay', go: 'Mở sổ tay', ico: 'M9 5h14v22H9zM13 10h6M13 14h6' },
];
const FLOW: [string, string][] = [
  ['Khởi động', 'Một tình huống thật để tò mò'],
  ['Khám phá', 'Định nghĩa ngắn, ví dụ nhận biết'],
  ['Thao tác', 'Làm theo từng bước trên hình'],
  ['Quan sát', 'Tự rút ra tính chất'],
  ['Công thức', 'Viết chuẩn như sách, có giải thích'],
  ['Luyện tập', 'Bài tập chấm ngay, câu mới vô hạn'],
  ['Kiểm tra', '15 phút, thang 10, có lời giải'],
];

function Desk() {
  return (
    <svg className="hm-desk" viewBox="0 0 420 340" aria-label="Hình minh họa: parabol, tam giác, sóng sin và xúc xắc">
      <rect x="6" y="6" width="408" height="328" rx="22" className="hm-desk-bg" />
      <g className="hm-grid">{Array.from({ length: 19 }, (_, i) => <line key={'v' + i} x1={30 + i * 20} x2={30 + i * 20} y1="24" y2="316" />)}{Array.from({ length: 15 }, (_, i) => <line key={'h' + i} y1={30 + i * 20} y2={30 + i * 20} x1="24" x2="396" />)}</g>
      <path d="M30 190H390M130 310V30" className="hm-axis" />
      <path d="M40 60Q130 330 220 60" className="hm-par" />
      <circle cx="130" cy="195" r="7" className="hm-v" />
      <text x="142" y="222" className="hm-f">y = ax² + bx + c</text>
      <g className="hm-tri"><path d="M300 70l55 80h-95z" /><circle cx="300" cy="70" r="5" /><circle cx="355" cy="150" r="5" /><circle cx="260" cy="150" r="5" /></g>
      <path d="M232 262q15 -30 30 0t30 0t30 0t30 0t30 0" className="hm-sin" />
      <g className="hm-die" transform="translate(52 236)"><rect width="56" height="56" rx="12" /><circle cx="16" cy="16" r="5" /><circle cx="28" cy="28" r="5" /><circle cx="40" cy="40" r="5" /></g>
      <text x="300" y="186" className="hm-f" textAnchor="middle">a² = b² + c² − 2bc·cos A</text>
    </svg>
  );
}

export default function Home() {
  const total = [10, 11, 12].reduce((s, g) => s + countLessons(g), 0);
  return (
    <div className="hm">
      <section className="wrap hm-hero">
        <div>
          <span className="kicker">Toán THPT · Kết nối tri thức</span>
          <h1>Học Toán bằng <em>tay</em>, không chỉ bằng mắt</h1>
          <p className="lead">Kéo thanh trượt để parabol đổi dáng, kéo đỉnh tam giác để thấy định lí côsin hiện ra, xoay hình chóp để hiểu quan hệ vuông góc. Mỗi bài đọc từ trên xuống, có bài tập chấm ngay và đề luyện thi.</p>
          <div className="hm-cta">
            <a className="btn btn-p" href="#/bai/10-16">Học thử bài Hàm số bậc hai</a>
            <a className="btn" href="#/lo-trinh/10">Xem lộ trình học</a>
          </div>
        </div>
        <Desk />
      </section>
      <section className="wrap">
        <ul className="hm-stats">
          <li className="card"><b>3</b><span>lớp 10, 11, 12</span></li>
          <li className="card"><b>{total}</b><span>bài theo SGK</span></li>
          <li className="card"><b>5</b><span>khu học</span></li>
          <li className="card"><b>3</b><span>dạng câu hỏi thi</span></li>
          <li className="card"><b>{Object.keys(READY).length}</b><span>bài đã mở</span></li>
        </ul>
      </section>
      <section className="wrap hm-sec">
        <h2>Năm khu học</h2>
        <p className="muted">Mọi khu dùng chung một thanh menu ở đầu trang.</p>
        <div className="hm-areas">
          {AREAS.map(a => (
            <a key={a.k} href={a.h} className={'card hm-area' + (a.big ? ' big' : '')} style={{ ['--c' as string]: a.c }}>
              <span className="hm-ico"><svg width="30" height="30" viewBox="0 0 32 32"><path d={a.ico} fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
              <span className="hm-n">{a.n}</span>
              <b>{a.t}</b>
              <span className="muted">{a.d}</span>
              <span className="hm-chips">{a.chips.map(c => <i key={c}>{c}</i>)}</span>
              <span className="hm-go">{a.go} →</span>
            </a>
          ))}
        </div>
      </section>
      <section className="wrap hm-sec">
        <h2>Chọn lớp của bạn</h2>
        <div className="hm-grades">
          {[10, 11, 12].map(g => (
            <div key={g} className="card hm-grade">
              <header style={{ background: GRADES[g].color }}><b>Lớp {g}</b><span>{countLessons(g)} bài · {GRADES[g].tag}</span></header>
              <ol>{GRADES[g].chaps.slice(0, 5).map(c => <li key={c.n}>{c.t}</li>)}{GRADES[g].chaps.length > 5 && <li className="muted">và {GRADES[g].chaps.length - 5} chương nữa</li>}</ol>
              <div className="hm-row"><a className="btn btn-s" href={`#/lo-trinh/${g}`}>Lộ trình lớp {g}</a><a className="btn btn-s" href={`#/luyen-tap/${g}`}>Luyện tập</a></div>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap hm-sec">
        <h2>Một bài học đi thế nào</h2>
        <ol className="hm-flow">{FLOW.map(([t, d], i) => <li key={t} className="card"><span>{i + 1}</span><b>{t}</b><small>{d}</small></li>)}</ol>
        <div className="hm-row center"><a className="btn btn-p" href="#/bai/10-16">Xem bài mẫu lớp 10</a></div>
      </section>
    </div>
  );
}
