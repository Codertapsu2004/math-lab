import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Thể tích khối chóp có diện tích đáy \\(S\\), chiều cao \\(h\\) là', opts: ['\\tfrac13 Sh', 'Sh', '\\tfrac12 Sh', '3Sh'], ans: 0, sol: '\\text{Công thức.}' },
  { q: 'Thể tích khối lập phương cạnh \\(2a\\) là', opts: ['8a^3', '2a^3', '4a^3', '6a^3'], ans: 0, sol: '(2a)^3 = 8a^3.' },
  { q: 'Hình chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(SA\\perp(ABCD)\\), \\(SA = 3a\\). Thể tích bằng', opts: ['a^3', '3a^3', '\\tfrac{a^3}{3}', '\\tfrac{a^3}{2}'], ans: 0, sol: '\\tfrac13\\cdot a^2\\cdot 3a.' },
  { q: 'Thể tích tứ diện đều cạnh \\(a\\) là', opts: ['\\tfrac{a^3\\sqrt2}{12}', '\\tfrac{a^3\\sqrt3}{12}', '\\tfrac{a^3\\sqrt2}{6}', '\\tfrac{a^3\\sqrt3}{4}'], ans: 0, sol: 'h = \\tfrac{a\\sqrt6}{3}.' },
  { q: 'Lăng trụ tam giác đều có cạnh đáy \\(a\\), cạnh bên \\(2a\\). Thể tích bằng', opts: ['\\tfrac{a^3\\sqrt3}{2}', '\\tfrac{a^3\\sqrt3}{4}', '\\tfrac{a^3\\sqrt3}{6}', 'a^3\\sqrt3'], ans: 0, sol: '\\tfrac{a^2\\sqrt3}{4}\\cdot 2a.' },
  { q: 'Tứ diện \\(OABC\\) có \\(OA, OB, OC\\) đôi một vuông góc, \\(OA = 2, OB = 3, OC = 4\\). Thể tích bằng', opts: ['4', '8', '24', '12'], ans: 0, sol: '\\tfrac16\\cdot 24.' },
  { q: 'Gấp đôi mọi cạnh của một khối chóp thì thể tích', opts: ['\\text{gấp 8 lần}', '\\text{gấp 2 lần}', '\\text{gấp 4 lần}', '\\text{không đổi}'], ans: 0, sol: '2^3 = 8.' },
  { q: 'Chóp cụt tứ giác đều có cạnh hai đáy 2 và 4, chiều cao 3. Thể tích bằng', opts: ['28', '30', '36', '20'], ans: 0, sol: '\\tfrac33(16 + 8 + 4).' },
  { q: 'Tứ diện \\(SABC\\) có thể tích \\(V\\); \\(M, N\\) là trung điểm \\(SA, SB\\). Thể tích \\(SMNC\\) bằng', opts: ['\\tfrac V4', '\\tfrac V2', '\\tfrac V8', '\\tfrac V3'], ans: 0, sol: '\\tfrac12\\cdot\\tfrac12.' },
  { q: 'Hình chóp tứ giác đều có tất cả các cạnh bằng \\(a\\). Thể tích bằng', opts: ['\\tfrac{a^3\\sqrt2}{6}', '\\tfrac{a^3\\sqrt2}{3}', '\\tfrac{a^3\\sqrt3}{6}', '\\tfrac{a^3}{3}'], ans: 0, sol: 'h = \\tfrac{a\\sqrt2}{2}.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-27-best" />;
