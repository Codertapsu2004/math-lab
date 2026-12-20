import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: '\\(\\vec a = (1;\\ 2;\\ -1)\\), \\(\\vec b = (3;\\ 0;\\ 2)\\). \\(\\vec a + \\vec b\\) bằng', opts: ['(4;\\ 2;\\ 1)', '(-2;\\ 2;\\ -3)', '(3;\\ 0;\\ -2)', '(4;\\ 2;\\ -3)'], ans: 0, sol: '\\text{Cộng từng tọa độ}' },
  { q: 'Với hai vectơ trên, \\(\\vec a\\cdot\\vec b\\) bằng', opts: ['1', '5', '-1', '3'], ans: 0, sol: '3 + 0 - 2 = 1' },
  { q: 'Độ dài \\(\\vec u = (2;\\ -1;\\ 2)\\) là', opts: ['3', '9', '\\sqrt5', '5'], ans: 0, sol: '\\sqrt{4 + 1 + 4}' },
  { q: '\\(\\vec u = (1;\\ m;\\ 1)\\) vuông góc \\(\\vec v = (2;\\ 1;\\ -4)\\) khi \\(m\\) bằng', opts: ['2', '-2', '4', '6'], ans: 0, sol: '2 + m - 4 = 0' },
  { q: 'Trung điểm của \\(A(1;\\ 3;\\ -2)\\), \\(B(3;\\ -1;\\ 4)\\) là', opts: ['(2;\\ 1;\\ 1)', '(4;\\ 2;\\ 2)', '(1;\\ -2;\\ 3)', '(2;\\ 2;\\ 1)'], ans: 0, sol: '\\tfrac{A + B}{2}' },
  { q: 'Góc giữa \\(\\vec a = (1;\\ 0;\\ 0)\\) và \\(\\vec b = (1;\\ 1;\\ 0)\\) là', opts: ['45^\\circ', '30^\\circ', '60^\\circ', '90^\\circ'], ans: 0, sol: '\\cos = \\tfrac{1}{\\sqrt2}' },
  { q: '\\([\\vec i, \\vec j]\\) bằng', opts: ['\\vec k', '-\\vec k', '\\vec 0', '\\vec i'], ans: 0, sol: '(0;\\ 0;\\ 1)' },
  { q: '\\([\\vec a, \\vec b]\\) với \\(\\vec a = (1;\\ 2;\\ 0)\\), \\(\\vec b = (0;\\ 1;\\ 1)\\) là', opts: ['(2;\\ -1;\\ 1)', '(-2;\\ 1;\\ -1)', '(2;\\ 1;\\ 1)', '(0;\\ 2;\\ 0)'], ans: 0, sol: '(2\\cdot1 - 0;\\ 0 - 1;\\ 1 - 0)' },
  { q: 'Trọng tâm tam giác với \\(A(1;0;0), B(0;3;0), C(2;0;6)\\) là', opts: ['(1;\\ 1;\\ 2)', '(3;\\ 3;\\ 6)', '(1;\\ 1;\\ 3)', '(\\tfrac32;\\ \\tfrac32;\\ 3)'], ans: 0, sol: '\\tfrac{A + B + C}{3}' },
  { q: 'Diện tích tam giác \\(OAB\\) với \\(A(2;0;0)\\), \\(B(0;2;0)\\) là', opts: ['2', '4', '1', '2\\sqrt2'], ans: 0, sol: '\\tfrac12\\cdot|(0;\\ 0;\\ 4)|' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-8-best" />;
