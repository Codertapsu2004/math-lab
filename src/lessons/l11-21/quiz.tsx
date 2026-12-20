import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Bất phương trình \(\log_{0{,}5}(x - 1) \ge -2\) có bao nhiêu nghiệm nguyên?`, opts: ['4', '5', '3', '6'], ans: 0, sol: r`x > 1 \text{ và cơ số nhỏ hơn 1: } x - 1 \le 0{,}5^{-2} = 4 \Rightarrow 1 < x \le 5.` },
  { lv: 'VD', q: r`Tổng các nghiệm của phương trình \(9^x - 4 \cdot 3^x + 3 = 0\) là`, opts: ['1', '4', '0', '3'], ans: 0, sol: r`3^x = 1 \text{ hoặc } 3^x = 3: \ x = 0,\ x = 1.` },
  { lv: 'VDC', q: r`Có bao nhiêu số nguyên \(x\) thỏa mãn \((2^x - 4)(\log_3 x - 2) \le 0\)?`, opts: ['8', '7', '9', '6'], ans: 0, sol: r`x > 0. \ 2^x \ge 4 \Leftrightarrow x \ge 2;\ \log_3 x \ge 2 \Leftrightarrow x \ge 9. \text{ Tích không dương khi } 2 \le x \le 9.` },
  { q: 'Nghiệm của \\(\\log_2 (x + 1) = 3\\) là', opts: ['7', '8', '5', '9'], ans: 0, sol: 'x + 1 = 8.' },
  { q: 'Nghiệm của \\(2^x = 7\\) là', opts: ['\\log_2 7', '\\log_7 2', '\\tfrac72', '7^2'], ans: 0, sol: '\\text{Lấy lôgarit cơ số 2.}' },
  { q: 'Tập nghiệm của \\(2^x > 8\\) là', opts: ['(3;\\ +\\infty)', '(-\\infty;\\ 3)', '(4;\\ +\\infty)', '(8;\\ +\\infty)'], ans: 0, sol: 'x > 3.' },
  { q: 'Tập nghiệm của \\(\\left(\\tfrac13\\right)^x \\ge 9\\) là', opts: ['(-\\infty;\\ -2]', '[-2;\\ +\\infty)', '(-\\infty;\\ 2]', '[2;\\ +\\infty)'], ans: 0, sol: '\\text{Đổi chiều: } x \\le -2.' },
  { q: 'Tập nghiệm của \\(\\log_3 (x - 1) < 2\\) là', opts: ['(1;\\ 10)', '(-\\infty;\\ 10)', '(1;\\ 7)', '(10;\\ +\\infty)'], ans: 0, sol: '0 < x - 1 < 9.' },
  { q: 'Phương trình \\(4^x - 3\\cdot 2^x + 2 = 0\\) có các nghiệm là', opts: ['0\\ \\text{và}\\ 1', '1\\ \\text{và}\\ 2', '0\\ \\text{và}\\ 2', '1'], ans: 0, sol: '2^x = 1\\ \\text{hoặc}\\ 2^x = 2.' },
  { q: 'Nghiệm của \\(\\log_2 x + \\log_2 (x - 2) = 3\\) là', opts: ['4', '-2', '4\\ \\text{và}\\ -2', '3'], ans: 0, sol: 'x(x - 2) = 8,\\ x > 2.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-21-best" />;
