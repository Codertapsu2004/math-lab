import type { ExamDef } from '../ui/Exam';
const r = String.raw;

/** Đề giữa học kì I lớp 11: chương I và II. Đáp án đã tính lại từng câu. */
export const E11_GK1: ExamDef = {
  id: '11-gk1', g: 11, t: 'Đề giữa học kì I', sub: 'Chương I và II: hàm số lượng giác và phương trình lượng giác, dãy số, cấp số cộng, cấp số nhân', min: 90,
  p1: [
    { q: r`Đổi \(60^\circ\) sang radian được`, opts: [r`\tfrac{\pi}{3}`, r`\tfrac{\pi}{6}`, r`\tfrac{\pi}{4}`, r`\tfrac{2\pi}{3}`], ans: 0, sol: r`\(60 \cdot \tfrac{\pi}{180}\).` },
    { q: r`Giá trị của \(\cos\tfrac{2\pi}{3}\) là`, opts: [r`-\tfrac12`, r`\tfrac12`, r`\tfrac{\sqrt3}{2}`, r`-\tfrac{\sqrt3}{2}`], ans: 0, sol: r`\(\tfrac{2\pi}{3} = 120^\circ\).` },
    { q: r`Cho \(\sin\alpha = \tfrac35\) với \(\tfrac{\pi}{2} < \alpha < \pi\). Khi đó \(\cos\alpha\) bằng`, opts: [r`-\tfrac45`, r`\tfrac45`, r`-\tfrac35`, r`\tfrac{16}{25}`], ans: 0, sol: r`\(\cos^2\alpha = \tfrac{16}{25}\), góc ở góc phần tư thứ hai nên \(\cos\alpha < 0\).` },
    { q: r`Công thức nào đúng?`, opts: [r`\sin 2a = 2\sin a\cos a`, r`\cos 2a = 2\sin a\cos a`, r`\sin 2a = 2\sin a`, r`\cos 2a = \cos^2 a + \sin^2 a`], ans: 0, sol: r`Công thức nhân đôi.` },
    { q: r`Chu kì của hàm số \(y = \sin 2x\) là`, opts: [r`\pi`, r`2\pi`, r`\tfrac{\pi}{2}`, r`4\pi`], ans: 0, sol: r`\(T = \tfrac{2\pi}{2}\).` },
    { q: r`Hàm số nào là hàm số chẵn?`, opts: [r`y = \cos x`, r`y = \sin x`, r`y = \tan x`, r`y = \sin x + \cos x`], ans: 0, sol: r`\(\cos(-x) = \cos x\).` },
    { q: r`Nghiệm của phương trình \(\sin x = 0\) là`, opts: [r`x = k\pi`, r`x = k2\pi`, r`x = \tfrac{\pi}{2} + k\pi`, r`x = \tfrac{\pi}{2} + k2\pi`], ans: 0, sol: r`Các điểm trên trục hoành của đường tròn lượng giác.` },
    { q: r`Phương trình \(\cos x = \tfrac12\) có nghiệm`, opts: [r`x = \pm\tfrac{\pi}{3} + k2\pi`, r`x = \pm\tfrac{\pi}{6} + k2\pi`, r`x = \tfrac{\pi}{3} + k\pi`, r`x = \pm\tfrac{\pi}{3} + k\pi`], ans: 0, sol: r`\(\cos\tfrac{\pi}{3} = \tfrac12\).` },
    { q: r`Dãy số \(u_n = 2n + 1\) có \(u_5\) bằng`, opts: ['11', '9', '10', '13'], ans: 0, sol: r`\(2 \cdot 5 + 1\).` },
    { q: r`Cấp số cộng có \(u_1 = 3\), \(d = 4\). Số hạng \(u_{10}\) bằng`, opts: ['39', '43', '40', '36'], ans: 0, sol: r`\(u_{10} = 3 + 9 \cdot 4\).` },
    { q: r`Cấp số nhân có \(u_1 = 2\), \(q = 3\). Số hạng \(u_4\) bằng`, opts: ['54', '18', '162', '24'], ans: 0, sol: r`\(2 \cdot 3^3\).` },
    { q: r`Tổng 10 số hạng đầu của cấp số cộng \(1, 3, 5, \dots\) là`, opts: ['100', '110', '90', '19'], ans: 0, sol: r`\(S_{10} = \tfrac{10(1 + 19)}{2}\).` },
  ],
  p2: [
    { q: r`Cho \(\cos\alpha = -\tfrac{4}{5}\) với \(\pi < \alpha < \tfrac{3\pi}{2}\).`, it: [[r`\(\sin\alpha = -\tfrac35\).`, true], [r`\(\tan\alpha = \tfrac34\).`, true], [r`\(\sin 2\alpha = -\tfrac{24}{25}\).`, false], [r`\(\cos 2\alpha = \tfrac{7}{25}\).`, true]], sol: r`\(\sin 2\alpha = 2 \cdot (-\tfrac35)(-\tfrac45) = \tfrac{24}{25}\). \(\cos 2\alpha = \tfrac{16}{25} - \tfrac{9}{25}\).` },
    { q: r`Cho hàm số \(y = 2\sin x + 1\).`, it: [[r`Tập giá trị của hàm số là \([-1;\,3]\).`, true], [r`Hàm số tuần hoàn với chu kì \(2\pi\).`, true], [r`Giá trị lớn nhất đạt tại \(x = \tfrac{\pi}{2} + k2\pi\).`, true], [r`Phương trình \(y = 4\) có nghiệm.`, false]], sol: r`\(-1 \le \sin x \le 1\) nên \(-1 \le y \le 3\).` },
    { q: r`Xét phương trình \(2\sin x - 1 = 0\).`, it: [[r`Phương trình tương đương \(\sin x = \tfrac12\).`, true], [r`\(x = \tfrac{\pi}{6}\) là một nghiệm.`, true], [r`\(x = \tfrac{5\pi}{6}\) là một nghiệm.`, true], [r`Phương trình có đúng 3 nghiệm trên \([0;\,2\pi]\).`, false]], sol: r`Trên \([0;\,2\pi]\) chỉ có hai nghiệm \(\tfrac{\pi}{6}\) và \(\tfrac{5\pi}{6}\).` },
    { q: r`Một người gửi tiết kiệm, mỗi năm số tiền tăng 6%. Gọi \(u_n\) là số tiền sau \(n\) năm, \(u_0 = 100\) (triệu đồng).`, it: [[r`\((u_n)\) là một cấp số nhân với công bội \(1{,}06\).`, true], [r`\(u_1 = 106\).`, true], [r`\(u_2 = 112\).`, false], [r`\(u_n = 100 \cdot 1{,}06^n\).`, true]], sol: r`\(u_2 = 100 \cdot 1{,}06^2 = 112{,}36\).` },
  ],
  p3: [
    { q: r`Một bánh xe quay được 3 vòng. Góc quay được là bao nhiêu độ?`, ans: 1080, sol: r`\(3 \cdot 360^\circ\).` },
    { q: r`Tính \(\sin^2 15^\circ + \cos^2 15^\circ + \tan 45^\circ\).`, ans: 2, sol: r`\(1 + 1\).` },
    { q: r`Phương trình \(\tan x = 1\) có bao nhiêu nghiệm trên \([0;\,2\pi]\)?`, ans: 2, sol: r`\(x = \tfrac{\pi}{4}\) và \(x = \tfrac{5\pi}{4}\).` },
    { q: r`Cấp số cộng có \(u_2 = 5\), \(u_5 = 14\). Tìm công sai.`, ans: 3, sol: r`\(3d = 9\).` },
    { q: r`Một cái thang có 10 bậc, bậc dưới cùng dài 50 cm, bậc trên cùng dài 32 cm, các bậc giảm đều. Tổng chiều dài các bậc là bao nhiêu cm?`, ans: 410, sol: r`Tổng cấp số cộng \(\tfrac{10(50 + 32)}{2}\).` },
    { q: r`Một tấm giấy dày 0,1 mm, gấp đôi liên tiếp 10 lần. Độ dày tập giấy là bao nhiêu mm (làm tròn đến hàng phần mười)?`, ans: 102.4, sol: r`\(0{,}1 \cdot 2^{10} = 102{,}4\).` },
  ],
};

