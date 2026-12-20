import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: '\\(\\int x^4 dx\\) bằng', opts: ['\\tfrac{x^5}{5} + C', '4x^3 + C', 'x^5 + C', '\\tfrac{x^4}{4} + C'], ans: 0, sol: '\\tfrac{x^{4+1}}{4+1}' },
  { q: '\\(\\int \\cos x\\,dx\\) bằng', opts: ['\\sin x + C', '-\\sin x + C', '\\cos x + C', '-\\cos x + C'], ans: 0, sol: '(\\sin x)\' = \\cos x' },
  { q: '\\(\\int \\tfrac{1}{x}dx\\) trên \\((0; +\\infty)\\) bằng', opts: ['\\ln x + C', '-\\tfrac{1}{x^2} + C', 'e^x + C', '\\tfrac1x + C'], ans: 0, sol: '(\\ln x)\' = \\tfrac1x' },
  { q: '\\(\\int (3x^2 - 4x)dx\\) bằng', opts: ['x^3 - 2x^2 + C', '6x - 4 + C', 'x^3 - 4x^2 + C', '3x^3 - 2x^2 + C'], ans: 0, sol: '\\text{Từng hạng tử}' },
  { q: '\\(\\int e^x dx\\) bằng', opts: ['e^x + C', 'xe^{x-1} + C', '\\tfrac{e^{x+1}}{x+1} + C', 'e^x\\ln x + C'], ans: 0, sol: '(e^x)\' = e^x' },
  { q: '\\(\\int 3^x dx\\) bằng', opts: ['\\tfrac{3^x}{\\ln 3} + C', '3^x\\ln 3 + C', 'x3^{x-1} + C', '3^x + C'], ans: 0, sol: '\\int a^x dx = \\tfrac{a^x}{\\ln a}' },
  { q: '\\(F\'(x) = 2x\\), \\(F(1) = 5\\). \\(F(2)\\) bằng', opts: ['8', '4', '9', '5'], ans: 0, sol: 'F = x^2 + 4' },
  { q: '\\(\\int \\tfrac{dx}{\\cos^2 x}\\) bằng', opts: ['\\tan x + C', '\\cot x + C', '-\\tan x + C', '\\tfrac{1}{\\cos x} + C'], ans: 0, sol: '(\\tan x)\' = \\tfrac{1}{\\cos^2 x}' },
  { q: '\\(\\int \\sin x\\,dx\\) bằng', opts: ['-\\cos x + C', '\\cos x + C', '\\sin x + C', '-\\sin x + C'], ans: 0, sol: '(-\\cos x)\' = \\sin x' },
  { q: 'Hàm nào là một nguyên hàm của \\(f(x) = 2x + 1\\)?', opts: ['x^2 + x + 7', '2', 'x^2 + 1', '2x^2 + x'], ans: 0, sol: '(x^2 + x + 7)\' = 2x + 1' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-11-best" />;
