import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Diện tích giới hạn bởi \\(y = x^2\\), trục hoành, \\(x = 0\\), \\(x = 3\\) là', opts: ['9', '27', '3', '6'], ans: 0, sol: '\\tfrac{27}{3}' },
  { q: 'Diện tích giới hạn bởi \\(y = x^2 - 4\\) và trục hoành là', opts: ['\\tfrac{32}{3}', '\\tfrac{16}{3}', '8', '-\\tfrac{32}{3}'], ans: 0, sol: '\\int_{-2}^2 (4 - x^2)dx' },
  { q: 'Diện tích giữa \\(y = x\\) và \\(y = x^2\\) là', opts: ['\\tfrac16', '\\tfrac13', '\\tfrac12', '1'], ans: 0, sol: '\\tfrac12 - \\tfrac13' },
  { q: 'Diện tích giới hạn bởi \\(y = \\sin x\\), trục hoành, \\(x = 0\\), \\(x = 2\\pi\\) là', opts: ['4', '0', '2', '2\\pi'], ans: 0, sol: '2 + 2' },
  { q: 'Thể tích khối tròn xoay khi quay \\(y = \\sqrt x\\), \\(0 \\le x \\le 2\\) quanh \\(Ox\\) là', opts: ['2\\pi', '4\\pi', '\\pi', '\\tfrac{4\\sqrt2}{3}\\pi'], ans: 0, sol: '\\pi\\int_0^2 x\\,dx' },
  { q: 'Thể tích khi quay \\(y = x\\), \\(0 \\le x \\le 3\\) quanh \\(Ox\\) là', opts: ['9\\pi', '27\\pi', '3\\pi', '\\tfrac92\\pi'], ans: 0, sol: '\\pi\\cdot\\tfrac{27}{3}' },
  { lv: 'VD', q: r`Diện tích hình phẳng giới hạn bởi hai đồ thị \(y = x^3\) và \(y = 4x\) là`, opts: ['8', '4', '16', '0'], ans: 0, sol: r`\text{Giao tại } 0, \pm2; \ 2\int_0^2(4x - x^3)\,dx = 2(8 - 4).` },
  { lv: 'VD', q: r`Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi \(y = x^2\), trục hoành, \(x = 0\), \(x = 1\) quanh trục \(Ox\) là`, opts: [r`\tfrac{\pi}{5}`, r`\tfrac{\pi}{3}`, r`\tfrac{\pi}{2}`, r`\tfrac{\pi}{4}`], ans: 0, sol: r`\pi\int_0^1 x^4\,dx = \tfrac\pi5.` },
  { q: 'Thể tích khi quay \\(y = e^x\\), \\(0 \\le x \\le 1\\) quanh \\(Ox\\) là', opts: ['\\tfrac{\\pi(e^2 - 1)}{2}', '\\pi(e - 1)', '\\pi(e^2 - 1)', '\\tfrac{e^2 - 1}{2}'], ans: 0, sol: '\\pi\\int_0^1 e^{2x}dx' },
  { lv: 'VDC', q: r`Diện tích hình phẳng giới hạn bởi hai parabol \(y = x^2 - 2x\) và \(y = -x^2 + 4x\) là`, opts: ['9', r`4{,}5`, '18', '27'], ans: 0, sol: r`\text{Giao: } 2x^2 - 6x = 0 \Rightarrow x = 0, 3. \ \int_0^3(-2x^2 + 6x)\,dx = -18 + 27.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-13-best" />;