/** Đề giữa học kì II lớp 11: chương VI và VII. */
export const E11_GK2: ExamDef = {
  id: '11-gk2', g: 11, t: 'Đề giữa học kì II', sub: 'Chương VI và VII: hàm số mũ và hàm số lôgarit, quan hệ vuông góc trong không gian', min: 90,
  p1: [
    { q: r`Giá trị của \(8^{\frac13}\) là`, opts: ['2', '4', r`\tfrac83`, '24'], ans: 0, sol: r`\(\sqrt[3]{8}\).` },
    { q: r`Với \(a > 0\), \(a^2 \cdot a^3\) bằng`, opts: [r`a^5`, r`a^6`, r`a^{\frac23}`, r`2a^5`], ans: 0, sol: r`Cộng số mũ.` },
    { q: r`Giá trị của \(\log_2 32\) là`, opts: ['5', '16', '4', '6'], ans: 0, sol: r`\(2^5 = 32\).` },
    { q: r`\(\log 2 + \log 5\) bằng`, opts: ['1', r`\log 7`, '10', r`\log 3`], ans: 0, sol: r`\(\log 10 = 1\).` },
    { q: r`Tập xác định của hàm số \(y = \log_3(x - 1)\) là`, opts: [r`(1;\,+\infty)`, r`[1;\,+\infty)`, r`\mathbb{R}`, r`(0;\,+\infty)`], ans: 0, sol: r`Cần \(x - 1 > 0\).` },
    { q: r`Hàm số nào nghịch biến trên \(\mathbb{R}\)?`, opts: [r`y = \left(\tfrac12\right)^x`, r`y = 2^x`, r`y = e^x`, r`y = 3^x`], ans: 0, sol: r`Cơ số nhỏ hơn 1.` },
    { q: r`Nghiệm của phương trình \(2^x = 16\) là`, opts: [r`x = 4`, r`x = 8`, r`x = 2`, r`x = 3`], ans: 0, sol: r`\(16 = 2^4\).` },
    { q: r`Tập nghiệm của bất phương trình \(\log_2 x < 3\) là`, opts: [r`(0;\,8)`, r`(-\infty;\,8)`, r`(8;\,+\infty)`, r`(0;\,6)`], ans: 0, sol: r`\(0 < x < 2^3\).` },
    { q: r`Trong hình lập phương \(ABCD.A'B'C'D'\), góc giữa \(AB\) và \(A'D'\) là`, opts: [r`90^\circ`, r`45^\circ`, r`60^\circ`, r`0^\circ`], ans: 0, sol: r`\(A'D' \parallel AD \perp AB\).` },
    { q: r`Đường thẳng \(d\) vuông góc với mặt phẳng \((P)\) khi \(d\) vuông góc với`, opts: [r`\text{hai đường cắt nhau trong } (P)`, r`\text{một đường trong } (P)`, r`\text{hai đường song song trong } (P)`, r`\text{mọi đường ngoài } (P)`], ans: 0, sol: r`Điều kiện đường thẳng vuông góc mặt phẳng.` },
    { q: r`Hình chóp \(S.ABCD\) đáy vuông cạnh \(a\), \(SA \perp (ABCD)\), \(SA = a\). Góc giữa \(SC\) và đáy có tan bằng`, opts: [r`\tfrac{1}{\sqrt2}`, '1', r`\sqrt2`, r`\tfrac12`], ans: 0, sol: r`\(\tan = \tfrac{SA}{AC} = \tfrac{a}{a\sqrt2}\).` },
    { q: r`Thể tích khối chóp có diện tích đáy \(S = 6\) và chiều cao \(h = 5\) là`, opts: ['10', '30', '15', '11'], ans: 0, sol: r`\(V = \tfrac13 \cdot 6 \cdot 5\).` },
  ],
  p2: [
    { q: r`Cho \(a = \log_2 3\).`, it: [[r`\(\log_2 9 = 2a\).`, true], [r`\(\log_2 6 = 1 + a\).`, true], [r`\(\log_3 2 = \tfrac1a\).`, true], [r`\(\log_2 \tfrac32 = a + 1\).`, false]], sol: r`\(\log_2 \tfrac32 = a - 1\).` },
    { q: r`Số vi khuẩn sau \(t\) giờ là \(N(t) = 500 \cdot 2^t\).`, it: [[r`Ban đầu có 500 vi khuẩn.`, true], [r`Sau 3 giờ có 4000 vi khuẩn.`, true], [r`Số vi khuẩn tăng gấp đôi sau mỗi giờ.`, true], [r`Sau 10 giờ có khoảng 50 000 vi khuẩn.`, false]], sol: r`\(N(10) = 500 \cdot 1024 = 512\,000\).` },
    { q: r`Cho hình chóp \(S.ABC\) có \(SA \perp (ABC)\), tam giác \(ABC\) vuông tại \(B\).`, it: [[r`\(SA \perp BC\).`, true], [r`\(BC \perp (SAB)\).`, true], [r`\(BC \perp SB\).`, true], [r`\(AC \perp (SAB)\).`, false]], sol: r`\(BC \perp AB\) và \(BC \perp SA\) nên \(BC \perp (SAB)\). \(AC\) không vuông góc với \(AB\).` },
    { q: r`Cho hình lập phương \(ABCD.A'B'C'D'\) cạnh 2.`, it: [[r`\(AC = 2\sqrt2\).`, true], [r`\(AC' = 2\sqrt3\).`, true], [r`Khoảng cách giữa hai mặt \((ABCD)\) và \((A'B'C'D')\) bằng 2.`, true], [r`Góc giữa \(AC'\) và mặt đáy bằng \(45^\circ\).`, false]], sol: r`\(\tan = \tfrac{2}{2\sqrt2} = \tfrac{1}{\sqrt2}\), góc khoảng \(35{,}3^\circ\).` },
  ],
  p3: [
    { q: r`Tính \(\log_3 27 + \log_2 \tfrac14\).`, ans: 1, sol: r`\(3 - 2\).` },
    { q: r`Giải phương trình \(\log_2(x + 1) = 3\).`, ans: 7, sol: r`\(x + 1 = 8\).` },
    { q: r`Gửi 100 triệu đồng, lãi kép 7% một năm. Sau 2 năm được bao nhiêu triệu đồng (làm tròn đến hàng phần mười)?`, ans: 114.5, sol: r`\(100 \cdot 1{,}07^2 = 114{,}49\).` },
    { q: r`Độ pH được tính bởi \(\text{pH} = -\log[\text{H}^+]\). Dung dịch có \([\text{H}^+] = 10^{-5}\) có pH bằng bao nhiêu?`, ans: 5, sol: r`\(-\log 10^{-5}\).` },
    { q: r`Hình chóp \(S.ABCD\) đáy vuông cạnh 3, \(SA \perp (ABCD)\), \(SA = 4\). Tính thể tích.`, ans: 12, sol: r`\(\tfrac13 \cdot 9 \cdot 4\).` },
    { q: r`Hình lập phương cạnh 3. Tính khoảng cách từ \(A\) đến mặt phẳng \((BCC'B')\).`, ans: 3, sol: r`\(AB \perp (BCC'B')\), khoảng cách bằng \(AB\).` },
  ],
};
