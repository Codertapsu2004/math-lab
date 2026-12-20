import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Điểm uốn của đồ thị \\(y = x^3 - 3x^2 + 2\\) là', opts: ['(1;\\ 0)', '(0;\\ 2)', '(2;\\ -2)', '(-1;\\ -2)'], ans: 0, sol: 'y\'\' = 6x - 6 = 0 \\Rightarrow x = 1' },
  { q: 'Phương trình \\(x^3 - 3x = 1\\) có số nghiệm là', opts: ['3', '1', '2', '0'], ans: 0, sol: '-2 < 1 < 2' },
  { q: 'Đồ thị \\(y = \\tfrac{2x - 1}{x + 1}\\) có tâm đối xứng', opts: ['(-1;\\ 2)', '(1;\\ 2)', '(2;\\ -1)', '(-1;\\ -2)'], ans: 0, sol: 'x = -1,\\ y = 2' },
  { q: 'Đồ thị \\(y = x^4 - 4x^2 + 1\\) đối xứng qua', opts: ['Oy', 'Ox', 'O', 'y = x'], ans: 0, sol: '\\text{Hàm chẵn}' },
  { lv: 'VD', q: r`Đường thẳng \(y = x + m\) và đồ thị \(y = \dfrac{x + 1}{x - 1}\) có bao nhiêu điểm chung?`, opts: [r`\text{Luôn có 2 điểm với mọi } m`, r`\text{Có 1 điểm khi } m = 0`, r`\text{Không có điểm chung khi } m > 2`, r`\text{Luôn có 1 điểm}`], ans: 0, sol: r`x^2 + (m - 2)x - m - 1 = 0 \ (x \ne 1): \ \Delta = m^2 + 8 > 0, \text{ và } x = 1 \text{ không là nghiệm.}` },
  { q: 'Hàm \\(y = x^3 + 3x\\) có bao nhiêu cực trị?', opts: ['0', '1', '2', '3'], ans: 0, sol: 'y\' = 3x^2 + 3 > 0' },
  { q: '\\(x^4 - 2x^2 = m\\) có 4 nghiệm khi', opts: ['-1 < m < 0', 'm > 0', 'm = -1', 'm < -1'], ans: 0, sol: 'y_{\\text{CT}} = -1,\\ y_{\\text{CĐ}} = 0' },
  { lv: 'VD', q: r`Phương trình \(x^3 - 3x^2 + 2 - m = 0\) có ba nghiệm phân biệt khi và chỉ khi`, opts: [r`-2 < m < 2`, r`-2 \le m \le 2`, r`0 < m < 2`, r`m > 2`], ans: 0, sol: r`y = x^3 - 3x^2 + 2 \text{ có cực đại } y(0) = 2, \text{ cực tiểu } y(2) = -2.` },
  { lv: 'VDC', q: r`Đồ thị hàm số \(y = ax^3 + bx^2 + cx + d\) có điểm cực đại \((0;\,2)\) và điểm cực tiểu \((2;\,-2)\). Giá trị \(a + b + c + d\) là`, opts: ['0', '2', '-2', '1'], ans: 0, sol: r`y'(0) = c = 0,\ d = 2,\ y'(2) = 12a + 4b = 0,\ y(2) = 8a + 4b + 2 = -2 \Rightarrow a = 1,\ b = -3. \ a + b + c + d = y(1) = 0.` },
  { q: '\\(x^3 - 3x + 2 = 0\\) có số nghiệm phân biệt là', opts: ['2', '3', '1', '0'], ans: 0, sol: '(x - 1)^2(x + 2) = 0' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-4-best" />;
