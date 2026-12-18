import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
const RAW: Q[] = [
  { q: 'Vectơ \\(\\vec u = 3\\vec i - 2\\vec j\\) có tọa độ là', opts: ['(3;\\,2)', '(3;\\,-2)', '(-2;\\,3)', '(-3;\\,2)'], ans: 1, sol: '\\vec u = x\\vec i + y\\vec j \\iff \\vec u = (x;\\,y).' },
  { q: 'Cho \\(A(1;\\,2),\\ B(4;\\,-1)\\). Tọa độ \\(\\overrightarrow{AB}\\) là', opts: ['(3;\\,-3)', '(5;\\,1)', '(-3;\\,3)', '(3;\\,3)'], ans: 0, sol: '(4 - 1;\\,-1 - 2) = (3;\\,-3).' },
  { q: 'Cho \\(\\vec a = (2;\\,-1),\\ \\vec b = (-3;\\,4)\\). \\(\\vec a + \\vec b\\) bằng', opts: ['(-1;\\,3)', '(5;\\,-5)', '(-1;\\,-3)', '(1;\\,3)'], ans: 0, sol: '(2 - 3;\\,-1 + 4) = (-1;\\,3).' },
  { q: 'Cho \\(\\vec a = (1;\\,3)\\). \\(-2\\vec a\\) bằng', opts: ['(-2;\\,3)', '(-2;\\,-6)', '(2;\\,6)', '(-1;\\,-6)'], ans: 1, sol: '(-2\\cdot 1;\\,-2\\cdot 3).' },
  { q: 'Trung điểm của \\(A(-2;\\,5),\\ B(4;\\,1)\\) là', opts: ['(1;\\,3)', '(2;\\,6)', '(3;\\,-2)', '(1;\\,2)'], ans: 0, sol: '\\left(\\tfrac{-2 + 4}{2};\\,\\tfrac{5 + 1}{2}\\right) = (1;\\,3).' },
  { q: 'Trọng tâm tam giác \\(A(1;\\,2),\\ B(3;\\,-4),\\ C(5;\\,8)\\) là', opts: ['(3;\\,2)', '(9;\\,6)', '(3;\\,6)', '(4;\\,2)'], ans: 0, sol: '\\left(\\tfrac{9}{3};\\,\\tfrac{6}{3}\\right) = (3;\\,2).' },
  { q: 'Độ dài vectơ \\(\\vec u = (-3;\\,4)\\) là', opts: ['1', '5', '7', '25'], ans: 1, sol: '\\sqrt{9 + 16} = 5.' },
  { q: 'Hai vectơ \\(\\vec a = (2;\\,m)\\) và \\(\\vec b = (4;\\,6)\\) cùng phương khi', opts: ['m = 3', 'm = 12', 'm = -3', 'm = \\tfrac43'], ans: 0, sol: '\\tfrac{2}{4} = \\tfrac{m}{6} \\Rightarrow m = 3.' },
  { q: 'Cho \\(A(1;\\,1),\\ B(3;\\,2),\\ C(4;\\,5)\\). Tọa độ \\(D\\) để \\(ABCD\\) là hình bình hành là', opts: ['(2;\\,4)', '(6;\\,6)', '(0;\\,-2)', '(2;\\,2)'], ans: 0, sol: '\\overrightarrow{AD} = \\overrightarrow{BC} = (1;\\,3) \\Rightarrow D(2;\\,4).' },
  { q: 'Khoảng cách giữa \\(A(1;\\,-2)\\) và \\(B(4;\\,2)\\) là', opts: ['5', '\\sqrt{7}', '25', '\\sqrt{13}'], ans: 0, sol: 'AB = \\sqrt{3^2 + 4^2} = 5.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-10-best" />;
