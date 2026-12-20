import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho hình chóp \(S.ABC\) có đáy vuông tại \(B\), \(AB = 3\), \(BC = 4\), \(SA \perp (ABC)\) và góc giữa \(SC\) với đáy bằng \(45^\circ\). Thể tích khối chóp là`, opts: ['10', '30', '20', '15'], ans: 0, sol: r`AC = 5,\ SA = AC\tan 45^\circ = 5. \ V = \tfrac13 \cdot 6 \cdot 5 = 10.` },
  { lv: 'VD', q: r`Lăng trụ đứng \(ABC.A'B'C'\) có đáy là tam giác đều cạnh 2, góc giữa \(A'B\) và đáy bằng \(60^\circ\). Thể tích khối lăng trụ là`, opts: ['6', r`2\sqrt3`, '12', '3'], ans: 0, sol: r`AA' = 2\tan 60^\circ = 2\sqrt3,\ S_{đáy} = \sqrt3. \ V = 6.` },
  { q: 'Hình chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(SA\\perp(ABCD)\\), \\(SA = 3a\\). Thể tích bằng', opts: ['a^3', '3a^3', '\\tfrac{a^3}{3}', '\\tfrac{a^3}{2}'], ans: 0, sol: '\\tfrac13\\cdot a^2\\cdot 3a.' },
  { q: 'Thể tích tứ diện đều cạnh \\(a\\) là', opts: ['\\tfrac{a^3\\sqrt2}{12}', '\\tfrac{a^3\\sqrt3}{12}', '\\tfrac{a^3\\sqrt2}{6}', '\\tfrac{a^3\\sqrt3}{4}'], ans: 0, sol: 'h = \\tfrac{a\\sqrt6}{3}.' },
  { q: 'Lăng trụ tam giác đều có cạnh đáy \\(a\\), cạnh bên \\(2a\\). Thể tích bằng', opts: ['\\tfrac{a^3\\sqrt3}{2}', '\\tfrac{a^3\\sqrt3}{4}', '\\tfrac{a^3\\sqrt3}{6}', 'a^3\\sqrt3'], ans: 0, sol: '\\tfrac{a^2\\sqrt3}{4}\\cdot 2a.' },
  { q: 'Tứ diện \\(OABC\\) có \\(OA, OB, OC\\) đôi một vuông góc, \\(OA = 2, OB = 3, OC = 4\\). Thể tích bằng', opts: ['4', '8', '24', '12'], ans: 0, sol: '\\tfrac16\\cdot 24.' },
  { lv: 'VDC', q: r`Hình chóp tứ giác đều có cạnh đáy \(a\), góc giữa mặt bên và mặt đáy bằng \(60^\circ\). Thể tích khối chóp là`, opts: [r`\tfrac{a^3\sqrt3}{6}`, r`\tfrac{a^3\sqrt3}{2}`, r`\tfrac{a^3\sqrt3}{3}`, r`\tfrac{a^3}{6}`], ans: 0, sol: r`h = \tfrac a2 \tan 60^\circ = \tfrac{a\sqrt3}{2}. \ V = \tfrac13 a^2 \cdot \tfrac{a\sqrt3}{2}.` },
  { q: 'Chóp cụt tứ giác đều có cạnh hai đáy 2 và 4, chiều cao 3. Thể tích bằng', opts: ['28', '30', '36', '20'], ans: 0, sol: '\\tfrac33(16 + 8 + 4).' },
  { q: 'Tứ diện \\(SABC\\) có thể tích \\(V\\); \\(M, N\\) là trung điểm \\(SA, SB\\). Thể tích \\(SMNC\\) bằng', opts: ['\\tfrac V4', '\\tfrac V2', '\\tfrac V8', '\\tfrac V3'], ans: 0, sol: '\\tfrac12\\cdot\\tfrac12.' },
  { q: 'Hình chóp tứ giác đều có tất cả các cạnh bằng \\(a\\). Thể tích bằng', opts: ['\\tfrac{a^3\\sqrt2}{6}', '\\tfrac{a^3\\sqrt2}{3}', '\\tfrac{a^3\\sqrt3}{6}', '\\tfrac{a^3}{3}'], ans: 0, sol: 'h = \\tfrac{a\\sqrt2}{2}.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-27-best" />;
