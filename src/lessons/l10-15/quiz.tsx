import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút Bài 15, mỗi câu 1 điểm. Đáp án đã tính lại từng câu. */
const RAW: Q[] = [
  { q: r`Cho hàm số \(f(x) = 2x^2 - 3x + 1\). Giá trị \(f(-1)\) bằng`, opts: ['6', '0', '4', '-4'], ans: 0, sol: r`f(-1) = 2 + 3 + 1 = 6.` },
  { q: r`Tập xác định của hàm số \(y = \sqrt{x - 3}\) là`, opts: [r`[3;\,+\infty)`, r`(3;\,+\infty)`, r`(-\infty;\,3]`, r`\mathbb{R}`], ans: 0, sol: r`x - 3 \ge 0 \Leftrightarrow x \ge 3.` },
  { q: r`Tập xác định của hàm số \(y = \dfrac{1}{x + 2}\) là`, opts: [r`\mathbb{R}\setminus\{-2\}`, r`\mathbb{R}\setminus\{2\}`, r`(-2;\,+\infty)`, r`\mathbb{R}`], ans: 0, sol: r`x + 2 \ne 0 \Leftrightarrow x \ne -2.` },
  { q: r`Tập xác định của hàm số \(y = \dfrac{\sqrt{x + 1}}{x - 2}\) là`, opts: [r`[-1;\,+\infty)\setminus\{2\}`, r`(-1;\,+\infty)\setminus\{2\}`, r`[-1;\,2)`, r`\mathbb{R}\setminus\{2\}`], ans: 0, sol: r`x + 1 \ge 0 \text{ và } x - 2 \ne 0 \Leftrightarrow x \ge -1,\ x \ne 2.` },
  { q: r`Điểm nào sau đây thuộc đồ thị hàm số \(y = x^2 - 2x\)?`, opts: [r`(3;\,3)`, r`(1;\,1)`, r`(-1;\,1)`, r`(2;\,2)`], ans: 0, sol: r`9 - 6 = 3 \text{ nên } (3;\,3) \text{ thuộc đồ thị. Các điểm khác: } f(1) = -1,\ f(-1) = 3,\ f(2) = 0.` },
  { q: r`Tập giá trị của hàm số \(y = x^2 + 1\) là`, opts: [r`[1;\,+\infty)`, r`(1;\,+\infty)`, r`\mathbb{R}`, r`[0;\,+\infty)`], ans: 0, sol: r`x^2 \ge 0 \Rightarrow y \ge 1, \text{ và } y = 1 \text{ khi } x = 0.` },
  { q: r`Hàm số \(y = -3x + 5\)`, opts: [r`\text{nghịch biến trên } \mathbb{R}`, r`\text{đồng biến trên } \mathbb{R}`, r`\text{đồng biến trên } (0;\,+\infty)`, r`\text{là hàm hằng}`], ans: 0, sol: r`a = -3 < 0 \text{ nên hàm số nghịch biến trên } \mathbb{R}.` },
  { q: r`Hàm số \(y = x^2\) đồng biến trên khoảng`, opts: [r`(0;\,+\infty)`, r`(-\infty;\,0)`, r`\mathbb{R}`, r`(-1;\,1)`], ans: 0, sol: r`0 \le x_1 < x_2 \Rightarrow x_1^2 < x_2^2.` },
  { q: r`Hàm số cho bởi bảng \(\begin{array}{c|cccc} x & 1 & 2 & 3 & 4 \\ \hline y & 5 & 7 & 7 & 9 \end{array}\). Tập giá trị của hàm số là`, opts: [r`\{5;\,7;\,9\}`, r`\{1;\,2;\,3;\,4\}`, r`[5;\,9]`, r`\{5;\,9\}`], ans: 0, sol: r`\text{Tập giá trị gồm các giá trị của } y \text{ trong bảng: } 5,\ 7,\ 9.` },
  { q: r`Giá cước taxi: 10 nghìn đồng cho 1 km đầu, mỗi km tiếp theo 14 nghìn đồng. Đi 6 km phải trả`, opts: [r`80 \text{ nghìn đồng}`, r`84 \text{ nghìn đồng}`, r`94 \text{ nghìn đồng}`, r`70 \text{ nghìn đồng}`], ans: 0, sol: r`10 + 5\cdot 14 = 80.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-15-best" />;
