import type { ExamDef } from '../ui/Exam';
const r = String.raw;

/** Đề thi thử tốt nghiệp THPT số 1, kiến thức lớp 11 và 12. Đáp án đã tính lại từng câu. */
export const TN_1: ExamDef = {
  id: 'tn-1', g: 12, t: 'Đề thi thử tốt nghiệp số 1', sub: 'Kiến thức lớp 11 và lớp 12, đủ ba phần như đề thi chính thức', min: 90,
  p1: [
    { q: r`Hàm số \(y = x^3 - 3x^2\) nghịch biến trên khoảng`, opts: [r`(0;\,2)`, r`(-\infty;\,0)`, r`(2;\,+\infty)`, r`\mathbb{R}`], ans: 0, sol: r`\(y' = 3x^2 - 6x < 0 \Leftrightarrow 0 < x < 2\).` },
    { q: r`Tiệm cận ngang của đồ thị hàm số \(y = \dfrac{3x - 1}{x + 2}\) là`, opts: [r`y = 3`, r`y = -2`, r`x = -2`, r`y = -\dfrac{1}{2}`], ans: 0, sol: r`Tỉ số hệ số của \(x\) ở tử và mẫu.` },
    { q: r`Tích phân \(\displaystyle\int_0^1 (2x + 1)\,dx\) bằng`, opts: ['2', '1', '3', r`\dfrac{3}{2}`], ans: 0, sol: r`\((x^2 + x) \Big|_0^1 = 2\).` },
    { q: r`Họ nguyên hàm của hàm số \(f(x) = \cos x\) là`, opts: [r`\sin x + C`, r`-\sin x + C`, r`\cos x + C`, r`-\cos x + C`], ans: 0, sol: r`\((\sin x)' = \cos x\).` },
    { q: r`Mặt phẳng \((P): 2x - y + z - 3 = 0\) có một vectơ pháp tuyến là`, opts: [r`(2;\,-1;\,1)`, r`(2;\,1;\,1)`, r`(-1;\,1;\,-3)`, r`(2;\,-1;\,-3)`], ans: 0, sol: r`Lấy các hệ số của \(x\), \(y\), \(z\).` },
    { q: r`Mặt cầu \(x^2 + y^2 + z^2 - 2x + 4y - 4 = 0\) có tâm và bán kính là`, opts: [r`I(1;\,-2;\,0),\ R = 3`, r`I(-1;\,2;\,0),\ R = 3`, r`I(1;\,-2;\,0),\ R = 9`, r`I(2;\,-4;\,0),\ R = 2`], ans: 0, sol: r`\((x - 1)^2 + (y + 2)^2 + z^2 = 9\).` },
    { q: r`Nghiệm của phương trình \(3^{x - 1} = 9\) là`, opts: [r`x = 3`, r`x = 2`, r`x = 1`, r`x = 4`], ans: 0, sol: r`\(x - 1 = 2\).` },
    { q: r`Tập nghiệm của bất phương trình \(\log_2 (x + 1) < 2\) là`, opts: [r`(-1;\,3)`, r`(-\infty;\,3)`, r`(3;\,+\infty)`, r`(-1;\,4)`], ans: 0, sol: r`Điều kiện \(x > -1\); \(x + 1 < 4 \Leftrightarrow x < 3\).` },
    { q: r`Cấp số nhân có \(u_1 = 1\), công bội \(q = 2\). Số hạng \(u_5\) là`, opts: ['16', '32', '10', '8'], ans: 0, sol: r`\(u_5 = 2^4 = 16\).` },
    { q: r`Cho hình lập phương \(ABCD.A'B'C'D'\). Góc giữa hai đường thẳng \(AB\) và \(A'D'\) bằng`, opts: [r`90^\circ`, r`45^\circ`, r`60^\circ`, r`0^\circ`], ans: 0, sol: r`\(A'D' \parallel AD\) và \(AD \perp AB\).` },
    { q: r`Đạo hàm của hàm số \(y = \ln x\) là`, opts: [r`\dfrac{1}{x}`, r`\ln x`, r`e^x`, r`\dfrac{1}{x^2}`], ans: 0, sol: r`Công thức đạo hàm cơ bản, với \(x > 0\).` },
    { q: r`Cho \(P(A) = 0{,}3\) và \(P(B \mid A) = 0{,}5\). Xác suất \(P(AB)\) bằng`, opts: [r`0{,}15`, r`0{,}8`, r`0{,}6`, r`0{,}2`], ans: 0, sol: r`\(P(AB) = P(A) \cdot P(B \mid A)\).` },
  ],
  p2: [
    { q: r`Cho hàm số \(f(x) = (x - 1)e^x\).`, it: [[r`\(f'(x) = xe^x\).`, true], [r`Hàm số nghịch biến trên khoảng \((-\infty;\,0)\).`, true], [r`Giá trị nhỏ nhất của hàm số trên \(\mathbb{R}\) bằng \(-1\).`, true], [r`Phương trình \(f(x) = 0\) có hai nghiệm.`, false]], sol: r`\(f'(x) = e^x + (x - 1)e^x = xe^x\), đổi dấu từ âm sang dương tại 0, nên giá trị nhỏ nhất là \(f(0) = -1\). \(e^x > 0\) nên \(f(x) = 0\) chỉ khi \(x = 1\).` },
    { q: r`Trong không gian \(Oxyz\), cho \(A(1;\,2;\,0)\), \(B(3;\,0;\,2)\) và mặt phẳng \((P): x + y + z - 3 = 0\).`, it: [[r`\(\overrightarrow{AB} = (2;\,-2;\,2)\).`, true], [r`Điểm \(A\) thuộc mặt phẳng \((P)\).`, true], [r`Khoảng cách từ \(B\) đến \((P)\) bằng \(\dfrac{2}{\sqrt{3}}\).`, true], [r`Đường thẳng \(AB\) vuông góc với \((P)\).`, false]], sol: r`\(1 + 2 + 0 - 3 = 0\). \(d(B, (P)) = \dfrac{|3 + 0 + 2 - 3|}{\sqrt{3}}\). \((2;\,-2;\,2)\) không cùng phương với \((1;\,1;\,1)\).` },
    { q: r`Một ô tô đang chạy thì đạp phanh, từ đó vận tốc là \(v(t) = 20 - 5t\) (m/s), \(t\) tính bằng giây.`, it: [[r`Xe dừng hẳn sau 4 giây.`, true], [r`Từ lúc đạp phanh đến khi dừng, xe đi thêm được 40 m.`, true], [r`Gia tốc của xe bằng \(5\) m/s².`, false], [r`Trong giây đầu tiên sau khi đạp phanh, xe đi được \(17{,}5\) m.`, true]], sol: r`\(\displaystyle\int_0^4 (20 - 5t)\,dt = 80 - 40 = 40\). Gia tốc \(v'(t) = -5\). \(\displaystyle\int_0^1 (20 - 5t)\,dt = 17{,}5\).` },
    { q: r`Một kho có 60% sản phẩm của nhà máy X với tỉ lệ lỗi 2%, còn lại của nhà máy Y với tỉ lệ lỗi 5%. Lấy ngẫu nhiên một sản phẩm.`, it: [[r`Xác suất sản phẩm bị lỗi là \(0{,}032\).`, true], [r`Biết sản phẩm của Y, xác suất nó bị lỗi là \(0{,}05\).`, true], [r`Biết sản phẩm bị lỗi, xác suất nó của X là \(0{,}375\).`, true], [r`Xác suất sản phẩm vừa của Y vừa bị lỗi là \(0{,}05\).`, false]], sol: r`\(0{,}6 \cdot 0{,}02 + 0{,}4 \cdot 0{,}05 = 0{,}032\). \(\dfrac{0{,}012}{0{,}032} = 0{,}375\). \(P(\text{Y và lỗi}) = 0{,}4 \cdot 0{,}05 = 0{,}02\).` },
  ],
  p3: [
    { q: r`Tìm giá trị nhỏ nhất của hàm số \(y = x + \dfrac{4}{x}\) trên khoảng \((0;\,+\infty)\).`, ans: 4, sol: r`\(y' = 1 - \dfrac{4}{x^2} = 0 \Rightarrow x = 2\), \(y(2) = 4\).` },
    { q: r`Bác An có 40 m lưới để rào một mảnh vườn hình chữ nhật, một cạnh tựa vào bức tường có sẵn (không cần rào). Diện tích vườn lớn nhất là bao nhiêu m²?`, ans: 200, sol: r`Gọi \(x\) là cạnh vuông góc với tường: \(S = x(40 - 2x)\), lớn nhất tại \(x = 10\), \(S = 200\).` },
    { q: r`Tính diện tích hình phẳng giới hạn bởi \(y = x^2\) và \(y = x + 2\).`, ans: 4.5, sol: r`Giao tại \(x = -1\), \(x = 2\). \(\displaystyle\int_{-1}^{2} (x + 2 - x^2)\,dx = \dfrac{10}{3} + \dfrac{7}{6} = \dfrac{9}{2}\).` },
    { q: r`Tính khoảng cách từ \(A(1;\,1;\,1)\) đến mặt phẳng \(x + 2y + 2z - 14 = 0\).`, ans: 3, sol: r`\(\dfrac{|1 + 2 + 2 - 14|}{3} = 3\).` },
    { q: r`Hộp I có 3 bi đỏ, 2 bi xanh; hộp II có 2 bi đỏ, 3 bi xanh. Chọn ngẫu nhiên một hộp rồi lấy một bi. Tính xác suất lấy được bi đỏ.`, ans: 0.5, sol: r`\(0{,}5 \cdot \dfrac{3}{5} + 0{,}5 \cdot \dfrac{2}{5} = 0{,}5\).` },
    { q: r`Dân số một thị trấn là 1 triệu người và tăng đều 2% mỗi năm. Sau ít nhất bao nhiêu năm dân số đạt 1,5 triệu người?`, ans: 21, sol: r`\(1{,}02^n \ge 1{,}5 \Leftrightarrow n \ge \dfrac{\ln 1{,}5}{\ln 1{,}02} \approx 20{,}5\), nên \(n = 21\).` },
  ],
};

