import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Tích phân \(\displaystyle\int_0^2(x^2 - 2x + 3)\,dx\) bằng`, opts: [r`\tfrac{14}{3}`, '2', '6', r`\tfrac{10}{3}`], ans: 0, sol: r`\tfrac83 - 4 + 6 = \tfrac{14}{3}.` },
  { lv: 'VD', q: r`Cho \(f(x) = 2x\) khi \(x \le 1\) và \(f(x) = 3x^2 - 1\) khi \(x > 1\). Tích phân \(\displaystyle\int_0^2 f(x)\,dx\) bằng`, opts: ['7', '8', '6', '5'], ans: 0, sol: r`\int_0^1 2x\,dx + \int_1^2(3x^2 - 1)\,dx = 1 + 6.` },
  { q: '\\(\\int_0^\\pi \\sin x\\,dx\\) bằng', opts: ['2', '0', '1', '-2'], ans: 0, sol: '[-\\cos x]_0^\\pi' },
  { q: '\\(\\int_1^e \\tfrac{dx}{x}\\) bằng', opts: ['1', 'e', '0', 'e - 1'], ans: 0, sol: '\\ln e - \\ln 1' },
  { q: '\\(\\int_0^2 f = 3\\), \\(\\int_2^5 f = 4\\). \\(\\int_0^5 f\\) bằng', opts: ['7', '1', '-1', '12'], ans: 0, sol: '3 + 4' },
  { q: '\\(\\int_1^4 f = 6\\). \\(\\int_4^1 f\\) bằng', opts: ['-6', '6', '0', '\\tfrac16'], ans: 0, sol: '\\text{Đổi cận đổi dấu}' },
  { q: '\\(\\int_0^1 f = 2\\), \\(\\int_0^1 g = 5\\). \\(\\int_0^1 (3f - g)\\) bằng', opts: ['1', '-1', '11', '6'], ans: 0, sol: '6 - 5' },
  { q: '\\(\\int_{-2}^{2} x^5 dx\\) bằng', opts: ['0', '\\tfrac{64}{3}', '32', '-\\tfrac{64}{3}'], ans: 0, sol: '\\text{Hàm lẻ, đoạn đối xứng}' },
  { lv: 'VDC', q: r`Tìm số thực \(a > 0\) thỏa mãn \(\displaystyle\int_0^a (2x - 1)\,dx = 6\).`, opts: [r`a = 3`, r`a = 2`, r`a = 6`, r`a = 4`], ans: 0, sol: r`a^2 - a = 6 \Leftrightarrow a = 3 \text{ hoặc } a = -2; \text{ lấy } a > 0.` },
  { q: '\\(\\int_0^2 |x - 1|\\,dx\\) bằng', opts: ['1', '0', '2', '\\tfrac12'], ans: 0, sol: '\\tfrac12 + \\tfrac12' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-12-best" />;
