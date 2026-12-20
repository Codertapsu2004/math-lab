import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Đổi \\(120^\\circ\\) sang radian.', opts: ['\\tfrac{2\\pi}{3}', '\\tfrac{3\\pi}{2}', '\\tfrac{\\pi}{3}', '\\tfrac{5\\pi}{6}'], ans: 0, sol: '120\\cdot\\tfrac{\\pi}{180} = \\tfrac{2\\pi}{3}.' },
  { q: 'Đổi \\(\\tfrac{3\\pi}{4}\\) ra độ.', opts: ['135^\\circ', '120^\\circ', '150^\\circ', '270^\\circ'], ans: 0, sol: '\\tfrac{3\\cdot180^\\circ}{4} = 135^\\circ.' },
  { q: 'Góc nào có cùng điểm cuối với góc \\(\\tfrac{\\pi}{3}\\)?', opts: ['\\tfrac{7\\pi}{3}', '\\tfrac{4\\pi}{3}', '-\\tfrac{\\pi}{3}', '\\tfrac{2\\pi}{3}'], ans: 0, sol: '\\tfrac{7\\pi}{3} = \\tfrac{\\pi}{3} + 2\\pi.' },
  { q: 'Cung bán kính 6 cm có số đo \\(\\tfrac{\\pi}{3}\\) dài', opts: ['2\\pi\\ \\text{cm}', '\\pi\\ \\text{cm}', '18\\ \\text{cm}', '6\\pi\\ \\text{cm}'], ans: 0, sol: 'l = 6\\cdot\\tfrac{\\pi}{3} = 2\\pi.' },
  { q: 'Nếu \\(\\tfrac{\\pi}{2} < \\alpha < \\pi\\) thì', opts: ['\\sin\\alpha > 0,\\ \\cos\\alpha < 0', '\\sin\\alpha < 0,\\ \\cos\\alpha > 0', '\\sin\\alpha > 0,\\ \\cos\\alpha > 0', '\\tan\\alpha > 0'], ans: 0, sol: '\\text{Góc phần tư II.}' },
  { q: '\\(\\cos\\tfrac{2\\pi}{3}\\) bằng', opts: ['-\\tfrac12', '\\tfrac12', '-\\tfrac{\\sqrt3}{2}', '\\tfrac{\\sqrt3}{2}'], ans: 0, sol: '\\cos(\\pi - \\tfrac{\\pi}{3}) = -\\cos\\tfrac{\\pi}{3}.' },
  { q: '\\(\\sin\\left(-\\tfrac{\\pi}{6}\\right)\\) bằng', opts: ['-\\tfrac12', '\\tfrac12', '\\tfrac{\\sqrt3}{2}', '-\\tfrac{\\sqrt3}{2}'], ans: 0, sol: '\\sin(-\\alpha) = -\\sin\\alpha.' },
  { q: 'Cho \\(\\sin\\alpha = \\tfrac35\\), \\(\\tfrac{\\pi}{2} < \\alpha < \\pi\\). Khi đó \\(\\cos\\alpha\\) bằng', opts: ['-\\tfrac45', '\\tfrac45', '-\\tfrac{3}{5}', '\\tfrac{16}{25}'], ans: 0, sol: '\\cos^2\\alpha = \\tfrac{16}{25},\\ \\text{cos âm.}' },
  { q: 'Với \\(\\cos\\alpha \\ne 0\\), \\(1 + \\tan^2\\alpha\\) bằng', opts: ['\\tfrac{1}{\\cos^2\\alpha}', '\\tfrac{1}{\\sin^2\\alpha}', '\\cot^2\\alpha', '1'], ans: 0, sol: '\\text{Hệ thức cơ bản.}' },
  { q: '\\(\\tan\\tfrac{13\\pi}{4}\\) bằng', opts: ['1', '-1', '\\sqrt3', '0'], ans: 0, sol: '\\tfrac{13\\pi}{4} = 3\\pi + \\tfrac{\\pi}{4},\\ \\text{tan tuần hoàn chu kì } \\pi.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-01-best" />;
