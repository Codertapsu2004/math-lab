import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Góc giữa hai đường thẳng có chỉ phương \\((1;0;0)\\) và \\((0;0;1)\\) là', opts: ['90^\\circ', '0^\\circ', '45^\\circ', '60^\\circ'], ans: 0, sol: '\\vec u\\cdot\\vec v = 0' },
  { q: 'Góc giữa hai đường thẳng có chỉ phương \\((1;1;0)\\) và \\((0;1;0)\\) là', opts: ['45^\\circ', '30^\\circ', '60^\\circ', '90^\\circ'], ans: 0, sol: '\\cos = \\tfrac{1}{\\sqrt2}' },
  { q: 'Góc giữa đường thẳng chỉ phương \\((0;0;1)\\) và mặt phẳng \\(z = 0\\) là', opts: ['90^\\circ', '0^\\circ', '45^\\circ', '60^\\circ'], ans: 0, sol: '\\sin = 1' },
  { q: 'Góc giữa hai mặt phẳng \\(x = 0\\) và \\(y = 0\\) là', opts: ['90^\\circ', '0^\\circ', '45^\\circ', '60^\\circ'], ans: 0, sol: '\\vec i\\cdot\\vec j = 0' },
  { q: 'Góc giữa \\(x - y = 0\\) và \\(y - z = 0\\) là', opts: ['60^\\circ', '30^\\circ', '45^\\circ', '90^\\circ'], ans: 0, sol: '\\cos = \\tfrac12' },
  { q: 'Góc giữa hai đường thẳng luôn thuộc', opts: ['[0^\\circ;\\ 90^\\circ]', '[0^\\circ;\\ 180^\\circ]', '(0^\\circ;\\ 90^\\circ)', '[0^\\circ;\\ 360^\\circ)'], ans: 0, sol: '\\text{Lấy trị tuyệt đối}' },
  { q: 'Góc giữa đường thẳng và mặt phẳng tính bằng', opts: ['\\sin\\varphi = \\tfrac{|\\vec u\\cdot\\vec n|}{|\\vec u||\\vec n|}', '\\cos\\varphi = \\tfrac{|\\vec u\\cdot\\vec n|}{|\\vec u||\\vec n|}', '\\tan\\varphi = \\tfrac{|\\vec u\\cdot\\vec n|}{|\\vec u||\\vec n|}', '\\sin\\varphi = \\vec u\\cdot\\vec n'], ans: 0, sol: '\\text{Phụ với góc giữa } \\vec u, \\vec n' },
  { q: 'Hình lập phương, góc giữa \\(AC\'\\) và mặt đáy có sin bằng', opts: ['\\tfrac{1}{\\sqrt3}', '\\tfrac{1}{\\sqrt2}', '\\tfrac{\\sqrt2}{\\sqrt3}', '\\tfrac12'], ans: 0, sol: '\\vec u = (1;1;1), \\vec n = (0;0;1)' },
  { q: 'Đường thẳng chỉ phương \\((1;2;0)\\) và mặt phẳng \\(z = 5\\)', opts: ['\\text{tạo góc } 0^\\circ', '\\text{vuông góc}', '\\text{tạo góc } 45^\\circ', '\\text{tạo góc } 60^\\circ'], ans: 0, sol: '\\vec u\\cdot\\vec n = 0' },
  { q: 'Hai mặt phẳng \\(x + y + z = 0\\) và \\(x - y = 0\\)', opts: ['\\text{vuông góc}', '\\text{song song}', '\\text{tạo góc } 60^\\circ', '\\text{tạo góc } 45^\\circ'], ans: 0, sol: '1 - 1 + 0 = 0' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-16-best" />;
