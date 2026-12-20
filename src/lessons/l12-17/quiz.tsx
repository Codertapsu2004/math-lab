import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Mặt cầu \\((x - 1)^2 + (y + 2)^2 + z^2 = 9\\) có tâm', opts: ['(1;\\ -2;\\ 0)', '(-1;\\ 2;\\ 0)', '(1;\\ 2;\\ 0)', '(1;\\ -2;\\ 9)'], ans: 0, sol: '\\text{Đổi dấu}' },
  { q: 'Mặt cầu trên có bán kính', opts: ['3', '9', '81', '\\sqrt3'], ans: 0, sol: 'R^2 = 9' },
  { lv: 'VD', q: r`Mặt cầu tâm \(I(1;\,2;\,-1)\) tiếp xúc với mặt phẳng \(2x - 2y + z - 6 = 0\) có bán kính bằng`, opts: ['3', '9', '1', r`\sqrt3`], ans: 0, sol: r`\dfrac{|2 - 4 - 1 - 6|}{3} = 3.` },
  { q: 'Tâm của \\(x^2 + y^2 + z^2 - 2x + 4y - 6z + 5 = 0\\) là', opts: ['(1;\\ -2;\\ 3)', '(-1;\\ 2;\\ -3)', '(2;\\ -4;\\ 6)', '(1;\\ 2;\\ 3)'], ans: 0, sol: 'a = 1, b = -2, c = 3' },
  { q: 'Bán kính của mặt cầu trên là', opts: ['3', '9', '\\sqrt5', '\\sqrt{14}'], ans: 0, sol: '\\sqrt{1 + 4 + 9 - 5}' },
  { lv: 'VD', q: r`Phương trình \(x^2 + y^2 + z^2 - 2mx + 4y + 2z + 6m = 0\) là phương trình mặt cầu khi`, opts: [r`m < 1 \text{ hoặc } m > 5`, r`1 < m < 5`, r`m > 5`, r`m \ne 1`], ans: 0, sol: r`R^2 = m^2 + 4 + 1 - 6m > 0 \Leftrightarrow m^2 - 6m + 5 > 0.` },
  { q: 'Mặt cầu đường kính \\(AB\\), \\(A(1;0;0)\\), \\(B(3;0;0)\\) có tâm', opts: ['(2;\\ 0;\\ 0)', '(1;\\ 0;\\ 0)', '(4;\\ 0;\\ 0)', '(3;\\ 0;\\ 0)'], ans: 0, sol: '\\text{Trung điểm}' },
  { q: 'Mặt cầu tâm \\(I(0;0;3)\\), bán kính 3 và mặt phẳng \\(z = 0\\)', opts: ['\\text{tiếp xúc}', '\\text{cắt nhau}', '\\text{không cắt}', '\\text{trùng nhau}'], ans: 0, sol: 'd = 3 = R' },
  { q: 'Mặt phẳng cách tâm 3, mặt cầu bán kính 5. Đường tròn giao có bán kính', opts: ['4', '2', '8', '\\sqrt{34}'], ans: 0, sol: '\\sqrt{25 - 9}' },
  { lv: 'VDC', q: r`Mặt cầu tâm \(I(1;\,1;\,1)\) cắt mặt phẳng \(x + y + z - 6 = 0\) theo một đường tròn có bán kính 2. Bình phương bán kính mặt cầu là`, opts: ['7', '4', '1', '13'], ans: 0, sol: r`d(I, (P)) = \dfrac{|3 - 6|}{\sqrt3} = \sqrt3, \ R^2 = 4 + 3.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-17-best" />;
