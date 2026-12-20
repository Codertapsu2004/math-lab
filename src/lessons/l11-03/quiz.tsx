import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Tập xác định của \\(y = \\tan x\\) là', opts: ['\\mathbb R \\setminus \\{\\tfrac{\\pi}{2} + k\\pi\\}', '\\mathbb R \\setminus \\{k\\pi\\}', '\\mathbb R', '[-1;\\,1]'], ans: 0, sol: '\\cos x \\ne 0.' },
  { q: 'Tập giá trị của \\(y = \\sin x\\) là', opts: ['[-1;\\,1]', '\\mathbb R', '[0;\\,1]', '(-1;\\,1)'], ans: 0, sol: '-1 \\le \\sin x \\le 1.' },
  { q: 'Hàm số nào là hàm số chẵn?', opts: ['y = \\cos x', 'y = \\sin x', 'y = \\tan x', 'y = \\cot x'], ans: 0, sol: '\\cos(-x) = \\cos x.' },
  { q: 'Chu kì của \\(y = \\cos 3x\\) là', opts: ['\\tfrac{2\\pi}{3}', '3\\pi', '\\tfrac{\\pi}{3}', '6\\pi'], ans: 0, sol: 'T = \\tfrac{2\\pi}{3}.' },
  { q: 'Chu kì của \\(y = \\tan\\tfrac{x}{2}\\) là', opts: ['2\\pi', '\\pi', '4\\pi', '\\tfrac{\\pi}{2}'], ans: 0, sol: 'T = \\tfrac{\\pi}{1/2} = 2\\pi.' },
  { q: 'Giá trị lớn nhất của \\(y = 2\\sin x + 1\\) là', opts: ['3', '1', '2', '-1'], ans: 0, sol: '\\sin x = 1.' },
  { q: 'Giá trị nhỏ nhất của \\(y = 4 - 3\\cos x\\) là', opts: ['1', '-3', '4', '7'], ans: 0, sol: '\\cos x = 1:\\ y = 1.' },
  { q: 'Hàm số \\(y = x^2\\sin x\\) là', opts: ['\\text{hàm số lẻ}', '\\text{hàm số chẵn}', '\\text{không chẵn, không lẻ}', '\\text{hàm hằng}'], ans: 0, sol: 'f(-x) = -x^2\\sin x = -f(x).' },
  { q: 'Đồ thị hàm số \\(y = \\sin x\\) đối xứng qua', opts: ['\\text{gốc tọa độ } O', '\\text{trục } Oy', '\\text{trục } Ox', '\\text{đường } y = x'], ans: 0, sol: '\\text{Hàm số lẻ.}' },
  { q: 'Hàm số \\(y = \\cot x\\) không xác định tại', opts: ['x = \\pi', 'x = \\tfrac{\\pi}{2}', 'x = \\tfrac{\\pi}{4}', 'x = \\tfrac{3\\pi}{2}'], ans: 0, sol: '\\sin\\pi = 0.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-03-best" />;
