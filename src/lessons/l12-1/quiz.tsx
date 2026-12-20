import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Hàm số \\(y = x^3 - 3x\\) đồng biến trên khoảng', opts: ['(1;+\\infty)', '(-1;1)', '(-\\infty;1)', '(-2;2)'], ans: 0, sol: 'y\' = 3x^2 - 3 > 0 \\Leftrightarrow |x| > 1.' },
  { q: 'Hàm số \\(y = x^3 - 3x + 1\\) đạt cực đại tại', opts: ['x = -1', 'x = 1', 'x = 0', 'x = 3'], ans: 0, sol: 'y\' = 3(x-1)(x+1)\\text{: dấu } +,\\,-,\\,+' },
  { q: 'Giá trị cực tiểu của \\(y = x^2 - 4x + 7\\) là', opts: ['3', '2', '7', '4'], ans: 0, sol: 'y\' = 2x - 4 = 0 \\Rightarrow x = 2,\\ y(2) = 3' },
  { q: '\\(f\'(x) = x^2(x-1)\\). Số điểm cực trị của \\(f\\) là', opts: ['1', '2', '0', '3'], ans: 0, sol: 'x = 0 \\text{ là nghiệm kép, chỉ } x = 1 \\text{ làm } f\' \\text{ đổi dấu}' },
  { q: 'Hàm số \\(y = x^4 - 2x^2\\) có bao nhiêu điểm cực trị?', opts: ['3', '1', '2', '0'], ans: 0, sol: 'y\' = 4x(x^2 - 1).' },
  { q: 'Hàm số nào luôn đồng biến trên \\(\\mathbb R\\)?', opts: ['y = x^3 + x', 'y = x^3 - x', 'y = x^2', 'y = -x^3'], ans: 0, sol: 'y\' = 3x^2 + 1 > 0.' },
  { q: 'Hàm số \\(y = \\tfrac{x - 2}{x + 1}\\)', opts: ['\\text{đồng biến trên từng khoảng xác định}', '\\text{nghịch biến trên từng khoảng xác định}', '\\text{có một cực trị}', '\\text{đồng biến trên } \\mathbb R'], ans: 0, sol: 'y\' = \\tfrac{3}{(x+1)^2} > 0.' },
  { q: 'Hàm số \\(y = -x^3 + 3x^2\\) đạt cực tiểu tại', opts: ['x = 0', 'x = 2', 'x = 1', 'x = 3'], ans: 0, sol: 'y\' = -3x(x - 2)\\text{: dấu } -,\\,+,\\,-' },
  { q: 'Hàm số \\(y = x^3 - 3x^2 + 4\\) có giá trị cực đại là', opts: ['4', '0', '2', '-4'], ans: 0, sol: 'y\' = 3x(x-2),\\ y_{\\text{CĐ}} = y(0) = 4' },
  { q: 'Hàm số \\(y = |x - 2|\\) có điểm cực tiểu là', opts: ['x = 2', 'x = 0', 'x = -2', '\\text{không có}'], ans: 0, sol: '\\text{Đồ thị đổi chiều tại } x = 2' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-1-best" />;
