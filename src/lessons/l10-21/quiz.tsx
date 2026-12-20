import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Đường tròn đi qua ba điểm \(A(1;\,2)\), \(B(5;\,2)\), \(C(1;\,-3)\) có phương trình là`, opts: [r`(x - 3)^2 + \left(y + \tfrac12\right)^2 = \tfrac{41}{4}`, r`(x - 3)^2 + \left(y - \tfrac12\right)^2 = \tfrac{41}{4}`, r`(x + 3)^2 + \left(y + \tfrac12\right)^2 = 41`, r`(x - 3)^2 + (y + 2)^2 = 41`], ans: 0, sol: r`\overrightarrow{AB} \cdot \overrightarrow{AC} = 0: \text{ vuông tại } A, \text{ tâm là trung điểm } BC\ (3;\,-\tfrac12),\ R^2 = \tfrac{16 + 25}{4}.` },
  { lv: 'VD', q: r`Các tiếp tuyến của đường tròn \((x - 1)^2 + (y + 2)^2 = 25\) song song với đường thẳng \(3x + 4y = 0\) là`, opts: [r`3x + 4y + 30 = 0 \text{ và } 3x + 4y - 20 = 0`, r`3x + 4y + 20 = 0 \text{ và } 3x + 4y - 30 = 0`, r`3x + 4y - 20 = 0`, r`3x + 4y \pm 25 = 0`], ans: 0, sol: r`3x + 4y + c = 0: \ \dfrac{|3 - 8 + c|}{5} = 5 \Leftrightarrow c - 5 = \pm 25.` },
  { q: 'Phương trình nào là phương trình đường tròn?', opts: ['x^2 + y^2 - 2x - 3 = 0', 'x^2 + 2y^2 - 1 = 0', 'x^2 + y^2 + 2xy = 4', 'x^2 + y^2 + 4 = 0'], ans: 0, sol: '1 + 0 + 3 = 4 > 0.' },
  { q: 'Đường tròn \\(x^2 + y^2 - 6x + 2y + 6 = 0\\) có bán kính', opts: ['2', '4', '\\sqrt{6}', '16'], ans: 0, sol: 'a = 3,\\ b = -1,\\ R = \\sqrt{9 + 1 - 6} = 2.' },
  { lv: 'VDC', q: r`Đường thẳng \(d: x + y + m = 0\) cắt đường tròn \(x^2 + y^2 = 4\) tại hai điểm \(A\), \(B\) sao cho tam giác \(OAB\) vuông tại \(O\). Giá trị của \(m\) là`, opts: [r`m = \pm 2`, r`m = \pm\sqrt2`, r`m = \pm 4`, r`m = 2`], ans: 0, sol: r`OA = OB = 2, \text{ vuông tại } O \Rightarrow d(O, d) = \tfrac{2}{\sqrt2} = \sqrt2: \ \tfrac{|m|}{\sqrt2} = \sqrt2.` },
  { q: 'Đường tròn đường kính \\(AB\\) với \\(A(-1;\\,0)\\), \\(B(3;\\,0)\\) là', opts: ['(x - 1)^2 + y^2 = 4', '(x + 1)^2 + y^2 = 4', '(x - 1)^2 + y^2 = 16', 'x^2 + y^2 = 4'], ans: 0, sol: 'I(1;\\,0),\\ R = 2.' },
  { q: 'Điểm nào nằm trên đường tròn \\(x^2 + y^2 = 25\\)?', opts: ['(3;\\,-4)', '(2;\\,3)', '(5;\\,5)', '(0;\\,4)'], ans: 0, sol: '9 + 16 = 25.' },
  { q: 'Đường tròn tâm \\(I(2;\\,1)\\) tiếp xúc với \\(3x - 4y + 8 = 0\\) có bán kính', opts: ['2', '10', '\\tfrac{8}{5}', '1'], ans: 0, sol: '\\tfrac{|6 - 4 + 8|}{5} = 2.' },
  { q: 'Tiếp tuyến của \\(x^2 + y^2 = 25\\) tại \\(M(3;\\,4)\\) là', opts: ['3x + 4y - 25 = 0', '4x - 3y = 0', '3x + 4y = 0', '3x - 4y + 7 = 0'], ans: 0, sol: '3(x - 3) + 4(y - 4) = 0.' },
  { q: '\\(x^2 + y^2 - 2x + 4y + m = 0\\) là đường tròn khi', opts: ['m < 5', 'm > 5', 'm \\le 5', 'm < -5'], ans: 0, sol: '1 + 4 - m > 0.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-21-best" />;
