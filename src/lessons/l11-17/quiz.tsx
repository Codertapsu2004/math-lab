import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Hàm số \\(f\\) liên tục tại \\(x_0\\) khi', opts: ['\\lim_{x \\to x_0} f(x) = f(x_0)', 'f(x_0)\\ \\text{xác định}', '\\lim_{x \\to x_0} f(x)\\ \\text{tồn tại}', '\\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x)'], ans: 0, sol: '\\text{Định nghĩa.}' },
  { q: 'Hàm số nào liên tục trên \\(\\mathbb R\\)?', opts: ['x^3 - 2x + 5', '\\dfrac{1}{x}', '\\sqrt{x}', '\\tan x'], ans: 0, sol: '\\text{Đa thức liên tục trên } \\mathbb R.' },
  { q: 'Hàm số \\(f(x) = \\dfrac{x + 2}{x - 3}\\) gián đoạn tại', opts: ['x = 3', 'x = -2', 'x = 0', 'x = 1'], ans: 0, sol: '\\text{Mẫu bằng 0 khi } x = 3.' },
  { q: 'Cho \\(f(x) = \\dfrac{x^2 - 16}{x - 4}\\) với \\(x \\ne 4\\), \\(f(4) = m\\). \\(f\\) liên tục tại 4 khi \\(m\\) bằng', opts: ['8', '4', '0', '16'], ans: 0, sol: '\\lim_{x \\to 4} (x + 4) = 8.' },
  { q: 'Cho \\(f(x) = x + 1\\) với \\(x \\le 2\\), \\(f(x) = ax\\) với \\(x > 2\\). \\(f\\) liên tục trên \\(\\mathbb R\\) khi \\(a\\) bằng', opts: ['\\tfrac32', '3', '2', '\\tfrac23'], ans: 0, sol: '2a = 3.' },
  { q: 'Hàm số \\(f(x) = \\sqrt{x - 1}\\) liên tục trên', opts: ['[1;\\ +\\infty)', '\\mathbb R', '(0;\\ +\\infty)', '(-\\infty;\\ 1]'], ans: 0, sol: '\\text{Hàm căn liên tục trên tập xác định.}' },
  { q: 'Phương trình \\(x^3 + x - 3 = 0\\) chắc chắn có nghiệm trong khoảng', opts: ['(1;\\ 2)', '(0;\\ 1)', '(-1;\\ 0)', '(2;\\ 3)'], ans: 0, sol: 'f(1) = -1 < 0,\\ f(2) = 7 > 0.' },
  { q: 'Hàm \\(f\\) liên tục trên \\(\\mathbb R\\), \\(f(0) = 2\\), \\(f(1) = -1\\), \\(f(2) = 3\\). Phương trình \\(f(x) = 0\\) có ít nhất', opts: ['2\\ \\text{nghiệm}', '1\\ \\text{nghiệm}', '3\\ \\text{nghiệm}', '0\\ \\text{nghiệm}'], ans: 0, sol: '\\text{Đổi dấu hai lần.}' },
  { q: 'Hàm số \\(f(x) = \\dfrac{x}{x^2 - 1}\\) liên tục trên khoảng nào?', opts: ['(-1;\\ 1)', '(-2;\\ 0)', '(0;\\ 2)', '\\mathbb R'], ans: 0, sol: '\\text{Gián đoạn tại } \\pm 1.' },
  { q: 'Cho \\(f(x) = \\dfrac{x^2 - x}{x}\\) với \\(x \\ne 0\\), \\(f(0) = -1\\). Khẳng định đúng là', opts: ['f\\ \\text{liên tục tại } 0', 'f\\ \\text{gián đoạn tại } 0', '\\lim_{x \\to 0} f(x) = 0', 'f(0)\\ \\text{không xác định}'], ans: 0, sol: '\\lim_{x \\to 0} (x - 1) = -1 = f(0).' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-17-best" />;
