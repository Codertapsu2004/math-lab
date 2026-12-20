import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Một vectơ pháp tuyến của \\(2x - y + 3z - 1 = 0\\) là', opts: ['(2;\\ -1;\\ 3)', '(2;\\ 1;\\ 3)', '(-1;\\ 3;\\ -1)', '(2;\\ -1;\\ -1)'], ans: 0, sol: '\\text{Hệ số của } x, y, z' },
  { q: 'Mặt phẳng qua \\(M(1;\\ 2;\\ 0)\\), pháp tuyến \\((1;\\ 1;\\ 1)\\) là', opts: ['x + y + z - 3 = 0', 'x + y + z + 3 = 0', 'x + 2y - 3 = 0', 'x + y + z = 0'], ans: 0, sol: '(x - 1) + (y - 2) + z = 0' },
  { q: 'Mặt phẳng qua \\(A(2;0;0), B(0;3;0), C(0;0;4)\\) là', opts: ['\\tfrac x2 + \\tfrac y3 + \\tfrac z4 = 1', '2x + 3y + 4z = 1', '\\tfrac x2 + \\tfrac y3 + \\tfrac z4 = 0', 'x + y + z = 9'], ans: 0, sol: '\\text{Đoạn chắn}' },
  { q: 'Khoảng cách từ \\(O\\) đến \\(x + 2y + 2z - 6 = 0\\) là', opts: ['2', '6', '3', '1'], ans: 0, sol: '\\tfrac{6}{3}' },
  { q: 'Mặt phẳng \\((Oxz)\\) có phương trình', opts: ['y = 0', 'x = 0', 'z = 0', 'x + z = 0'], ans: 0, sol: '\\text{Mọi điểm có tung độ } 0' },
  { q: 'Điểm nào thuộc \\(x - y + 2z - 3 = 0\\)?', opts: ['(1;\\ 0;\\ 1)', '(1;\\ 1;\\ 1)', '(0;\\ 0;\\ 1)', '(3;\\ 1;\\ 0)'], ans: 0, sol: '1 - 0 + 2 - 3 = 0' },
  { q: '\\(x + y - z = 0\\) và \\(2x + 2y - 2z + 1 = 0\\)', opts: ['\\text{song song}', '\\text{trùng nhau}', '\\text{vuông góc}', '\\text{cắt nhau}'], ans: 0, sol: '\\text{Pháp tuyến tỉ lệ, } d \\text{ không tỉ lệ}' },
  { q: '\\(\\vec u = (1;0;0)\\), \\(\\vec v = (0;1;1)\\) nằm trên \\((P)\\). Pháp tuyến của \\((P)\\) là', opts: ['(0;\\ -1;\\ 1)', '(1;\\ 1;\\ 1)', '(1;\\ 0;\\ 1)', '(0;\\ 1;\\ 1)'], ans: 0, sol: '[\\vec u, \\vec v]' },
  { q: '\\(x + my + z = 0\\) vuông góc \\(x - y + 2z = 0\\) khi \\(m\\) bằng', opts: ['3', '-3', '1', '2'], ans: 0, sol: '1 - m + 2 = 0' },
  { q: 'Mặt trung trực của \\(AB\\), \\(A(0;0;0)\\), \\(B(2;0;0)\\) là', opts: ['x = 1', 'x = 2', 'y = 1', 'x + y = 1'], ans: 0, sol: '\\text{Qua } (1;0;0), \\vec n = (1;0;0)' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-14-best" />;
