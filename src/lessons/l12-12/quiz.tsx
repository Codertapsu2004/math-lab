import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: '\\(\\int_0^1 3x^2 dx\\) bằng', opts: ['1', '3', '\\tfrac13', '6'], ans: 0, sol: '[x^3]_0^1' },
  { q: '\\(\\int_1^2 2x\\,dx\\) bằng', opts: ['3', '4', '2', '1'], ans: 0, sol: '4 - 1' },
  { q: '\\(\\int_0^\\pi \\sin x\\,dx\\) bằng', opts: ['2', '0', '1', '-2'], ans: 0, sol: '[-\\cos x]_0^\\pi' },
  { q: '\\(\\int_1^e \\tfrac{dx}{x}\\) bằng', opts: ['1', 'e', '0', 'e - 1'], ans: 0, sol: '\\ln e - \\ln 1' },
  { q: '\\(\\int_0^2 f = 3\\), \\(\\int_2^5 f = 4\\). \\(\\int_0^5 f\\) bằng', opts: ['7', '1', '-1', '12'], ans: 0, sol: '3 + 4' },
  { q: '\\(\\int_1^4 f = 6\\). \\(\\int_4^1 f\\) bằng', opts: ['-6', '6', '0', '\\tfrac16'], ans: 0, sol: '\\text{Đổi cận đổi dấu}' },
  { q: '\\(\\int_0^1 f = 2\\), \\(\\int_0^1 g = 5\\). \\(\\int_0^1 (3f - g)\\) bằng', opts: ['1', '-1', '11', '6'], ans: 0, sol: '6 - 5' },
  { q: '\\(\\int_{-2}^{2} x^5 dx\\) bằng', opts: ['0', '\\tfrac{64}{3}', '32', '-\\tfrac{64}{3}'], ans: 0, sol: '\\text{Hàm lẻ, đoạn đối xứng}' },
  { q: '\\(\\int_0^1 e^x dx\\) bằng', opts: ['e - 1', 'e', '1', 'e + 1'], ans: 0, sol: 'e^1 - e^0' },
  { q: '\\(\\int_0^2 |x - 1|\\,dx\\) bằng', opts: ['1', '0', '2', '\\tfrac12'], ans: 0, sol: '\\tfrac12 + \\tfrac12' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-12-best" />;
