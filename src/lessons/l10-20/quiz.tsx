import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
const RAW: Q[] = [
  { q: 'Hai đường \\(x - 2y + 1 = 0\\) và \\(-2x + 4y - 2 = 0\\)', opts: ['\\text{cắt nhau}', '\\text{song song}', '\\text{trùng nhau}', '\\text{vuông góc}'], ans: 2, sol: '\\text{Phương trình sau bằng } -2 \\text{ lần phương trình đầu}.' },
  { q: 'Hai đường \\(x - 2y + 1 = 0\\) và \\(2x - 4y + 5 = 0\\)', opts: ['\\text{cắt nhau}', '\\text{song song}', '\\text{trùng nhau}', '\\text{vuông góc}'], ans: 1, sol: '\\tfrac12 = \\tfrac{-2}{-4} \\ne \\tfrac15.' },
  { q: 'Hai đường \\(2x + y - 3 = 0\\) và \\(x - 2y + 1 = 0\\)', opts: ['\\text{song song}', '\\text{trùng nhau}', '\\text{vuông góc}', '\\text{cắt nhau, không vuông góc}'], ans: 2, sol: '2\\cdot 1 + 1\\cdot(-2) = 0.' },
  { q: 'Giao điểm của \\(x + y - 3 = 0\\) và \\(x - y - 1 = 0\\) là', opts: ['(2;\\,1)', '(1;\\,2)', '(3;\\,0)', '(2;\\,-1)'], ans: 0, sol: 'x = 2,\\ y = 1.' },
  { q: 'Góc giữa \\(x = 0\\) và \\(x - y = 0\\) là', opts: ['30^\\circ', '45^\\circ', '60^\\circ', '90^\\circ'], ans: 1, sol: '\\cos = \\tfrac{1}{1\\cdot\\sqrt2}.' },
  { q: 'Khoảng cách từ \\(M(1;\\,1)\\) đến \\(3x + 4y + 3 = 0\\) là', opts: ['2', '\\tfrac{10}{7}', '10', '\\tfrac25'], ans: 0, sol: '\\tfrac{|3 + 4 + 3|}{5} = 2.' },
  { q: 'Khoảng cách từ \\(O\\) đến \\(x - y + 2 = 0\\) là', opts: ['2', '\\sqrt2', '1', '2\\sqrt2'], ans: 1, sol: '\\tfrac{2}{\\sqrt2} = \\sqrt2.' },
  { q: 'Khoảng cách giữa \\(x + 2y - 1 = 0\\) và \\(x + 2y + 4 = 0\\) là', opts: ['\\sqrt5', '5', '\\tfrac{3}{\\sqrt5}', '1'], ans: 0, sol: 'M(1;\\,0) \\in \\Delta_1,\\ \\tfrac{|1 + 4|}{\\sqrt5} = \\sqrt5.' },
  { q: 'Với giá trị nào của \\(m\\) thì \\(mx + y - 1 = 0\\) vuông góc với \\(x - 2y = 0\\)?', opts: ['m = 2', 'm = -2', 'm = \\tfrac12', 'm = -\\tfrac12'], ans: 0, sol: 'm - 2 = 0.' },
  { q: '\\(\\cos\\) góc giữa \\(x + 2y = 0\\) và \\(2x - y + 3 = 0\\) bằng', opts: ['0', '1', '\\tfrac45', '\\tfrac35'], ans: 0, sol: '1\\cdot 2 + 2\\cdot(-1) = 0.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-20-best" />;
