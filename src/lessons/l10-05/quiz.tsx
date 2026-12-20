import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho \(\tan\alpha = 2\) với \(0^\circ < \alpha < 90^\circ\). Giá trị của \(P = \dfrac{\sin\alpha + \cos\alpha}{\sin\alpha - \cos\alpha}\) là`, opts: ['3', '-3', r`\tfrac13`, '2'], ans: 0, sol: r`\text{Chia tử và mẫu cho } \cos\alpha \ne 0: \ P = \dfrac{\tan\alpha + 1}{\tan\alpha - 1} = \dfrac31 = 3.` },
  { lv: 'VD', q: r`Cho \(\cos\alpha = \tfrac13\). Giá trị của \(P = \sin^2\alpha + 3\cos^2\alpha\) là`, opts: [r`\tfrac{11}{9}`, r`\tfrac13`, r`\tfrac{10}{9}`, r`\tfrac43`], ans: 0, sol: r`P = 1 + 2\cos^2\alpha = 1 + \tfrac29 = \tfrac{11}{9}.` },
  { q: 'Với \\(90^\\circ < \\alpha < 180^\\circ\\), khẳng định nào đúng?', opts: ['\\sin\\alpha < 0', '\\cos\\alpha > 0', '\\tan\\alpha < 0', '\\cot\\alpha > 0'], ans: 2, sol: '\\text{Góc tù: } \\sin > 0,\\ \\cos < 0 \\Rightarrow \\tan, \\cot < 0.' },
  { q: '\\(\\tan \\alpha\\) không xác định khi', opts: ['\\alpha = 0^\\circ', '\\alpha = 90^\\circ', '\\alpha = 180^\\circ', '\\alpha = 45^\\circ'], ans: 1, sol: '\\tan\\alpha = \\tfrac{\\sin\\alpha}{\\cos\\alpha},\\ \\cos 90^\\circ = 0.' },
  { q: 'Đẳng thức nào đúng với mọi \\(0^\\circ \\le \\alpha \\le 180^\\circ\\)?', opts: ['\\sin(180^\\circ - \\alpha) = -\\sin\\alpha', '\\cos(180^\\circ - \\alpha) = \\cos\\alpha', '\\sin(180^\\circ - \\alpha) = \\sin\\alpha', '\\cos(180^\\circ - \\alpha) = \\sin\\alpha'], ans: 2, sol: 'M \\text{ và } M\' \\text{ đối xứng qua } Oy \\text{: cùng tung độ, hoành độ đối nhau.}' },
  { q: 'Cho \\(\\sin\\alpha = \\tfrac35\\) với \\(\\alpha\\) là góc tù. Khi đó \\(\\cos\\alpha\\) bằng', opts: ['\\tfrac45', '-\\tfrac45', '-\\tfrac35', '\\tfrac{16}{25}'], ans: 1, sol: '\\cos^2\\alpha = 1 - \\tfrac{9}{25} = \\tfrac{16}{25},\\ \\alpha \\text{ tù nên } \\cos\\alpha = -\\tfrac45.' },
  { lv: 'VDC', q: r`Cho góc \(\alpha\) với \(0^\circ < \alpha < 180^\circ\) thỏa mãn \(\sin\alpha + \cos\alpha = \sqrt2\). Giá trị của \(\tan\alpha + \cot\alpha\) là`, opts: ['2', '1', r`\sqrt2`, '4'], ans: 0, sol: r`(\sin\alpha + \cos\alpha)^2 = 2 \Rightarrow \sin\alpha\cos\alpha = \tfrac12. \ \tan\alpha + \cot\alpha = \dfrac{1}{\sin\alpha\cos\alpha} = 2.` },
  { q: 'Cho \\(\\tan\\alpha = -2\\). Giá trị \\(\\cot\\alpha\\) là', opts: ['2', '-\\tfrac12', '\\tfrac12', '-2'], ans: 1, sol: '\\tan\\alpha \\cdot \\cot\\alpha = 1.' },
  { q: 'Biểu thức \\(\\sin^2 40^\\circ + \\sin^2 140^\\circ + \\cos^2 40^\\circ + \\cos^2 140^\\circ\\) bằng', opts: ['0', '1', '2', '4'], ans: 2, sol: '\\text{Mỗi góc cho } \\sin^2 + \\cos^2 = 1, \\text{ tổng hai góc là } 2.' },
  { q: 'Góc \\(\\alpha\\) nào có \\(\\cos\\alpha = -\\tfrac{\\sqrt2}{2}\\)?', opts: ['45^\\circ', '135^\\circ', '120^\\circ', '150^\\circ'], ans: 1, sol: '\\cos 135^\\circ = -\\cos 45^\\circ = -\\tfrac{\\sqrt2}{2}.' },
];

export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-05-best" />;
