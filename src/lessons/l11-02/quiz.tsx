import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho \(\cos\alpha = \tfrac35\) với \(0 < \alpha < \tfrac{\pi}{2}\). Giá trị \(\cos\left(\alpha + \tfrac{\pi}{3}\right)\) là`, opts: [r`\tfrac{3 - 4\sqrt3}{10}`, r`\tfrac{3 + 4\sqrt3}{10}`, r`\tfrac{4 - 3\sqrt3}{10}`, r`\tfrac{4 + 3\sqrt3}{10}`], ans: 0, sol: r`\sin\alpha = \tfrac45. \ \cos\alpha\cos\tfrac\pi3 - \sin\alpha\sin\tfrac\pi3 = \tfrac{3}{10} - \tfrac{4\sqrt3}{10}.` },
  { q: '\\(\\sin 75^\\circ\\) bằng', opts: ['\\tfrac{\\sqrt6 + \\sqrt2}{4}', '\\tfrac{\\sqrt6 - \\sqrt2}{4}', '\\tfrac{\\sqrt3 + 1}{2}', '\\tfrac{\\sqrt2}{2}'], ans: 0, sol: '\\sin 45^\\circ\\cos 30^\\circ + \\cos 45^\\circ\\sin 30^\\circ.' },
  { lv: 'VD', q: r`Rút gọn \(\dfrac{\sin 2x}{1 + \cos 2x}\) (với điều kiện xác định).`, opts: [r`\tan x`, r`\cot x`, r`\sin x`, r`2\tan x`], ans: 0, sol: r`\dfrac{2\sin x\cos x}{2\cos^2 x} = \tan x.` },
  { q: 'Cho \\(\\sin a = \\tfrac13\\). Khi đó \\(\\cos 2a\\) bằng', opts: ['\\tfrac79', '-\\tfrac79', '\\tfrac23', '\\tfrac89'], ans: 0, sol: '1 - 2\\cdot\\tfrac19 = \\tfrac79.' },
  { lv: 'VDC', q: r`Tam giác \(ABC\) có \(\cos A = \tfrac45\) và \(\cos B = \tfrac{5}{13}\). Giá trị \(\cos C\) là`, opts: [r`\tfrac{16}{65}`, r`-\tfrac{16}{65}`, r`\tfrac{56}{65}`, r`-\tfrac{56}{65}`], ans: 0, sol: r`\sin A = \tfrac35,\ \sin B = \tfrac{12}{13}. \ \cos C = -\cos(A + B) = -\left(\tfrac{20}{65} - \tfrac{36}{65}\right) = \tfrac{16}{65}.` },
  { q: 'Cho \\(\\tan a = 2\\), \\(\\tan b = 3\\). \\(\\tan(a + b)\\) bằng', opts: ['-1', '1', '5', '-\\tfrac15'], ans: 0, sol: '\\tfrac{5}{1 - 6} = -1.' },
  { q: '\\(\\cos 3x + \\cos x\\) bằng', opts: ['2\\cos 2x\\cos x', '2\\sin 2x\\sin x', '\\cos 4x', '2\\cos 4x\\cos 2x'], ans: 0, sol: '2\\cos\\tfrac{3x + x}{2}\\cos\\tfrac{3x - x}{2}.' },
  { q: '\\(2\\sin x\\cos x\\cos 2x\\) bằng', opts: ['\\tfrac12\\sin 4x', '\\sin 4x', '\\sin 2x', '\\tfrac12\\cos 4x'], ans: 0, sol: '\\sin 2x\\cos 2x = \\tfrac12\\sin 4x.' },
  { q: '\\(\\cos^2 15^\\circ - \\sin^2 15^\\circ\\) bằng', opts: ['\\tfrac{\\sqrt3}{2}', '\\tfrac12', '1', '\\tfrac{\\sqrt2}{2}'], ans: 0, sol: '\\cos 30^\\circ.' },
  { q: '\\(\\sin a\\cos b\\) bằng', opts: ['\\tfrac12[\\sin(a - b) + \\sin(a + b)]', '\\tfrac12[\\cos(a - b) + \\cos(a + b)]', '\\sin(a + b)', '\\tfrac12[\\sin(a + b) - \\sin(a - b)]'], ans: 0, sol: '\\text{Tích thành tổng.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-02-best" />;
