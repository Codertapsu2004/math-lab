import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
const RAW: Q[] = [
  { q: 'Giá trị của \\(\\cos 120^\\circ\\) là', opts: ['\\tfrac12', '-\\tfrac12', '\\tfrac{\\sqrt3}{2}', '-\\tfrac{\\sqrt3}{2}'], ans: 1, sol: '\\cos 120^\\circ = -\\cos 60^\\circ = -\\tfrac12.' },
  { q: 'Giá trị của \\(\\sin 150^\\circ\\) là', opts: ['-\\tfrac12', '\\tfrac{\\sqrt3}{2}', '\\tfrac12', '-\\tfrac{\\sqrt3}{2}'], ans: 2, sol: '\\sin 150^\\circ = \\sin 30^\\circ = \\tfrac12.' },
  { q: 'Với \\(90^\\circ < \\alpha < 180^\\circ\\), khẳng định nào đúng?', opts: ['\\sin\\alpha < 0', '\\cos\\alpha > 0', '\\tan\\alpha < 0', '\\cot\\alpha > 0'], ans: 2, sol: '\\text{Góc tù: } \\sin > 0,\\ \\cos < 0 \\Rightarrow \\tan, \\cot < 0.' },
  { q: '\\(\\tan \\alpha\\) không xác định khi', opts: ['\\alpha = 0^\\circ', '\\alpha = 90^\\circ', '\\alpha = 180^\\circ', '\\alpha = 45^\\circ'], ans: 1, sol: '\\tan\\alpha = \\tfrac{\\sin\\alpha}{\\cos\\alpha},\\ \\cos 90^\\circ = 0.' },
  { q: 'Đẳng thức nào đúng với mọi \\(0^\\circ \\le \\alpha \\le 180^\\circ\\)?', opts: ['\\sin(180^\\circ - \\alpha) = -\\sin\\alpha', '\\cos(180^\\circ - \\alpha) = \\cos\\alpha', '\\sin(180^\\circ - \\alpha) = \\sin\\alpha', '\\cos(180^\\circ - \\alpha) = \\sin\\alpha'], ans: 2, sol: 'M \\text{ và } M\' \\text{ đối xứng qua } Oy \\text{: cùng tung độ, hoành độ đối nhau.}' },
  { q: 'Cho \\(\\sin\\alpha = \\tfrac35\\) với \\(\\alpha\\) là góc tù. Khi đó \\(\\cos\\alpha\\) bằng', opts: ['\\tfrac45', '-\\tfrac45', '-\\tfrac35', '\\tfrac{16}{25}'], ans: 1, sol: '\\cos^2\\alpha = 1 - \\tfrac{9}{25} = \\tfrac{16}{25},\\ \\alpha \\text{ tù nên } \\cos\\alpha = -\\tfrac45.' },
  { q: 'Giá trị của \\(\\sin 30^\\circ + \\cos 60^\\circ + \\tan 45^\\circ\\) là', opts: ['1', '2', '\\tfrac32', '\\tfrac{1 + \\sqrt3}{2}'], ans: 1, sol: '\\tfrac12 + \\tfrac12 + 1 = 2.' },
  { q: 'Cho \\(\\tan\\alpha = -2\\). Giá trị \\(\\cot\\alpha\\) là', opts: ['2', '-\\tfrac12', '\\tfrac12', '-2'], ans: 1, sol: '\\tan\\alpha \\cdot \\cot\\alpha = 1.' },
  { q: 'Biểu thức \\(\\sin^2 40^\\circ + \\sin^2 140^\\circ + \\cos^2 40^\\circ + \\cos^2 140^\\circ\\) bằng', opts: ['0', '1', '2', '4'], ans: 2, sol: '\\text{Mỗi góc cho } \\sin^2 + \\cos^2 = 1, \\text{ tổng hai góc là } 2.' },
  { q: 'Góc \\(\\alpha\\) nào có \\(\\cos\\alpha = -\\tfrac{\\sqrt2}{2}\\)?', opts: ['45^\\circ', '135^\\circ', '120^\\circ', '150^\\circ'], ans: 1, sol: '\\cos 135^\\circ = -\\cos 45^\\circ = -\\tfrac{\\sqrt2}{2}.' },
];

export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-05-best" />;
