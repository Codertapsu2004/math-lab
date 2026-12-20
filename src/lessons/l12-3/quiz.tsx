import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Tiệm cận đứng của \\(y = \\tfrac{2x+1}{x-3}\\) là', opts: ['x = 3', 'x = -3', 'y = 2', 'x = 2'], ans: 0, sol: 'x - 3 = 0' },
  { q: 'Tiệm cận ngang của \\(y = \\tfrac{2x+1}{x-3}\\) là', opts: ['y = 2', 'y = 3', 'y = -\\tfrac13', 'x = 3'], ans: 0, sol: '\\tfrac21 = 2' },
  { q: 'Tiệm cận ngang của \\(y = \\tfrac{3}{x^2+1}\\) là', opts: ['y = 0', 'y = 3', 'x = 0', '\\text{không có}'], ans: 0, sol: '\\tfrac{3}{x^2+1} \\to 0' },
  { q: 'Đồ thị \\(y = \\tfrac{x+1}{x^2 - 1}\\) có số tiệm cận đứng là', opts: ['1', '2', '0', '3'], ans: 0, sol: 'y = \\tfrac1{x-1},\\ x \\ne -1' },
  { q: 'Tiệm cận xiên của \\(y = x + 2 + \\tfrac1x\\) là', opts: ['y = x + 2', 'y = x', 'x = 0', 'y = 2'], ans: 0, sol: '\\tfrac1x \\to 0' },
  { q: 'Đồ thị \\(y = \\tfrac{x^2}{x - 1}\\) có tiệm cận xiên', opts: ['y = x + 1', 'y = x', 'y = x - 1', 'y = 2x'], ans: 0, sol: 'x^2 = (x-1)(x+1) + 1' },
  { q: 'Đồ thị \\(y = \\tfrac{1 - 4x}{2x + 1}\\) có tiệm cận ngang', opts: ['y = -2', 'y = 2', 'y = 1', 'y = -\\tfrac12'], ans: 0, sol: '\\tfrac{-4}{2} = -2' },
  { q: 'Hàm nào có đồ thị nhận \\(x = 1\\) làm tiệm cận đứng?', opts: ['y = \\tfrac{x}{x-1}', 'y = \\tfrac{x - 1}{x}', 'y = x - 1', 'y = \\tfrac{x^2-1}{x-1}'], ans: 0, sol: '\\text{Mẫu } x - 1, \\text{ tử khác 0 tại } 1' },
  { q: '\\(T(t) = 20 + 60e^{-t}\\) có tiệm cận ngang', opts: ['T = 20', 'T = 80', 'T = 60', 'T = 0'], ans: 0, sol: 'e^{-t} \\to 0' },
  { q: 'Tổng số tiệm cận đứng và ngang của \\(y = \\tfrac{2x}{x^2 - 4}\\) là', opts: ['3', '2', '1', '4'], ans: 0, sol: 'x = \\pm2,\\ y = 0' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-3-best" />;
