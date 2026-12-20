import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Đạo hàm của \\(y = x^4 - 3x^2 + 2\\) là', opts: ['4x^3 - 6x', '4x^3 - 3x', 'x^3 - 6x', '4x^3 - 6x + 2'], ans: 0, sol: '\\text{Đạo hàm từng hạng tử.}' },
  { lv: 'VD', q: r`Đạo hàm của hàm số \(y = x\sqrt{x^2 + 1}\) là`, opts: [r`\dfrac{2x^2 + 1}{\sqrt{x^2 + 1}}`, r`\dfrac{x^2}{\sqrt{x^2 + 1}}`, r`\sqrt{x^2 + 1} + 1`, r`\dfrac{2x^2 - 1}{\sqrt{x^2 + 1}}`], ans: 0, sol: r`\sqrt{x^2 + 1} + x \cdot \dfrac{x}{\sqrt{x^2 + 1}}.` },
  { q: 'Đạo hàm của \\(y = \\sin 2x\\) là', opts: ['2\\cos 2x', '\\cos 2x', '-2\\cos 2x', '2\\sin 2x'], ans: 0, sol: '(\\sin u)\' = u\'\\cos u.' },
  { lv: 'VD', q: r`Cho \(f(x) = \ln(x^2 + 1)\). Giá trị \(f'(1)\) là`, opts: ['1', r`\tfrac12`, '2', r`\ln 2`], ans: 0, sol: r`f'(x) = \dfrac{2x}{x^2 + 1}.` },
  { q: 'Đạo hàm của \\(y = e^{3x}\\) là', opts: ['3e^{3x}', 'e^{3x}', '3xe^{3x}', 'e^{3x}\\ln 3'], ans: 0, sol: '(e^u)\' = u\'e^u.' },
  { lv: 'VDC', q: r`Cho \(f(x) = \dfrac{x^2 + x + 1}{x + 1}\). Tập nghiệm của bất phương trình \(f'(x) < 0\) là`, opts: [r`(-2;\,0) \setminus \{-1\}`, r`(-2;\,0)`, r`(0;\,2)`, r`(-\infty;\,-2)`], ans: 0, sol: r`f'(x) = \dfrac{x^2 + 2x}{(x + 1)^2} < 0 \Leftrightarrow -2 < x < 0, \ x \ne -1.` },
  { q: 'Đạo hàm của \\(y = \\tfrac{2x - 1}{x + 3}\\) là', opts: ['\\tfrac7{(x + 3)^2}', '\\tfrac{-7}{(x + 3)^2}', '\\tfrac{5}{(x + 3)^2}', '2'], ans: 0, sol: '\\tfrac{2\\cdot 3 - (-1)\\cdot 1}{(x + 3)^2}.' },
  { q: 'Đạo hàm của \\(y = (3x + 1)^4\\) là', opts: ['12(3x + 1)^3', '4(3x + 1)^3', '3(3x + 1)^3', '12(3x + 1)^4'], ans: 0, sol: '4(3x + 1)^3\\cdot 3.' },
  { q: 'Đạo hàm của \\(y = 2^x\\) là', opts: ['2^x\\ln 2', '2^x', 'x2^{x-1}', '\\tfrac{2^x}{\\ln 2}'], ans: 0, sol: '(a^x)\' = a^x\\ln a.' },
  { q: 'Đạo hàm của \\(y = x\\sin x\\) là', opts: ['\\sin x + x\\cos x', 'x\\cos x', '\\cos x', '\\sin x - x\\cos x'], ans: 0, sol: '\\text{Quy tắc tích.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-32-best" />;
