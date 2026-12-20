import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho hai vectơ \(\vec a, \vec b\) với \(|\vec a| = 2\), \(|\vec b| = 3\), \(|\vec a + \vec b| = 4\). Tích vô hướng \(\vec a \cdot \vec b\) bằng`, opts: [r`\tfrac32`, '3', '1', '6'], ans: 0, sol: r`|\vec a + \vec b|^2 = 4 + 9 + 2\vec a \cdot \vec b = 16 \Rightarrow \vec a \cdot \vec b = \tfrac32.` },
  { q: 'Cho \\(|\\vec a| = 3,\\ |\\vec b| = 4\\), góc giữa chúng \\(60^\\circ\\). \\(\\vec a\\cdot\\vec b\\) bằng', opts: ['12', '6', '6\\sqrt3', '-6'], ans: 1, sol: '3\\cdot 4\\cdot\\tfrac12 = 6.' },
  { q: 'Cho \\(\\vec a = (1;\\,2),\\ \\vec b = (3;\\,-1)\\). \\(\\vec a\\cdot\\vec b\\) bằng', opts: ['1', '5', '-1', '7'], ans: 0, sol: '1\\cdot 3 + 2\\cdot(-1) = 1.' },
  { lv: 'VD', q: r`Cho tam giác \(ABC\) có \(A(1;\,2)\), \(B(4;\,3)\), \(C(2;\,5)\). Giá trị \(\cos A\) bằng`, opts: [r`\tfrac35`, r`\tfrac45`, r`-\tfrac35`, r`\tfrac12`], ans: 0, sol: r`\overrightarrow{AB} = (3;1),\ \overrightarrow{AC} = (1;3): \cos A = \dfrac{6}{\sqrt{10}\sqrt{10}} = \tfrac35.` },
  { q: 'Cho \\(\\vec a = (2;\\,m),\\ \\vec b = (3;\\,-6)\\). \\(\\vec a \\perp \\vec b\\) khi', opts: ['m = 1', 'm = -1', 'm = 4', 'm = -4'], ans: 0, sol: '6 - 6m = 0 \\Rightarrow m = 1.' },
  { q: 'Góc giữa \\(\\vec a = (1;\\,1)\\) và \\(\\vec b = (1;\\,0)\\) là', opts: ['30^\\circ', '45^\\circ', '60^\\circ', '90^\\circ'], ans: 1, sol: '\\cos = \\tfrac{1}{\\sqrt2\\cdot 1} = \\tfrac{\\sqrt2}{2}.' },
  { q: 'Tam giác đều \\(ABC\\) cạnh \\(a\\). \\(\\overrightarrow{AB}\\cdot\\overrightarrow{AC}\\) bằng', opts: ['a^2', '\\tfrac{a^2}{2}', '-\\tfrac{a^2}{2}', '\\tfrac{a^2\\sqrt3}{2}'], ans: 1, sol: 'a\\cdot a\\cdot\\cos 60^\\circ = \\tfrac{a^2}{2}.' },
  { q: 'Tam giác đều \\(ABC\\) cạnh \\(a\\). \\(\\overrightarrow{AB}\\cdot\\overrightarrow{BC}\\) bằng', opts: ['\\tfrac{a^2}{2}', '-\\tfrac{a^2}{2}', 'a^2', '0'], ans: 1, sol: '\\text{Góc giữa } \\overrightarrow{AB}, \\overrightarrow{BC} \\text{ là } 120^\\circ.' },
  { lv: 'VDC', q: r`Tam giác \(ABC\) có \(AB = 2\), \(AC = 3\), \(\widehat{BAC} = 60^\circ\); \(M\) thuộc cạnh \(BC\) với \(BM = 2MC\). Độ dài \(AM\) bằng`, opts: [r`\tfrac{2\sqrt{13}}{3}`, r`\tfrac{\sqrt{13}}{3}`, r`\sqrt{7}`, r`\tfrac{2\sqrt{7}}{3}`], ans: 0, sol: r`\overrightarrow{AM} = \tfrac13\overrightarrow{AB} + \tfrac23\overrightarrow{AC}. \ AM^2 = \tfrac49 + 4 + 2 \cdot \tfrac29 \cdot 3 = \tfrac{52}{9}.` },
  { q: 'Nếu \\(\\vec a\\cdot\\vec b < 0\\) thì góc giữa hai vectơ', opts: ['\\text{nhọn}', '\\text{vuông}', '\\text{tù}', '\\text{bằng } 0^\\circ'], ans: 2, sol: '\\cos < 0.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-11-best" />;
