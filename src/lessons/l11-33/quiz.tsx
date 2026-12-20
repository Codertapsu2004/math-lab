import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Đạo hàm cấp hai của \\(y = x^3\\) là', opts: ['6x', '3x^2', '6', 'x'], ans: 0, sol: 'y\' = 3x^2.' },
  { q: 'Đạo hàm cấp hai của \\(y = \\sin x\\) là', opts: ['-\\sin x', '\\sin x', '\\cos x', '-\\cos x'], ans: 0, sol: '(\\cos x)\' = -\\sin x.' },
  { q: 'Đạo hàm cấp hai của \\(y = e^{2x}\\) là', opts: ['4e^{2x}', '2e^{2x}', 'e^{2x}', '4xe^{2x}'], ans: 0, sol: '2\\cdot 2e^{2x}.' },
  { q: '\\(s(t) = t^3 - 3t^2 + 5t\\). Gia tốc tại \\(t = 2\\) là', opts: ['6', '5', '0', '12'], ans: 0, sol: 's\'\' = 6t - 6.' },
  { q: 'Gia tốc tức thời của chuyển động \\(s(t)\\) là', opts: ['s\'\'(t)', 's\'(t)', 's(t)', '\\tfrac{s(t)}{t}'], ans: 0, sol: 'a = v\' = s\'\'.' },
  { q: 'Đạo hàm cấp hai của \\(y = 5x + 3\\) là', opts: ['0', '5', '3', '5x'], ans: 0, sol: 'y\' = 5.' },
  { q: 'Đạo hàm cấp hai của \\(y = \\ln x\\) là', opts: ['-\\tfrac1{x^2}', '\\tfrac1{x^2}', '\\tfrac1x', '\\ln x'], ans: 0, sol: '\\left(\\tfrac1x\\right)\' = -\\tfrac1{x^2}.' },
  { q: '\\(f(x) = x^4\\). \\(f\'\'(1)\\) bằng', opts: ['12', '4', '24', '1'], ans: 0, sol: '12x^2.' },
  { q: 'Hàm \\(y = \\cos 3x\\) thỏa mãn', opts: ['y\'\' + 9y = 0', 'y\'\' - 9y = 0', 'y\'\' + 3y = 0', 'y\'\' = y'], ans: 0, sol: 'y\'\' = -9\\cos 3x.' },
  { q: '\\(s(t) = t^3 - 6t^2\\). Gia tốc bằng 0 tại', opts: ['t = 2', 't = 4', 't = 0', 't = 6'], ans: 0, sol: '6t - 12 = 0.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-33-best" />;
