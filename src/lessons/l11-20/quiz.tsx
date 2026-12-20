import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Tập xác định của \\(y = 3^x\\) là', opts: ['\\mathbb R', '(0;\\ +\\infty)', '[0;\\ +\\infty)', '\\mathbb R\\setminus\\{0\\}'], ans: 0, sol: '\\text{Hàm mũ xác định trên } \\mathbb R.' },
  { q: 'Tập giá trị của \\(y = 2^x\\) là', opts: ['(0;\\ +\\infty)', '\\mathbb R', '[1;\\ +\\infty)', '[0;\\ +\\infty)'], ans: 0, sol: '2^x > 0.' },
  { q: 'Tập xác định của \\(y = \\log_2 (x - 3)\\) là', opts: ['(3;\\ +\\infty)', '[3;\\ +\\infty)', '\\mathbb R', '(-\\infty;\\ 3)'], ans: 0, sol: 'x - 3 > 0.' },
  { q: 'Hàm số nghịch biến trên \\(\\mathbb R\\) là', opts: ['y = \\left(\\tfrac{\\pi}{4}\\right)^x', 'y = \\left(\\tfrac{\\pi}{3}\\right)^x', 'y = e^x', 'y = 2^x'], ans: 0, sol: '\\tfrac{\\pi}{4} < 1.' },
  { q: 'Đồ thị \\(y = \\log_a x\\) luôn đi qua điểm', opts: ['(1;\\ 0)', '(0;\\ 1)', '(1;\\ 1)', '(0;\\ 0)'], ans: 0, sol: '\\log_a 1 = 0.' },
  { q: 'Tiệm cận ngang của đồ thị \\(y = 5^x\\) là', opts: ['y = 0', 'x = 0', 'y = 1', 'y = 5'], ans: 0, sol: '5^x \\to 0\\ \\text{khi}\\ x \\to -\\infty.' },
  { q: 'Đồ thị \\(y = \\log_a x\\) đi qua \\((8;\\ 3)\\). Cơ số \\(a\\) bằng', opts: ['2', '3', '8', '\\tfrac83'], ans: 0, sol: 'a^3 = 8.' },
  { q: 'Khẳng định đúng là', opts: ['\\log_{0{,}5} 2 < \\log_{0{,}5} 1', '\\log_3 2 > \\log_3 4', '\\ln 2 < 0', '\\log 5 > 1'], ans: 0, sol: '\\text{Cơ số } 0{,}5 < 1,\\ 2 > 1.' },
  { q: 'Tập xác định của \\(y = \\ln(x^2 - 1)\\) là', opts: ['(-\\infty;\\ -1)\\cup(1;\\ +\\infty)', '(-1;\\ 1)', '(1;\\ +\\infty)', '\\mathbb R'], ans: 0, sol: 'x^2 > 1.' },
  { q: 'Đồ thị của hàm số nào đối xứng với đồ thị \\(y = 3^x\\) qua đường \\(y = x\\)?', opts: ['y = \\log_3 x', 'y = 3^{-x}', 'y = \\left(\\tfrac13\\right)^x', 'y = -3^x'], ans: 0, sol: '\\text{Hàm ngược của } 3^x.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-20-best" />;
