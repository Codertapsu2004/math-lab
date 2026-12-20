import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho \(A(1;\,2)\), \(B(3;\,-1)\), \(C(-2;\,4)\). Tọa độ điểm \(D\) để \(ABDC\) là hình bình hành là`, opts: [r`(0;\,1)`, r`(4;\,-3)`, r`(-4;\,7)`, r`(2;\,5)`], ans: 0, sol: r`ABDC \text{ là hình bình hành} \Leftrightarrow \overrightarrow{AB} = \overrightarrow{CD}: \ D = C + (2;\,-3) = (0;\,1).` },
  { q: 'Cho \\(A(1;\\,2),\\ B(4;\\,-1)\\). Tọa độ \\(\\overrightarrow{AB}\\) là', opts: ['(3;\\,-3)', '(5;\\,1)', '(-3;\\,3)', '(3;\\,3)'], ans: 0, sol: '(4 - 1;\\,-1 - 2) = (3;\\,-3).' },
  { lv: 'VD', q: r`Cho \(A(2;\,1)\), \(B(5;\,5)\). Điểm \(M\) trên trục \(Ox\) sao cho tam giác \(MAB\) cân tại \(M\) là`, opts: [r`(7{,}5;\,0)`, r`(3{,}5;\,0)`, r`(-7{,}5;\,0)`, r`(5;\,0)`], ans: 0, sol: r`MA^2 = MB^2: (x - 2)^2 + 1 = (x - 5)^2 + 25 \Leftrightarrow 6x = 45.` },
  { lv: 'VDC', q: r`Cho \(A(1;\,1)\), \(B(4;\,5)\). Điểm \(M\) trên trục \(Oy\) sao cho \(MA + MB\) nhỏ nhất có tọa độ là`, opts: [r`(0;\,1{,}8)`, r`(0;\,2)`, r`(0;\,1)`, r`(0;\,-1{,}8)`], ans: 0, sol: r`A, B \text{ cùng phía } Oy. \ A'(-1;1) \text{ đối xứng } A \text{ qua } Oy. \ A'B: y = 1 + \tfrac45(x + 1), \ x = 0 \Rightarrow y = 1{,}8.` },
  { q: 'Trung điểm của \\(A(-2;\\,5),\\ B(4;\\,1)\\) là', opts: ['(1;\\,3)', '(2;\\,6)', '(3;\\,-2)', '(1;\\,2)'], ans: 0, sol: '\\left(\\tfrac{-2 + 4}{2};\\,\\tfrac{5 + 1}{2}\\right) = (1;\\,3).' },
  { q: 'Trọng tâm tam giác \\(A(1;\\,2),\\ B(3;\\,-4),\\ C(5;\\,8)\\) là', opts: ['(3;\\,2)', '(9;\\,6)', '(3;\\,6)', '(4;\\,2)'], ans: 0, sol: '\\left(\\tfrac{9}{3};\\,\\tfrac{6}{3}\\right) = (3;\\,2).' },
  { q: 'Độ dài vectơ \\(\\vec u = (-3;\\,4)\\) là', opts: ['1', '5', '7', '25'], ans: 1, sol: '\\sqrt{9 + 16} = 5.' },
  { q: 'Hai vectơ \\(\\vec a = (2;\\,m)\\) và \\(\\vec b = (4;\\,6)\\) cùng phương khi', opts: ['m = 3', 'm = 12', 'm = -3', 'm = \\tfrac43'], ans: 0, sol: '\\tfrac{2}{4} = \\tfrac{m}{6} \\Rightarrow m = 3.' },
  { q: 'Cho \\(A(1;\\,1),\\ B(3;\\,2),\\ C(4;\\,5)\\). Tọa độ \\(D\\) để \\(ABCD\\) là hình bình hành là', opts: ['(2;\\,4)', '(6;\\,6)', '(0;\\,-2)', '(2;\\,2)'], ans: 0, sol: '\\overrightarrow{AD} = \\overrightarrow{BC} = (1;\\,3) \\Rightarrow D(2;\\,4).' },
  { q: 'Khoảng cách giữa \\(A(1;\\,-2)\\) và \\(B(4;\\,2)\\) là', opts: ['5', '\\sqrt{7}', '25', '\\sqrt{13}'], ans: 0, sol: 'AB = \\sqrt{3^2 + 4^2} = 5.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-10-best" />;
