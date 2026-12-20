import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Giới hạn \(\lim\limits_{x \to 2}\dfrac{x^2 - 4}{x^2 - 3x + 2}\) bằng`, opts: ['4', '2', '1', '0'], ans: 0, sol: r`\dfrac{(x - 2)(x + 2)}{(x - 2)(x - 1)} = \dfrac{x + 2}{x - 1} \to 4.` },
  { q: '\\(\\lim_{x \\to 1} \\dfrac{x^2 - 1}{x - 1}\\) bằng', opts: ['2', '0', '1', '\\text{Không tồn tại}'], ans: 0, sol: '\\lim_{x \\to 1} (x + 1) = 2.' },
  { q: '\\(\\lim_{x \\to -2} \\dfrac{x^2 + 3x + 2}{x + 2}\\) bằng', opts: ['-1', '1', '0', '-3'], ans: 0, sol: '\\lim_{x \\to -2} (x + 1) = -1.' },
  { q: '\\(\\lim_{x \\to 0} \\dfrac{\\sqrt{x + 4} - 2}{x}\\) bằng', opts: ['\\tfrac14', '\\tfrac12', '4', '0'], ans: 0, sol: '\\tfrac{1}{\\sqrt{x + 4} + 2} \\to \\tfrac14.' },
  { lv: 'VD', q: r`Giới hạn \(\lim\limits_{x \to +\infty}\left(\sqrt{x^2 + 1} - x\right)\) bằng`, opts: ['0', '1', r`+\infty`, r`\tfrac12`], ans: 0, sol: r`\dfrac{1}{\sqrt{x^2 + 1} + x} \to 0.` },
  { lv: 'VDC', q: r`Biết \(\lim\limits_{x \to 1}\dfrac{x^2 + ax + b}{x - 1} = 3\). Giá trị của \(a + 2b\) là`, opts: ['-3', '3', '-1', '1'], ans: 0, sol: r`\text{Giới hạn hữu hạn nên } 1 + a + b = 0; \ x^2 + ax + b = (x - 1)(x + 1 + a) \Rightarrow 2 + a = 3. \ a = 1,\ b = -2.` },
  { q: '\\(\\lim_{x \\to 3^+} \\dfrac{1}{x - 3}\\) bằng', opts: ['+\\infty', '-\\infty', '0', '3'], ans: 0, sol: 'x - 3 \\to 0^+.' },
  { q: '\\(\\lim_{x \\to 1^-} \\dfrac{2x}{x - 1}\\) bằng', opts: ['-\\infty', '+\\infty', '2', '0'], ans: 0, sol: '2x \\to 2 > 0,\\ x - 1 \\to 0^-.' },
  { q: 'Cho \\(f(x) = x + 2\\) với \\(x < 0\\) và \\(f(x) = x^2 + m\\) với \\(x \\ge 0\\). \\(f\\) có giới hạn tại 0 khi \\(m\\) bằng', opts: ['2', '0', '-2', '4'], ans: 0, sol: '\\text{Giới hạn trái } 2,\\ \\text{giới hạn phải } m.' },
  { q: '\\(\\lim_{x \\to +\\infty} \\dfrac{x^2 + x}{3x^2 - 1}\\) bằng', opts: ['\\tfrac13', '1', '0', '-1'], ans: 0, sol: '\\tfrac{1 + 1/x}{3 - 1/x^2} \\to \\tfrac13.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-16-best" />;
