import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho \(f(x) = \dfrac{\sqrt{x + 3} - 2}{x - 1}\) với \(x \ne 1\) và \(f(1) = m\). Hàm số liên tục tại \(x = 1\) khi`, opts: [r`m = \tfrac14`, r`m = \tfrac12`, r`m = 0`, r`m = 4`], ans: 0, sol: r`\dfrac{x - 1}{(x - 1)(\sqrt{x + 3} + 2)} \to \tfrac14.` },
  { lv: 'VD', q: r`Cho \(f(x) = x^2 + ax\) khi \(x \ge 1\) và \(f(x) = 2x - 1\) khi \(x < 1\). Hàm số liên tục trên \(\mathbb{R}\) khi`, opts: [r`a = 0`, r`a = 1`, r`a = -1`, r`a = 2`], ans: 0, sol: r`\text{Cần } f(1) = 1 + a = \lim_{x \to 1^-}(2x - 1) = 1.` },
  { q: 'Hàm số \\(f(x) = \\dfrac{x + 2}{x - 3}\\) gián đoạn tại', opts: ['x = 3', 'x = -2', 'x = 0', 'x = 1'], ans: 0, sol: '\\text{Mẫu bằng 0 khi } x = 3.' },
  { q: 'Cho \\(f(x) = \\dfrac{x^2 - 16}{x - 4}\\) với \\(x \\ne 4\\), \\(f(4) = m\\). \\(f\\) liên tục tại 4 khi \\(m\\) bằng', opts: ['8', '4', '0', '16'], ans: 0, sol: '\\lim_{x \\to 4} (x + 4) = 8.' },
  { q: 'Cho \\(f(x) = x + 1\\) với \\(x \\le 2\\), \\(f(x) = ax\\) với \\(x > 2\\). \\(f\\) liên tục trên \\(\\mathbb R\\) khi \\(a\\) bằng', opts: ['\\tfrac32', '3', '2', '\\tfrac23'], ans: 0, sol: '2a = 3.' },
  { lv: 'VDC', q: r`Phương trình \(2x^3 - 6x + 1 = 0\) có bao nhiêu nghiệm thuộc khoảng \((-2;\,2)\)?`, opts: ['3', '2', '1', '0'], ans: 0, sol: r`f(-2) = -3,\ f(0) = 1,\ f(1) = -3,\ f(2) = 5: \text{ đổi dấu trên ba khoảng rời nhau, mà phương trình bậc ba có tối đa 3 nghiệm.}` },
  { q: 'Phương trình \\(x^3 + x - 3 = 0\\) chắc chắn có nghiệm trong khoảng', opts: ['(1;\\ 2)', '(0;\\ 1)', '(-1;\\ 0)', '(2;\\ 3)'], ans: 0, sol: 'f(1) = -1 < 0,\\ f(2) = 7 > 0.' },
  { q: 'Hàm \\(f\\) liên tục trên \\(\\mathbb R\\), \\(f(0) = 2\\), \\(f(1) = -1\\), \\(f(2) = 3\\). Phương trình \\(f(x) = 0\\) có ít nhất', opts: ['2\\ \\text{nghiệm}', '1\\ \\text{nghiệm}', '3\\ \\text{nghiệm}', '0\\ \\text{nghiệm}'], ans: 0, sol: '\\text{Đổi dấu hai lần.}' },
  { q: 'Hàm số \\(f(x) = \\dfrac{x}{x^2 - 1}\\) liên tục trên khoảng nào?', opts: ['(-1;\\ 1)', '(-2;\\ 0)', '(0;\\ 2)', '\\mathbb R'], ans: 0, sol: '\\text{Gián đoạn tại } \\pm 1.' },
  { q: 'Cho \\(f(x) = \\dfrac{x^2 - x}{x}\\) với \\(x \\ne 0\\), \\(f(0) = -1\\). Khẳng định đúng là', opts: ['f\\ \\text{liên tục tại } 0', 'f\\ \\text{gián đoạn tại } 0', '\\lim_{x \\to 0} f(x) = 0', 'f(0)\\ \\text{không xác định}'], ans: 0, sol: '\\lim_{x \\to 0} (x - 1) = -1 = f(0).' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-17-best" />;
