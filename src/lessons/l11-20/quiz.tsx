import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Tập xác định của hàm số \(y = \log(x^2 - 3x + 2)\) là`, opts: [r`(-\infty;\,1) \cup (2;\,+\infty)`, r`(1;\,2)`, r`[1;\,2]`, r`\mathbb{R} \setminus \{1;\,2\}`], ans: 0, sol: r`x^2 - 3x + 2 > 0 \Leftrightarrow x < 1 \text{ hoặc } x > 2.` },
  { lv: 'VD', q: r`Cho \(a = \log_2 3\), \(b = \log_3 2\), \(c = \log_{0{,}5} 3\). Khẳng định nào đúng?`, opts: [r`c < b < a`, r`b < c < a`, r`a < b < c`, r`c < a < b`], ans: 0, sol: r`a > 1 \ (\approx 1{,}58),\ 0 < b < 1 \ (\approx 0{,}63),\ c = -\log_2 3 < 0.` },
  { q: 'Tập xác định của \\(y = \\log_2 (x - 3)\\) là', opts: ['(3;\\ +\\infty)', '[3;\\ +\\infty)', '\\mathbb R', '(-\\infty;\\ 3)'], ans: 0, sol: 'x - 3 > 0.' },
  { q: 'Hàm số nghịch biến trên \\(\\mathbb R\\) là', opts: ['y = \\left(\\tfrac{\\pi}{4}\\right)^x', 'y = \\left(\\tfrac{\\pi}{3}\\right)^x', 'y = e^x', 'y = 2^x'], ans: 0, sol: '\\tfrac{\\pi}{4} < 1.' },
  { q: 'Đồ thị \\(y = \\log_a x\\) luôn đi qua điểm', opts: ['(1;\\ 0)', '(0;\\ 1)', '(1;\\ 1)', '(0;\\ 0)'], ans: 0, sol: '\\log_a 1 = 0.' },
  { lv: 'VDC', q: r`Có bao nhiêu số nguyên \(m\) để hàm số \(y = \ln(x^2 - 2mx + 4)\) có tập xác định là \(\mathbb{R}\)?`, opts: ['3', '5', '4', '2'], ans: 0, sol: r`\text{Cần } x^2 - 2mx + 4 > 0 \ \forall x: \ \Delta' = m^2 - 4 < 0 \Leftrightarrow -2 < m < 2.` },
  { q: 'Đồ thị \\(y = \\log_a x\\) đi qua \\((8;\\ 3)\\). Cơ số \\(a\\) bằng', opts: ['2', '3', '8', '\\tfrac83'], ans: 0, sol: 'a^3 = 8.' },
  { q: 'Khẳng định đúng là', opts: ['\\log_{0{,}5} 2 < \\log_{0{,}5} 1', '\\log_3 2 > \\log_3 4', '\\ln 2 < 0', '\\log 5 > 1'], ans: 0, sol: '\\text{Cơ số } 0{,}5 < 1,\\ 2 > 1.' },
  { q: 'Tập xác định của \\(y = \\ln(x^2 - 1)\\) là', opts: ['(-\\infty;\\ -1)\\cup(1;\\ +\\infty)', '(-1;\\ 1)', '(1;\\ +\\infty)', '\\mathbb R'], ans: 0, sol: 'x^2 > 1.' },
  { q: 'Đồ thị của hàm số nào đối xứng với đồ thị \\(y = 3^x\\) qua đường \\(y = x\\)?', opts: ['y = \\log_3 x', 'y = 3^{-x}', 'y = \\left(\\tfrac13\\right)^x', 'y = -3^x'], ans: 0, sol: '\\text{Hàm ngược của } 3^x.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-20-best" />;