/** Đề thi thử tốt nghiệp THPT số 2. Đáp án đã tính lại từng câu. */
export const TN_2: ExamDef = {
  id: 'tn-2', g: 12, t: 'Đề thi thử tốt nghiệp số 2', sub: 'Kiến thức lớp 11 và lớp 12, đủ ba phần như đề thi chính thức', min: 90,
  p1: [
    { q: r`Hàm số \(y = x^4 - 2x^2 + 1\) đạt cực đại tại`, opts: [r`x = 0`, r`x = 1`, r`x = -1`, r`x = 2`], ans: 0, sol: r`\(y' = 4x^3 - 4x\); \(y'\) đổi dấu từ dương sang âm tại \(x = 0\).` },
    { q: r`Giá trị lớn nhất của \(y = -x^2 + 4x\) trên \([0;\,3]\) là`, opts: ['4', '3', '0', '5'], ans: 0, sol: r`Đỉnh tại \(x = 2\), \(y = 4\).` },
    { q: r`Nghiệm của phương trình \(3^{x - 1} = 9\) là`, opts: [r`x = 3`, r`x = 2`, r`x = 1`, r`x = 4`], ans: 0, sol: r`\(x - 1 = 2\).` },
    { q: r`Tập nghiệm của bất phương trình \(\log_{\frac12} x > 1\) là`, opts: [r`\left(0;\,\tfrac12\right)`, r`\left(\tfrac12;\,+\infty\right)`, r`(0;\,2)`, r`(-\infty;\,\tfrac12)`], ans: 0, sol: r`Cơ số nhỏ hơn 1 nên đổi chiều: \(0 < x < \tfrac12\).` },
    { q: r`Họ nguyên hàm của \(f(x) = e^x + 2x\) là`, opts: [r`e^x + x^2 + C`, r`e^x + 2 + C`, r`xe^{x - 1} + x^2 + C`, r`e^x + 2x^2 + C`], ans: 0, sol: r`Nguyên hàm từng số hạng.` },
    { q: r`Biết \(\displaystyle\int_1^3 f(x)\,dx = 5\). Khi đó \(\displaystyle\int_1^3 2f(x)\,dx\) bằng`, opts: ['10', '7', '5', r`\tfrac52`], ans: 0, sol: r`Đưa hằng số ra ngoài.` },
    { q: r`Cấp số nhân có \(u_1 = 1\), \(q = 2\). Tổng 5 số hạng đầu là`, opts: ['31', '32', '16', '63'], ans: 0, sol: r`\(S_5 = \tfrac{2^5 - 1}{2 - 1}\).` },
    { q: r`Có bao nhiêu cách chọn 2 học sinh từ 10 học sinh?`, opts: ['45', '90', '20', '100'], ans: 0, sol: r`\(C_{10}^2 = 45\).` },
    { q: r`Gieo một con xúc xắc cân đối. Xác suất ra mặt chẵn là`, opts: [r`\tfrac12`, r`\tfrac13`, r`\tfrac16`, r`\tfrac23`], ans: 0, sol: r`Ba mặt chẵn trên sáu mặt.` },
    { q: r`Trong không gian \(Oxyz\), khoảng cách từ \(O\) đến mặt phẳng \(2x + 2y - z - 6 = 0\) là`, opts: ['2', '6', '3', '1'], ans: 0, sol: r`\(\tfrac{6}{\sqrt{4 + 4 + 1}}\).` },
    { q: r`Đường thẳng qua \(A(1;\,2;\,3)\) có vectơ chỉ phương \((2;\,0;\,-1)\) có phương trình tham số`, opts: [r`x = 1 + 2t,\ y = 2,\ z = 3 - t`, r`x = 2 + t,\ y = 2t,\ z = -1 + 3t`, r`x = 1 + 2t,\ y = 2 + t,\ z = 3 - t`, r`x = 1 - 2t,\ y = 2,\ z = 3 - t`], ans: 0, sol: r`Điểm cộng \(t\) lần vectơ chỉ phương.` },
    { q: r`Mặt cầu tâm \(I(1;\,-2;\,0)\) bán kính 3 có phương trình`, opts: [r`(x - 1)^2 + (y + 2)^2 + z^2 = 9`, r`(x + 1)^2 + (y - 2)^2 + z^2 = 9`, r`(x - 1)^2 + (y + 2)^2 + z^2 = 3`, r`(x - 1)^2 + (y - 2)^2 + z^2 = 9`], ans: 0, sol: r`Thế tọa độ tâm và \(R^2 = 9\).` },
  ],
  p2: [
    { q: r`Cho hàm số \(f(x) = \dfrac{2x - 1}{x + 1}\).`, it: [[r`Tập xác định là \(\mathbb{R} \setminus \{-1\}\).`, true], [r`\(f'(x) = \dfrac{3}{(x + 1)^2}\).`, true], [r`Đồ thị có tiệm cận ngang \(y = 2\).`, true], [r`Hàm số nghịch biến trên \((-1;\,+\infty)\).`, false]], sol: r`\(f'(x) = \dfrac{2 + 1}{(x + 1)^2} > 0\) nên hàm số đồng biến trên từng khoảng xác định.` },
    { q: r`Một bể nước được bơm vào với tốc độ \(v(t) = 2t + 3\) (lít/phút), lúc đầu bể rỗng.`, it: [[r`Lượng nước sau \(t\) phút là \(V(t) = t^2 + 3t\).`, true], [r`Sau 2 phút bể có 10 lít.`, true], [r`Từ phút thứ 2 đến phút thứ 4 bể nhận thêm 18 lít.`, true], [r`Sau 10 phút bể có 100 lít.`, false]], sol: r`\(V(4) - V(2) = 28 - 10 = 18\); \(V(10) = 100 + 30 = 130\).` },
    { q: r`Một hộp có 5 bi đỏ và 3 bi xanh. Lấy ngẫu nhiên 2 bi.`, it: [[r`Số cách lấy là 28.`, true], [r`Xác suất lấy được 2 bi đỏ là \(\tfrac{10}{28}\).`, true], [r`Xác suất lấy được 2 bi khác màu là \(\tfrac{15}{28}\).`, true], [r`Xác suất lấy được ít nhất 1 bi xanh là \(\tfrac{3}{28}\).`, false]], sol: r`Ít nhất 1 bi xanh: \(1 - \tfrac{10}{28} = \tfrac{18}{28}\).` },
    { q: r`Trong không gian \(Oxyz\), cho \(A(1;\,0;\,0)\), \(B(0;\,2;\,0)\), \(C(0;\,0;\,3)\).`, it: [[r`Mặt phẳng \((ABC)\) có phương trình \(\tfrac{x}{1} + \tfrac{y}{2} + \tfrac{z}{3} = 1\).`, true], [r`Một vectơ pháp tuyến của \((ABC)\) là \((6;\,3;\,2)\).`, true], [r`Thể tích tứ diện \(OABC\) bằng 1.`, true], [r`Khoảng cách từ \(O\) đến \((ABC)\) bằng 1.`, false]], sol: r`\((ABC): 6x + 3y + 2z - 6 = 0\), \(d = \tfrac{6}{7}\), \(V = \tfrac16 \cdot 1 \cdot 2 \cdot 3 = 1\).` },
  ],
  p3: [
    { q: r`Tìm giá trị nhỏ nhất của \(y = x^3 - 3x + 1\) trên \([0;\,2]\).`, ans: -1, sol: r`\(y(0) = 1\), \(y(1) = -1\), \(y(2) = 3\).` },
    { q: r`Tính diện tích hình phẳng giới hạn bởi \(y = x^2 - 1\) và trục hoành.`, ans: 1.33, sol: r`\(\int_{-1}^{1} (1 - x^2)\,dx = \tfrac43 \approx 1{,}33\).` },
    { q: r`Một người gửi 50 triệu đồng, lãi kép 8% một năm. Sau ít nhất bao nhiêu năm số tiền vượt 70 triệu đồng?`, ans: 5, sol: r`\(1{,}08^4 \approx 1{,}36\), \(1{,}08^5 \approx 1{,}47 > 1{,}4\).` },
    { q: r`Có bao nhiêu số tự nhiên có 3 chữ số khác nhau lập từ các chữ số 1, 2, 3, 4, 5?`, ans: 60, sol: r`\(A_5^3 = 5 \cdot 4 \cdot 3\).` },
    { q: r`Cho \(P(A) = 0{,}4\), \(P(B \mid A) = 0{,}5\), \(P(B \mid \bar A) = 0{,}2\). Tính \(P(B)\).`, ans: 0.32, sol: r`\(0{,}4 \cdot 0{,}5 + 0{,}6 \cdot 0{,}2 = 0{,}2 + 0{,}12\).` },
    { q: r`Một khinh khí cầu bay từ \(A(0;\,0;\,0)\) đến \(B(3;\,4;\,12)\) (đơn vị trăm mét). Quãng đường thẳng \(AB\) dài bao nhiêu trăm mét?`, ans: 13, sol: r`\(\sqrt{9 + 16 + 144} = 13\).` },
  ],
};

