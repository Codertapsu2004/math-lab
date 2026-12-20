import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Nghiệm của \\(2^x = 32\\) là', opts: ['5', '16', '4', '6'], ans: 0, sol: '2^5 = 32.' },
  { q: 'Nghiệm của \\(3^{x - 1} = 9\\) là', opts: ['3', '2', '1', '10'], ans: 0, sol: 'x - 1 = 2.' },
  { q: 'Phương trình \\(5^x = -5\\)', opts: ['\\text{vô nghiệm}', 'x = 1', 'x = -1', 'x = 0'], ans: 0, sol: '5^x > 0.' },
  { q: 'Nghiệm của \\(\\log_2 (x + 1) = 3\\) là', opts: ['7', '8', '5', '9'], ans: 0, sol: 'x + 1 = 8.' },
  { q: 'Nghiệm của \\(2^x = 7\\) là', opts: ['\\log_2 7', '\\log_7 2', '\\tfrac72', '7^2'], ans: 0, sol: '\\text{Lấy lôgarit cơ số 2.}' },
  { q: 'Tập nghiệm của \\(2^x > 8\\) là', opts: ['(3;\\ +\\infty)', '(-\\infty;\\ 3)', '(4;\\ +\\infty)', '(8;\\ +\\infty)'], ans: 0, sol: 'x > 3.' },
  { q: 'Tập nghiệm của \\(\\left(\\tfrac13\\right)^x \\ge 9\\) là', opts: ['(-\\infty;\\ -2]', '[-2;\\ +\\infty)', '(-\\infty;\\ 2]', '[2;\\ +\\infty)'], ans: 0, sol: '\\text{Đổi chiều: } x \\le -2.' },
  { q: 'Tập nghiệm của \\(\\log_3 (x - 1) < 2\\) là', opts: ['(1;\\ 10)', '(-\\infty;\\ 10)', '(1;\\ 7)', '(10;\\ +\\infty)'], ans: 0, sol: '0 < x - 1 < 9.' },
  { q: 'Phương trình \\(4^x - 3\\cdot 2^x + 2 = 0\\) có các nghiệm là', opts: ['0\\ \\text{và}\\ 1', '1\\ \\text{và}\\ 2', '0\\ \\text{và}\\ 2', '1'], ans: 0, sol: '2^x = 1\\ \\text{hoặc}\\ 2^x = 2.' },
  { q: 'Nghiệm của \\(\\log_2 x + \\log_2 (x - 2) = 3\\) là', opts: ['4', '-2', '4\\ \\text{và}\\ -2', '3'], ans: 0, sol: 'x(x - 2) = 8,\\ x > 2.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-21-best" />;
