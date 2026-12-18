import type { ExamDef } from '../ui/Exam';
const r = String.raw;

/** Đề giữa học kì I lớp 10: chương I đến III. Đáp án đã tính lại từng câu. */
export const E10_GK1: ExamDef = {
  id: '10-gk1', g: 10, t: 'Đề giữa học kì I', sub: 'Chương I đến III: mệnh đề và tập hợp, bất phương trình bậc nhất hai ẩn, hệ thức lượng trong tam giác', min: 90,
  p1: [
    { q: r`Câu nào sau đây là mệnh đề?`, opts: [r`\text{Số 7 là số nguyên tố.}`, r`\text{Hôm nay trời đẹp quá!}`, r`\text{Bạn học lớp mấy?}`, r`x + 1 > 3`], ans: 0, sol: r`Mệnh đề là câu khẳng định có tính đúng hoặc sai xác định.` },
    { q: r`Mệnh đề đảo của "Nếu tam giác \(ABC\) đều thì \(AB = AC\)" là`, opts: [r`\text{Nếu } AB = AC \text{ thì } ABC \text{ đều}`, r`\text{Nếu } ABC \text{ không đều thì } AB \ne AC`, r`\text{Nếu } AB \ne AC \text{ thì } ABC \text{ không đều}`, r`ABC \text{ đều khi và chỉ khi } AB = AC`], ans: 0, sol: r`Mệnh đề đảo của \(P \Rightarrow Q\) là \(Q \Rightarrow P\).` },
    { q: r`Cho \(A = \{1;\,2;\,3;\,4\}\), \(B = \{3;\,4;\,5\}\). Tập \(A \cup B\) có bao nhiêu phần tử?`, opts: ['5', '7', '2', '4'], ans: 0, sol: r`\(A \cup B = \{1;\,2;\,3;\,4;\,5\}\).` },
    { q: r`Cho \(A = [1;\,5)\), \(B = [3;\,7]\). Tập \(A \cap B\) là`, opts: [r`[3;\,5)`, r`[1;\,7]`, r`[1;\,3)`, r`[5;\,7]`], ans: 0, sol: r`Phần chung của hai đoạn trên trục số.` },
    { q: r`Số tập con của tập \(\{a;\,b;\,c\}\) là`, opts: ['8', '6', '3', '9'], ans: 0, sol: r`Tập có \(n\) phần tử có \(2^n\) tập con: \(2^3 = 8\).` },
    { q: r`Bất phương trình nào là bất phương trình bậc nhất hai ẩn?`, opts: [r`2x - y > 1`, r`x^2 + y < 2`, r`xy \ge 3`, r`x + \tfrac{1}{y} < 0`], ans: 0, sol: r`Dạng \(ax + by > c\) với \(a, b\) không đồng thời bằng 0.` },
    { q: r`Điểm nào thuộc miền nghiệm của bất phương trình \(x + 2y \le 4\)?`, opts: [r`(0;\,0)`, r`(2;\,2)`, r`(4;\,1)`, r`(0;\,3)`], ans: 0, sol: r`\(0 + 0 = 0 \le 4\). Các điểm còn lại cho 6, 6, 6.` },
    { q: r`Giá trị lớn nhất của \(F = x + y\) trên miền \(x \ge 0,\ y \ge 0,\ x + 2y \le 4,\ 2x + y \le 5\) là`, opts: ['3', '4', r`\tfrac52`, '2'], ans: 0, sol: r`Các đỉnh \((0;0), (2{,}5;0), (2;1), (0;2)\). \(F\) lớn nhất tại \((2;1)\): \(F = 3\).` },
    { q: r`Giá trị của \(\cos 120^\circ\) là`, opts: [r`-\tfrac12`, r`\tfrac12`, r`\tfrac{\sqrt3}{2}`, r`-\tfrac{\sqrt3}{2}`], ans: 0, sol: r`\(\cos 120^\circ = -\cos 60^\circ\).` },
    { q: r`Tam giác \(ABC\) có \(b = 3\), \(c = 4\), \(\hat A = 60^\circ\). Khi đó \(a^2\) bằng`, opts: ['13', '25', '37', '7'], ans: 0, sol: r`\(a^2 = 9 + 16 - 2 \cdot 3 \cdot 4 \cdot \tfrac12 = 13\).` },
    { q: r`Tam giác có hai cạnh 6 và 8, góc xen giữa \(30^\circ\). Diện tích tam giác là`, opts: ['12', '24', r`12\sqrt3`, '48'], ans: 0, sol: r`\(S = \tfrac12 \cdot 6 \cdot 8 \cdot \sin 30^\circ = 12\).` },
    { q: r`Tam giác \(ABC\) có \(a = 6\), \(\hat A = 30^\circ\). Bán kính đường tròn ngoại tiếp là`, opts: ['6', '3', '12', r`3\sqrt3`], ans: 0, sol: r`\(\dfrac{a}{\sin A} = 2R \Rightarrow 2R = 12\).` },
  ],
  p2: [
    { q: r`Cho \(A = \{x \in \mathbb{R} \mid -2 \le x < 3\}\) và \(B = (1;\,+\infty)\).`, it: [[r`\(A = [-2;\,3)\).`, true], [r`\(A \cap B = (1;\,3)\).`, true], [r`\(A \cup B = [-2;\,+\infty)\).`, true], [r`\(A \setminus B = [-2;\,1)\).`, false]], sol: r`\(A \setminus B\) gồm \(x \in A\) với \(x \le 1\): \([-2;\,1]\).` },
    { q: r`Lớp 10A có 40 học sinh, 25 bạn thích bóng đá, 18 bạn thích cầu lông, 8 bạn thích cả hai.`, it: [[r`Có 35 bạn thích ít nhất một môn.`, true], [r`Có 5 bạn không thích môn nào.`, true], [r`Có 17 bạn chỉ thích bóng đá.`, true], [r`Có 12 bạn chỉ thích cầu lông.`, false]], sol: r`\(25 + 18 - 8 = 35\). Chỉ bóng đá \(25 - 8 = 17\), chỉ cầu lông \(18 - 8 = 10\).` },
    { q: r`Một xưởng làm bàn và ghế. Mỗi bàn cần 2 giờ, mỗi ghế cần 1 giờ, tổng thời gian không quá 10 giờ. Lãi mỗi bàn 300 nghìn, mỗi ghế 200 nghìn. Gọi \(x\), \(y\) là số bàn, số ghế; thêm điều kiện \(x + y \le 7\).`, it: [[r`Ràng buộc thời gian là \(2x + y \le 10\).`, true], [r`Điểm \((3;\,4)\) thỏa mãn mọi ràng buộc.`, true], [r`Lãi tại \((3;\,4)\) là 1700 nghìn đồng.`, true], [r`Lãi lớn nhất đạt tại \((5;\,0)\).`, false]], sol: r`Các đỉnh \((0;0), (5;0), (3;4), (0;7)\) cho lãi 0, 1500, 1700, 1400 nghìn. Lãi lớn nhất 1700 nghìn tại \((3;\,4)\).` },
    { q: r`Tam giác \(ABC\) có \(AB = 5\), \(AC = 8\), \(\hat A = 60^\circ\).`, it: [[r`\(BC = 7\).`, true], [r`Diện tích tam giác bằng \(10\sqrt3\).`, true], [r`Bán kính đường tròn ngoại tiếp bằng \(\tfrac{7\sqrt3}{3}\).`, true], [r`Tam giác \(ABC\) có góc tù.`, false]], sol: r`\(BC^2 = 25 + 64 - 40 = 49\). \(S = \tfrac12 \cdot 5 \cdot 8 \cdot \tfrac{\sqrt3}{2} = 10\sqrt3\). \(2R = \tfrac{7}{\sin 60^\circ}\). Cạnh lớn nhất là 8, \(8^2 = 64 < 25 + 49\) nên góc nhọn.` },
  ],
  p3: [
    { q: r`Cho \(A = \{x \in \mathbb{Z} \mid -3 < x \le 4\}\). Tập \(A\) có bao nhiêu phần tử?`, ans: 7, sol: r`\(A = \{-2; -1; 0; 1; 2; 3; 4\}\).` },
    { q: r`Một nhóm 30 học sinh, 17 bạn học thêm Toán, 13 bạn học thêm Văn, 5 bạn không học thêm môn nào. Có bao nhiêu bạn học thêm cả hai môn?`, ans: 5, sol: r`Học ít nhất một môn: 25. \(17 + 13 - 25 = 5\).` },
    { q: r`Tìm giá trị nhỏ nhất của \(F = 2x + 3y\) trên miền \(x \ge 0,\ y \ge 0,\ x + y \ge 4\).`, ans: 8, sol: r`Các đỉnh \((4;\,0)\), \((0;\,4)\) cho \(F = 8\) và \(12\); miền không bị chặn nhưng \(F\) tăng khi đi xa.` },
    { q: r`Tam giác có ba cạnh 13, 14, 15. Tính diện tích.`, ans: 84, sol: r`Nửa chu vi 21, Heron: \(\sqrt{21 \cdot 8 \cdot 7 \cdot 6} = 84\).` },
    { q: r`Từ hai vị trí \(A\), \(B\) cách nhau 100 m trên bờ sông, người ta nhìn một cây ở bờ bên kia dưới các góc \(\widehat{CAB} = 60^\circ\), \(\widehat{CBA} = 60^\circ\). Tính khoảng cách \(AC\) (mét).`, ans: 100, sol: r`Tam giác có hai góc \(60^\circ\) nên đều.` },
    { q: r`Tam giác \(ABC\) có \(a = 7\), \(b = 5\), \(c = 3\). Góc \(A\) bằng bao nhiêu độ?`, ans: 120, sol: r`\(\cos A = \tfrac{25 + 9 - 49}{30} = -\tfrac12\).` },
  ],
};

