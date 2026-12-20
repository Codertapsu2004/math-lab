import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Diện tích giới hạn bởi \\(y = x^2\\), trục hoành, \\(x = 0\\), \\(x = 3\\) là', opts: ['9', '27', '3', '6'], ans: 0, sol: '\\tfrac{27}{3}' },
  { q: 'Diện tích giới hạn bởi \\(y = x^2 - 4\\) và trục hoành là', opts: ['\\tfrac{32}{3}', '\\tfrac{16}{3}', '8', '-\\tfrac{32}{3}'], ans: 0, sol: '\\int_{-2}^2 (4 - x^2)dx' },
  { q: 'Diện tích giữa \\(y = x\\) và \\(y = x^2\\) là', opts: ['\\tfrac16', '\\tfrac13', '\\tfrac12', '1'], ans: 0, sol: '\\tfrac12 - \\tfrac13' },
  { q: 'Diện tích giới hạn bởi \\(y = \\sin x\\), trục hoành, \\(x = 0\\), \\(x = 2\\pi\\) là', opts: ['4', '0', '2', '2\\pi'], ans: 0, sol: '2 + 2' },
  { q: 'Thể tích khối tròn xoay khi quay \\(y = \\sqrt x\\), \\(0 \\le x \\le 2\\) quanh \\(Ox\\) là', opts: ['2\\pi', '4\\pi', '\\pi', '\\tfrac{4\\sqrt2}{3}\\pi'], ans: 0, sol: '\\pi\\int_0^2 x\\,dx' },
  { q: 'Thể tích khi quay \\(y = x\\), \\(0 \\le x \\le 3\\) quanh \\(Ox\\) là', opts: ['9\\pi', '27\\pi', '3\\pi', '\\tfrac92\\pi'], ans: 0, sol: '\\pi\\cdot\\tfrac{27}{3}' },
  { q: 'Thể tích khi quay \\(y = 2\\), \\(0 \\le x \\le 5\\) quanh \\(Ox\\) là', opts: ['20\\pi', '10\\pi', '10', '4\\pi'], ans: 0, sol: '\\pi\\cdot 4\\cdot 5' },
  { q: 'Vật có mặt cắt diện tích \\(S(x) = 3x^2\\), \\(0 \\le x \\le 2\\). Thể tích bằng', opts: ['8', '12', '4', '24'], ans: 0, sol: '[x^3]_0^2' },
  { q: 'Thể tích khi quay \\(y = e^x\\), \\(0 \\le x \\le 1\\) quanh \\(Ox\\) là', opts: ['\\tfrac{\\pi(e^2 - 1)}{2}', '\\pi(e - 1)', '\\pi(e^2 - 1)', '\\tfrac{e^2 - 1}{2}'], ans: 0, sol: '\\pi\\int_0^1 e^{2x}dx' },
  { q: 'Hoành độ giao điểm của \\(y = x^2\\) và \\(y = 2x\\) là', opts: ['0;\\ 2', '0;\\ 1', '1;\\ 2', '-2;\\ 2'], ans: 0, sol: 'x^2 = 2x' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-13-best" />;
