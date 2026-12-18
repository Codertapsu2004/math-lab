import type { ExamDef } from '../ui/Exam';
const r = String.raw;

/** Đề giữa học kì I lớp 12: chương I và II. Đáp án đã tính lại từng câu. */
export const E12_GK1: ExamDef = {
  id: '12-gk1', g: 12, t: 'Đề giữa học kì I', sub: 'Chương I và II: ứng dụng đạo hàm để khảo sát hàm số, vectơ và hệ trục tọa độ trong không gian', min: 90,
  p1: [
    { q: r`Hàm số \(y = -x^3 + 3x\) đồng biến trên khoảng`, opts: [r`(-1;\,1)`, r`(1;\,+\infty)`, r`(-\infty;\,-1)`, r`\mathbb{R}`], ans: 0, sol: r`\(y' = -3x^2 + 3 > 0 \Leftrightarrow -1 < x < 1\).` },
    { q: r`Số điểm cực trị của hàm số \(y = x^4 - 2x^2\) là`, opts: ['3', '1', '2', '0'], ans: 0, sol: r`\(y' = 4x^3 - 4x\) có ba nghiệm đơn \(0, \pm1\).` },
    { q: r`Giá trị cực đại của hàm số \(y = x^3 - 3x + 2\) là`, opts: ['4', '0', '2', '-1'], ans: 0, sol: r`Cực đại tại \(x = -1\): \(y = -1 + 3 + 2 = 4\).` },
    { q: r`Giá trị nhỏ nhất của \(y = x + \tfrac{4}{x}\) trên \((0;\,+\infty)\) là`, opts: ['4', '2', '5', '0'], ans: 0, sol: r`\(y' = 1 - \tfrac{4}{x^2} = 0 \Rightarrow x = 2\), \(y(2) = 4\).` },
    { q: r`Đồ thị hàm số \(y = \dfrac{3x - 1}{x + 2}\) có tiệm cận ngang`, opts: [r`y = 3`, r`y = -2`, r`x = -2`, r`y = -\tfrac12`], ans: 0, sol: r`Tỉ số hệ số của \(x\).` },
    { q: r`Đồ thị hàm số \(y = x + 1 + \dfrac{1}{x - 1}\) có tiệm cận xiên`, opts: [r`y = x + 1`, r`y = x`, r`y = x - 1`, r`y = 1`], ans: 0, sol: r`\(\dfrac{1}{x - 1} \to 0\) khi \(x \to \pm\infty\).` },
    { q: r`Đồ thị hàm số \(y = x^3 - 3x^2 + 2\) cắt trục tung tại điểm có tung độ`, opts: ['2', '0', '-2', '1'], ans: 0, sol: r`\(y(0) = 2\).` },
    { q: r`Trong không gian \(Oxyz\), tọa độ của \(\vec u = 2\vec i - \vec k\) là`, opts: [r`(2;\,0;\,-1)`, r`(2;\,-1;\,0)`, r`(2;\,0;\,1)`, r`(0;\,2;\,-1)`], ans: 0, sol: r`Hệ số theo \(\vec i, \vec j, \vec k\).` },
    { q: r`Hình chiếu của \(M(2;\,-3;\,5)\) lên mặt phẳng \((Oxy)\) là`, opts: [r`(2;\,-3;\,0)`, r`(0;\,0;\,5)`, r`(2;\,0;\,5)`, r`(0;\,-3;\,5)`], ans: 0, sol: r`Giữ \(x, y\), cho \(z = 0\).` },
    { q: r`Cho \(\vec a = (1;\,2;\,-1)\), \(\vec b = (2;\,-1;\,3)\). Tích vô hướng \(\vec a\cdot\vec b\) bằng`, opts: ['-3', '3', '0', '-1'], ans: 0, sol: r`\(2 - 2 - 3\).` },
    { q: r`Cho \(A(1;\,0;\,0)\), \(B(0;\,1;\,0)\), \(C(0;\,0;\,1)\). Trọng tâm tam giác \(ABC\) là`, opts: [r`\left(\tfrac13;\,\tfrac13;\,\tfrac13\right)`, r`(1;\,1;\,1)`, r`\left(\tfrac12;\,\tfrac12;\,\tfrac12\right)`, r`(0;\,0;\,0)`], ans: 0, sol: r`Trung bình cộng tọa độ ba đỉnh.` },
    { q: r`Tích có hướng của \(\vec i = (1;0;0)\) và \(\vec j = (0;1;0)\) là`, opts: [r`(0;\,0;\,1)`, r`(0;\,0;\,-1)`, r`(1;\,1;\,0)`, r`(0;\,0;\,0)`], ans: 0, sol: r`\([\vec i, \vec j] = \vec k\).` },
  ],
  p2: [
    { q: r`Cho hàm số \(y = \dfrac{x + 1}{x - 2}\).`, it: [[r`Đồ thị có tiệm cận đứng \(x = 2\).`, true], [r`Hàm số nghịch biến trên từng khoảng xác định.`, true], [r`Đồ thị cắt trục hoành tại \((-1;\,0)\).`, true], [r`Tâm đối xứng của đồ thị là \((2;\,-1)\).`, false]], sol: r`\(y' = \dfrac{-3}{(x - 2)^2} < 0\). Tâm đối xứng là giao hai tiệm cận \((2;\,1)\).` },
    { q: r`Cho hàm số \(f(x) = x^3 - 6x^2 + 9x\).`, it: [[r`\(f'(x) = 3x^2 - 12x + 9\).`, true], [r`Hàm số đạt cực đại tại \(x = 1\).`, true], [r`Giá trị cực tiểu bằng 0.`, true], [r`Giá trị lớn nhất trên \([0;\,4]\) bằng 4 và đạt tại duy nhất một điểm.`, false]], sol: r`\(f(1) = 4\), \(f(3) = 0\), \(f(4) = 4\): giá trị lớn nhất 4 đạt tại hai điểm \(x = 1\) và \(x = 4\).` },
    { q: r`Trong không gian \(Oxyz\), cho \(A(1;\,2;\,0)\), \(B(3;\,0;\,2)\), \(C(1;\,0;\,1)\).`, it: [[r`\(\overrightarrow{AB} = (2;\,-2;\,2)\).`, true], [r`\(\overrightarrow{AC} = (0;\,-2;\,1)\).`, true], [r`\([\overrightarrow{AB}, \overrightarrow{AC}] = (2;\,-2;\,-4)\).`, true], [r`Diện tích tam giác \(ABC\) bằng \(2\sqrt6\).`, false]], sol: r`\([\overrightarrow{AB}, \overrightarrow{AC}] = (-2 + 4;\ 0 - 2;\ -4 - 0)\), độ dài \(\sqrt{24}\), diện tích \(\sqrt6\).` },
    { q: r`Một chiếc máy bay đi từ \(A(0;\,0;\,1)\) theo hướng \(\vec u = (2;\,1;\,2)\), mỗi phút dịch chuyển đúng \(\vec u\) (đơn vị km).`, it: [[r`Sau 1 phút, máy bay ở \((2;\,1;\,3)\).`, true], [r`Mỗi phút máy bay bay được 3 km.`, true], [r`Sau 2 phút, máy bay ở độ cao 5 km.`, true], [r`Sau 3 phút, máy bay cách \(A\) 6 km.`, false]], sol: r`Sau \(t\) phút cách \(A\) là \(3t\) km, sau 3 phút là 9 km.` },
  ],
  p3: [
    { q: r`Một chất điểm chuyển động theo \(s(t) = -t^3 + 6t^2\) (mét, giây). Vận tốc lớn nhất của chất điểm là bao nhiêu m/s?`, ans: 12, sol: r`\(v = -3t^2 + 12t\), lớn nhất tại \(t = 2\): \(v = 12\).` },
    { q: r`Tìm giá trị lớn nhất của \(y = x^3 - 3x^2 + 5\) trên \([-1;\,2]\).`, ans: 5, sol: r`\(y(-1) = 1\), \(y(0) = 5\), \(y(2) = 1\).` },
    { q: r`Một hộp chữ nhật không nắp có đáy vuông, thể tích 32 dm³. Diện tích vật liệu nhỏ nhất là bao nhiêu dm²?`, ans: 48, sol: r`\(S = x^2 + \tfrac{128}{x}\), \(S' = 0 \Rightarrow x = 4\), \(S = 16 + 32\).` },
    { q: r`Có bao nhiêu số nguyên \(m\) để hàm số \(y = x^3 - 3x^2 + mx\) đồng biến trên \(\mathbb{R}\) với \(m \in [-10;\,10]\)?`, ans: 8, sol: r`\(y' = 3x^2 - 6x + m \ge 0\) với mọi \(x\) khi \(\Delta' = 9 - 3m \le 0\), tức \(m \ge 3\): các số 3 đến 10.` },
    { q: r`Cho \(\vec a = (1;\,2;\,2)\), \(\vec b = (2;\,-2;\,1)\). Tính góc giữa hai vectơ (độ).`, ans: 90, sol: r`\(2 - 4 + 2 = 0\).` },
    { q: r`Cho \(A(1;\,1;\,1)\), \(B(2;\,3;\,3)\). Tính độ dài \(AB\).`, ans: 3, sol: r`\(\sqrt{1 + 4 + 4}\).` },
  ],
};

