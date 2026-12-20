import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Phương trình \(\cos 2x = \tfrac12\) có bao nhiêu nghiệm thuộc đoạn \([0;\,\pi]\)?`, opts: ['2', '4', '1', '3'], ans: 0, sol: r`x = \pm\tfrac\pi6 + k\pi: \text{ trên } [0;\pi] \text{ có } \tfrac\pi6, \tfrac{5\pi}{6}.` },
  { lv: 'VD', q: r`Phương trình \(\sin\left(2x - \tfrac{\pi}{3}\right) = \sin x\) có các nghiệm là`, opts: [r`x = \tfrac{\pi}{3} + k2\pi,\ x = \tfrac{4\pi}{9} + \tfrac{k2\pi}{3}`, r`x = \tfrac{\pi}{3} + k\pi`, r`x = \tfrac{\pi}{3} + k2\pi,\ x = \tfrac{4\pi}{3} + k2\pi`, r`x = -\tfrac{\pi}{3} + k2\pi`], ans: 0, sol: r`2x - \tfrac\pi3 = x + k2\pi \text{ hoặc } 2x - \tfrac\pi3 = \pi - x + k2\pi \ (k \in \mathbb{Z}).` },
  { q: 'Phương trình nào vô nghiệm?', opts: ['\\sin x = \\tfrac{3}{2}', '\\cos x = -1', '\\tan x = 5', '\\sin x = -\\tfrac12'], ans: 0, sol: '\\tfrac32 > 1.' },
  { q: 'Nghiệm của \\(\\cos x = \\tfrac12\\) là', opts: ['x = \\pm\\tfrac{\\pi}{3} + k2\\pi', 'x = \\pm\\tfrac{\\pi}{6} + k2\\pi', 'x = \\tfrac{\\pi}{3} + k\\pi', 'x = \\pm\\tfrac{2\\pi}{3} + k2\\pi'], ans: 0, sol: '\\tfrac12 = \\cos\\tfrac{\\pi}{3}.' },
  { q: 'Nghiệm của \\(\\tan x = \\sqrt3\\) là', opts: ['x = \\tfrac{\\pi}{3} + k\\pi', 'x = \\tfrac{\\pi}{6} + k\\pi', 'x = \\tfrac{\\pi}{3} + k2\\pi', 'x = \\pm\\tfrac{\\pi}{3} + k\\pi'], ans: 0, sol: '\\sqrt3 = \\tan\\tfrac{\\pi}{3}.' },
  { q: 'Nghiệm của \\(\\sin x = \\tfrac{\\sqrt2}{2}\\) là', opts: ['x = \\tfrac{\\pi}{4} + k2\\pi,\\ x = \\tfrac{3\\pi}{4} + k2\\pi', 'x = \\pm\\tfrac{\\pi}{4} + k2\\pi', 'x = \\tfrac{\\pi}{4} + k\\pi', 'x = \\tfrac{\\pi}{4} + k2\\pi,\\ x = -\\tfrac{\\pi}{4} + k2\\pi'], ans: 0, sol: '\\pi - \\tfrac{\\pi}{4} = \\tfrac{3\\pi}{4}.' },
  { lv: 'VDC', q: r`Số giờ có ánh sáng mặt trời ở một thành phố vào ngày thứ \(t\) của năm (năm không nhuận) là \(d(t) = 3\sin\left[\tfrac{\pi}{182}(t - 80)\right] + 12\). Ngày nào trong năm có nhiều giờ nắng nhất?`, opts: [r`\text{Ngày thứ } 171`, r`\text{Ngày thứ } 80`, r`\text{Ngày thứ } 262`, r`\text{Ngày thứ } 353`], ans: 0, sol: r`\sin = 1 \Leftrightarrow \tfrac{\pi}{182}(t - 80) = \tfrac\pi2 + k2\pi \Leftrightarrow t = 171 + 364k; \ 0 < t \le 365 \Rightarrow t = 171.` },
  { q: 'Phương trình \\(\\cos x = m\\) có nghiệm khi', opts: ['-1 \\le m \\le 1', 'm \\le 1', 'm \\ge -1', 'm \\in \\mathbb R'], ans: 0, sol: '|\\cos x| \\le 1.' },
  { q: 'Số nghiệm của \\(\\sin x = \\tfrac12\\) trên \\([0;\\,2\\pi]\\) là', opts: ['2', '1', '3', '4'], ans: 0, sol: '\\tfrac{\\pi}{6},\\ \\tfrac{5\\pi}{6}.' },
  { q: 'Nghiệm của \\(\\cos\\left(x - \\tfrac{\\pi}{4}\\right) = 1\\) là', opts: ['x = \\tfrac{\\pi}{4} + k2\\pi', 'x = \\tfrac{\\pi}{4} + k\\pi', 'x = -\\tfrac{\\pi}{4} + k2\\pi', 'x = \\tfrac{3\\pi}{4} + k2\\pi'], ans: 0, sol: 'x - \\tfrac{\\pi}{4} = k2\\pi.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-04-best" />;
