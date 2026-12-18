import type { ExamDef } from '../ui/Exam';
const r = String.raw;

/** Đề cuối học kì I lớp 11: chương I đến IV. Đáp án đã tính lại từng câu. */
export const E11_HK1: ExamDef = {
  id: '11-hk1', g: 11, t: 'Đề cuối học kì I', sub: 'Chương I đến IV: hàm số lượng giác, dãy số, mẫu số liệu ghép nhóm, quan hệ song song', min: 90,
  p1: [
    { q: r`Góc \(60^\circ\) đổi sang radian là`, opts: [r`\dfrac{\pi}{3}`, r`\dfrac{\pi}{6}`, r`\dfrac{\pi}{4}`, r`\dfrac{2\pi}{3}`], ans: 0, sol: r`\(60 \cdot \dfrac{\pi}{180} = \dfrac{\pi}{3}\).` },
    { q: r`Giá trị của \(\cos \dfrac{2\pi}{3}\) là`, opts: [r`-\dfrac{1}{2}`, r`\dfrac{1}{2}`, r`-\dfrac{\sqrt{3}}{2}`, r`\dfrac{\sqrt{3}}{2}`], ans: 0, sol: r`\(\cos 120^\circ = -\cos 60^\circ = -\dfrac{1}{2}\).` },
    { q: r`Biểu thức \(2\sin a \cos a\) bằng`, opts: [r`\sin 2a`, r`\cos 2a`, r`\sin a`, r`2\sin 2a`], ans: 0, sol: r`Công thức nhân đôi.` },
    { q: r`Chu kì tuần hoàn của hàm số \(y = \sin x\) là`, opts: [r`2\pi`, r`\pi`, r`\dfrac{\pi}{2}`, r`4\pi`], ans: 0, sol: r`\(\sin(x + 2\pi) = \sin x\) và \(2\pi\) là số dương nhỏ nhất như vậy.` },
    { q: r`Nghiệm của phương trình \(\sin x = 1\) là`, opts: [r`x = \dfrac{\pi}{2} + k2\pi`, r`x = k\pi`, r`x = \dfrac{\pi}{2} + k\pi`, r`x = k2\pi`], ans: 0, sol: r`Trên đường tròn lượng giác, \(\sin x = 1\) chỉ tại điểm ứng với \(\dfrac{\pi}{2}\).` },
    { q: r`Cấp số cộng có \(u_1 = 2\), \(d = 3\). Số hạng \(u_5\) là`, opts: ['14', '17', '11', '15'], ans: 0, sol: r`\(u_5 = u_1 + 4d = 2 + 12 = 14\).` },
    { q: r`Cấp số nhân có \(u_1 = 3\), \(q = 2\). Số hạng \(u_4\) là`, opts: ['24', '48', '12', '18'], ans: 0, sol: r`\(u_4 = u_1 q^3 = 3 \cdot 8 = 24\).` },
    { q: r`Tổng 5 số hạng đầu của cấp số cộng có \(u_1 = 1\), \(d = 2\) là`, opts: ['25', '20', '30', '15'], ans: 0, sol: r`\(1 + 3 + 5 + 7 + 9 = 25\).` },
    { q: r`Dãy số nào sau đây là dãy số tăng?`, opts: [r`u_n = 2n + 1`, r`u_n = \dfrac{1}{n}`, r`u_n = (-1)^n`, r`u_n = 5 - n`], ans: 0, sol: r`\(u_{n+1} - u_n = 2 > 0\).` },
    { q: r`Trong mẫu số liệu ghép nhóm, giá trị đại diện của nhóm \([10;\,20)\) là`, opts: ['15', '10', '20', '30'], ans: 0, sol: r`Giá trị đại diện là trung điểm của nhóm: \(\dfrac{10 + 20}{2} = 15\).` },
    { q: r`Qua ba điểm không thẳng hàng có bao nhiêu mặt phẳng?`, opts: [r`\text{Đúng một}`, r`\text{Không có}`, r`\text{Hai}`, r`\text{Vô số}`], ans: 0, sol: r`Ba điểm không thẳng hàng xác định duy nhất một mặt phẳng.` },
    { q: r`Hai đường thẳng không cùng nằm trong một mặt phẳng thì`, opts: [r`\text{chéo nhau}`, r`\text{song song}`, r`\text{cắt nhau}`, r`\text{trùng nhau}`], ans: 0, sol: r`Đó chính là định nghĩa hai đường thẳng chéo nhau.` },
  ],
  p2: [
    { q: r`Cho \(\sin a = \dfrac{3}{5}\) với \(\dfrac{\pi}{2} < a < \pi\).`, it: [[r`\(\cos a = -\dfrac{4}{5}\).`, true], [r`\(\tan a = -\dfrac{3}{4}\).`, true], [r`\(\sin 2a = \dfrac{24}{25}\).`, false], [r`\(\cos 2a = \dfrac{7}{25}\).`, true]], sol: r`Góc ở góc phần tư thứ hai nên \(\cos a < 0\). \(\sin 2a = 2 \cdot \dfrac{3}{5} \cdot \left(-\dfrac{4}{5}\right) = -\dfrac{24}{25}\). \(\cos 2a = 1 - 2\sin^2 a = \dfrac{7}{25}\).` },
    { q: r`Cho hàm số \(y = 2\sin x + 1\).`, it: [[r`Tập xác định của hàm số là \(\mathbb{R}\).`, true], [r`Giá trị lớn nhất của hàm số bằng 3.`, true], [r`Hàm số là hàm số chẵn.`, false], [r`\(x = -\dfrac{\pi}{6}\) là một nghiệm của phương trình \(y = 0\).`, true]], sol: r`\(\sin(-x) = -\sin x\) nên \(y(-x) = -2\sin x + 1 \ne y(x)\): hàm số không chẵn. \(2\sin\left(-\dfrac{\pi}{6}\right) + 1 = -1 + 1 = 0\).` },
    { q: r`Cho cấp số cộng \((u_n)\) có \(u_1 = 5\), công sai \(d = -2\).`, it: [[r`\(u_{10} = -13\).`, true], [r`Tổng 10 số hạng đầu bằng \(-40\).`, true], [r`\((u_n)\) là dãy số tăng.`, false], [r`Số \(-15\) là số hạng thứ 11 của dãy.`, true]], sol: r`\(u_{10} = 5 - 18 = -13\), \(S_{10} = \dfrac{10(5 - 13)}{2} = -40\). Công sai âm nên dãy giảm. \(5 - 2(n - 1) = -15 \Leftrightarrow n = 11\).` },
    { q: r`Cho hình chóp \(S.ABCD\) có đáy là hình bình hành. Gọi \(M\), \(N\) lần lượt là trung điểm của \(SA\), \(SB\).`, it: [[r`\(MN \parallel AB\).`, true], [r`\(MN \parallel (ABCD)\).`, true], [r`\(MN \parallel CD\).`, true], [r`Giao tuyến của hai mặt phẳng \((SAB)\) và \((SCD)\) song song với \(AC\).`, false]], sol: r`\(MN\) là đường trung bình của tam giác \(SAB\). \(AB \parallel CD\) nên giao tuyến của \((SAB)\) và \((SCD)\) là đường thẳng qua \(S\) song song với \(AB\).` },
  ],
  p3: [
    { q: r`Phương trình \(\cos x = \dfrac{1}{2}\) có bao nhiêu nghiệm thuộc đoạn \([0;\,3\pi]\)?`, ans: 3, sol: r`Các nghiệm là \(\dfrac{\pi}{3}\), \(\dfrac{5\pi}{3}\), \(\dfrac{7\pi}{3}\); nghiệm kế tiếp \(\dfrac{11\pi}{3}\) đã lớn hơn \(3\pi\).` },
    { q: r`Cấp số nhân có \(u_1 = 2\), công bội \(q = 3\). Tính \(u_6\).`, ans: 486, sol: r`\(u_6 = 2 \cdot 3^5 = 486\).` },
    { q: r`Tính tổng \(1 + 2 + 4 + 8 + \dots + 512\).`, ans: 1023, sol: r`Cấp số nhân có 10 số hạng, \(u_1 = 1\), \(q = 2\): \(S_{10} = 2^{10} - 1 = 1023\).` },
    { q: r`Người ta xếp các khúc gỗ thành chồng: hàng dưới cùng có 20 khúc, mỗi hàng phía trên ít hơn hàng ngay dưới 1 khúc, hàng trên cùng có 1 khúc. Chồng gỗ có tất cả bao nhiêu khúc?`, ans: 210, sol: r`\(1 + 2 + \dots + 20 = \dfrac{20 \cdot 21}{2} = 210\).` },
    { q: r`Cho tứ diện \(ABCD\) có \(BC = 16\). Gọi \(M\), \(N\) là trung điểm của \(AB\), \(AC\). Tính \(MN\).`, ans: 8, sol: r`\(MN\) là đường trung bình của tam giác \(ABC\): \(MN = \dfrac{BC}{2} = 8\).` },
    { q: r`Thời gian tự học (giờ mỗi tuần) của 20 học sinh: nhóm \([10;\,15)\) có 4 em, \([15;\,20)\) có 10 em, \([20;\,25)\) có 6 em. Tính số trung bình của mẫu số liệu.`, ans: 18, sol: r`\(\dfrac{12{,}5 \cdot 4 + 17{,}5 \cdot 10 + 22{,}5 \cdot 6}{20} = \dfrac{360}{20} = 18\).` },
  ],
};

