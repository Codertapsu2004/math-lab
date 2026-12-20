import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Với \(a > 0\), rút gọn \(P = \dfrac{a^{\frac13} \cdot \sqrt a}{a^{\frac16}}\).`, opts: [r`a^{\frac23}`, 'a', r`a^{\frac12}`, r`a^{\frac56}`], ans: 0, sol: r`\tfrac13 + \tfrac12 - \tfrac16 = \tfrac23.` },
  { q: '\\(8^{\\frac23}\\) bằng', opts: ['4', '2', '\\tfrac{16}{3}', '16'], ans: 0, sol: '(2^3)^{\\frac23} = 2^2.' },
  { q: '\\(a^{\\frac12}\\cdot a^{\\frac13}\\) (với \\(a > 0\\)) bằng', opts: ['a^{\\frac56}', 'a^{\\frac16}', 'a^{\\frac25}', 'a^{\\frac23}'], ans: 0, sol: '\\tfrac12 + \\tfrac13 = \\tfrac56.' },
  { q: '\\(\\sqrt[3]{a^2}\\) (với \\(a > 0\\)) viết dưới dạng lũy thừa là', opts: ['a^{\\frac23}', 'a^{\\frac32}', 'a^6', 'a^{-\\frac23}'], ans: 0, sol: 'a^{\\frac mn} = \\sqrt[n]{a^m}.' },
  { lv: 'VD', q: r`Khẳng định nào sau đây đúng?`, opts: [r`(0{,}5)^{\sqrt3} < (0{,}5)^{1{,}7}`, r`(0{,}5)^{\sqrt3} > (0{,}5)^{1{,}7}`, r`2^{\sqrt3} < 2^{1{,}7}`, r`3^{-\sqrt2} > 3^{-1{,}4}`], ans: 0, sol: r`\sqrt3 \approx 1{,}732 > 1{,}7. \text{ Cơ số nhỏ hơn 1 thì lũy thừa giảm khi số mũ tăng; cơ số lớn hơn 1 thì ngược lại.}` },
  { q: '\\(\\sqrt[5]{-32}\\) bằng', opts: ['-2', '2', '\\text{không tồn tại}', '-\\tfrac{32}{5}'], ans: 0, sol: '(-2)^5 = -32.' },
  { q: '\\((0{,}25)^{-\\frac12}\\) bằng', opts: ['2', '\\tfrac12', '-\\tfrac12', '4'], ans: 0, sol: '(2^{-2})^{-\\frac12} = 2.' },
  { lv: 'VDC', q: r`Cho \(9^x + 9^{-x} = 23\). Giá trị của \(3^x + 3^{-x}\) là`, opts: ['5', r`\sqrt{23}`, '25', '21'], ans: 0, sol: r`(3^x + 3^{-x})^2 = 9^x + 9^{-x} + 2 = 25, \text{ mà } 3^x + 3^{-x} > 0.` },
  { q: '\\(\\left(a^{\\frac34}\\right)^{\\frac43}\\) bằng', opts: ['a', 'a^2', 'a^{\\frac{25}{12}}', '1'], ans: 0, sol: '\\tfrac34\\cdot\\tfrac43 = 1.' },
  { q: '\\(\\dfrac{a^{\\sqrt2 + 1}}{a^{\\sqrt2 - 1}}\\) (với \\(a > 0\\)) bằng', opts: ['a^2', 'a', 'a^{2\\sqrt2}', '1'], ans: 0, sol: '(\\sqrt2 + 1) - (\\sqrt2 - 1) = 2.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-18-best" />;
