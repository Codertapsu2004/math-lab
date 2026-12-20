import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Biết \(\log_2 3 = a\). Khi đó \(\log_4 18\) bằng`, opts: [r`\tfrac{1 + 2a}{2}`, r`1 + 2a`, r`\tfrac{2 + a}{2}`, r`2 + a`], ans: 0, sol: r`\log_4 18 = \tfrac12\log_2(2 \cdot 3^2) = \tfrac{1 + 2a}{2}.` },
  { q: '\\(\\log_3 \\tfrac19\\) bằng', opts: ['-2', '2', '-3', '\\tfrac12'], ans: 0, sol: '3^{-2} = \\tfrac19.' },
  { lv: 'VD', q: r`Cho \(a, b > 0\), \(a \ne 1\) và \(\log_a b = 2\). Giá trị \(\log_{a^2}(ab^3)\) là`, opts: [r`\tfrac72`, '7', '3', r`\tfrac52`], ans: 0, sol: r`\tfrac12(\log_a a + 3\log_a b) = \tfrac12(1 + 6).` },
  { q: '\\(\\log_6 2 + \\log_6 3\\) bằng', opts: ['1', '\\log_6 5', '6', '\\tfrac12'], ans: 0, sol: '\\log_6 6 = 1.' },
  { q: '\\(\\log_2 24 - \\log_2 3\\) bằng', opts: ['3', '21', '8', '\\log_2 21'], ans: 0, sol: '\\log_2 8 = 3.' },
  { lv: 'VDC', q: r`Độ lớn động đất theo thang Richter là \(M = \log A - \log A_0\), với \(A\) là biên độ rung chấn và \(A_0\) là hằng số. Biên độ của trận động đất 8 độ gấp bao nhiêu lần biên độ trận động đất 6 độ?`, opts: ['100', '2', '20', '1000'], ans: 0, sol: r`M_1 - M_2 = \log\tfrac{A_1}{A_2} = 2 \Rightarrow \tfrac{A_1}{A_2} = 10^2.` },
  { q: 'Với \\(a > 0\\), \\(\\log_2 a^3\\) bằng', opts: ['3\\log_2 a', '\\tfrac13\\log_2 a', '\\log_2 3a', '(\\log_2 a)^3'], ans: 0, sol: '\\log_a b^\\alpha = \\alpha\\log_a b.' },
  { q: 'Biết \\(\\log 2 = a\\). Khi đó \\(\\log 20\\) bằng', opts: ['1 + a', '10a', '2a', '20a'], ans: 0, sol: '\\log 10 + \\log 2.' },
  { q: '\\(\\log_4 8\\) bằng', opts: ['\\tfrac32', '2', '\\tfrac23', '\\tfrac12'], ans: 0, sol: '\\tfrac{\\log_2 8}{\\log_2 4} = \\tfrac32.' },
  { q: '\\(\\ln e^2 + \\log 100\\) bằng', opts: ['4', '2', '3', 'e^2 + 2'], ans: 0, sol: '2 + 2 = 4.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-19-best" />;
