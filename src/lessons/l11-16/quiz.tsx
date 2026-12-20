import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: '\\(\\lim_{x \\to 2} (3x - 1)\\) bằng', opts: ['5', '6', '-1', '2'], ans: 0, sol: '3\\cdot 2 - 1 = 5.' },
  { q: '\\(\\lim_{x \\to 1} \\dfrac{x^2 - 1}{x - 1}\\) bằng', opts: ['2', '0', '1', '\\text{Không tồn tại}'], ans: 0, sol: '\\lim_{x \\to 1} (x + 1) = 2.' },
  { q: '\\(\\lim_{x \\to -2} \\dfrac{x^2 + 3x + 2}{x + 2}\\) bằng', opts: ['-1', '1', '0', '-3'], ans: 0, sol: '\\lim_{x \\to -2} (x + 1) = -1.' },
  { q: '\\(\\lim_{x \\to 0} \\dfrac{\\sqrt{x + 4} - 2}{x}\\) bằng', opts: ['\\tfrac14', '\\tfrac12', '4', '0'], ans: 0, sol: '\\tfrac{1}{\\sqrt{x + 4} + 2} \\to \\tfrac14.' },
  { q: '\\(\\lim_{x \\to +\\infty} \\dfrac{2x - 3}{x + 1}\\) bằng', opts: ['2', '-3', '0', '+\\infty'], ans: 0, sol: '\\tfrac{2 - 3/x}{1 + 1/x} \\to 2.' },
  { q: '\\(\\lim_{x \\to -\\infty} \\dfrac{5}{x^2 + 1}\\) bằng', opts: ['0', '5', '-\\infty', '+\\infty'], ans: 0, sol: '\\text{Mẫu tiến tới} +\\infty.' },
  { q: '\\(\\lim_{x \\to 3^+} \\dfrac{1}{x - 3}\\) bằng', opts: ['+\\infty', '-\\infty', '0', '3'], ans: 0, sol: 'x - 3 \\to 0^+.' },
  { q: '\\(\\lim_{x \\to 1^-} \\dfrac{2x}{x - 1}\\) bằng', opts: ['-\\infty', '+\\infty', '2', '0'], ans: 0, sol: '2x \\to 2 > 0,\\ x - 1 \\to 0^-.' },
  { q: 'Cho \\(f(x) = x + 2\\) với \\(x < 0\\) và \\(f(x) = x^2 + m\\) với \\(x \\ge 0\\). \\(f\\) có giới hạn tại 0 khi \\(m\\) bằng', opts: ['2', '0', '-2', '4'], ans: 0, sol: '\\text{Giới hạn trái } 2,\\ \\text{giới hạn phải } m.' },
  { q: '\\(\\lim_{x \\to +\\infty} \\dfrac{x^2 + x}{3x^2 - 1}\\) bằng', opts: ['\\tfrac13', '1', '0', '-1'], ans: 0, sol: '\\tfrac{1 + 1/x}{3 - 1/x^2} \\to \\tfrac13.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-16-best" />;
