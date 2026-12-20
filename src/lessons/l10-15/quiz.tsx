import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút Bài 15, mỗi câu 1 điểm. Đáp án đã tính lại từng câu. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Tập xác định của hàm số \(y = \sqrt{4 - x^2} + \dfrac{1}{\sqrt{x + 1}}\) là`, opts: [r`(-1;\,2]`, r`[-1;\,2]`, r`(-1;\,2)`, r`[-2;\,2]`], ans: 0, sol: r`4 - x^2 \ge 0 \Leftrightarrow -2 \le x \le 2;\ x + 1 > 0 \Leftrightarrow x > -1.` },
  { q: r`Tập xác định của hàm số \(y = \sqrt{x - 3}\) là`, opts: [r`[3;\,+\infty)`, r`(3;\,+\infty)`, r`(-\infty;\,3]`, r`\mathbb{R}`], ans: 0, sol: r`x - 3 \ge 0 \Leftrightarrow x \ge 3.` },
  { lv: 'VD', q: r`Có bao nhiêu số nguyên \(m \in [-5;\,5]\) để hàm số \(y = (m - 2)x + 3\) nghịch biến trên \(\mathbb{R}\)?`, opts: ['7', '8', '6', '5'], ans: 0, sol: r`\text{Cần } m - 2 < 0 \Leftrightarrow m < 2: \ m = -5, \dots, 1.` },
  { q: r`Tập xác định của hàm số \(y = \dfrac{\sqrt{x + 1}}{x - 2}\) là`, opts: [r`[-1;\,+\infty)\setminus\{2\}`, r`(-1;\,+\infty)\setminus\{2\}`, r`[-1;\,2)`, r`\mathbb{R}\setminus\{2\}`], ans: 0, sol: r`x + 1 \ge 0 \text{ và } x - 2 \ne 0 \Leftrightarrow x \ge -1,\ x \ne 2.` },
  { q: r`Điểm nào sau đây thuộc đồ thị hàm số \(y = x^2 - 2x\)?`, opts: [r`(3;\,3)`, r`(1;\,1)`, r`(-1;\,1)`, r`(2;\,2)`], ans: 0, sol: r`9 - 6 = 3 \text{ nên } (3;\,3) \text{ thuộc đồ thị. Các điểm khác: } f(1) = -1,\ f(-1) = 3,\ f(2) = 0.` },
  { q: r`Tập giá trị của hàm số \(y = x^2 + 1\) là`, opts: [r`[1;\,+\infty)`, r`(1;\,+\infty)`, r`\mathbb{R}`, r`[0;\,+\infty)`], ans: 0, sol: r`x^2 \ge 0 \Rightarrow y \ge 1, \text{ và } y = 1 \text{ khi } x = 0.` },
  { lv: 'VDC', q: r`Có bao nhiêu số nguyên \(m\) để hàm số \(y = \dfrac{1}{\sqrt{x - m}} + \sqrt{2m + 6 - x}\) xác định trên nửa khoảng \((-1;\,0]\)?`, opts: ['3', '2', '4', '5'], ans: 0, sol: r`\text{Tập xác định là } (m;\,2m + 6]. \text{ Cần } m \le -1 \text{ và } 2m + 6 \ge 0, \text{ tức } -3 \le m \le -1.` },
  { q: r`Hàm số \(y = x^2\) đồng biến trên khoảng`, opts: [r`(0;\,+\infty)`, r`(-\infty;\,0)`, r`\mathbb{R}`, r`(-1;\,1)`], ans: 0, sol: r`0 \le x_1 < x_2 \Rightarrow x_1^2 < x_2^2.` },
  { q: r`Hàm số cho bởi bảng \(\begin{array}{c|cccc} x & 1 & 2 & 3 & 4 \\ \hline y & 5 & 7 & 7 & 9 \end{array}\). Tập giá trị của hàm số là`, opts: [r`\{5;\,7;\,9\}`, r`\{1;\,2;\,3;\,4\}`, r`[5;\,9]`, r`\{5;\,9\}`], ans: 0, sol: r`\text{Tập giá trị gồm các giá trị của } y \text{ trong bảng: } 5,\ 7,\ 9.` },
  { q: r`Giá cước taxi: 10 nghìn đồng cho 1 km đầu, mỗi km tiếp theo 14 nghìn đồng. Đi 6 km phải trả`, opts: [r`80 \text{ nghìn đồng}`, r`84 \text{ nghìn đồng}`, r`94 \text{ nghìn đồng}`, r`70 \text{ nghìn đồng}`], ans: 0, sol: r`10 + 5\cdot 14 = 80.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-15-best" />;
