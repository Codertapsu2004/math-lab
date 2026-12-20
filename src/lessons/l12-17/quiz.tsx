import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Mặt cầu \\((x - 1)^2 + (y + 2)^2 + z^2 = 9\\) có tâm', opts: ['(1;\\ -2;\\ 0)', '(-1;\\ 2;\\ 0)', '(1;\\ 2;\\ 0)', '(1;\\ -2;\\ 9)'], ans: 0, sol: '\\text{Đổi dấu}' },
  { q: 'Mặt cầu trên có bán kính', opts: ['3', '9', '81', '\\sqrt3'], ans: 0, sol: 'R^2 = 9' },
  { q: 'Mặt cầu tâm \\(O\\), bán kính 2 có phương trình', opts: ['x^2 + y^2 + z^2 = 4', 'x^2 + y^2 + z^2 = 2', 'x + y + z = 2', 'x^2 + y^2 = 4'], ans: 0, sol: 'R^2 = 4' },
  { q: 'Tâm của \\(x^2 + y^2 + z^2 - 2x + 4y - 6z + 5 = 0\\) là', opts: ['(1;\\ -2;\\ 3)', '(-1;\\ 2;\\ -3)', '(2;\\ -4;\\ 6)', '(1;\\ 2;\\ 3)'], ans: 0, sol: 'a = 1, b = -2, c = 3' },
  { q: 'Bán kính của mặt cầu trên là', opts: ['3', '9', '\\sqrt5', '\\sqrt{14}'], ans: 0, sol: '\\sqrt{1 + 4 + 9 - 5}' },
  { q: 'Phương trình nào là phương trình mặt cầu?', opts: ['x^2 + y^2 + z^2 - 2x = 0', 'x^2 + y^2 + z^2 + 1 = 0', 'x^2 + 2y^2 + z^2 = 1', 'x^2 + y^2 - z^2 = 1'], ans: 0, sol: 'R = 1' },
  { q: 'Mặt cầu đường kính \\(AB\\), \\(A(1;0;0)\\), \\(B(3;0;0)\\) có tâm', opts: ['(2;\\ 0;\\ 0)', '(1;\\ 0;\\ 0)', '(4;\\ 0;\\ 0)', '(3;\\ 0;\\ 0)'], ans: 0, sol: '\\text{Trung điểm}' },
  { q: 'Mặt cầu tâm \\(I(0;0;3)\\), bán kính 3 và mặt phẳng \\(z = 0\\)', opts: ['\\text{tiếp xúc}', '\\text{cắt nhau}', '\\text{không cắt}', '\\text{trùng nhau}'], ans: 0, sol: 'd = 3 = R' },
  { q: 'Mặt phẳng cách tâm 3, mặt cầu bán kính 5. Đường tròn giao có bán kính', opts: ['4', '2', '8', '\\sqrt{34}'], ans: 0, sol: '\\sqrt{25 - 9}' },
  { q: 'Điểm \\(M(1;1;1)\\) và mặt cầu \\(x^2 + y^2 + z^2 = 4\\)', opts: ['M \\text{ nằm trong}', 'M \\text{ nằm trên}', 'M \\text{ nằm ngoài}', '\\text{không xác định}'], ans: 0, sol: '3 < 4' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-17-best" />;
