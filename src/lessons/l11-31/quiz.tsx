import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Đạo hàm của \\(f\\) tại \\(x_0\\) là', opts: ['\\lim_{\\Delta x\\to 0}\\tfrac{\\Delta y}{\\Delta x}', '\\tfrac{\\Delta y}{\\Delta x}', '\\lim_{\\Delta x\\to 0}\\Delta y', 'f(x_0)'], ans: 0, sol: '\\text{Định nghĩa.}' },
  { q: 'Đạo hàm của \\(y = x^2\\) tại \\(x_0 = 3\\) là', opts: ['6', '9', '3', '2'], ans: 0, sol: '2\\cdot 3.' },
  { q: 'Đạo hàm của \\(y = x^3\\) là', opts: ['3x^2', 'x^2', '3x^3', '3x'], ans: 0, sol: '(x^n)\' = nx^{n-1}.' },
  { q: 'Hệ số góc tiếp tuyến của \\(y = x^2\\) tại điểm có hoành độ \\(-1\\) là', opts: ['-2', '2', '1', '-1'], ans: 0, sol: '2\\cdot(-1).' },
  { q: 'Tiếp tuyến của \\(y = x^3\\) tại \\(M(1; 1)\\) là', opts: ['y = 3x - 2', 'y = 3x + 1', 'y = x', 'y = 3x - 1'], ans: 0, sol: 'y = 3(x - 1) + 1.' },
  { q: 'Quãng đường \\(s = 5t^2\\) (m, s). Vận tốc tức thời tại \\(t = 2\\) là', opts: ['20', '10', '5', '40'], ans: 0, sol: 's\' = 10t.' },
  { q: 'Đạo hàm của hàm hằng \\(y = 7\\) là', opts: ['0', '7', '1', '7x'], ans: 0, sol: '\\Delta y = 0.' },
  { q: 'Đạo hàm của \\(y = \\sqrt x\\) tại \\(x = 4\\) là', opts: ['\\tfrac14', '\\tfrac12', '2', '4'], ans: 0, sol: '\\tfrac1{2\\sqrt4}.' },
  { q: 'Hàm số nào liên tục tại 0 nhưng không có đạo hàm tại 0?', opts: ['y = |x|', 'y = x^2', 'y = x', 'y = x^3'], ans: 0, sol: '\\text{Đồ thị gãy tại } 0.' },
  { q: 'Điện lượng \\(q(t) = 2t^2 + t\\) (C). Cường độ dòng điện tại \\(t = 1\\) là', opts: ['5', '3', '4', '2'], ans: 0, sol: 'q\' = 4t + 1.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-31-best" />;
