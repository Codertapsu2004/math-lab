import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: '\\(3^{-2}\\) bằng', opts: ['\\tfrac19', '-9', '-6', '\\tfrac16'], ans: 0, sol: '\\tfrac{1}{3^2}.' },
  { q: '\\(8^{\\frac23}\\) bằng', opts: ['4', '2', '\\tfrac{16}{3}', '16'], ans: 0, sol: '(2^3)^{\\frac23} = 2^2.' },
  { q: '\\(a^{\\frac12}\\cdot a^{\\frac13}\\) (với \\(a > 0\\)) bằng', opts: ['a^{\\frac56}', 'a^{\\frac16}', 'a^{\\frac25}', 'a^{\\frac23}'], ans: 0, sol: '\\tfrac12 + \\tfrac13 = \\tfrac56.' },
  { q: '\\(\\sqrt[3]{a^2}\\) (với \\(a > 0\\)) viết dưới dạng lũy thừa là', opts: ['a^{\\frac23}', 'a^{\\frac32}', 'a^6', 'a^{-\\frac23}'], ans: 0, sol: 'a^{\\frac mn} = \\sqrt[n]{a^m}.' },
  { q: 'Số căn bậc 4 của 16 là', opts: ['2', '1', '0', '4'], ans: 0, sol: '\\pm 2.' },
  { q: '\\(\\sqrt[5]{-32}\\) bằng', opts: ['-2', '2', '\\text{không tồn tại}', '-\\tfrac{32}{5}'], ans: 0, sol: '(-2)^5 = -32.' },
  { q: '\\((0{,}25)^{-\\frac12}\\) bằng', opts: ['2', '\\tfrac12', '-\\tfrac12', '4'], ans: 0, sol: '(2^{-2})^{-\\frac12} = 2.' },
  { q: 'Khẳng định đúng là', opts: ['2^{\\sqrt3} > 2^{1{,}7}', '2^{\\sqrt3} < 2^{1{,}7}', '0{,}3^{\\sqrt2} > 0{,}3^{1{,}4}', '0{,}3^{2} > 0{,}3^{1}'], ans: 0, sol: '\\sqrt3 > 1{,}7,\\ 2 > 1.' },
  { q: '\\(\\left(a^{\\frac34}\\right)^{\\frac43}\\) bằng', opts: ['a', 'a^2', 'a^{\\frac{25}{12}}', '1'], ans: 0, sol: '\\tfrac34\\cdot\\tfrac43 = 1.' },
  { q: '\\(\\dfrac{a^{\\sqrt2 + 1}}{a^{\\sqrt2 - 1}}\\) (với \\(a > 0\\)) bằng', opts: ['a^2', 'a', 'a^{2\\sqrt2}', '1'], ans: 0, sol: '(\\sqrt2 + 1) - (\\sqrt2 - 1) = 2.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-18-best" />;
