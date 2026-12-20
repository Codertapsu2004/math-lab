import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: '\\(\\lim \\dfrac{1}{n^2}\\) bằng', opts: ['0', '1', '+\\infty', '\\tfrac12'], ans: 0, sol: '\\tfrac{1}{n^k} \\to 0.' },
  { q: '\\(\\lim \\left(\\tfrac23\\right)^n\\) bằng', opts: ['0', '\\tfrac23', '1', '+\\infty'], ans: 0, sol: '\\left|\\tfrac23\\right| < 1.' },
  { q: '\\(\\lim \\dfrac{4n - 1}{2n + 3}\\) bằng', opts: ['2', '4', '-\\tfrac13', '0'], ans: 0, sol: '\\tfrac{4 - 1/n}{2 + 3/n} \\to 2.' },
  { q: '\\(\\lim \\dfrac{n + 1}{n^2 + 2}\\) bằng', opts: ['0', '1', '\\tfrac12', '+\\infty'], ans: 0, sol: '\\text{Bậc tử nhỏ hơn bậc mẫu.}' },
  { q: '\\(\\lim (n^2 - 3n)\\) bằng', opts: ['+\\infty', '-\\infty', '0', '1'], ans: 0, sol: 'n^2(1 - 3/n) \\to +\\infty.' },
  { q: 'Tổng \\(1 + \\tfrac12 + \\tfrac14 + \\tfrac18 + \\cdots\\) bằng', opts: ['2', '1', '\\tfrac32', '+\\infty'], ans: 0, sol: '\\tfrac{1}{1 - 1/2} = 2.' },
  { q: 'Số \\(0{,}(6)\\) viết dưới dạng phân số là', opts: ['\\tfrac23', '\\tfrac35', '\\tfrac{6}{10}', '\\tfrac{6}{11}'], ans: 0, sol: '\\tfrac{6/10}{1 - 1/10} = \\tfrac69.' },
  { q: '\\(\\lim \\dfrac{2\\cdot 5^n + 3^n}{5^n + 1}\\) bằng', opts: ['2', '3', '1', '+\\infty'], ans: 0, sol: '\\tfrac{2 + (3/5)^n}{1 + (1/5)^n} \\to 2.' },
  { q: '\\(\\lim \\left(\\sqrt{n^2 + 6n} - n\\right)\\) bằng', opts: ['3', '6', '0', '+\\infty'], ans: 0, sol: '\\tfrac{6}{\\sqrt{1 + 6/n} + 1} \\to 3.' },
  { q: 'Cấp số nhân lùi vô hạn có \\(u_1 = 3\\) và tổng bằng 4. Công bội \\(q\\) là', opts: ['\\tfrac14', '\\tfrac34', '\\tfrac13', '-\\tfrac14'], ans: 0, sol: '\\tfrac{3}{1 - q} = 4 \\Rightarrow q = \\tfrac14.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-15-best" />;
