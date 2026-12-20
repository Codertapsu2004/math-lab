import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: '\\(\\cos(a + b)\\) bằng', opts: ['\\cos a\\cos b - \\sin a\\sin b', '\\cos a\\cos b + \\sin a\\sin b', '\\sin a\\cos b + \\cos a\\sin b', '\\cos a + \\cos b'], ans: 0, sol: '\\text{Công thức cộng.}' },
  { q: '\\(\\sin 75^\\circ\\) bằng', opts: ['\\tfrac{\\sqrt6 + \\sqrt2}{4}', '\\tfrac{\\sqrt6 - \\sqrt2}{4}', '\\tfrac{\\sqrt3 + 1}{2}', '\\tfrac{\\sqrt2}{2}'], ans: 0, sol: '\\sin 45^\\circ\\cos 30^\\circ + \\cos 45^\\circ\\sin 30^\\circ.' },
  { q: '\\(\\sin 2a\\) bằng', opts: ['2\\sin a\\cos a', '2\\sin a', '\\sin^2 a - \\cos^2 a', '1 - 2\\sin^2 a'], ans: 0, sol: '\\text{Công thức nhân đôi.}' },
  { q: 'Cho \\(\\sin a = \\tfrac13\\). Khi đó \\(\\cos 2a\\) bằng', opts: ['\\tfrac79', '-\\tfrac79', '\\tfrac23', '\\tfrac89'], ans: 0, sol: '1 - 2\\cdot\\tfrac19 = \\tfrac79.' },
  { q: '\\(\\sin^2 x\\) bằng', opts: ['\\tfrac{1 - \\cos 2x}{2}', '\\tfrac{1 + \\cos 2x}{2}', '\\tfrac{\\sin 2x}{2}', '1 - \\cos 2x'], ans: 0, sol: '\\text{Công thức hạ bậc.}' },
  { q: 'Cho \\(\\tan a = 2\\), \\(\\tan b = 3\\). \\(\\tan(a + b)\\) bằng', opts: ['-1', '1', '5', '-\\tfrac15'], ans: 0, sol: '\\tfrac{5}{1 - 6} = -1.' },
  { q: '\\(\\cos 3x + \\cos x\\) bằng', opts: ['2\\cos 2x\\cos x', '2\\sin 2x\\sin x', '\\cos 4x', '2\\cos 4x\\cos 2x'], ans: 0, sol: '2\\cos\\tfrac{3x + x}{2}\\cos\\tfrac{3x - x}{2}.' },
  { q: '\\(2\\sin x\\cos x\\cos 2x\\) bằng', opts: ['\\tfrac12\\sin 4x', '\\sin 4x', '\\sin 2x', '\\tfrac12\\cos 4x'], ans: 0, sol: '\\sin 2x\\cos 2x = \\tfrac12\\sin 4x.' },
  { q: '\\(\\cos^2 15^\\circ - \\sin^2 15^\\circ\\) bằng', opts: ['\\tfrac{\\sqrt3}{2}', '\\tfrac12', '1', '\\tfrac{\\sqrt2}{2}'], ans: 0, sol: '\\cos 30^\\circ.' },
  { q: '\\(\\sin a\\cos b\\) bằng', opts: ['\\tfrac12[\\sin(a - b) + \\sin(a + b)]', '\\tfrac12[\\cos(a - b) + \\cos(a + b)]', '\\sin(a + b)', '\\tfrac12[\\sin(a + b) - \\sin(a - b)]'], ans: 0, sol: '\\text{Tích thành tổng.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-02-best" />;