/** Đề thi thử tốt nghiệp THPT số 3. Đáp án đã tính lại từng câu. */
export const TN_3: ExamDef = {
  id: 'tn-3', g: 12, t: 'Đề thi thử tốt nghiệp số 3', sub: 'Kiến thức lớp 11 và lớp 12, đủ ba phần như đề thi chính thức', min: 90,
  p1: [
    { q: r`Đồ thị hàm số \(y = \dfrac{x + 3}{x - 1}\) có tiệm cận đứng là`, opts: [r`x = 1`, r`x = -3`, r`y = 1`, r`x = 3`], ans: 0, sol: r`Mẫu bằng 0 tại \(x = 1\), tử khác 0.` },
    { q: r`Số giao điểm của đồ thị \(y = x^3 - 3x\) với trục hoành là`, opts: ['3', '1', '2', '0'], ans: 0, sol: r`\(x(x^2 - 3) = 0\): \(x = 0, \pm\sqrt3\).` },
    { q: r`Với \(a > 0\), \(\log_2(4a)\) bằng`, opts: [r`2 + \log_2 a`, r`4\log_2 a`, r`2\log_2 a`, r`4 + \log_2 a`], ans: 0, sol: r`\(\log_2 4 + \log_2 a\).` },
    { q: r`Đạo hàm của \(y = \ln(2x + 1)\) là`, opts: [r`\dfrac{2}{2x + 1}`, r`\dfrac{1}{2x + 1}`, r`\dfrac{2x}{2x + 1}`, r`2\ln(2x + 1)`], ans: 0, sol: r`\(\dfrac{u'}{u}\).` },
    { q: r`Tích phân \(\displaystyle\int_0^{\pi} \sin x\,dx\) bằng`, opts: ['2', '0', '1', '-2'], ans: 0, sol: r`\(-\cos x\Big|_0^{\pi} = 1 + 1\).` },
    { q: r`Thể tích khối tròn xoay khi quay hình phẳng \(y = x\), \(y = 0\), \(x = 0\), \(x = 3\) quanh \(Ox\) là`, opts: [r`9\pi`, r`3\pi`, r`27\pi`, '9'], ans: 0, sol: r`\(\pi\int_0^3 x^2\,dx = 9\pi\).` },
    { q: r`Cho hình chóp \(S.ABC\) có \(SA \perp (ABC)\). Góc giữa \(SB\) và mặt đáy là góc`, opts: [r`\widehat{SBA}`, r`\widehat{SAB}`, r`\widehat{BSA}`, r`\widehat{SBC}`], ans: 0, sol: r`\(AB\) là hình chiếu của \(SB\) lên đáy.` },
    { q: r`Mẫu số liệu \(2, 4, 4, 6, 9\) có trung vị là`, opts: ['4', '5', '6', '4,5'], ans: 0, sol: r`Số đứng giữa sau khi xếp tăng.` },
    { q: r`Cho hai biến cố độc lập với \(P(A) = 0{,}3\), \(P(B) = 0{,}5\). Khi đó \(P(AB)\) bằng`, opts: [r`0{,}15`, r`0{,}8`, r`0{,}2`, r`0{,}65`], ans: 0, sol: r`\(P(A)P(B)\).` },
    { q: r`Góc giữa hai vectơ \(\vec a = (1;\,0;\,1)\) và \(\vec b = (0;\,1;\,1)\) là`, opts: [r`60^\circ`, r`45^\circ`, r`90^\circ`, r`30^\circ`], ans: 0, sol: r`\(\cos = \tfrac{1}{\sqrt2\cdot\sqrt2} = \tfrac12\).` },
    { q: r`Mặt phẳng qua \(A(1;\,1;\,1)\) và vuông góc với trục \(Oz\) có phương trình`, opts: [r`z - 1 = 0`, r`x - 1 = 0`, r`x + y + z - 3 = 0`, r`z = 0`], ans: 0, sol: r`Pháp tuyến \((0;\,0;\,1)\).` },
    { q: r`Mặt cầu \(x^2 + y^2 + z^2 - 4x + 2y - 4 = 0\) có bán kính`, opts: ['3', '9', r`\sqrt5`, '2'], ans: 0, sol: r`Tâm \((2;\,-1;\,0)\), \(R^2 = 4 + 1 + 4 = 9\).` },
  ],
  p2: [
    { q: r`Cho hàm số \(y = x^3 - 3x^2 + 4\).`, it: [[r`Hàm số đạt cực tiểu tại \(x = 2\).`, true], [r`Giá trị cực đại bằng 4.`, true], [r`Đồ thị tiếp xúc với trục hoành tại \(x = 2\).`, true], [r`Phương trình \(y = 5\) có ba nghiệm phân biệt.`, false]], sol: r`\(y(0) = 4\), \(y(2) = 0\). Đường \(y = 5\) nằm trên cực đại nên chỉ cắt một lần.` },
    { q: r`Một vật được ném lên, độ cao \(h(t) = 20t - 5t^2\) (mét, giây).`, it: [[r`Vận tốc là \(v(t) = 20 - 10t\).`, true], [r`Vật đạt độ cao lớn nhất sau 2 giây.`, true], [r`Độ cao lớn nhất là 20 m.`, true], [r`Vật chạm đất sau 2 giây.`, false]], sol: r`\(h = 0\) khi \(t = 4\).` },
    { q: r`Một xét nghiệm có độ nhạy 90% và tỉ lệ dương tính giả 5%. Trong cộng đồng có 2% người mắc bệnh.`, it: [[r`\(P(\text{dương tính} \mid \text{mắc}) = 0{,}9\).`, true], [r`\(P(\text{dương tính}) = 0{,}067\).`, true], [r`Xác suất một người dương tính thật sự mắc bệnh lớn hơn 50%.`, false], [r`\(P(\text{mắc} \mid \text{dương tính}) \approx 0{,}27\).`, true]], sol: r`\(P(+) = 0{,}02 \cdot 0{,}9 + 0{,}98 \cdot 0{,}05 = 0{,}018 + 0{,}049\). Bayes: \(\tfrac{0{,}018}{0{,}067} \approx 0{,}27\).` },
    { q: r`Cho đường thẳng \(d: x = 1 + t,\ y = 2 - t,\ z = 2t\) và mặt phẳng \((P): x + y + z - 5 = 0\).`, it: [[r`\(d\) đi qua \(M(1;\,2;\,0)\).`, true], [r`Một vectơ chỉ phương của \(d\) là \((1;\,-1;\,2)\).`, true], [r`\(d\) cắt \((P)\) tại điểm \((2;\,1;\,2)\).`, true], [r`\(d\) song song với \((P)\).`, false]], sol: r`Thế vào: \(3 + 2t - 5 = 0 \Rightarrow t = 1\).` },
  ],
  p3: [
    { q: r`Một tấm tôn hình vuông cạnh 12 dm, cắt ở bốn góc bốn hình vuông bằng nhau rồi gấp thành hộp không nắp. Thể tích lớn nhất của hộp là bao nhiêu dm³?`, ans: 128, sol: r`\(V = x(12 - 2x)^2\), \(V' = 0 \Rightarrow x = 2\), \(V = 2 \cdot 64\).` },
    { q: r`Tính \(\displaystyle\int_1^e \dfrac{1}{x}\,dx + \int_0^1 3x^2\,dx\).`, ans: 2, sol: r`\(1 + 1\).` },
    { q: r`Giải phương trình \(\log_3(x + 2) + \log_3 x = 1\) (lấy nghiệm dương).`, ans: 1, sol: r`\(x(x + 2) = 3 \Rightarrow x = 1\) (loại \(x = -3\)).` },
    { q: r`Hình chóp đều \(S.ABCD\) có cạnh đáy 6, chiều cao 4. Tính thể tích.`, ans: 48, sol: r`\(\tfrac13 \cdot 36 \cdot 4\).` },
    { q: r`Lớp có 20 nam, 15 nữ. 40% nam và 60% nữ thích Toán. Chọn ngẫu nhiên một bạn thích Toán. Xác suất bạn đó là nữ bằng bao nhiêu (làm tròn đến hàng phần trăm)?`, ans: 0.53, sol: r`\(\tfrac{9}{8 + 9} = \tfrac{9}{17} \approx 0{,}53\).` },
    { q: r`Một máy bay bay theo đường thẳng qua \(A(1;\,1;\,1)\) và \(B(3;\,3;\,2)\). Khoảng cách \(AB\) bằng bao nhiêu?`, ans: 3, sol: r`\(\sqrt{4 + 4 + 1}\).` },
  ],
};
