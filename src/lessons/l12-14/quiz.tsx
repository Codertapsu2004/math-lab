import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Mặt phẳng đi qua \(A(1;\,2;\,3)\) và song song với \((P): 2x - y + z - 1 = 0\) có phương trình`, opts: [r`2x - y + z - 3 = 0`, r`2x - y + z + 3 = 0`, r`x + 2y + 3z - 3 = 0`, r`2x - y + z - 1 = 0`], ans: 0, sol: r`2(x - 1) - (y - 2) + (z - 3) = 0.` },
  { q: 'Mặt phẳng qua \\(M(1;\\ 2;\\ 0)\\), pháp tuyến \\((1;\\ 1;\\ 1)\\) là', opts: ['x + y + z - 3 = 0', 'x + y + z + 3 = 0', 'x + 2y - 3 = 0', 'x + y + z = 0'], ans: 0, sol: '(x - 1) + (y - 2) + z = 0' },
  { q: 'Mặt phẳng qua \\(A(2;0;0), B(0;3;0), C(0;0;4)\\) là', opts: ['\\tfrac x2 + \\tfrac y3 + \\tfrac z4 = 1', '2x + 3y + 4z = 1', '\\tfrac x2 + \\tfrac y3 + \\tfrac z4 = 0', 'x + y + z = 9'], ans: 0, sol: '\\text{Đoạn chắn}' },
  { q: 'Khoảng cách từ \\(O\\) đến \\(x + 2y + 2z - 6 = 0\\) là', opts: ['2', '6', '3', '1'], ans: 0, sol: '\\tfrac{6}{3}' },
  { lv: 'VD', q: r`Mặt phẳng đi qua \(A(1;\,0;\,0)\), \(B(0;\,1;\,0)\) và vuông góc với \((Oxy)\) có phương trình`, opts: [r`x + y - 1 = 0`, r`x - y - 1 = 0`, r`x + y + z - 1 = 0`, r`z = 0`], ans: 0, sol: r`\text{Pháp tuyến } [\overrightarrow{AB}, \vec k] = (1;\,1;\,0).` },
  { lv: 'VDC', q: r`Mặt phẳng đi qua \(M(1;\,2;\,3)\), cắt các tia \(Ox, Oy, Oz\) tại \(A, B, C\) sao cho \(M\) là trọng tâm tam giác \(ABC\) có phương trình`, opts: [r`6x + 3y + 2z - 18 = 0`, r`x + 2y + 3z - 14 = 0`, r`3x + 2y + z - 10 = 0`, r`6x + 3y + 2z - 6 = 0`], ans: 0, sol: r`A(3;0;0),\ B(0;6;0),\ C(0;0;9): \ \tfrac x3 + \tfrac y6 + \tfrac z9 = 1.` },
  { q: '\\(x + y - z = 0\\) và \\(2x + 2y - 2z + 1 = 0\\)', opts: ['\\text{song song}', '\\text{trùng nhau}', '\\text{vuông góc}', '\\text{cắt nhau}'], ans: 0, sol: '\\text{Pháp tuyến tỉ lệ, } d \\text{ không tỉ lệ}' },
  { q: '\\(\\vec u = (1;0;0)\\), \\(\\vec v = (0;1;1)\\) nằm trên \\((P)\\). Pháp tuyến của \\((P)\\) là', opts: ['(0;\\ -1;\\ 1)', '(1;\\ 1;\\ 1)', '(1;\\ 0;\\ 1)', '(0;\\ 1;\\ 1)'], ans: 0, sol: '[\\vec u, \\vec v]' },
  { q: '\\(x + my + z = 0\\) vuông góc \\(x - y + 2z = 0\\) khi \\(m\\) bằng', opts: ['3', '-3', '1', '2'], ans: 0, sol: '1 - m + 2 = 0' },
  { q: 'Mặt trung trực của \\(AB\\), \\(A(0;0;0)\\), \\(B(2;0;0)\\) là', opts: ['x = 1', 'x = 2', 'y = 1', 'x + y = 1'], ans: 0, sol: '\\text{Qua } (1;0;0), \\vec n = (1;0;0)' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-14-best" />;
