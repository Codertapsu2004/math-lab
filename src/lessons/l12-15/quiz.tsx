import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Một vectơ chỉ phương của \\(\\tfrac{x - 1}{2} = \\tfrac{y + 1}{-1} = \\tfrac{z}{3}\\) là', opts: ['(2;\\ -1;\\ 3)', '(1;\\ -1;\\ 0)', '(2;\\ 1;\\ 3)', '(-1;\\ 1;\\ 0)'], ans: 0, sol: '\\text{Các mẫu số}' },
  { lv: 'VD', q: r`Đường thẳng đi qua \(A(1;\,-1;\,2)\) và song song với \(d: \dfrac{x - 2}{1} = \dfrac{y}{2} = \dfrac{z + 1}{-3}\) có phương trình`, opts: [r`\dfrac{x - 1}{1} = \dfrac{y + 1}{2} = \dfrac{z - 2}{-3}`, r`\dfrac{x + 1}{1} = \dfrac{y - 1}{2} = \dfrac{z + 2}{-3}`, r`\dfrac{x - 1}{2} = \dfrac{y + 1}{0} = \dfrac{z - 2}{-1}`, r`\dfrac{x - 1}{1} = \dfrac{y + 1}{-1} = \dfrac{z - 2}{2}`], ans: 0, sol: r`\text{Cùng vectơ chỉ phương } (1;\,2;\,-3).` },
  { q: 'Đường thẳng qua \\(A(1;2;3)\\), \\(B(3;2;1)\\) có chỉ phương', opts: ['(1;\\ 0;\\ -1)', '(1;\\ 1;\\ 1)', '(4;\\ 4;\\ 4)', '(2;\\ 2;\\ -2)'], ans: 0, sol: '\\tfrac12\\overrightarrow{AB}' },
  { q: 'Điểm nào thuộc \\(x = 1 + t,\\ y = 2 - t,\\ z = 3t\\)?', opts: ['(2;\\ 1;\\ 3)', '(2;\\ 3;\\ 3)', '(1;\\ 2;\\ 3)', '(0;\\ 1;\\ 3)'], ans: 0, sol: 't = 1' },
  { lv: 'VD', q: r`Hình chiếu vuông góc của \(A(1;\,2;\,3)\) lên đường thẳng \(d: x = t,\ y = t,\ z = 0\) là`, opts: [r`\left(\tfrac32;\,\tfrac32;\,0\right)`, r`(1;\,1;\,0)`, r`(2;\,2;\,0)`, r`(1;\,2;\,0)`], ans: 0, sol: r`H(t;t;0): \ \overrightarrow{AH} \cdot (1;1;0) = (t - 1) + (t - 2) = 0.` },
  { q: 'Đường thẳng qua \\(O\\) vuông góc với \\(x + 2y - z = 0\\) có chỉ phương', opts: ['(1;\\ 2;\\ -1)', '(1;\\ 2;\\ 1)', '(2;\\ -1;\\ 0)', '(0;\\ 1;\\ 2)'], ans: 0, sol: '\\vec u = \\vec n' },
  { q: 'Giao điểm của \\(x = t,\\ y = t,\\ z = t\\) với \\(x + y + z - 3 = 0\\) là', opts: ['(1;\\ 1;\\ 1)', '(3;\\ 3;\\ 3)', '(0;\\ 0;\\ 0)', '(1;\\ 1;\\ 0)'], ans: 0, sol: '3t = 3' },
  { q: 'Hai đường có chỉ phương \\((1;2;3)\\) và \\((2;4;6)\\), không có điểm chung. Chúng', opts: ['\\text{song song}', '\\text{cắt nhau}', '\\text{chéo nhau}', '\\text{trùng nhau}'], ans: 0, sol: '\\text{Cùng phương}' },
  { q: '\\(d_1: x = t, y = 0, z = 0\\) và \\(d_2: x = 0, y = s, z = 2\\)', opts: ['\\text{chéo nhau}', '\\text{cắt nhau}', '\\text{song song}', '\\text{trùng nhau}'], ans: 0, sol: '[\\vec i, \\vec j]\\cdot(0;0;2) = 2' },
  { lv: 'VDC', q: r`Vị trí tương đối của \(d_1: x = 1 + t,\ y = 2t,\ z = 3 - t\) và \(d_2: x = 2 + s,\ y = 2 + 2s,\ z = 2 - s\) là`, opts: [r`\text{trùng nhau}`, r`\text{song song}`, r`\text{cắt nhau}`, r`\text{chéo nhau}`], ans: 0, sol: r`\text{Cùng chỉ phương } (1;2;-1). \text{ Điểm } (1;0;3) \in d_1 \text{ ứng với } s = -1 \text{ trên } d_2.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-15-best" />;
