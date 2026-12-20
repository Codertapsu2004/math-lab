import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Đồ thị hàm số \(y = \dfrac{\sqrt{x + 1}}{x^2 - 2x - 3}\) có tất cả bao nhiêu đường tiệm cận (đứng và ngang)?`, opts: ['3', '2', '1', '4'], ans: 0, sol: r`\text{Với } x > -1, x \ne 3: \ y = \dfrac{1}{(x - 3)\sqrt{x + 1}}. \text{ Tiệm cận đứng } x = -1,\ x = 3; \text{ tiệm cận ngang } y = 0.` },
  { lv: 'VD', q: r`Đồ thị hàm số \(y = \dfrac{mx + 1}{x - m}\) có tiệm cận ngang \(y = 2\). Khi đó tiệm cận đứng của đồ thị là`, opts: [r`x = 2`, r`x = -2`, r`x = 1`, r`y = 2`], ans: 0, sol: r`\text{Tiệm cận ngang } y = m = 2; \text{ tiệm cận đứng } x = m = 2 \ (\text{tử } 2x + 1 \text{ khác 0 tại } x = 2).` },
  { lv: 'VDC', q: r`Có bao nhiêu giá trị của \(m\) để đồ thị hàm số \(y = \dfrac{x - 1}{x^2 - 2x + m}\) có đúng hai đường tiệm cận (đứng và ngang)?`, opts: ['1', '2', '0', r`\text{Vô số}`], ans: 0, sol: r`\text{Luôn có tiệm cận ngang } y = 0. \text{ Cần đúng một tiệm cận đứng: } m > 1 \text{ không có; } m < 1 \text{ có hai; } m = 1: y = \tfrac{1}{x - 1} \text{ có một.}` },
  { q: 'Đồ thị \\(y = \\tfrac{x+1}{x^2 - 1}\\) có số tiệm cận đứng là', opts: ['1', '2', '0', '3'], ans: 0, sol: 'y = \\tfrac1{x-1},\\ x \\ne -1' },
  { q: 'Tiệm cận xiên của \\(y = x + 2 + \\tfrac1x\\) là', opts: ['y = x + 2', 'y = x', 'x = 0', 'y = 2'], ans: 0, sol: '\\tfrac1x \\to 0' },
  { q: 'Đồ thị \\(y = \\tfrac{x^2}{x - 1}\\) có tiệm cận xiên', opts: ['y = x + 1', 'y = x', 'y = x - 1', 'y = 2x'], ans: 0, sol: 'x^2 = (x-1)(x+1) + 1' },
  { q: 'Đồ thị \\(y = \\tfrac{1 - 4x}{2x + 1}\\) có tiệm cận ngang', opts: ['y = -2', 'y = 2', 'y = 1', 'y = -\\tfrac12'], ans: 0, sol: '\\tfrac{-4}{2} = -2' },
  { q: 'Hàm nào có đồ thị nhận \\(x = 1\\) làm tiệm cận đứng?', opts: ['y = \\tfrac{x}{x-1}', 'y = \\tfrac{x - 1}{x}', 'y = x - 1', 'y = \\tfrac{x^2-1}{x-1}'], ans: 0, sol: '\\text{Mẫu } x - 1, \\text{ tử khác 0 tại } 1' },
  { q: '\\(T(t) = 20 + 60e^{-t}\\) có tiệm cận ngang', opts: ['T = 20', 'T = 80', 'T = 60', 'T = 0'], ans: 0, sol: 'e^{-t} \\to 0' },
  { q: 'Tổng số tiệm cận đứng và ngang của \\(y = \\tfrac{2x}{x^2 - 4}\\) là', opts: ['3', '2', '1', '4'], ans: 0, sol: 'x = \\pm2,\\ y = 0' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-3-best" />;
