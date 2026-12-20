import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Hệ số của \(x^3\) trong khai triển \((1 - 2x)^5\) là`, opts: ['-80', '80', '-40', '40'], ans: 0, sol: r`C_5^3(-2)^3 = 10 \cdot (-8) = -80.` },
  { q: 'Hệ số của \\(a^3b^2\\) trong \\((a + b)^5\\) là', opts: ['10', '5', '20', '6'], ans: 0, sol: 'C_5^2 = 10.' },
  { lv: 'VD', q: r`Số hạng không chứa \(x\) trong khai triển \(\left(x + \dfrac2x\right)^4\) là`, opts: ['24', '6', '16', '8'], ans: 0, sol: r`C_4^k x^{4 - k}\left(\tfrac2x\right)^k: \ 4 - 2k = 0,\ k = 2: \ 6 \cdot 4 = 24.` },
  { q: 'Hệ số của \\(x^2\\) trong \\((x - 2)^4\\) là', opts: ['24', '-24', '6', '-32'], ans: 0, sol: 'C_4^2(-2)^2 = 24.' },
  { q: 'Số hạng không chứa \\(x\\) trong \\((x + 3)^4\\) là', opts: ['81', '12', '1', '27'], ans: 0, sol: '3^4 = 81.' },
  { q: 'Tổng các hệ số của \\((2x - 1)^5\\) bằng', opts: ['1', '32', '-1', '243'], ans: 0, sol: '(2 - 1)^5 = 1.' },
  { q: 'Hệ số của \\(x^4\\) trong \\((2x + 1)^5\\) là', opts: ['80', '10', '40', '32'], ans: 0, sol: 'C_5^1 \\cdot 2^4 = 80.' },
  { lv: 'VDC', q: r`Biết \(C_n^1 + C_n^2 = 15\). Hệ số của \(x^2\) trong khai triển \((1 + 2x)^n\) là`, opts: ['40', '10', '80', '20'], ans: 0, sol: r`n + \tfrac{n(n - 1)}{2} = 15 \Rightarrow n^2 + n - 30 = 0 \Rightarrow n = 5. \ C_5^2 \cdot 2^2 = 40.` },
  { q: '\\((a - b)^4\\) có số hạng thứ hai là', opts: ['-4a^3b', '4a^3b', '-6a^2b^2', '6a^3b'], ans: 0, sol: 'C_4^1 a^3(-b).' },
  { q: 'Hai số hạng đầu cho \\(1{,}01^4 \\approx\\)', opts: ['1{,}04', '1{,}4', '1{,}01', '1{,}004'], ans: 0, sol: '1 + 4\\cdot 0{,}01.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-25-best" />;
