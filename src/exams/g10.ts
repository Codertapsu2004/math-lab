import type { ExamDef } from '../ui/Exam';
const r = String.raw;

/** Đề cuối học kì I lớp 10: chương I đến V. Đáp án đã tính lại từng câu. */
export const E10_HK1: ExamDef = {
  id: '10-hk1', g: 10, t: 'Đề cuối học kì I', sub: 'Chương I đến V: mệnh đề, tập hợp, bất phương trình hai ẩn, hệ thức lượng, vectơ, thống kê', min: 90,
  p1: [
    { q: r`Mệnh đề phủ định của mệnh đề \(\forall x \in \mathbb{R},\ x^2 + 1 > 0\) là`, opts: [r`\exists x \in \mathbb{R},\ x^2 + 1 \le 0`, r`\forall x \in \mathbb{R},\ x^2 + 1 \le 0`, r`\exists x \in \mathbb{R},\ x^2 + 1 > 0`, r`\forall x \in \mathbb{R},\ x^2 + 1 < 0`], ans: 0, sol: r`Phủ định của "với mọi" là "tồn tại", phủ định của \(>\) là \(\le\).` },
    { q: r`Cho \(A = [-1;\,3)\), \(B = (1;\,5]\). Tập \(A \cap B\) là`, opts: [r`(1;\,3)`, r`[-1;\,5]`, r`(1;\,3]`, r`[-1;\,1]`], ans: 0, sol: r`Phần chung của hai khoảng là \((1;\,3)\).` },
    { q: r`Cho \(A = (-\infty;\,2]\), \(B = (0;\,+\infty)\). Tập \(A \setminus B\) là`, opts: [r`(-\infty;\,0]`, r`(-\infty;\,0)`, r`(0;\,2]`, r`(2;\,+\infty)`], ans: 0, sol: r`Lấy các phần tử của \(A\) không thuộc \(B\): \(x \le 0\).` },
    { q: r`Cặp số nào là một nghiệm của bất phương trình \(2x - 3y + 1 > 0\)?`, opts: [r`(1;\,0)`, r`(0;\,1)`, r`(1;\,1)`, r`(-1;\,0)`], ans: 0, sol: r`Thay \((1;\,0)\): \(2 + 1 = 3 > 0\). Ba cặp còn lại cho \(-2\), \(0\), \(-1\).` },
    { q: r`Giá trị của \(\sin 150^\circ\) là`, opts: [r`\dfrac{1}{2}`, r`-\dfrac{1}{2}`, r`\dfrac{\sqrt{3}}{2}`, r`-\dfrac{\sqrt{3}}{2}`], ans: 0, sol: r`\(\sin 150^\circ = \sin 30^\circ = \dfrac{1}{2}\).` },
    { q: r`Tam giác \(ABC\) có \(b = 3\), \(c = 5\), \(\widehat{A} = 120^\circ\). Độ dài cạnh \(a\) là`, opts: ['7', r`\sqrt{19}`, '49', '8'], ans: 0, sol: r`\(a^2 = 9 + 25 - 2 \cdot 3 \cdot 5 \cos 120^\circ = 34 + 15 = 49\), nên \(a = 7\).` },
    { q: r`Tam giác \(ABC\) có \(a = 6\), \(\widehat{A} = 30^\circ\). Bán kính đường tròn ngoại tiếp tam giác là`, opts: ['6', '3', '12', r`3\sqrt{3}`], ans: 0, sol: r`\(R = \dfrac{a}{2\sin A} = \dfrac{6}{2 \cdot \frac{1}{2}} = 6\).` },
    { q: r`Tam giác \(ABC\) có \(b = 4\), \(c = 5\), \(\widehat{A} = 30^\circ\). Diện tích tam giác là`, opts: ['5', '10', r`5\sqrt{3}`, '20'], ans: 0, sol: r`\(S = \dfrac{1}{2} bc \sin A = \dfrac{1}{2} \cdot 4 \cdot 5 \cdot \dfrac{1}{2} = 5\).` },
    { q: r`Cho hình bình hành \(ABCD\). Khẳng định nào đúng?`, opts: [r`\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC}`, r`\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{BD}`, r`\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{CA}`, r`\overrightarrow{AB} - \overrightarrow{AD} = \overrightarrow{AC}`], ans: 0, sol: r`Quy tắc hình bình hành.` },
    { q: r`Cho \(\vec a = (1;\,2)\), \(\vec b = (3;\,-1)\). Tọa độ của \(2\vec a - \vec b\) là`, opts: [r`(-1;\,5)`, r`(5;\,3)`, r`(-1;\,3)`, r`(1;\,5)`], ans: 0, sol: r`\(2\vec a - \vec b = (2 - 3;\,4 + 1) = (-1;\,5)\).` },
    { q: r`Cho \(\vec a = (2;\,1)\), \(\vec b = (1;\,-3)\). Tích vô hướng \(\vec a \cdot \vec b\) bằng`, opts: ['-1', '5', '1', '-5'], ans: 0, sol: r`\(2 \cdot 1 + 1 \cdot (-3) = -1\).` },
    { q: r`Trung vị của mẫu số liệu \(2;\ 3;\ 3;\ 5;\ 7\) là`, opts: ['3', '4', '5', r`3{,}5`], ans: 0, sol: r`Mẫu đã sắp xếp, có 5 giá trị nên trung vị là giá trị thứ ba, bằng 3.` },
  ],
  p2: [
    { q: r`Cho tam giác \(ABC\) có \(AB = 3\), \(AC = 4\), \(BC = 5\).`, it: [[r`Tam giác \(ABC\) vuông tại \(A\).`, true], [r`\(\cos B = \dfrac{3}{5}\).`, true], [r`Diện tích tam giác bằng 12.`, false], [r`Bán kính đường tròn ngoại tiếp tam giác bằng \(2{,}5\).`, true]], sol: r`\(3^2 + 4^2 = 5^2\) nên vuông tại \(A\). \(\cos B = \dfrac{AB}{BC} = \dfrac{3}{5}\). \(S = \dfrac{1}{2} \cdot 3 \cdot 4 = 6\). \(R = \dfrac{BC}{2} = 2{,}5\).` },
    { q: r`Trong mặt phẳng \(Oxy\), cho \(A(1;\,2)\), \(B(3;\,-2)\), \(C(-1;\,0)\).`, it: [[r`\(\overrightarrow{AB} = (2;\,-4)\).`, true], [r`Trung điểm của \(BC\) là \(M(1;\,-1)\).`, true], [r`Trọng tâm tam giác \(ABC\) là \(G(1;\,1)\).`, false], [r`\(\overrightarrow{AB} \cdot \overrightarrow{AC} = -4\).`, false]], sol: r`\(G\left(\dfrac{1 + 3 - 1}{3};\,\dfrac{2 - 2 + 0}{3}\right) = (1;\,0)\). \(\overrightarrow{AC} = (-2;\,-2)\), nên \(\overrightarrow{AB} \cdot \overrightarrow{AC} = -4 + 8 = 4\).` },
    { q: r`Cho hệ bất phương trình \(x + y \le 4,\ x \ge 0,\ y \ge 0\) và biểu thức \(F = 2x + 3y\).`, it: [[r`Điểm \((1;\,2)\) thuộc miền nghiệm của hệ.`, true], [r`Điểm \((3;\,2)\) thuộc miền nghiệm của hệ.`, false], [r`Miền nghiệm là tam giác có các đỉnh \(O(0;\,0)\), \((4;\,0)\), \((0;\,4)\).`, true], [r`Giá trị lớn nhất của \(F\) trên miền nghiệm bằng 8.`, false]], sol: r`\(3 + 2 = 5 > 4\) nên \((3;\,2)\) không thuộc miền nghiệm. Tại ba đỉnh \(F\) lần lượt bằng \(0;\ 8;\ 12\), nên giá trị lớn nhất là 12.` },
    { q: r`Điểm kiểm tra của 6 học sinh là \(5;\ 6;\ 7;\ 7;\ 8;\ 9\).`, it: [[r`Số trung bình bằng 7.`, true], [r`Mốt của mẫu số liệu bằng 7.`, true], [r`Khoảng biến thiên bằng 4.`, true], [r`Phương sai bằng 2.`, false]], sol: r`Trung bình \(\dfrac{42}{6} = 7\). Phương sai \(\dfrac{4 + 1 + 0 + 0 + 1 + 4}{6} = \dfrac{5}{3}\).` },
  ],
  p3: [
    { q: r`Lớp 10A có 40 học sinh, trong đó 25 em thích Toán, 20 em thích Văn và 8 em không thích môn nào trong hai môn. Có bao nhiêu em thích cả hai môn?`, ans: 13, sol: r`Số em thích ít nhất một môn là \(40 - 8 = 32\). Số em thích cả hai là \(25 + 20 - 32 = 13\).` },
    { q: r`Tam giác \(ABC\) có \(b = 8\), \(c = 5\), \(\widehat{A} = 60^\circ\). Tính độ dài cạnh \(a\).`, ans: 7, sol: r`\(a^2 = 64 + 25 - 2 \cdot 8 \cdot 5 \cdot \dfrac{1}{2} = 49\).` },
    { q: r`Hai lực vuông góc với nhau, có độ lớn 30 N và 40 N, cùng tác động vào một vật. Độ lớn của hợp lực là bao nhiêu newton?`, ans: 50, sol: r`\(\sqrt{30^2 + 40^2} = 50\).` },
    { q: r`Cho \(\vec a = (m;\,2)\), \(\vec b = (3;\,-6)\). Tìm \(m\) để \(\vec a \perp \vec b\).`, ans: 4, sol: r`\(3m - 12 = 0 \Leftrightarrow m = 4\).` },
    { q: r`Một xưởng làm \(x\) chiếc bánh loại A và \(y\) chiếc loại B mỗi giờ, với \(x + y \le 5\), \(x \le 3\), \(x, y \ge 0\). Lãi mỗi chiếc loại A là 3 nghìn đồng, loại B là 2 nghìn đồng. Lãi lớn nhất mỗi giờ là bao nhiêu nghìn đồng?`, ans: 13, sol: r`Miền nghiệm có đỉnh \((0;0), (3;0), (3;2), (0;5)\). \(F = 3x + 2y\) lần lượt bằng \(0;\ 9;\ 13;\ 10\).` },
    { q: r`Tính độ lệch chuẩn của mẫu số liệu \(2;\ 4;\ 6;\ 8\) (làm tròn đến hàng phần trăm).`, ans: 2.24, sol: r`Trung bình 5, phương sai \(\dfrac{9 + 1 + 1 + 9}{4} = 5\), độ lệch chuẩn \(\sqrt{5} \approx 2{,}24\).` },
  ],
};

