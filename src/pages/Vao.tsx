/** Trang đầu cho người chưa đăng nhập, giống Physics Lab: lời giới thiệu, hình vẽ phấn trên bảng và ô đăng nhập.
 *  Khách xem thử được bài Hàm số bậc hai, phòng thực hành của bài đó và một bài Toán đời sống. */
import { useEffect } from 'react';
import { Login, Register, Forgot } from './Account';
import { READY } from '../data/curriculum';
import { LAB_LIST } from '../data/labs';
import { Logo } from '../ui/Logo';
import '../styles/vao.css';

const TEN: Record<string, string> = { 'dang-ki': 'Tạo tài khoản', 'quen-mat-khau': 'Quên mật khẩu' };

/** Parabol vẽ bằng phấn: hệ số a đổi dần, đỉnh trượt theo, như khi kéo thanh trượt trong bài. */
function Bang() {
  const P = (a: number, h: number, k: number) => {
    const pts: string[] = [];
    for (let x = -5; x <= 5.001; x += 0.25) { const y = a * (x - h) ** 2 + k; if (y > -1.2 && y < 6.5) pts.push(`${200 + x * 34},${250 - y * 34}`); }
    return 'M' + pts.join('L');
  };
  return (
    <svg className="vao-bang" viewBox="0 0 400 300" role="img" aria-label="Các parabol vẽ bằng phấn trên bảng xanh, đỉnh và trục đối xứng được đánh dấu">
      <g className="vb-grid">{Array.from({ length: 11 }, (_, i) => <line key={i} x1={30 + i * 34} x2={30 + i * 34} y1="20" y2="290" />)}{Array.from({ length: 8 }, (_, i) => <line key={'h' + i} y1={42 + i * 34} y2={42 + i * 34} x1="20" x2="380" />)}</g>
      <path d="M20 250H384M200 290V16" className="vb-ax" />
      <path d="M378 245l6 5-6 5M195 22l5-6 5 6" className="vb-ax" />
      <path d={P(0.25, 0, 0)} className="vb-c vb-1" />
      <path d={P(1, 1, 0.5)} className="vb-c vb-2" />
      <path d={P(-0.5, -1, 4)} className="vb-c vb-3" />
      <path d="M234 40V250" className="vb-sym" />
      <circle cx="234" cy="233" r="5" className="vb-v" />
      <text x="244" y="226" className="vb-t">đỉnh</text>
      <text x="40" y="34" className="vb-t">y = a(x − h)² + k</text>
    </svg>
  );
}

export default function Vao({ sub, can }: { sub: string; can: boolean }) {
  const o = TEN[sub] ? sub : 'dang-nhap';
  useEffect(() => { document.title = (TEN[o] || 'Đăng nhập') + ' · Math Lab'; }, [o]);
  return (
    <div className="vao">
      <main className="wrap">
        <div className="vao-loi">
          <p className="vao-logo"><Logo /> Math Lab</p>
          <h1>Phòng thực hành Toán của riêng em</h1>
          <p>{Object.keys(READY).length} bài học, {LAB_LIST.length} phòng thực hành, ngân hàng câu hỏi ba dạng và đề luyện thi cho Toán 10, 11 và 12. Mỗi công thức đều có chứng minh từng bước và lời giải thích vì sao nó đúng. Đăng nhập thì bài đang học được lưu lại, hôm sau mở ra vẫn đúng chỗ đang dở.</p>
          {can
            ? <p className="vao-thu">Phần này cần tài khoản. Đăng nhập xong, em vào thẳng trang vừa chọn. <a href="#/bai/10-16">Hoặc xem thử một bài học</a></p>
            : <p className="vao-thu">Chưa có tài khoản thì xem thử: <a href="#/bai/10-16">một bài học</a>, <a href="#/bai/10-16?phan=thao-tac&lab=1">một phòng thực hành</a>, <a href="#/doi-song/gia-ban">một bài Toán đời sống</a>.</p>}
        </div>
        <Bang />
        <section className="vao-giay" aria-label={TEN[o] || 'Đăng nhập'}>
          {o === 'dang-ki' ? <Register /> : o === 'quen-mat-khau' ? <Forgot /> : <Login />}
        </section>
      </main>
      <footer>
        <div className="wrap">
          <span>© 2026 Math Lab</span>
          <a href="./chinh-sach/bao-ve-du-lieu-ca-nhan.html">Bảo vệ dữ liệu cá nhân</a>
          <a href="./chinh-sach/dieu-khoan-su-dung.html">Điều khoản sử dụng</a>
          <a href="./chinh-sach/">Chính sách khác</a>
          <a href="./giay-phep/">Giấy phép</a>
        </div>
      </footer>
    </div>
  );
}