/** Đề giữa học kì II lớp 12: chương IV và V. */
export const E12_GK2: ExamDef = {
  id: '12-gk2', g: 12, t: 'Đề giữa học kì II', sub: 'Chương IV và V: nguyên hàm và tích phân, phương trình mặt phẳng, đường thẳng, mặt cầu', min: 90,
  p1: [
    { q: r`Họ nguyên hàm của \(f(x) = 3x^2 + 1\) là`, opts: [r`x^3 + x + C`, r`6x + C`, r`x^3 + C`, r`3x^3 + x + C`], ans: 0, sol: r`\((x^3 + x)' = 3x^2 + 1\).` },
    { q: r`Họ nguyên hàm của \(f(x) = \cos x\) là`, opts: [r`\sin x + C`, r`-\sin x + C`, r`\cos x + C`, r`-\cos x + C`], ans: 0, sol: r`\((\sin x)' = \cos x\).` },
    { q: r`Tích phân \(\displaystyle\int_1^3 2\,dx\) bằng`, opts: ['4', '6', '2', '3'], ans: 0, sol: r`\(2(3 - 1)\).` },
    { q: r`Biết \(\displaystyle\int_0^2 f(x)\,dx = 3\), \(\displaystyle\int_2^5 f(x)\,dx = 4\). Khi đó \(\displaystyle\int_0^5 f(x)\,dx\) bằng`, opts: ['7', '1', '12', '-1'], ans: 0, sol: r`Cộng hai khoảng liền nhau.` },
    { q: r`Diện tích hình phẳng giới hạn bởi \(y = x^2\), \(y = 0\), \(x = 0\), \(x = 3\) là`, opts: ['9', '27', '3', '6'], ans: 0, sol: r`\(\int_0^3 x^2\,dx = 9\).` },
    { q: r`Thể tích khối tròn xoay khi quay hình phẳng \(y = \sqrt x\), \(y = 0\), \(x = 0\), \(x = 2\) quanh \(Ox\) là`, opts: [r`2\pi`, r`4\pi`, r`\pi`, '2'], ans: 0, sol: r`\(\pi\int_0^2 x\,dx = 2\pi\).` },
    { q: r`Một vectơ pháp tuyến của mặt phẳng \(2x - y + 3z - 1 = 0\) là`, opts: [r`(2;\,-1;\,3)`, r`(2;\,1;\,3)`, r`(-1;\,3;\,-1)`, r`(2;\,-1;\,-1)`], ans: 0, sol: r`Hệ số của \(x, y, z\).` },
    { q: r`Mặt phẳng qua \(O\) có vectơ pháp tuyến \((1;\,2;\,3)\) có phương trình`, opts: [r`x + 2y + 3z = 0`, r`x + 2y + 3z + 1 = 0`, r`x + y + z = 6`, r`3x + 2y + z = 0`], ans: 0, sol: r`\(1(x - 0) + 2(y - 0) + 3(z - 0) = 0\).` },
    { q: r`Khoảng cách từ \(M(1;\,2;\,3)\) đến mặt phẳng \(z = 0\) là`, opts: ['3', '1', '2', r`\sqrt{14}`], ans: 0, sol: r`Bằng \(|z_M|\).` },
    { q: r`Đường thẳng \(\dfrac{x - 1}{2} = \dfrac{y}{-1} = \dfrac{z + 2}{3}\) đi qua điểm`, opts: [r`(1;\,0;\,-2)`, r`(2;\,-1;\,3)`, r`(-1;\,0;\,2)`, r`(1;\,0;\,2)`], ans: 0, sol: r`Các tử số bằng 0.` },
    { q: r`Mặt cầu \(x^2 + y^2 + z^2 - 2x + 4z = 0\) có tâm`, opts: [r`(1;\,0;\,-2)`, r`(-1;\,0;\,2)`, r`(2;\,0;\,-4)`, r`(1;\,0;\,2)`], ans: 0, sol: r`\(-2a = -2\), \(-2c = 4\).` },
    { q: r`Góc giữa hai mặt phẳng \(x = 0\) và \(x + y = 0\) là`, opts: [r`45^\circ`, r`90^\circ`, r`60^\circ`, r`30^\circ`], ans: 0, sol: r`\(\cos = \tfrac{1}{\sqrt2}\).` },
  ],
  p2: [
    { q: r`Cho \(F(x)\) là một nguyên hàm của \(f(x) = 2x + 1\) và \(F(0) = 2\).`, it: [[r`\(F(x) = x^2 + x + 2\).`, true], [r`\(F(1) = 4\).`, true], [r`\(\displaystyle\int_0^1 f(x)\,dx = 2\).`, true], [r`\(F(2) = 6\).`, false]], sol: r`\(F(2) = 4 + 2 + 2 = 8\).` },
    { q: r`Một ô tô đang chạy 20 m/s thì phanh, vận tốc \(v(t) = 20 - 5t\) (m/s).`, it: [[r`Ô tô dừng sau 4 giây.`, true], [r`Quãng đường từ lúc phanh đến lúc dừng là \(\displaystyle\int_0^4 (20 - 5t)\,dt\).`, true], [r`Quãng đường đó bằng 40 m.`, true], [r`Trong 2 giây đầu ô tô đi được 20 m.`, false]], sol: r`\(\int_0^2 (20 - 5t)\,dt = 40 - 10 = 30\) m.` },
    { q: r`Cho mặt phẳng \((P): x + 2y - 2z + 3 = 0\) và điểm \(A(1;\,1;\,0)\).`, it: [[r`\(A\) không thuộc \((P)\).`, true], [r`Khoảng cách từ \(A\) đến \((P)\) bằng 2.`, true], [r`Mặt phẳng qua \(A\) song song \((P)\) là \(x + 2y - 2z - 3 = 0\).`, true], [r`Đường thẳng qua \(A\) vuông góc \((P)\) có chỉ phương \((1;\,2;\,2)\).`, false]], sol: r`\(d = \tfrac{|1 + 2 + 3|}{3} = 2\). Chỉ phương phải là \((1;\,2;\,-2)\).` },
    { q: r`Cho mặt cầu \((S): (x - 1)^2 + (y + 1)^2 + z^2 = 9\) và mặt phẳng \((Q): z = 2\).`, it: [[r`Tâm của \((S)\) là \((1;\,-1;\,0)\).`, true], [r`Khoảng cách từ tâm đến \((Q)\) bằng 2.`, true], [r`\((Q)\) cắt \((S)\) theo đường tròn bán kính \(\sqrt5\).`, true], [r`\((Q)\) tiếp xúc với \((S)\).`, false]], sol: r`\(2 < 3\) nên cắt, \(r = \sqrt{9 - 4}\).` },
  ],
  p3: [
    { q: r`Tính \(\displaystyle\int_0^2 (3x^2 - 2x)\,dx\).`, ans: 4, sol: r`\(x^3 - x^2 \Big|_0^2 = 8 - 4\).` },
    { q: r`Tính diện tích hình phẳng giới hạn bởi \(y = x^2\) và \(y = 2x\).`, ans: 1.33, sol: r`\(\int_0^2 (2x - x^2)\,dx = \tfrac43 \approx 1{,}33\).` },
    { q: r`Một vật chuyển động với vận tốc \(v(t) = 3t^2\) (m/s). Quãng đường đi được từ giây 1 đến giây 3 là bao nhiêu mét?`, ans: 26, sol: r`\(t^3 \Big|_1^3 = 27 - 1\).` },
    { q: r`Mặt phẳng \(\dfrac{x}{2} + \dfrac{y}{3} + \dfrac{z}{6} = 1\) cắt ba trục tại \(A, B, C\). Tính thể tích tứ diện \(OABC\).`, ans: 6, sol: r`\(\tfrac16 \cdot 2 \cdot 3 \cdot 6\).` },
    { q: r`Tìm \(m\) để đường thẳng \(x = 1 + t,\ y = 2t,\ z = 3 + mt\) song song với mặt phẳng \(x + y + z = 0\).`, ans: -3, sol: r`\(\vec u\cdot\vec n = 1 + 2 + m = 0\); điểm \((1;0;3)\) không thuộc mặt phẳng.` },
    { q: r`Mặt cầu tâm \(I(2;\,1;\,-2)\) tiếp xúc với mặt phẳng \((Oxy)\). Tính bán kính.`, ans: 2, sol: r`\(R = |z_I|\).` },
  ],
};
