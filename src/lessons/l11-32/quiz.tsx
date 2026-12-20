import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Đạo hàm của \\(y = x^4 - 3x^2 + 2\\) là', opts: ['4x^3 - 6x', '4x^3 - 3x', 'x^3 - 6x', '4x^3 - 6x + 2'], ans: 0, sol: '\\text{Đạo hàm từng hạng tử.}' },
  { q: '\\((uv)\'\\) bằng', opts: ['u\'v + uv\'', 'u\'v\'', 'u\'v - uv\'', 'uv\''], ans: 0, sol: '\\text{Quy tắc tích.}' },
  { q: 'Đạo hàm của \\(y = \\sin 2x\\) là', opts: ['2\\cos 2x', '\\cos 2x', '-2\\cos 2x', '2\\sin 2x'], ans: 0, sol: '(\\sin u)\' = u\'\\cos u.' },
  { q: 'Đạo hàm của \\(y = \\cos x\\) là', opts: ['-\\sin x', '\\sin x', '\\cos x', '-\\cos x'], ans: 0, sol: '\\text{Công thức.}' },
  { q: 'Đạo hàm của \\(y = e^{3x}\\) là', opts: ['3e^{3x}', 'e^{3x}', '3xe^{3x}', 'e^{3x}\\ln 3'], ans: 0, sol: '(e^u)\' = u\'e^u.' },
  { q: 'Đạo hàm của \\(y = \\ln x\\) là', opts: ['\\tfrac1x', 'x', '\\ln x', 'e^x'], ans: 0, sol: '\\text{Công thức.}' },
  { q: 'Đạo hàm của \\(y = \\tfrac{2x - 1}{x + 3}\\) là', opts: ['\\tfrac7{(x + 3)^2}', '\\tfrac{-7}{(x + 3)^2}', '\\tfrac{5}{(x + 3)^2}', '2'], ans: 0, sol: '\\tfrac{2\\cdot 3 - (-1)\\cdot 1}{(x + 3)^2}.' },
  { q: 'Đạo hàm của \\(y = (3x + 1)^4\\) là', opts: ['12(3x + 1)^3', '4(3x + 1)^3', '3(3x + 1)^3', '12(3x + 1)^4'], ans: 0, sol: '4(3x + 1)^3\\cdot 3.' },
  { q: 'Đạo hàm của \\(y = 2^x\\) là', opts: ['2^x\\ln 2', '2^x', 'x2^{x-1}', '\\tfrac{2^x}{\\ln 2}'], ans: 0, sol: '(a^x)\' = a^x\\ln a.' },
  { q: 'Đạo hàm của \\(y = x\\sin x\\) là', opts: ['\\sin x + x\\cos x', 'x\\cos x', '\\cos x', '\\sin x - x\\cos x'], ans: 0, sol: '\\text{Quy tắc tích.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-32-best" />;
