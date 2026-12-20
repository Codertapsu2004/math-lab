import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Nghiệm của \\(\\sin x = 1\\) là', opts: ['x = \\tfrac{\\pi}{2} + k2\\pi', 'x = k\\pi', 'x = \\tfrac{\\pi}{2} + k\\pi', 'x = k2\\pi'], ans: 0, sol: '\\text{Trường hợp đặc biệt.}' },
  { q: 'Nghiệm của \\(\\cos x = 0\\) là', opts: ['x = \\tfrac{\\pi}{2} + k\\pi', 'x = k\\pi', 'x = \\tfrac{\\pi}{2} + k2\\pi', 'x = k2\\pi'], ans: 0, sol: '\\text{Trường hợp đặc biệt.}' },
  { q: 'Phương trình nào vô nghiệm?', opts: ['\\sin x = \\tfrac{3}{2}', '\\cos x = -1', '\\tan x = 5', '\\sin x = -\\tfrac12'], ans: 0, sol: '\\tfrac32 > 1.' },
  { q: 'Nghiệm của \\(\\cos x = \\tfrac12\\) là', opts: ['x = \\pm\\tfrac{\\pi}{3} + k2\\pi', 'x = \\pm\\tfrac{\\pi}{6} + k2\\pi', 'x = \\tfrac{\\pi}{3} + k\\pi', 'x = \\pm\\tfrac{2\\pi}{3} + k2\\pi'], ans: 0, sol: '\\tfrac12 = \\cos\\tfrac{\\pi}{3}.' },
  { q: 'Nghiệm của \\(\\tan x = \\sqrt3\\) là', opts: ['x = \\tfrac{\\pi}{3} + k\\pi', 'x = \\tfrac{\\pi}{6} + k\\pi', 'x = \\tfrac{\\pi}{3} + k2\\pi', 'x = \\pm\\tfrac{\\pi}{3} + k\\pi'], ans: 0, sol: '\\sqrt3 = \\tan\\tfrac{\\pi}{3}.' },
  { q: 'Nghiệm của \\(\\sin x = \\tfrac{\\sqrt2}{2}\\) là', opts: ['x = \\tfrac{\\pi}{4} + k2\\pi,\\ x = \\tfrac{3\\pi}{4} + k2\\pi', 'x = \\pm\\tfrac{\\pi}{4} + k2\\pi', 'x = \\tfrac{\\pi}{4} + k\\pi', 'x = \\tfrac{\\pi}{4} + k2\\pi,\\ x = -\\tfrac{\\pi}{4} + k2\\pi'], ans: 0, sol: '\\pi - \\tfrac{\\pi}{4} = \\tfrac{3\\pi}{4}.' },
  { q: 'Nghiệm của \\(\\sin 2x = 0\\) là', opts: ['x = k\\tfrac{\\pi}{2}', 'x = k\\pi', 'x = k2\\pi', 'x = \\tfrac{\\pi}{2} + k\\pi'], ans: 0, sol: '2x = k\\pi.' },
  { q: 'Phương trình \\(\\cos x = m\\) có nghiệm khi', opts: ['-1 \\le m \\le 1', 'm \\le 1', 'm \\ge -1', 'm \\in \\mathbb R'], ans: 0, sol: '|\\cos x| \\le 1.' },
  { q: 'Số nghiệm của \\(\\sin x = \\tfrac12\\) trên \\([0;\\,2\\pi]\\) là', opts: ['2', '1', '3', '4'], ans: 0, sol: '\\tfrac{\\pi}{6},\\ \\tfrac{5\\pi}{6}.' },
  { q: 'Nghiệm của \\(\\cos\\left(x - \\tfrac{\\pi}{4}\\right) = 1\\) là', opts: ['x = \\tfrac{\\pi}{4} + k2\\pi', 'x = \\tfrac{\\pi}{4} + k\\pi', 'x = -\\tfrac{\\pi}{4} + k2\\pi', 'x = \\tfrac{3\\pi}{4} + k2\\pi'], ans: 0, sol: 'x - \\tfrac{\\pi}{4} = k2\\pi.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-04-best" />;
