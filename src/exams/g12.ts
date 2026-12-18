import type { ExamDef } from '../ui/Exam';
const r = String.raw;

/** Đề cuối học kì I lớp 12: chương I đến III. Đáp án đã tính lại từng câu. */
export const E12_HK1: ExamDef = {
  id: '12-hk1', g: 12, t: 'Đề cuối học kì I', sub: 'Chương I đến III: ứng dụng đạo hàm, vectơ trong không gian, số đặc trưng đo mức độ phân tán', min: 90,
  p1: [
    { q: r`Hàm số \(y = x^2 - 2x + 3\) đồng biến trên khoảng`, opts: [r`(1;\,+\infty)`, r`(-\infty;\,1)`, r`(-\infty;\,3)`, r`\mathbb{R}`], ans: 0, sol: r`\(y' = 2x - 2 > 0 \Leftrightarrow x > 1\).` },
    { q: r`Hàm số \(y = x^3 - 3x\) đạt cực đại tại`, opts: [r`x = -1`, r`x = 1`, r`x = 0`, r`x = 2`], ans: 0, sol: r`\(y' = 3x^2 - 3\) đổi dấu từ dương sang âm khi qua \(x = -1\).` },
    { q: r`Giá trị lớn nhất của hàm số \(y = -x^2 + 4x\) trên \(\mathbb{R}\) là`, opts: ['4', '2', '0', '8'], ans: 0, sol: r`Đỉnh tại \(x = 2\), \(y(2) = 4\).` },
    { q: r`Tiệm cận ngang của đồ thị hàm số \(y = \dfrac{2x + 1}{x - 1}\) là`, opts: [r`y = 2`, r`y = 1`, r`x = 1`, r`y = -1`], ans: 0, sol: r`\(\lim\limits_{x \to \pm\infty} y = 2\).` },
    { q: r`Tiệm cận đứng của đồ thị hàm số \(y = \dfrac{x + 2}{x - 1}\) là`, opts: [r`x = 1`, r`x = -2`, r`y = 1`, r`x = -1`], ans: 0, sol: r`Mẫu bằng 0 tại \(x = 1\), còn tử khác 0 tại đó.` },
    { q: r`Đồ thị hàm số \(y = \dfrac{x + 1}{2x - 2}\) cắt trục tung tại điểm`, opts: [r`\left(0;\,-\tfrac{1}{2}\right)`, r`\left(0;\,\tfrac{1}{2}\right)`, r`(-1;\,0)`, r`(0;\,1)`], ans: 0, sol: r`Thay \(x = 0\): \(y = \dfrac{1}{-2}\).` },
    { q: r`Cho \(\vec a = (1;\,2;\,0)\), \(\vec b = (2;\,0;\,2)\). Tọa độ của \(\vec a + \vec b\) là`, opts: [r`(3;\,2;\,2)`, r`(1;\,-2;\,2)`, r`(2;\,0;\,0)`, r`(3;\,2;\,0)`], ans: 0, sol: r`Cộng từng tọa độ.` },
    { q: r`Cho \(\vec a = (1;\,-1;\,0)\), \(\vec b = (0;\,1;\,2)\). Tích vô hướng \(\vec a \cdot \vec b\) bằng`, opts: ['-1', '1', '2', '0'], ans: 0, sol: r`\(0 - 1 + 0 = -1\).` },
    { q: r`Độ dài của vectơ \(\vec u = (1;\,2;\,2)\) là`, opts: ['3', '5', '9', r`\sqrt{5}`], ans: 0, sol: r`\(\sqrt{1 + 4 + 4} = 3\).` },
    { q: r`Trung điểm của đoạn thẳng \(AB\) với \(A(0;\,2;\,-1)\), \(B(2;\,2;\,1)\) là`, opts: [r`(1;\,2;\,0)`, r`(2;\,4;\,0)`, r`(1;\,0;\,1)`, r`(2;\,0;\,2)`], ans: 0, sol: r`Lấy trung bình cộng từng tọa độ.` },
    { q: r`Mẫu số liệu ghép nhóm có các nhóm \([0;\,5)\), \([5;\,10)\), \([10;\,15)\), \([15;\,20)\). Khoảng biến thiên của mẫu là`, opts: ['20', '15', '5', '10'], ans: 0, sol: r`Đầu mút phải của nhóm cuối trừ đầu mút trái của nhóm đầu: \(20 - 0\).` },
    { q: r`Một mẫu số liệu có phương sai bằng 16. Độ lệch chuẩn của mẫu là`, opts: ['4', '16', '256', '8'], ans: 0, sol: r`Độ lệch chuẩn là căn bậc hai của phương sai.` },
  ],
  p2: [
    { q: r`Cho hàm số \(f(x) = x^3 - 3x^2 + 2\).`, it: [[r`\(f'(x) = 3x^2 - 6x\).`, true], [r`Hàm số nghịch biến trên khoảng \((0;\,2)\).`, true], [r`Giá trị cực tiểu của hàm số bằng \(-2\).`, true], [r`Giá trị lớn nhất của hàm số trên đoạn \([-1;\,3]\) bằng 4.`, false]], sol: r`\(f(-1) = -2\), \(f(0) = 2\), \(f(2) = -2\), \(f(3) = 2\), nên giá trị lớn nhất trên đoạn là 2.` },
    { q: r`Cho hàm số \(y = \dfrac{x - 1}{x + 1}\).`, it: [[r`Tập xác định là \(\mathbb{R} \setminus \{-1\}\).`, true], [r`Đồ thị có tiệm cận đứng \(x = -1\).`, true], [r`Hàm số nghịch biến trên khoảng \((-\infty;\,-1)\).`, false], [r`Đồ thị cắt trục hoành tại điểm \((1;\,0)\).`, true]], sol: r`\(y' = \dfrac{2}{(x + 1)^2} > 0\) nên hàm số đồng biến trên từng khoảng xác định.` },
    { q: r`Trong không gian \(Oxyz\), cho \(A(1;\,0;\,2)\), \(B(3;\,2;\,0)\), \(C(0;\,1;\,1)\).`, it: [[r`\(\overrightarrow{AB} = (2;\,2;\,-2)\).`, true], [r`Trung điểm của \(AB\) là \((2;\,1;\,1)\).`, true], [r`\(\overrightarrow{AB} \cdot \overrightarrow{AC} = 0\).`, false], [r`\(AB = 2\sqrt{3}\).`, true]], sol: r`\(\overrightarrow{AC} = (-1;\,1;\,-1)\), \(\overrightarrow{AB} \cdot \overrightarrow{AC} = -2 + 2 + 2 = 2\). \(AB = \sqrt{12} = 2\sqrt{3}\).` },
    { q: r`Thời gian chạy bộ mỗi ngày (phút) của 20 người: nhóm \([0;\,10)\) có 4 người, \([10;\,20)\) có 10 người, \([20;\,30)\) có 6 người.`, it: [[r`Khoảng biến thiên của mẫu bằng 30.`, true], [r`Số trung bình của mẫu bằng 16.`, true], [r`Phương sai của mẫu bằng 49.`, true], [r`Độ lệch chuẩn của mẫu bằng 49.`, false]], sol: r`Trung bình \(\dfrac{5 \cdot 4 + 15 \cdot 10 + 25 \cdot 6}{20} = 16\). Phương sai \(\dfrac{25 \cdot 4 + 225 \cdot 10 + 625 \cdot 6}{20} - 16^2 = 305 - 256 = 49\). Độ lệch chuẩn bằng 7.` },
  ],
  p3: [
    { q: r`Hàm số \(y = x^3 - 3x^2 + 4\) đạt cực tiểu tại \(x\) bằng bao nhiêu?`, ans: 2, sol: r`\(y' = 3x^2 - 6x\) đổi dấu từ âm sang dương khi qua \(x = 2\).` },
    { q: r`Từ một tấm bìa hình vuông cạnh 12 cm, người ta cắt bỏ ở bốn góc bốn hình vuông bằng nhau rồi gấp lại thành hộp không nắp. Thể tích lớn nhất của hộp là bao nhiêu cm³?`, ans: 128, sol: r`\(V(x) = x(12 - 2x)^2\) với \(0 < x < 6\). \(V'(x) = (12 - 2x)(12 - 6x) = 0 \Rightarrow x = 2\), \(V(2) = 2 \cdot 64 = 128\).` },
    { q: r`Tìm giá trị lớn nhất của hàm số \(y = x^3 - 3x + 1\) trên đoạn \([0;\,2]\).`, ans: 3, sol: r`\(y(0) = 1\), \(y(1) = -1\), \(y(2) = 3\).` },
    { q: r`Cho \(\vec a = (2;\,-1;\,3)\), \(\vec b = (1;\,m;\,-1)\). Tìm \(m\) để \(\vec a \perp \vec b\).`, ans: -1, sol: r`\(2 - m - 3 = 0 \Leftrightarrow m = -1\).` },
    { q: r`Tính khoảng cách giữa hai điểm \(A(1;\,2;\,3)\) và \(B(3;\,4;\,4)\).`, ans: 3, sol: r`\(\sqrt{4 + 4 + 1} = 3\).` },
    { q: r`Mẫu số liệu ghép nhóm có các nhóm \([5;\,10)\), \([10;\,15)\), \(\dots\), \([30;\,35)\). Tính khoảng biến thiên của mẫu.`, ans: 30, sol: r`\(35 - 5 = 30\).` },
  ],
};

