import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Hàm số \\(y = x^3 - 3x\\) đồng biến trên khoảng', opts: ['(1;+\\infty)', '(-1;1)', '(-\\infty;1)', '(-2;2)'], ans: 0, sol: 'y\' = 3x^2 - 3 > 0 \\Leftrightarrow |x| > 1.' },
  { q: 'Hàm số \\(y = x^3 - 3x + 1\\) đạt cực đại tại', opts: ['x = -1', 'x = 1', 'x = 0', 'x = 3'], ans: 0, sol: 'y\' = 3(x-1)(x+1)\\text{: dấu } +,\\,-,\\,+' },
  { lv: 'VD', q: r`Có bao nhiêu số nguyên \(m\) để hàm số \(y = \tfrac13 x^3 - mx^2 + 4x\) đồng biến trên \(\mathbb{R}\)?`, opts: ['5', '3', '4', r`\text{Vô số}`], ans: 0, sol: r`y' = x^2 - 2mx + 4 \ge 0 \ \forall x \Leftrightarrow m^2 - 4 \le 0 \Leftrightarrow -2 \le m \le 2.` },
  { q: '\\(f\'(x) = x^2(x-1)\\). Số điểm cực trị của \\(f\\) là', opts: ['1', '2', '0', '3'], ans: 0, sol: 'x = 0 \\text{ là nghiệm kép, chỉ } x = 1 \\text{ làm } f\' \\text{ đổi dấu}' },
  { q: 'Hàm số \\(y = x^4 + 2x^2 - 3\\) có bao nhiêu điểm cực trị?', opts: ['1', '3', '2', '0'], ans: 0, sol: 'y\' = 4x(x^2 + 1),\\ \\text{chỉ đổi dấu tại } x = 0.' },
  { lv: 'VD', q: r`Tìm \(m\) để hàm số \(y = x^3 - 3mx^2 + 3(m^2 - 1)x\) đạt cực đại tại \(x = 1\).`, opts: [r`m = 2`, r`m = 0`, r`m \in \{0;\,2\}`, r`m = 1`], ans: 0, sol: r`y'(1) = 3m^2 - 6m = 0 \Rightarrow m \in \{0; 2\}. \ y''(1) = 6 - 6m < 0 \text{ chỉ khi } m = 2.` },
  { q: 'Hàm số \\(y = \\tfrac{x - 2}{x + 1}\\)', opts: ['\\text{đồng biến trên từng khoảng xác định}', '\\text{nghịch biến trên từng khoảng xác định}', '\\text{có một cực trị}', '\\text{đồng biến trên } \\mathbb R'], ans: 0, sol: 'y\' = \\tfrac{3}{(x+1)^2} > 0.' },
  { q: 'Hàm số \\(y = -x^3 + 3x^2\\) đạt cực tiểu tại', opts: ['x = 0', 'x = 2', 'x = 1', 'x = 3'], ans: 0, sol: 'y\' = -3x(x - 2)\\text{: dấu } -,\\,+,\\,-' },
  { q: 'Hàm số \\(y = x^3 - 3x^2 + 4\\) có giá trị cực đại là', opts: ['4', '0', '2', '-4'], ans: 0, sol: 'y\' = 3x(x-2),\\ y_{\\text{CĐ}} = y(0) = 4' },
  { lv: 'VDC', q: r`Cho hàm số \(f(x)\) có \(f'(x) = x(x - 1)^2(x + 2)\). Hàm số \(g(x) = f(x^2)\) có bao nhiêu điểm cực trị?`, opts: ['1', '3', '5', '2'], ans: 0, sol: r`g'(x) = 2x f'(x^2) = 2x^3(x^2 - 1)^2(x^2 + 2), \text{ chỉ đổi dấu tại } x = 0.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-1-best" />;
