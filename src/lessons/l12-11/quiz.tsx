import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Họ nguyên hàm của \(f(x) = (2x + 1)^2\) là`, opts: [r`\tfrac43x^3 + 2x^2 + x + C`, r`\tfrac{(2x + 1)^3}{3} + C`, r`4x^3 + 4x^2 + x + C`, r`\tfrac43x^3 + x + C`], ans: 0, sol: r`(2x + 1)^2 = 4x^2 + 4x + 1.` },
  { lv: 'VD', q: r`Gọi \(F(x)\) là nguyên hàm của \(f(x) = e^x + 2x\) thỏa mãn \(F(0) = 2\). Giá trị \(F(1)\) là`, opts: [r`e + 2`, r`e + 1`, 'e', r`e + 3`], ans: 0, sol: r`F(x) = e^x + x^2 + C,\ F(0) = 1 + C = 2 \Rightarrow C = 1.` },
  { q: '\\(\\int \\tfrac{1}{x}dx\\) trên \\((0; +\\infty)\\) bằng', opts: ['\\ln x + C', '-\\tfrac{1}{x^2} + C', 'e^x + C', '\\tfrac1x + C'], ans: 0, sol: '(\\ln x)\' = \\tfrac1x' },
  { q: '\\(\\int (3x^2 - 4x)dx\\) bằng', opts: ['x^3 - 2x^2 + C', '6x - 4 + C', 'x^3 - 4x^2 + C', '3x^3 - 2x^2 + C'], ans: 0, sol: '\\text{Từng hạng tử}' },
  { q: '\\(\\int e^x dx\\) bằng', opts: ['e^x + C', 'xe^{x-1} + C', '\\tfrac{e^{x+1}}{x+1} + C', 'e^x\\ln x + C'], ans: 0, sol: '(e^x)\' = e^x' },
  { q: '\\(\\int 3^x dx\\) bằng', opts: ['\\tfrac{3^x}{\\ln 3} + C', '3^x\\ln 3 + C', 'x3^{x-1} + C', '3^x + C'], ans: 0, sol: '\\int a^x dx = \\tfrac{a^x}{\\ln a}' },
  { q: '\\(F\'(x) = 2x\\), \\(F(1) = 5\\). \\(F(2)\\) bằng', opts: ['8', '4', '9', '5'], ans: 0, sol: 'F = x^2 + 4' },
  { q: '\\(\\int \\tfrac{dx}{\\cos^2 x}\\) bằng', opts: ['\\tan x + C', '\\cot x + C', '-\\tan x + C', '\\tfrac{1}{\\cos x} + C'], ans: 0, sol: '(\\tan x)\' = \\tfrac{1}{\\cos^2 x}' },
  { lv: 'VDC', q: r`Hàm số \(f(x)\) có \(f'(x) = 3x^2 - 6x\) và đồ thị đi qua \((0;\,2)\). Giá trị nhỏ nhất của \(f(x)\) trên đoạn \([0;\,3]\) là`, opts: ['-2', '2', '0', '-4'], ans: 0, sol: r`f(x) = x^3 - 3x^2 + 2; \ f(0) = 2,\ f(2) = -2,\ f(3) = 2.` },
  { q: 'Hàm nào là một nguyên hàm của \\(f(x) = 2x + 1\\)?', opts: ['x^2 + x + 7', '2', 'x^2 + 1', '2x^2 + x'], ans: 0, sol: '(x^2 + x + 7)\' = 2x + 1' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-11-best" />;