/** Đề cuối học kì II lớp 12: chương IV đến VI. */
export const E12_HK2: ExamDef = {
  id: '12-hk2', g: 12, t: 'Đề cuối học kì II', sub: 'Chương IV đến VI: nguyên hàm và tích phân, phương pháp tọa độ trong không gian, xác suất có điều kiện', min: 90,
  p1: [
    { q: r`Họ nguyên hàm của hàm số \(f(x) = x^2\) là`, opts: [r`\dfrac{x^3}{3} + C`, r`2x + C`, r`x^3 + C`, r`\dfrac{x^2}{2} + C`], ans: 0, sol: r`\(\left(\dfrac{x^3}{3}\right)' = x^2\).` },
    { q: r`Họ nguyên hàm của hàm số \(f(x) = e^x\) là`, opts: [r`e^x + C`, r`xe^{x - 1} + C`, r`\dfrac{e^{x + 1}}{x + 1} + C`, r`e^{-x} + C`], ans: 0, sol: r`\((e^x)' = e^x\).` },
    { q: r`Tích phân \(\displaystyle\int_0^1 2x\,dx\) bằng`, opts: ['1', '2', r`\dfrac{1}{2}`, '0'], ans: 0, sol: r`\(x^2 \Big|_0^1 = 1\).` },
    { q: r`Tích phân \(\displaystyle\int_1^2 \dfrac{1}{x}\,dx\) bằng`, opts: [r`\ln 2`, r`\dfrac{1}{2}`, r`-\dfrac{1}{2}`, r`\ln 3`], ans: 0, sol: r`\(\ln x \Big|_1^2 = \ln 2\).` },
    { q: r`Tích phân \(\displaystyle\int_0^3 x^2\,dx\) bằng`, opts: ['9', '27', '3', '6'], ans: 0, sol: r`\(\dfrac{x^3}{3} \Big|_0^3 = 9\).` },
    { q: r`Mặt phẳng đi qua \(A(1;\,2;\,3)\) và có vectơ pháp tuyến \(\vec n = (1;\,1;\,1)\) có phương trình`, opts: [r`x + y + z - 6 = 0`, r`x + y + z + 6 = 0`, r`x + 2y + 3z = 0`, r`x + y + z - 3 = 0`], ans: 0, sol: r`\((x - 1) + (y - 2) + (z - 3) = 0\).` },
    { q: r`Đường thẳng \(x = 2 + t,\ y = -1 + 2t,\ z = 3 - t\) đi qua điểm`, opts: [r`(2;\,-1;\,3)`, r`(1;\,2;\,-1)`, r`(-2;\,1;\,-3)`, r`(3;\,1;\,3)`], ans: 0, sol: r`Ứng với \(t = 0\).` },
    { q: r`Khoảng cách từ gốc tọa độ \(O\) đến mặt phẳng \(2x + y - 2z + 6 = 0\) là`, opts: ['2', '6', '3', '1'], ans: 0, sol: r`\(\dfrac{|6|}{\sqrt{4 + 1 + 4}} = 2\).` },
    { q: r`Giao điểm của đường thẳng \(x = 1 + t,\ y = 2 + t,\ z = t\) với mặt phẳng \((Oxy)\) là`, opts: [r`(1;\,2;\,0)`, r`(0;\,1;\,-1)`, r`(1;\,1;\,1)`, r`(2;\,3;\,1)`], ans: 0, sol: r`Mặt phẳng \((Oxy)\) có phương trình \(z = 0\), nên \(t = 0\).` },
    { q: r`Mặt cầu \((x - 1)^2 + y^2 + (z + 2)^2 = 4\) có tâm và bán kính là`, opts: [r`I(1;\,0;\,-2),\ R = 2`, r`I(-1;\,0;\,2),\ R = 2`, r`I(1;\,0;\,-2),\ R = 4`, r`I(1;\,0;\,2),\ R = 2`], ans: 0, sol: r`Đọc trực tiếp từ phương trình.` },
    { q: r`Cho \(P(B) = 0{,}5\) và \(P(AB) = 0{,}2\). Xác suất \(P(A \mid B)\) bằng`, opts: [r`0{,}4`, r`0{,}1`, r`0{,}7`, r`0{,}25`], ans: 0, sol: r`\(P(A \mid B) = \dfrac{P(AB)}{P(B)} = 0{,}4\).` },
    { q: r`Cho \(P(A) = 0{,}5\), \(P(B \mid A) = 0{,}6\), \(P(B \mid \overline{A}) = 0{,}2\). Xác suất \(P(B)\) bằng`, opts: [r`0{,}4`, r`0{,}8`, r`0{,}3`, r`0{,}5`], ans: 0, sol: r`Công thức xác suất toàn phần: \(0{,}5 \cdot 0{,}6 + 0{,}5 \cdot 0{,}2 = 0{,}4\).` },
  ],
  p2: [
    { q: r`Cho hàm số \(f(x) = 3x^2 - 2x\).`, it: [[r`Một nguyên hàm của \(f\) là \(F(x) = x^3 - x^2\).`, true], [r`\(\displaystyle\int_0^1 f(x)\,dx = 0\).`, true], [r`\(\displaystyle\int_0^2 f(x)\,dx = 4\).`, true], [r`Nếu \(F\) là nguyên hàm của \(f\) và \(F(0) = 1\) thì \(F(1) = 2\).`, false]], sol: r`\(F(x) = x^3 - x^2 + C\), \(F(0) = 1 \Rightarrow C = 1\), nên \(F(1) = 1\).` },
    { q: r`Trong không gian \(Oxyz\), cho mặt phẳng \((P): x + 2y - 2z + 3 = 0\) và điểm \(A(1;\,1;\,1)\).`, it: [[r`\(\vec n = (1;\,2;\,-2)\) là một vectơ pháp tuyến của \((P)\).`, true], [r`Điểm \(A\) không thuộc \((P)\).`, true], [r`Khoảng cách từ \(A\) đến \((P)\) bằng \(\dfrac{4}{3}\).`, true], [r`Mặt phẳng qua \(A\) và song song với \((P)\) có phương trình \(x + 2y - 2z + 1 = 0\).`, false]], sol: r`Thay \(A\): \(1 + 2 - 2 + 3 = 4 \ne 0\), khoảng cách \(\dfrac{4}{3}\). Mặt phẳng song song qua \(A\) là \(x + 2y - 2z - 1 = 0\).` },
    { q: r`Cho hình phẳng giới hạn bởi parabol \(y = x^2 - 2x\) và trục hoành.`, it: [[r`Parabol cắt trục hoành tại \(x = 0\) và \(x = 2\).`, true], [r`Diện tích hình phẳng bằng \(\dfrac{4}{3}\).`, true], [r`\(\displaystyle\int_0^2 (x^2 - 2x)\,dx = \dfrac{4}{3}\).`, false], [r`Thể tích khối tròn xoay khi quay hình phẳng quanh trục hoành bằng \(\dfrac{16\pi}{15}\).`, true]], sol: r`\(\displaystyle\int_0^2 (x^2 - 2x)\,dx = \dfrac{8}{3} - 4 = -\dfrac{4}{3}\), diện tích là giá trị tuyệt đối. \(V = \pi\displaystyle\int_0^2 (x^2 - 2x)^2 dx = \pi\left(\dfrac{32}{5} - 16 + \dfrac{32}{3}\right) = \dfrac{16\pi}{15}\).` },
    { q: r`Lớp có 40 học sinh: 25 nam, trong đó 10 em bị cận; 15 nữ, trong đó 9 em bị cận. Chọn ngẫu nhiên một học sinh.`, it: [[r`Xác suất chọn được em bị cận là \(\dfrac{19}{40}\).`, true], [r`Biết em đó là nam, xác suất em bị cận là \(0{,}4\).`, true], [r`Biết em đó bị cận, xác suất em là nữ bằng \(\dfrac{9}{19}\).`, true], [r`Xác suất chọn được em vừa là nam vừa bị cận là \(0{,}4\).`, false]], sol: r`\(P(\text{nam và cận}) = \dfrac{10}{40} = 0{,}25\), còn \(0{,}4\) là \(P(\text{cận} \mid \text{nam})\).` },
  ],
  p3: [
    { q: r`Tính \(\displaystyle\int_0^2 (3x^2 + 1)\,dx\).`, ans: 10, sol: r`\((x^3 + x) \Big|_0^2 = 10\).` },
    { q: r`Một xe chạy với vận tốc \(v(t) = 2t + 1\) (m/s). Tính quãng đường xe đi được trong 3 giây đầu (mét).`, ans: 12, sol: r`\(\displaystyle\int_0^3 (2t + 1)\,dt = 9 + 3 = 12\).` },
    { q: r`Máy A làm 60% sản phẩm với tỉ lệ phế phẩm 3%, máy B làm 40% với tỉ lệ phế phẩm 5%. Lấy ngẫu nhiên một sản phẩm thì được phế phẩm. Tính xác suất nó do máy B làm (làm tròn đến hàng phần trăm).`, ans: 0.53, sol: r`\(P = \dfrac{0{,}4 \cdot 0{,}05}{0{,}6 \cdot 0{,}03 + 0{,}4 \cdot 0{,}05} = \dfrac{0{,}02}{0{,}038} \approx 0{,}53\).` },
    { q: r`Tính khoảng cách từ \(A(1;\,2;\,3)\) đến mặt phẳng \(2x - y + 2z = 0\).`, ans: 2, sol: r`\(\dfrac{|2 - 2 + 6|}{3} = 2\).` },
    { q: r`Mặt cầu tâm \(I(1;\,2;\,-1)\) tiếp xúc với mặt phẳng \(x + 2y + 2z + 6 = 0\). Tính bán kính mặt cầu.`, ans: 3, sol: r`\(R = \dfrac{|1 + 4 - 2 + 6|}{3} = 3\).` },
    { q: r`Cho \(P(B) = 0{,}4\) và \(P(AB) = 0{,}2\). Tính \(P(A \mid B)\).`, ans: 0.5, sol: r`\(\dfrac{0{,}2}{0{,}4} = 0{,}5\).` },
  ],
};
