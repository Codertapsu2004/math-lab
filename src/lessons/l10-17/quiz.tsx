import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút Bài 17. Đáp án đã tính lại từng câu. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Bất phương trình \(x^2 - (m + 1)x + m < 0\) vô nghiệm khi và chỉ khi`, opts: [r`m = 1`, r`m > 1`, r`m < 1`, r`m \ne 1`], ans: 0, sol: r`x^2 - (m + 1)x + m = (x - 1)(x - m). \text{ Vô nghiệm khi hai nghiệm trùng nhau: } m = 1.` },
  { lv: 'VD', q: r`Bất phương trình \(2x^2 - 7x - 15 \le 0\) có bao nhiêu nghiệm nguyên?`, opts: ['7', '6', '8', '5'], ans: 0, sol: r`\text{Hai nghiệm } -\tfrac32 \text{ và } 5: \ -\tfrac32 \le x \le 5, \text{ các số nguyên từ } -1 \text{ đến } 5.` },
  { q: r`Tam thức \(f(x) = x^2 + 2x - 8\) nhận giá trị âm khi`, opts: [r`x \in (-4;\,2)`, r`x \in (-\infty;\,-4) \cup (2;\,+\infty)`, r`x \in (-2;\,4)`, r`x \in [-4;\,2]`], ans: 0, sol: r`\text{Nghiệm } -4 \text{ và } 2,\ a > 0 \Rightarrow f(x) < 0 \text{ trong khoảng } (-4;\,2).` },
  { lv: 'VDC', q: r`Tìm tất cả giá trị của \(m\) để \(x^2 - 2(m + 1)x + m^2 + 2 \ge 0\) với mọi \(x \ge 0\).`, opts: [r`m \le \tfrac12`, r`m < \tfrac12`, r`m \ge \tfrac12`, r`-1 \le m \le \tfrac12`], ans: 0, sol: r`\Delta' = 2m - 1. \text{ Nếu } m \le \tfrac12 \text{ thì } f \ge 0 \text{ với mọi } x. \text{ Nếu } m > \tfrac12, \text{ hai nghiệm có tổng } 2(m + 1) > 0, \text{ tích } m^2 + 2 > 0 \text{ nên đều dương, } f < 0 \text{ giữa hai nghiệm.}` },
  { q: r`Tập nghiệm của bất phương trình \(-x^2 + 2x + 3 > 0\) là`, opts: [r`(-1;\,3)`, r`(-\infty;\,-1) \cup (3;\,+\infty)`, r`(-3;\,1)`, r`[-1;\,3]`], ans: 0, sol: r`\text{Nghiệm } -1 \text{ và } 3,\ a = -1 < 0: f(x) > 0 \text{ trong khoảng hai nghiệm.}` },
  { q: r`Tập nghiệm của bất phương trình \(-4x^2 + 4x - 1 < 0\) là`, opts: [r`\mathbb{R}\setminus\left\{\tfrac12\right\}`, r`\mathbb{R}`, r`\varnothing`, r`\left\{\tfrac12\right\}`], ans: 0, sol: r`-4x^2 + 4x - 1 = -(2x - 1)^2 < 0 \Leftrightarrow x \ne \tfrac12.` },
  { q: r`Tập nghiệm của bất phương trình \(x^2 + 2x + 5 \le 0\) là`, opts: [r`\varnothing`, r`\mathbb{R}`, r`\{-1\}`, r`(-\infty;\,-1]`], ans: 0, sol: r`\Delta' = 1 - 5 < 0,\ a > 0 \Rightarrow x^2 + 2x + 5 > 0\ \forall x.` },
  { q: r`Tìm \(m\) để \(x^2 - 2mx + m + 2 > 0\) với mọi \(x \in \mathbb{R}\).`, opts: [r`-1 < m < 2`, r`-2 < m < 1`, r`m < -1 \text{ hoặc } m > 2`, r`-1 \le m \le 2`], ans: 0, sol: r`a = 1 > 0 \text{ nên cần } \Delta' = m^2 - m - 2 < 0 \Leftrightarrow -1 < m < 2.` },
  { q: r`Bất phương trình \(x^2 - 3x - 4 < 0\) có bao nhiêu nghiệm nguyên?`, opts: ['4', '5', '3', '6'], ans: 0, sol: r`-1 < x < 4 \Rightarrow x \in \{0;\,1;\,2;\,3\}.` },
  { q: r`Độ cao của một quả bóng là \(h(t) = -5t^2 + 20t\) (mét). Bóng ở độ cao từ 15 m trở lên trong bao lâu?`, opts: [r`2 \text{ giây}`, r`1 \text{ giây}`, r`3 \text{ giây}`, r`4 \text{ giây}`], ans: 0, sol: r`-5t^2 + 20t \ge 15 \Leftrightarrow t^2 - 4t + 3 \le 0 \Leftrightarrow 1 \le t \le 3.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-17-best" />;
