import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Tập xác định của \\(y = \\tan x\\) là', opts: ['\\mathbb R \\setminus \\{\\tfrac{\\pi}{2} + k\\pi\\}', '\\mathbb R \\setminus \\{k\\pi\\}', '\\mathbb R', '[-1;\\,1]'], ans: 0, sol: '\\cos x \\ne 0.' },
  { lv: 'VD', q: r`Giá trị lớn nhất của hàm số \(y = \sin x + \sqrt3\cos x\) là`, opts: ['2', r`1 + \sqrt3`, r`\sqrt3`, '4'], ans: 0, sol: r`y = 2\sin\left(x + \tfrac\pi3\right) \le 2.` },
  { lv: 'VD', q: r`Tập xác định của hàm số \(y = \dfrac{1}{\sin x - 1}\) là`, opts: [r`\mathbb{R} \setminus \left\{\tfrac{\pi}{2} + k2\pi \mid k \in \mathbb{Z}\right\}`, r`\mathbb{R} \setminus \left\{\tfrac{\pi}{2} + k\pi \mid k \in \mathbb{Z}\right\}`, r`\mathbb{R} \setminus \{k\pi \mid k \in \mathbb{Z}\}`, r`\mathbb{R}`], ans: 0, sol: r`\sin x \ne 1 \Leftrightarrow x \ne \tfrac\pi2 + k2\pi.` },
  { q: 'Chu kì của \\(y = \\cos 3x\\) là', opts: ['\\tfrac{2\\pi}{3}', '3\\pi', '\\tfrac{\\pi}{3}', '6\\pi'], ans: 0, sol: 'T = \\tfrac{2\\pi}{3}.' },
  { q: 'Chu kì của \\(y = \\tan\\tfrac{x}{2}\\) là', opts: ['2\\pi', '\\pi', '4\\pi', '\\tfrac{\\pi}{2}'], ans: 0, sol: 'T = \\tfrac{\\pi}{1/2} = 2\\pi.' },
  { q: 'Giá trị lớn nhất của \\(y = 2\\sin x + 1\\) là', opts: ['3', '1', '2', '-1'], ans: 0, sol: '\\sin x = 1.' },
  { q: 'Giá trị nhỏ nhất của \\(y = 4 - 3\\cos x\\) là', opts: ['1', '-3', '4', '7'], ans: 0, sol: '\\cos x = 1:\\ y = 1.' },
  { q: 'Hàm số \\(y = x^2\\sin x\\) là', opts: ['\\text{hàm số lẻ}', '\\text{hàm số chẵn}', '\\text{không chẵn, không lẻ}', '\\text{hàm hằng}'], ans: 0, sol: 'f(-x) = -x^2\\sin x = -f(x).' },
  { lv: 'VDC', q: r`Giá trị nhỏ nhất của hàm số \(y = \cos^2 x - 2\sin x + 2\) là`, opts: ['0', '4', '2', '-1'], ans: 0, sol: r`y = -\sin^2 x - 2\sin x + 3 = -(t + 1)^2 + 4,\ t = \sin x \in [-1;1]. \text{ Nhỏ nhất tại } t = 1: y = 0.` },
  { q: 'Hàm số \\(y = \\cot x\\) không xác định tại', opts: ['x = \\pi', 'x = \\tfrac{\\pi}{2}', 'x = \\tfrac{\\pi}{4}', 'x = \\tfrac{3\\pi}{2}'], ans: 0, sol: '\\sin\\pi = 0.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-03-best" />;
