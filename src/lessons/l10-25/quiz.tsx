import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
const RAW: Q[] = [
  { q: 'Khai triển \\((a + b)^4\\) có bao nhiêu số hạng?', opts: ['5', '4', '6', '8'], ans: 0, sol: 'n + 1 = 5.' },
  { q: 'Hệ số của \\(a^3b^2\\) trong \\((a + b)^5\\) là', opts: ['10', '5', '20', '6'], ans: 0, sol: 'C_5^2 = 10.' },
  { q: '\\((x + 1)^4\\) bằng', opts: ['x^4 + 4x^3 + 6x^2 + 4x + 1', 'x^4 + 1', 'x^4 + 4x^2 + 1', 'x^4 + 6x^3 + 4x^2 + 6x + 1'], ans: 0, sol: '1,\\,4,\\,6,\\,4,\\,1.' },
  { q: 'Hệ số của \\(x^2\\) trong \\((x - 2)^4\\) là', opts: ['24', '-24', '6', '-32'], ans: 0, sol: 'C_4^2(-2)^2 = 24.' },
  { q: 'Số hạng không chứa \\(x\\) trong \\((x + 3)^4\\) là', opts: ['81', '12', '1', '27'], ans: 0, sol: '3^4 = 81.' },
  { q: 'Tổng các hệ số của \\((2x - 1)^5\\) bằng', opts: ['1', '32', '-1', '243'], ans: 0, sol: '(2 - 1)^5 = 1.' },
  { q: 'Hệ số của \\(x^4\\) trong \\((2x + 1)^5\\) là', opts: ['80', '10', '40', '32'], ans: 0, sol: 'C_5^1 \\cdot 2^4 = 80.' },
  { q: 'Hàng thứ 5 của tam giác Pascal (đếm từ 0) là', opts: ['1,\\,5,\\,10,\\,10,\\,5,\\,1', '1,\\,4,\\,6,\\,4,\\,1', '1,\\,5,\\,5,\\,1', '1,\\,5,\\,10,\\,5,\\,1'], ans: 0, sol: 'C_5^k.' },
  { q: '\\((a - b)^4\\) có số hạng thứ hai là', opts: ['-4a^3b', '4a^3b', '-6a^2b^2', '6a^3b'], ans: 0, sol: 'C_4^1 a^3(-b).' },
  { q: 'Hai số hạng đầu cho \\(1{,}01^4 \\approx\\)', opts: ['1{,}04', '1{,}4', '1{,}01', '1{,}004'], ans: 0, sol: '1 + 4\\cdot 0{,}01.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-25-best" />;
