import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Đạo hàm cấp hai của hàm số \(y = \dfrac{x}{x + 1}\) là`, opts: [r`\dfrac{-2}{(x + 1)^3}`, r`\dfrac{2}{(x + 1)^3}`, r`\dfrac{1}{(x + 1)^2}`, r`\dfrac{-1}{(x + 1)^2}`], ans: 0, sol: r`y' = \dfrac{1}{(x + 1)^2},\ y'' = \dfrac{-2}{(x + 1)^3}.` },
  { q: 'Đạo hàm cấp hai của \\(y = \\sin x\\) là', opts: ['-\\sin x', '\\sin x', '\\cos x', '-\\cos x'], ans: 0, sol: '(\\cos x)\' = -\\sin x.' },
  { q: 'Đạo hàm cấp hai của \\(y = e^{2x}\\) là', opts: ['4e^{2x}', '2e^{2x}', 'e^{2x}', '4xe^{2x}'], ans: 0, sol: '2\\cdot 2e^{2x}.' },
  { q: '\\(s(t) = t^3 - 3t^2 + 5t\\). Gia tốc tại \\(t = 2\\) là', opts: ['6', '5', '0', '12'], ans: 0, sol: 's\'\' = 6t - 6.' },
  { lv: 'VD', q: r`Một vật dao động với li độ \(x(t) = 4\cos 2t\) (cm). Gia tốc của vật tại \(t = 0\) là`, opts: [r`-16\ \text{cm/s}^2`, r`16\ \text{cm/s}^2`, r`0`, r`-8\ \text{cm/s}^2`], ans: 0, sol: r`x'' = -16\cos 2t.` },
  { lv: 'VDC', q: r`Một vật chuyển động theo quy luật \(s(t) = t^3 - 3t^2 - 9t\) (m). Tại thời điểm vận tốc bằng 0, gia tốc của vật bằng`, opts: [r`12\ \text{m/s}^2`, r`0`, r`-12\ \text{m/s}^2`, r`6\ \text{m/s}^2`], ans: 0, sol: r`v = 3t^2 - 6t - 9 = 0 \Rightarrow t = 3\ (t > 0); \ a = 6t - 6 = 12.` },
  { q: 'Đạo hàm cấp hai của \\(y = \\ln x\\) là', opts: ['-\\tfrac1{x^2}', '\\tfrac1{x^2}', '\\tfrac1x', '\\ln x'], ans: 0, sol: '\\left(\\tfrac1x\\right)\' = -\\tfrac1{x^2}.' },
  { q: '\\(f(x) = x^4\\). \\(f\'\'(1)\\) bằng', opts: ['12', '4', '24', '1'], ans: 0, sol: '12x^2.' },
  { q: 'Hàm \\(y = \\cos 3x\\) thỏa mãn', opts: ['y\'\' + 9y = 0', 'y\'\' - 9y = 0', 'y\'\' + 3y = 0', 'y\'\' = y'], ans: 0, sol: 'y\'\' = -9\\cos 3x.' },
  { q: '\\(s(t) = t^3 - 6t^2\\). Gia tốc bằng 0 tại', opts: ['t = 2', 't = 4', 't = 0', 't = 6'], ans: 0, sol: '6t - 12 = 0.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-33-best" />;