/** Đề cuối học kì II lớp 10: chương VI đến IX. */
export const E10_HK2: ExamDef = {
  id: '10-hk2', g: 10, t: 'Đề cuối học kì II', sub: 'Chương VI đến IX: hàm số, tọa độ phẳng, tổ hợp, xác suất', min: 90,
  p1: [
    { q: r`Tập xác định của hàm số \(y = \sqrt{x - 2}\) là`, opts: [r`[2;\,+\infty)`, r`(2;\,+\infty)`, r`(-\infty;\,2]`, r`\mathbb{R}`], ans: 0, sol: r`Cần \(x - 2 \ge 0\).` },
    { q: r`Đỉnh của parabol \(y = x^2 - 4x + 3\) là`, opts: [r`(2;\,-1)`, r`(-2;\,15)`, r`(2;\,1)`, r`(4;\,3)`], ans: 0, sol: r`\(x = -\dfrac{b}{2a} = 2\), \(y = 4 - 8 + 3 = -1\).` },
    { q: r`Hàm số \(y = -x^2 + 2x + 3\) đồng biến trên khoảng`, opts: [r`(-\infty;\,1)`, r`(1;\,+\infty)`, r`(-1;\,3)`, r`(-\infty;\,4)`], ans: 0, sol: r`\(a < 0\), đỉnh có hoành độ 1: hàm số đồng biến bên trái đỉnh.` },
    { q: r`Tập nghiệm của bất phương trình \(x^2 - 5x + 4 < 0\) là`, opts: [r`(1;\,4)`, r`[1;\,4]`, r`(-\infty;\,1) \cup (4;\,+\infty)`, r`(-4;\,-1)`], ans: 0, sol: r`Hai nghiệm 1 và 4, \(a > 0\): âm trong khoảng hai nghiệm.` },
    { q: r`Đường thẳng đi qua \(A(1;\,2)\) và có vectơ pháp tuyến \(\vec n = (2;\,-1)\) có phương trình`, opts: [r`2x - y = 0`, r`x + 2y - 5 = 0`, r`2x - y - 4 = 0`, r`x - 2y + 3 = 0`], ans: 0, sol: r`\(2(x - 1) - (y - 2) = 0 \Leftrightarrow 2x - y = 0\).` },
    { q: r`Khoảng cách từ \(M(1;\,1)\) đến đường thẳng \(3x + 4y + 3 = 0\) là`, opts: ['2', '10', r`\dfrac{2}{5}`, '1'], ans: 0, sol: r`\(\dfrac{|3 + 4 + 3|}{\sqrt{9 + 16}} = \dfrac{10}{5} = 2\).` },
    { q: r`Đường tròn \((x - 1)^2 + (y + 2)^2 = 9\) có tâm và bán kính là`, opts: [r`I(1;\,-2),\ R = 3`, r`I(-1;\,2),\ R = 3`, r`I(1;\,-2),\ R = 9`, r`I(-1;\,2),\ R = 9`], ans: 0, sol: r`Đọc trực tiếp từ phương trình chính tắc.` },
    { q: r`Tiêu cự của elip \(\dfrac{x^2}{25} + \dfrac{y^2}{9} = 1\) là`, opts: ['8', '4', '10', '6'], ans: 0, sol: r`\(c^2 = 25 - 9 = 16\), \(c = 4\), tiêu cự \(2c = 8\).` },
    { q: r`Có bao nhiêu cách chọn từ 5 bạn ra một lớp trưởng và một lớp phó?`, opts: ['20', '10', '25', '9'], ans: 0, sol: r`Chỉnh hợp \(A_5^2 = 5 \cdot 4 = 20\).` },
    { q: r`Có bao nhiêu cách chọn 2 bạn trong 6 bạn để đi trực nhật?`, opts: ['15', '30', '12', '36'], ans: 0, sol: r`Tổ hợp \(C_6^2 = 15\).` },
    { q: r`Hệ số của \(x^2\) trong khai triển \((x + 2)^4\) là`, opts: ['24', '6', '32', '16'], ans: 0, sol: r`\(C_4^2 \cdot 2^2 = 6 \cdot 4 = 24\).` },
    { q: r`Gieo một con xúc xắc cân đối. Xác suất xuất hiện mặt có số chấm chẵn là`, opts: [r`\dfrac{1}{2}`, r`\dfrac{1}{3}`, r`\dfrac{1}{6}`, r`\dfrac{2}{3}`], ans: 0, sol: r`Có 3 mặt chẵn trong 6 mặt.` },
  ],
  p2: [
    { q: r`Cho tam thức \(f(x) = x^2 - 2x - 3\).`, it: [[r`\(f(x) < 0 \Leftrightarrow -1 < x < 3\).`, true], [r`Đồ thị của \(f\) có trục đối xứng \(x = 1\).`, true], [r`Giá trị nhỏ nhất của \(f(x)\) bằng \(-3\).`, false], [r`\(f(x) \ge 0\) với mọi \(x \in [3;\,+\infty)\).`, true]], sol: r`Giá trị nhỏ nhất là \(f(1) = -4\).` },
    { q: r`Trong mặt phẳng \(Oxy\), cho \(A(1;\,1)\), \(B(4;\,5)\).`, it: [[r`\(AB = 5\).`, true], [r`Đường thẳng \(AB\) có phương trình \(4x - 3y - 1 = 0\).`, true], [r`Đường tròn đường kính \(AB\) có tâm \((2{,}5;\,3)\).`, true], [r`Đường tròn đường kính \(AB\) có bán kính bằng 5.`, false]], sol: r`\(AB = \sqrt{9 + 16} = 5\). Thay \(A\), \(B\) vào \(4x - 3y - 1\) đều được 0. Bán kính bằng \(\dfrac{AB}{2} = 2{,}5\).` },
    { q: r`Một hộp có 4 bi đỏ và 6 bi xanh. Lấy ngẫu nhiên 2 bi.`, it: [[r`Số phần tử của không gian mẫu là 45.`, true], [r`Số cách lấy được 2 bi đỏ là 6.`, true], [r`Xác suất lấy được 2 bi xanh là \(\dfrac{1}{3}\).`, true], [r`Xác suất lấy được ít nhất một bi đỏ là \(\dfrac{1}{2}\).`, false]], sol: r`\(C_{10}^2 = 45\), \(C_4^2 = 6\), \(C_6^2 = 15\). Xác suất có ít nhất một bi đỏ là \(1 - \dfrac{15}{45} = \dfrac{2}{3}\).` },
    { q: r`Cho phương trình \(\sqrt{x^2 - 3x + 3} = \sqrt{2x - 1}\).`, it: [[r`Bình phương hai vế ta được \(x^2 - 5x + 4 = 0\).`, true], [r`\(x = 1\) là một nghiệm của phương trình.`, true], [r`Phương trình có đúng một nghiệm.`, false], [r`Tổng các nghiệm của phương trình bằng 5.`, true]], sol: r`Nghiệm 1 và 4; \(2x - 1\) lần lượt bằng 1 và 7, đều không âm nên cả hai nghiệm đều nhận.` },
  ],
  p3: [
    { q: r`Từ các chữ số \(1, 2, 3, 4, 5\) lập được bao nhiêu số tự nhiên có ba chữ số khác nhau?`, ans: 60, sol: r`\(A_5^3 = 5 \cdot 4 \cdot 3 = 60\).` },
    { q: r`Tính khoảng cách giữa hai đường thẳng song song \(3x - 4y + 1 = 0\) và \(3x - 4y - 9 = 0\).`, ans: 2, sol: r`\(\dfrac{|1 - (-9)|}{5} = 2\).` },
    { q: r`Độ cao (mét) của quả bóng sau \(t\) giây là \(h(t) = -5t^2 + 20t + 1\). Độ cao lớn nhất của quả bóng là bao nhiêu mét?`, ans: 21, sol: r`Đỉnh tại \(t = 2\): \(h(2) = -20 + 40 + 1 = 21\).` },
    { q: r`Bất phương trình \(x^2 - 6x + 5 \le 0\) có bao nhiêu nghiệm nguyên?`, ans: 5, sol: r`\(1 \le x \le 5\): các số 1, 2, 3, 4, 5.` },
    { q: r`Gieo hai con xúc xắc cân đối. Tính xác suất để tổng số chấm bằng 7 (làm tròn đến hàng phần trăm).`, ans: 0.17, sol: r`Có 6 kết quả thuận lợi trong 36 kết quả: \(\dfrac{1}{6} \approx 0{,}17\).` },
    { q: r`Tìm hệ số của \(x^3\) trong khai triển \((2x - 1)^5\).`, ans: 80, sol: r`\(C_5^3 \cdot 2^3 \cdot (-1)^2 = 10 \cdot 8 = 80\).` },
  ],
};
