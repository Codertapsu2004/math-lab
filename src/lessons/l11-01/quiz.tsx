import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho \(\cos\alpha = -\tfrac13\) với \(\pi < \alpha < \tfrac{3\pi}{2}\). Giá trị \(\tan\alpha\) là`, opts: [r`2\sqrt2`, r`-2\sqrt2`, r`\tfrac{\sqrt2}{4}`, r`-\tfrac{\sqrt2}{4}`], ans: 0, sol: r`\text{Góc phần tư thứ ba: } \sin\alpha = -\tfrac{2\sqrt2}{3}, \ \tan\alpha = \dfrac{\sin\alpha}{\cos\alpha} = 2\sqrt2.` },
  { lv: 'VD', q: r`Rút gọn \(A = \sin(\pi - x) + \cos\left(\tfrac{\pi}{2} - x\right) + \sin(\pi + x)\).`, opts: [r`A = \sin x`, r`A = 3\sin x`, r`A = -\sin x`, r`A = \cos x`], ans: 0, sol: r`\sin x + \sin x - \sin x = \sin x.` },
  { q: 'Góc nào có cùng điểm cuối với góc \\(\\tfrac{\\pi}{3}\\)?', opts: ['\\tfrac{7\\pi}{3}', '\\tfrac{4\\pi}{3}', '-\\tfrac{\\pi}{3}', '\\tfrac{2\\pi}{3}'], ans: 0, sol: '\\tfrac{7\\pi}{3} = \\tfrac{\\pi}{3} + 2\\pi.' },
  { q: 'Cung bán kính 6 cm có số đo \\(\\tfrac{\\pi}{3}\\) dài', opts: ['2\\pi\\ \\text{cm}', '\\pi\\ \\text{cm}', '18\\ \\text{cm}', '6\\pi\\ \\text{cm}'], ans: 0, sol: 'l = 6\\cdot\\tfrac{\\pi}{3} = 2\\pi.' },
  { q: 'Nếu \\(\\tfrac{\\pi}{2} < \\alpha < \\pi\\) thì', opts: ['\\sin\\alpha > 0,\\ \\cos\\alpha < 0', '\\sin\\alpha < 0,\\ \\cos\\alpha > 0', '\\sin\\alpha > 0,\\ \\cos\\alpha > 0', '\\tan\\alpha > 0'], ans: 0, sol: '\\text{Góc phần tư II.}' },
  { lv: 'VDC', q: r`Cho \(\tan\alpha = 3\). Giá trị của \(P = \dfrac{2\sin\alpha - \cos\alpha}{\sin^3\alpha + \cos^3\alpha}\) là`, opts: [r`\tfrac{25}{14}`, r`\tfrac{5}{28}`, r`\tfrac{5}{14}`, r`\tfrac{25}{28}`], ans: 0, sol: r`\text{Chia tử và mẫu cho } \cos^3\alpha: \ P = \dfrac{(2\tan\alpha - 1)(1 + \tan^2\alpha)}{\tan^3\alpha + 1} = \dfrac{5 \cdot 10}{28} = \dfrac{25}{14}.` },
  { q: '\\(\\sin\\left(-\\tfrac{\\pi}{6}\\right)\\) bằng', opts: ['-\\tfrac12', '\\tfrac12', '\\tfrac{\\sqrt3}{2}', '-\\tfrac{\\sqrt3}{2}'], ans: 0, sol: '\\sin(-\\alpha) = -\\sin\\alpha.' },
  { q: 'Cho \\(\\sin\\alpha = \\tfrac35\\), \\(\\tfrac{\\pi}{2} < \\alpha < \\pi\\). Khi đó \\(\\cos\\alpha\\) bằng', opts: ['-\\tfrac45', '\\tfrac45', '-\\tfrac{3}{5}', '\\tfrac{16}{25}'], ans: 0, sol: '\\cos^2\\alpha = \\tfrac{16}{25},\\ \\text{cos âm.}' },
  { q: 'Với \\(\\cos\\alpha \\ne 0\\), \\(1 + \\tan^2\\alpha\\) bằng', opts: ['\\tfrac{1}{\\cos^2\\alpha}', '\\tfrac{1}{\\sin^2\\alpha}', '\\cot^2\\alpha', '1'], ans: 0, sol: '\\text{Hệ thức cơ bản.}' },
  { q: '\\(\\tan\\tfrac{13\\pi}{4}\\) bằng', opts: ['1', '-1', '\\sqrt3', '0'], ans: 0, sol: '\\tfrac{13\\pi}{4} = 3\\pi + \\tfrac{\\pi}{4},\\ \\text{tan tuần hoàn chu kì } \\pi.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-01-best" />;
