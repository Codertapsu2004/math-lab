const APPS = [
  { t: 'Xe tải có qua được cổng parabol?', d: 'Đo cổng, đo xe, dùng hàm số bậc hai để biết xe qua lọt hay không.', g: 'Lớp 10 · Hàm số bậc hai', h: '#/bai/10-16?phan=ung-dung' },
  { t: 'Bán giá bao nhiêu để lãi nhiều nhất?', d: 'Giá tăng thì khách giảm. Tìm điểm cân bằng bằng đỉnh parabol.', g: 'Lớp 10 · Hàm số bậc hai' },
  { t: 'Gửi tiết kiệm bao lâu thì gấp đôi?', d: 'Lãi kép, cấp số nhân và lôgarit trên cùng một khoản tiền.', g: 'Lớp 11 · Cấp số nhân, lôgarit' },
  { t: 'Cơ hội trúng thưởng thật sự là bao nhiêu?', d: 'Tung xúc xắc, bốc thăm, tính xác suất rồi thử hàng nghìn lần để kiểm chứng.', g: 'Lớp 10 · Xác suất' },
  { t: 'Làm hộp giấy đựng được nhiều nhất', d: 'Cắt bốn góc tấm bìa, dùng đạo hàm tìm thể tích lớn nhất.', g: 'Lớp 12 · Ứng dụng đạo hàm' },
  { t: 'Đo chiều cao tòa nhà không cần leo', d: 'Đo góc nhìn và khoảng cách, giải tam giác.', g: 'Lớp 10 · Hệ thức lượng' },
];
export default function Life() {
  return (
    <div className="wrap pg">
      <span className="kicker">Toán đời sống</span>
      <h1>Toán ở quanh ta</h1>
      <p className="lead">Mỗi ứng dụng bắt đầu từ một câu hỏi thật, dựng mô hình Toán, rồi cho bạn đổi số liệu để thấy kết quả thay đổi.</p>
      <div className="lab-grid">
        {APPS.map(a => {
          const inner = <><span className="pill">{a.g}</span><b>{a.t}</b><span className="muted">{a.d}</span><span className={a.h ? 'go' : 'soon'}>{a.h ? 'Thử ngay →' : 'Sắp có'}</span></>;
          return a.h ? <a key={a.t} className="card lab ready" href={a.h}>{inner}</a> : <div key={a.t} className="card lab">{inner}</div>;
        })}
      </div>
    </div>
  );
}
