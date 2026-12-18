import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
const RAW: Q[] = [
  { q: 'Tâm của đường tròn \\((x + 2)^2 + (y - 3)^2 = 9\\) là', opts: ['(-2;\\,3)', '(2;\\,-3)', '(-2;\\,-3)', '(3;\\,-2)'], ans: 0, sol: 'a = -2,\\ b = 3.' },
  { q: 'Bán kính của đường tròn \\((x + 2)^2 + (y - 3)^2 = 9\\) là', opts: ['3', '9', '81', '\\sqrt3'], ans: 0, sol: 'R^2 = 9.' },
  { q: 'Phương trình nào là phương trình đường tròn?', opts: ['x^2 + y^2 - 2x - 3 = 0', 'x^2 + 2y^2 - 1 = 0', 'x^2 + y^2 + 2xy = 4', 'x^2 + y^2 + 4 = 0'], ans: 0, sol: '1 + 0 + 3 = 4 > 0.' },
  { q: 'Đường tròn \\(x^2 + y^2 - 6x + 2y + 6 = 0\\) có bán kính', opts: ['2', '4', '\\sqrt{6}', '16'], ans: 0, sol: 'a = 3,\\ b = -1,\\ R = \\sqrt{9 + 1 - 6} = 2.' },
  { q: 'Đường tròn tâm \\(O\\), bán kính 5 là', opts: ['x^2 + y^2 = 25', 'x^2 + y^2 = 5', '(x - 5)^2 + (y - 5)^2 = 0', 'x + y = 5'], ans: 0, sol: 'R^2 = 25.' },
  { q: 'Đường tròn đường kính \\(AB\\) với \\(A(-1;\\,0)\\), \\(B(3;\\,0)\\) là', opts: ['(x - 1)^2 + y^2 = 4', '(x + 1)^2 + y^2 = 4', '(x - 1)^2 + y^2 = 16', 'x^2 + y^2 = 4'], ans: 0, sol: 'I(1;\\,0),\\ R = 2.' },
  { q: 'Điểm nào nằm trên đường tròn \\(x^2 + y^2 = 25\\)?', opts: ['(3;\\,-4)', '(2;\\,3)', '(5;\\,5)', '(0;\\,4)'], ans: 0, sol: '9 + 16 = 25.' },
  { q: 'Đường tròn tâm \\(I(2;\\,1)\\) tiếp xúc với \\(3x - 4y + 8 = 0\\) có bán kính', opts: ['2', '10', '\\tfrac{8}{5}', '1'], ans: 0, sol: '\\tfrac{|6 - 4 + 8|}{5} = 2.' },
  { q: 'Tiếp tuyến của \\(x^2 + y^2 = 25\\) tại \\(M(3;\\,4)\\) là', opts: ['3x + 4y - 25 = 0', '4x - 3y = 0', '3x + 4y = 0', '3x - 4y + 7 = 0'], ans: 0, sol: '3(x - 3) + 4(y - 4) = 0.' },
  { q: '\\(x^2 + y^2 - 2x + 4y + m = 0\\) là đường tròn khi', opts: ['m < 5', 'm > 5', 'm \\le 5', 'm < -5'], ans: 0, sol: '1 + 4 - m > 0.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-21-best" />;
