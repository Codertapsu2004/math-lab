import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho \(A(1;\,2;\,3)\), \(B(3;\,0;\,-1)\). Điểm \(M\) thuộc mặt phẳng \((Oxy)\) sao cho \(A, B, M\) thẳng hàng là`, opts: [r`\left(\tfrac52;\,\tfrac12;\,0\right)`, r`(2;\,1;\,0)`, r`(3;\,0;\,0)`, r`\left(\tfrac32;\,\tfrac32;\,0\right)`], ans: 0, sol: r`M = A + t(2;\,-2;\,-4), \ 3 - 4t = 0 \Rightarrow t = \tfrac34.` },
  { lv: 'VD', q: r`Hình hộp \(ABCD.A'B'C'D'\) có \(A(0;\,0;\,0)\), \(B(2;\,0;\,0)\), \(D(0;\,3;\,0)\), \(A'(0;\,0;\,4)\). Tọa độ \(C'\) là`, opts: [r`(2;\,3;\,4)`, r`(2;\,3;\,0)`, r`(0;\,3;\,4)`, r`(2;\,0;\,4)`], ans: 0, sol: r`\overrightarrow{AC'} = \overrightarrow{AB} + \overrightarrow{AD} + \overrightarrow{AA'}.` },
  { q: '\\(A(1;\\ 0;\\ 2)\\), \\(B(3;\\ -1;\\ 5)\\). \\(\\overrightarrow{AB}\\) bằng', opts: ['(2;\\ -1;\\ 3)', '(-2;\\ 1;\\ -3)', '(4;\\ -1;\\ 7)', '(2;\\ 1;\\ 3)'], ans: 0, sol: 'B - A' },
  { lv: 'VDC', q: r`Cho \(A(2;\,1;\,-1)\), \(B(0;\,3;\,3)\). Điểm \(M\) thuộc mặt phẳng \((Oxy)\) sao cho \(MA^2 + MB^2\) nhỏ nhất là`, opts: [r`(1;\,2;\,0)`, r`(1;\,2;\,1)`, r`(2;\,1;\,0)`, r`(0;\,3;\,0)`], ans: 0, sol: r`I(1;2;1) \text{ trung điểm } AB: \ MA^2 + MB^2 = 2MI^2 + \tfrac{AB^2}{2}, \text{ nhỏ nhất khi } M \text{ là hình chiếu của } I \text{ lên } (Oxy).` },
  { q: 'Hình chiếu của \\(M(4;\\ 5;\\ 6)\\) lên trục \\(Oy\\) là', opts: ['(0;\\ 5;\\ 0)', '(4;\\ 0;\\ 6)', '(0;\\ 0;\\ 5)', '(5;\\ 0;\\ 0)'], ans: 0, sol: '\\text{Chỉ giữ } y' },
  { q: 'Khoảng cách từ \\(M(3;\\ 4;\\ 7)\\) đến trục \\(Oz\\) bằng', opts: ['5', '7', '\\sqrt{74}', '4'], ans: 0, sol: '\\sqrt{9 + 16}' },
  { q: 'Điểm đối xứng với \\(M(1;\\ -2;\\ 4)\\) qua \\((Oxz)\\) là', opts: ['(1;\\ 2;\\ 4)', '(-1;\\ -2;\\ 4)', '(1;\\ -2;\\ -4)', '(-1;\\ 2;\\ -4)'], ans: 0, sol: '\\text{Đổi dấu } y' },
  { q: 'Điểm nào thuộc mặt phẳng \\((Oyz)\\)?', opts: ['(0;\\ 2;\\ 3)', '(2;\\ 0;\\ 3)', '(2;\\ 3;\\ 0)', '(1;\\ 1;\\ 1)'], ans: 0, sol: 'x = 0' },
  { q: 'Khoảng cách từ \\(M(1;\\ 2;\\ -5)\\) đến \\((Oxy)\\) bằng', opts: ['5', '-5', '\\sqrt5', '1'], ans: 0, sol: '|z|' },
  { q: '\\(ABCD\\) hình bình hành, \\(A(0;0;0), B(1;2;0), C(3;3;1)\\). Tọa độ \\(D\\) là', opts: ['(2;\\ 1;\\ 1)', '(4;\\ 5;\\ 1)', '(-2;\\ -1;\\ -1)', '(2;\\ 1;\\ 0)'], ans: 0, sol: 'D = A + C - B' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-7-best" />;