/** Đề cuối học kì II lớp 11: chương V đến IX. */
export const E11_HK2: ExamDef = {
  id: '11-hk2', g: 11, t: 'Đề cuối học kì II', sub: 'Chương V đến IX: giới hạn, mũ và lôgarit, quan hệ vuông góc, xác suất, đạo hàm', min: 90,
  p1: [
    { q: r`Giới hạn \(\lim \dfrac{2n + 1}{n + 3}\) bằng`, opts: ['2', r`\dfrac{1}{3}`, '1', r`+\infty`], ans: 0, sol: r`Chia cả tử và mẫu cho \(n\): \(\dfrac{2 + \frac{1}{n}}{1 + \frac{3}{n}} \to 2\).` },
    { q: r`Giới hạn \(\lim\limits_{x \to 2} x^2\) bằng`, opts: ['4', '2', '0', r`+\infty`], ans: 0, sol: r`Hàm số liên tục tại 2 nên giới hạn bằng \(2^2 = 4\).` },
    { q: r`Với \(a > 0\), biểu thức \(a^2 \cdot a^3\) bằng`, opts: [r`a^5`, r`a^6`, r`a`, r`a^9`], ans: 0, sol: r`\(a^m \cdot a^n = a^{m + n}\).` },
    { q: r`Giá trị của \(\log_2 8\) là`, opts: ['3', '4', '2', '16'], ans: 0, sol: r`\(2^3 = 8\).` },
    { q: r`Tập xác định của hàm số \(y = \log_2 (x - 1)\) là`, opts: [r`(1;\,+\infty)`, r`[1;\,+\infty)`, r`\mathbb{R}`, r`(0;\,+\infty)`], ans: 0, sol: r`Cần \(x - 1 > 0\).` },
    { q: r`Nghiệm của phương trình \(2^x = 8\) là`, opts: ['3', '4', '2', '6'], ans: 0, sol: r`\(2^x = 2^3\).` },
    { q: r`Đạo hàm của hàm số \(y = x^3\) là`, opts: [r`3x^2`, r`x^2`, r`3x^3`, r`\dfrac{x^4}{4}`], ans: 0, sol: r`\((x^n)' = n x^{n - 1}\).` },
    { q: r`Đạo hàm của hàm số \(y = \sin x\) là`, opts: [r`\cos x`, r`-\cos x`, r`-\sin x`, r`\tan x`], ans: 0, sol: r`Công thức đạo hàm cơ bản.` },
    { q: r`Hình chóp \(S.ABCD\) có \(SA \perp (ABCD)\). Khẳng định nào đúng?`, opts: [r`SA \perp BC`, r`SB \perp BC`, r`SC \perp AB`, r`SD \perp AC`], ans: 0, sol: r`\(SA\) vuông góc với mặt đáy nên vuông góc với mọi đường thẳng nằm trong mặt đáy.` },
    { q: r`Cho hàm số \(y = x^2 + 8x\). Giá trị \(y'(1)\) bằng`, opts: ['10', '9', '8', '2'], ans: 0, sol: r`\(y' = 2x + 8\), \(y'(1) = 10\).` },
    { q: r`Hai biến cố \(A\), \(B\) độc lập với \(P(A) = 0{,}3\), \(P(B) = 0{,}4\). Khi đó \(P(AB)\) bằng`, opts: [r`0{,}12`, r`0{,}7`, r`0{,}58`, r`0{,}1`], ans: 0, sol: r`\(P(AB) = P(A) \cdot P(B) = 0{,}12\).` },
    { q: r`Giới hạn \(\lim\limits_{x \to +\infty} \dfrac{2x + 1}{x - 1}\) bằng`, opts: ['2', '-1', '1', r`+\infty`], ans: 0, sol: r`Chia tử và mẫu cho \(x\).` },
  ],
  p2: [
    { q: r`Cho hàm số \(f(x) = x^3 - 3x + 1\).`, it: [[r`\(f'(x) = 3x^2 - 3\).`, true], [r`\(f'(1) = 0\).`, true], [r`Tiếp tuyến của đồ thị tại điểm có hoành độ 0 là \(y = -3x + 1\).`, true], [r`\(f''(1) = 3\).`, false]], sol: r`\(f'(0) = -3\), \(f(0) = 1\) nên tiếp tuyến là \(y = -3x + 1\). \(f''(x) = 6x\) nên \(f''(1) = 6\).` },
    { q: r`Xét các khẳng định về mũ và lôgarit.`, it: [[r`\(\log_3 9 = 2\).`, true], [r`\(\log_2 3 + \log_2 \dfrac{4}{3} = 2\).`, true], [r`\(2^x > 4 \Leftrightarrow x > 2\).`, true], [r`Nghiệm của phương trình \(\log_2 (x + 1) = 3\) là \(x = 8\).`, false]], sol: r`\(\log_2 3 + \log_2 \dfrac{4}{3} = \log_2 4 = 2\). \(x + 1 = 2^3 = 8\) nên \(x = 7\).` },
    { q: r`Cho hình chóp \(S.ABCD\) có đáy là hình vuông cạnh \(a\), \(SA \perp (ABCD)\) và \(SA = a\).`, it: [[r`\(BC \perp (SAB)\).`, true], [r`Góc giữa \(SC\) và mặt phẳng \((ABCD)\) bằng \(45^\circ\).`, false], [r`Thể tích khối chóp bằng \(\dfrac{a^3}{3}\).`, true], [r`Khoảng cách từ \(B\) đến mặt phẳng \((SAD)\) bằng \(a\).`, true]], sol: r`\(BC \perp AB\) và \(BC \perp SA\). Góc giữa \(SC\) và đáy có \(\tan = \dfrac{SA}{AC} = \dfrac{a}{a\sqrt{2}} = \dfrac{1}{\sqrt{2}}\), khác \(45^\circ\). \(BA \perp (SAD)\) nên khoảng cách bằng \(BA = a\).` },
    { q: r`Hai xạ thủ bắn độc lập vào một bia, xác suất bắn trúng lần lượt là \(0{,}8\) và \(0{,}7\).`, it: [[r`Xác suất cả hai cùng trúng là \(0{,}56\).`, true], [r`Xác suất cả hai cùng trượt là \(0{,}06\).`, true], [r`Xác suất bia bị trúng ít nhất một phát là \(0{,}94\).`, true], [r`Xác suất có đúng một người bắn trúng là \(0{,}44\).`, false]], sol: r`Đúng một người trúng: \(0{,}8 \cdot 0{,}3 + 0{,}2 \cdot 0{,}7 = 0{,}38\).` },
  ],
  p3: [
    { q: r`Tính \(\lim\limits_{x \to 1} \dfrac{x^2 + x - 2}{x - 1}\).`, ans: 3, sol: r`\(\dfrac{(x - 1)(x + 2)}{x - 1} = x + 2 \to 3\).` },
    { q: r`Gửi 100 triệu đồng vào ngân hàng, lãi suất 6% một năm theo hình thức lãi kép. Sau 3 năm số tiền cả gốc lẫn lãi là bao nhiêu triệu đồng (làm tròn đến hàng phần mười)?`, ans: 119.1, sol: r`\(100 \cdot 1{,}06^3 \approx 119{,}10\).` },
    { q: r`Giải phương trình \(\log_2 x + \log_2 (x - 2) = 3\).`, ans: 4, sol: r`Điều kiện \(x > 2\). \(x(x - 2) = 8 \Leftrightarrow x = 4\) hoặc \(x = -2\) (loại).` },
    { q: r`Một vật chuyển động có quãng đường \(s(t) = t^3 - 3t^2 + 5t\) (mét, \(t\) tính bằng giây). Tính vận tốc của vật tại thời điểm \(t = 2\) (m/s).`, ans: 5, sol: r`\(v(t) = s'(t) = 3t^2 - 6t + 5\), \(v(2) = 5\).` },
    { q: r`Hình chóp có đáy là hình vuông cạnh 3 cm và chiều cao 4 cm. Tính thể tích khối chóp (cm³).`, ans: 12, sol: r`\(V = \dfrac{1}{3} \cdot 9 \cdot 4 = 12\).` },
    { q: r`Hai biến cố độc lập \(A\), \(B\) có \(P(A) = 0{,}6\), \(P(B) = 0{,}7\). Tính \(P(A \cup B)\).`, ans: 0.88, sol: r`\(0{,}6 + 0{,}7 - 0{,}42 = 0{,}88\).` },
  ],
};