/** Đề giữa học kì II lớp 10: chương VI và VII. */
export const E10_GK2: ExamDef = {
  id: '10-gk2', g: 10, t: 'Đề giữa học kì II', sub: 'Chương VI và VII: hàm số và đồ thị, tam thức bậc hai, phương pháp tọa độ trong mặt phẳng', min: 90,
  p1: [
    { q: r`Tập xác định của hàm số \(y = \sqrt{x - 2}\) là`, opts: [r`[2;\,+\infty)`, r`(2;\,+\infty)`, r`(-\infty;\,2]`, r`\mathbb{R}`], ans: 0, sol: r`Cần \(x - 2 \ge 0\).` },
    { q: r`Đỉnh của parabol \(y = x^2 - 4x + 3\) là`, opts: [r`(2;\,-1)`, r`(-2;\,15)`, r`(2;\,3)`, r`(4;\,3)`], ans: 0, sol: r`\(x = \tfrac{4}{2} = 2\), \(y(2) = -1\).` },
    { q: r`Hàm số \(y = -x^2 + 2x + 1\) đồng biến trên khoảng`, opts: [r`(-\infty;\,1)`, r`(1;\,+\infty)`, r`(-\infty;\,2)`, r`\mathbb{R}`], ans: 0, sol: r`\(a < 0\), đỉnh tại \(x = 1\): đồng biến bên trái đỉnh.` },
    { q: r`Tam thức \(f(x) = x^2 - 5x + 6\) âm khi`, opts: [r`2 < x < 3`, r`x < 2`, r`x > 3`, r`x < 2 \text{ hoặc } x > 3`], ans: 0, sol: r`Hai nghiệm 2 và 3, \(a > 0\): âm ở giữa hai nghiệm.` },
    { q: r`Tập nghiệm của bất phương trình \(x^2 - 4 \ge 0\) là`, opts: [r`(-\infty;\,-2] \cup [2;\,+\infty)`, r`[-2;\,2]`, r`[2;\,+\infty)`, r`(-2;\,2)`], ans: 0, sol: r`Ngoài khoảng hai nghiệm \(\pm 2\).` },
    { q: r`Nghiệm của phương trình \(\sqrt{2x + 3} = x\) là`, opts: [r`x = 3`, r`x = -1`, r`x = 3 \text{ và } x = -1`, r`x = 1`], ans: 0, sol: r`Bình phương: \(x^2 - 2x - 3 = 0\), được \(x = 3\) hoặc \(x = -1\); cần \(x \ge 0\).` },
    { q: r`Cho \(A(1;\,2)\), \(B(3;\,-2)\). Tọa độ trung điểm của \(AB\) là`, opts: [r`(2;\,0)`, r`(4;\,0)`, r`(1;\,-2)`, r`(2;\,-4)`], ans: 0, sol: r`Trung bình cộng các tọa độ.` },
    { q: r`Đường thẳng qua \(A(1;\,2)\) có vectơ pháp tuyến \(\vec n = (2;\,-1)\) có phương trình`, opts: [r`2x - y = 0`, r`2x - y + 3 = 0`, r`x + 2y - 5 = 0`, r`2x + y - 4 = 0`], ans: 0, sol: r`\(2(x - 1) - (y - 2) = 0\).` },
    { q: r`Một vectơ chỉ phương của đường thẳng \(3x - 4y + 1 = 0\) là`, opts: [r`(4;\,3)`, r`(3;\,-4)`, r`(-3;\,-4)`, r`(3;\,4)`], ans: 0, sol: r`Pháp tuyến \((3;\,-4)\), chỉ phương vuông góc: \((4;\,3)\).` },
    { q: r`Khoảng cách từ \(O\) đến đường thẳng \(3x + 4y - 10 = 0\) là`, opts: ['2', '10', '5', r`\tfrac{10}{7}`], ans: 0, sol: r`\(\tfrac{|-10|}{5} = 2\).` },
    { q: r`Đường tròn \((x - 1)^2 + (y + 2)^2 = 9\) có tâm và bán kính là`, opts: [r`I(1;\,-2),\ R = 3`, r`I(-1;\,2),\ R = 3`, r`I(1;\,-2),\ R = 9`, r`I(-1;\,2),\ R = 9`], ans: 0, sol: r`Đọc trực tiếp từ dạng chính tắc.` },
    { q: r`Elip \(\tfrac{x^2}{25} + \tfrac{y^2}{9} = 1\) có tiêu cự bằng`, opts: ['8', '4', '10', '6'], ans: 0, sol: r`\(c^2 = 25 - 9 = 16\), \(2c = 8\).` },
  ],
  p2: [
    { q: r`Cho hàm số \(y = x^2 - 2x - 3\) có đồ thị \((P)\).`, it: [[r`\((P)\) có trục đối xứng \(x = 1\).`, true], [r`\((P)\) cắt trục hoành tại \((-1;\,0)\) và \((3;\,0)\).`, true], [r`Giá trị nhỏ nhất của hàm số bằng \(-3\).`, false], [r`Hàm số nghịch biến trên \((-\infty;\,1)\).`, true]], sol: r`Đỉnh \((1;\,-4)\) nên giá trị nhỏ nhất là \(-4\).` },
    { q: r`Cho tam thức \(f(x) = x^2 - 2mx + 4\).`, it: [[r`Khi \(m = 1\), \(f(x) > 0\) với mọi \(x\).`, true], [r`Khi \(m = 2\), \(f(x)\) có nghiệm kép \(x = 2\).`, true], [r`\(f(x) > 0\) với mọi \(x\) khi và chỉ khi \(-2 < m < 2\).`, true], [r`Khi \(m = 3\), \(f(x) < 0\) với mọi \(x\).`, false]], sol: r`\(\Delta' = m^2 - 4\). Với \(m = 3\), \(f\) có hai nghiệm và chỉ âm giữa hai nghiệm.` },
    { q: r`Trong mặt phẳng \(Oxy\), cho \(A(1;\,1)\), \(B(4;\,5)\), \(C(5;\,-2)\).`, it: [[r`\(AB = 5\).`, true], [r`\(\overrightarrow{AB} \cdot \overrightarrow{AC} = 0\).`, true], [r`Đường thẳng \(AB\) có phương trình \(4x - 3y - 1 = 0\).`, true], [r`Diện tích tam giác \(ABC\) bằng 25.`, false]], sol: r`\(\overrightarrow{AB} = (3;4)\), \(\overrightarrow{AC} = (4;-3)\), vuông tại \(A\), \(S = \tfrac12 \cdot 5 \cdot 5 = 12{,}5\).` },
    { q: r`Cho đường tròn \((C): x^2 + y^2 - 4x + 2y - 4 = 0\).`, it: [[r`Tâm của \((C)\) là \(I(2;\,-1)\).`, true], [r`Bán kính của \((C)\) bằng 3.`, true], [r`Điểm \(O\) nằm ngoài \((C)\).`, false], [r`Đường thẳng \(x = 5\) tiếp xúc với \((C)\).`, true]], sol: r`\(R^2 = 4 + 1 + 4 = 9\). \(OI = \sqrt5 < 3\) nên \(O\) nằm trong. Khoảng cách từ \(I\) đến \(x = 5\) bằng 3.` },
  ],
  p3: [
    { q: r`Một quả bóng được đá lên theo quỹ đạo \(h(t) = -5t^2 + 20t + 1\) (mét, giây). Độ cao lớn nhất của bóng là bao nhiêu mét?`, ans: 21, sol: r`Đỉnh tại \(t = 2\): \(h = -20 + 40 + 1 = 21\).` },
    { q: r`Có bao nhiêu số nguyên \(x\) thỏa mãn \(x^2 - 3x - 10 < 0\)?`, ans: 6, sol: r`\(-2 < x < 5\): các số \(-1, 0, 1, 2, 3, 4\).` },
    { q: r`Tìm nghiệm của phương trình \(\sqrt{x^2 + 5} = x + 1\).`, ans: 2, sol: r`Bình phương: \(5 = 2x + 1\), \(x = 2\), thỏa mãn \(x + 1 \ge 0\).` },
    { q: r`Tính góc (độ) giữa hai đường thẳng \(x - y = 0\) và \(y = 0\).`, ans: 45, sol: r`Pháp tuyến \((1;-1)\) và \((0;1)\): \(\cos = \tfrac{1}{\sqrt2}\).` },
    { q: r`Đường tròn tâm \(I(3;\,4)\) tiếp xúc với đường thẳng \(3x + 4y = 0\). Tính bán kính.`, ans: 5, sol: r`\(R = \tfrac{|9 + 16|}{5} = 5\).` },
    { q: r`Một cổng hình parabol rộng 8 m ở chân, cao 4 m ở giữa. Ở độ cao 3 m, cổng rộng bao nhiêu mét?`, ans: 4, sol: r`\(y = 4 - \tfrac{x^2}{4}\). \(y = 3 \Rightarrow x = \pm 2\), rộng 4 m.` },
  ],
};
