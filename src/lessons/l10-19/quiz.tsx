import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Đường thẳng \(d\) đi qua \(M(1;\,2)\), cắt \(Ox\), \(Oy\) tại \(A\), \(B\) sao cho \(M\) là trung điểm \(AB\). Phương trình của \(d\) là`, opts: [r`2x + y - 4 = 0`, r`x + 2y - 5 = 0`, r`2x - y = 0`, r`x + y - 3 = 0`], ans: 0, sol: r`A(2;0),\ B(0;4): \ \tfrac x2 + \tfrac y4 = 1 \Leftrightarrow 2x + y - 4 = 0.` },
  { lv: 'VD', q: r`Cho tam giác \(ABC\) với \(A(1;\,2)\), \(B(3;\,0)\), \(C(-1;\,-2)\). Đường trung tuyến kẻ từ \(A\) có phương trình là`, opts: [r`x - 1 = 0`, r`y - 2 = 0`, r`x + y - 3 = 0`, r`x - y + 1 = 0`], ans: 0, sol: r`\text{Trung điểm } BC \text{ là } M(1;\,-1), \text{ cùng hoành độ với } A.` },
  { q: 'Đường thẳng \\(\\begin{cases} x = 1 + 2t \\\\ y = -3 + t \\end{cases}\\) đi qua điểm', opts: ['(2;\\,1)', '(3;\\,-2)', '(1;\\,3)', '(-1;\\,-3)'], ans: 1, sol: 't = 1: (3;\\,-2).' },
  { q: 'Đường thẳng qua \\(A(1;\\,1)\\) và \\(B(3;\\,5)\\) có hệ số góc', opts: ['2', '\\tfrac12', '-2', '4'], ans: 0, sol: '\\tfrac{5 - 1}{3 - 1} = 2.' },
  { q: 'Đường thẳng qua \\(M(2;\\,-1)\\) nhận \\(\\vec n = (1;\\,3)\\) làm vectơ pháp tuyến là', opts: ['x + 3y + 1 = 0', 'x + 3y - 1 = 0', '3x + y - 5 = 0', '2x - y + 1 = 0'], ans: 0, sol: '(x - 2) + 3(y + 1) = 0 \\iff x + 3y + 1 = 0.' },
  { q: 'Đường thẳng nào song song với \\(x - 2y + 3 = 0\\)?', opts: ['2x - 4y + 1 = 0', '2x + y = 0', 'x + 2y = 0', '-x - 2y + 3 = 0'], ans: 0, sol: '(2;\\,-4) = 2(1;\\,-2),\\ c \\text{ khác tỉ lệ}.' },
  { q: 'Đường thẳng qua \\(O\\) vuông góc với \\(2x + y - 4 = 0\\) là', opts: ['x - 2y = 0', '2x + y = 0', 'x + 2y = 0', 'y = 2x'], ans: 0, sol: '\\vec n = (1;\\,-2) \\text{ (là vectơ chỉ phương của đường đã cho)}.' },
  { lv: 'VDC', q: r`Có bao nhiêu đường thẳng đi qua \(M(2;\,1)\), cắt hai trục tọa độ tại \(A\), \(B\) (khác \(O\)) sao cho tam giác \(OAB\) vuông cân?`, opts: ['2', '1', '4', '3'], ans: 0, sol: r`\text{Tam giác } OAB \text{ vuông cân tại } O \Leftrightarrow OA = OB \Leftrightarrow \text{hệ số góc } \pm 1: \ x + y - 3 = 0,\ x - y - 1 = 0.` },
  { q: 'Điểm \\(M(m;\\,2)\\) thuộc đường \\(2x - y + 4 = 0\\) khi', opts: ['m = -1', 'm = 1', 'm = 3', 'm = -3'], ans: 0, sol: '2m - 2 + 4 = 0 \\Rightarrow m = -1.' },
  { q: 'Phương trình tham số của đường qua \\(A(0;\\,1)\\), vectơ chỉ phương \\((2;\\,-1)\\) là', opts: ['\\begin{cases} x = 2t \\\\ y = 1 - t \\end{cases}', '\\begin{cases} x = 2 \\\\ y = -1 + t \\end{cases}', '\\begin{cases} x = 2t \\\\ y = 1 + t \\end{cases}', '\\begin{cases} x = t \\\\ y = 2 - t \\end{cases}'], ans: 0, sol: 'x = 0 + 2t,\\ y = 1 - t.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-19-best" />;
