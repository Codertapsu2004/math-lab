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
