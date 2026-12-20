import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: '\\(\\log_2 16\\) bằng', opts: ['4', '8', '2', '32'], ans: 0, sol: '2^4 = 16.' },
  { q: '\\(\\log_3 \\tfrac19\\) bằng', opts: ['-2', '2', '-3', '\\tfrac12'], ans: 0, sol: '3^{-2} = \\tfrac19.' },
  { q: '\\(\\log_a b\\) có nghĩa khi', opts: ['0 < a \\ne 1,\\ b > 0', 'a > 0,\\ b > 0', 'a \\ne 1,\\ b \\ne 0', 'a > 1,\\ b \\ge 0'], ans: 0, sol: '\\text{Định nghĩa.}' },
  { q: '\\(\\log_6 2 + \\log_6 3\\) bằng', opts: ['1', '\\log_6 5', '6', '\\tfrac12'], ans: 0, sol: '\\log_6 6 = 1.' },
  { q: '\\(\\log_2 24 - \\log_2 3\\) bằng', opts: ['3', '21', '8', '\\log_2 21'], ans: 0, sol: '\\log_2 8 = 3.' },
  { q: '\\(5^{\\log_5 9}\\) bằng', opts: ['9', '5', '45', '\\log_5 9'], ans: 0, sol: 'a^{\\log_a b} = b.' },
  { q: 'Với \\(a > 0\\), \\(\\log_2 a^3\\) bằng', opts: ['3\\log_2 a', '\\tfrac13\\log_2 a', '\\log_2 3a', '(\\log_2 a)^3'], ans: 0, sol: '\\log_a b^\\alpha = \\alpha\\log_a b.' },
  { q: 'Biết \\(\\log 2 = a\\). Khi đó \\(\\log 20\\) bằng', opts: ['1 + a', '10a', '2a', '20a'], ans: 0, sol: '\\log 10 + \\log 2.' },
  { q: '\\(\\log_4 8\\) bằng', opts: ['\\tfrac32', '2', '\\tfrac23', '\\tfrac12'], ans: 0, sol: '\\tfrac{\\log_2 8}{\\log_2 4} = \\tfrac32.' },
  { q: '\\(\\ln e^2 + \\log 100\\) bằng', opts: ['4', '2', '3', 'e^2 + 2'], ans: 0, sol: '2 + 2 = 4.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-19-best" />;
