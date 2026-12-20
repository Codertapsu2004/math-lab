import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Một vectơ chỉ phương của \\(\\tfrac{x - 1}{2} = \\tfrac{y + 1}{-1} = \\tfrac{z}{3}\\) là', opts: ['(2;\\ -1;\\ 3)', '(1;\\ -1;\\ 0)', '(2;\\ 1;\\ 3)', '(-1;\\ 1;\\ 0)'], ans: 0, sol: '\\text{Các mẫu số}' },
  { q: 'Đường thẳng trên đi qua điểm', opts: ['(1;\\ -1;\\ 0)', '(-1;\\ 1;\\ 0)', '(2;\\ -1;\\ 3)', '(1;\\ 1;\\ 0)'], ans: 0, sol: '\\text{Tử số bằng } 0' },
  { q: 'Đường thẳng qua \\(A(1;2;3)\\), \\(B(3;2;1)\\) có chỉ phương', opts: ['(1;\\ 0;\\ -1)', '(1;\\ 1;\\ 1)', '(4;\\ 4;\\ 4)', '(2;\\ 2;\\ -2)'], ans: 0, sol: '\\tfrac12\\overrightarrow{AB}' },
  { q: 'Điểm nào thuộc \\(x = 1 + t,\\ y = 2 - t,\\ z = 3t\\)?', opts: ['(2;\\ 1;\\ 3)', '(2;\\ 3;\\ 3)', '(1;\\ 2;\\ 3)', '(0;\\ 1;\\ 3)'], ans: 0, sol: 't = 1' },
  { q: 'Trục \\(Oz\\) có phương trình', opts: ['x = 0,\\ y = 0,\\ z = t', 'x = t,\\ y = 0,\\ z = 0', 'x = t,\\ y = t,\\ z = 0', 'z = 0'], ans: 0, sol: '\\text{Qua } O, \\vec u = \\vec k' },
  { q: 'Đường thẳng qua \\(O\\) vuông góc với \\(x + 2y - z = 0\\) có chỉ phương', opts: ['(1;\\ 2;\\ -1)', '(1;\\ 2;\\ 1)', '(2;\\ -1;\\ 0)', '(0;\\ 1;\\ 2)'], ans: 0, sol: '\\vec u = \\vec n' },
  { q: 'Giao điểm của \\(x = t,\\ y = t,\\ z = t\\) với \\(x + y + z - 3 = 0\\) là', opts: ['(1;\\ 1;\\ 1)', '(3;\\ 3;\\ 3)', '(0;\\ 0;\\ 0)', '(1;\\ 1;\\ 0)'], ans: 0, sol: '3t = 3' },
  { q: 'Hai đường có chỉ phương \\((1;2;3)\\) và \\((2;4;6)\\), không có điểm chung. Chúng', opts: ['\\text{song song}', '\\text{cắt nhau}', '\\text{chéo nhau}', '\\text{trùng nhau}'], ans: 0, sol: '\\text{Cùng phương}' },
  { q: '\\(d_1: x = t, y = 0, z = 0\\) và \\(d_2: x = 0, y = s, z = 2\\)', opts: ['\\text{chéo nhau}', '\\text{cắt nhau}', '\\text{song song}', '\\text{trùng nhau}'], ans: 0, sol: '[\\vec i, \\vec j]\\cdot(0;0;2) = 2' },
  { q: 'Giao tuyến của \\(x = 0\\) và \\(y = 0\\) có chỉ phương', opts: ['(0;\\ 0;\\ 1)', '(1;\\ 0;\\ 0)', '(0;\\ 1;\\ 0)', '(1;\\ 1;\\ 0)'], ans: 0, sol: '[\\vec i, \\vec j]' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-15-best" />;
