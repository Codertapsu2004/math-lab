import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
const RAW: Q[] = [
  { q: 'Tích vô hướng \\(\\vec a\\cdot\\vec b\\) bằng', opts: ['|\\vec a||\\vec b|\\sin(\\vec a, \\vec b)', '|\\vec a||\\vec b|\\cos(\\vec a, \\vec b)', '|\\vec a| + |\\vec b|', '|\\vec a||\\vec b|'], ans: 1, sol: '\\text{Định nghĩa.}' },
  { q: 'Cho \\(|\\vec a| = 3,\\ |\\vec b| = 4\\), góc giữa chúng \\(60^\\circ\\). \\(\\vec a\\cdot\\vec b\\) bằng', opts: ['12', '6', '6\\sqrt3', '-6'], ans: 1, sol: '3\\cdot 4\\cdot\\tfrac12 = 6.' },
  { q: 'Cho \\(\\vec a = (1;\\,2),\\ \\vec b = (3;\\,-1)\\). \\(\\vec a\\cdot\\vec b\\) bằng', opts: ['1', '5', '-1', '7'], ans: 0, sol: '1\\cdot 3 + 2\\cdot(-1) = 1.' },
  { q: '\\(\\vec a \\perp \\vec b\\) (hai vectơ khác \\(\\vec 0\\)) khi và chỉ khi', opts: ['\\vec a\\cdot\\vec b = 1', '\\vec a\\cdot\\vec b = 0', '\\vec a\\cdot\\vec b < 0', '|\\vec a| = |\\vec b|'], ans: 1, sol: '\\cos 90^\\circ = 0.' },
  { q: 'Cho \\(\\vec a = (2;\\,m),\\ \\vec b = (3;\\,-6)\\). \\(\\vec a \\perp \\vec b\\) khi', opts: ['m = 1', 'm = -1', 'm = 4', 'm = -4'], ans: 0, sol: '6 - 6m = 0 \\Rightarrow m = 1.' },
  { q: 'Góc giữa \\(\\vec a = (1;\\,1)\\) và \\(\\vec b = (1;\\,0)\\) là', opts: ['30^\\circ', '45^\\circ', '60^\\circ', '90^\\circ'], ans: 1, sol: '\\cos = \\tfrac{1}{\\sqrt2\\cdot 1} = \\tfrac{\\sqrt2}{2}.' },
  { q: 'Tam giác đều \\(ABC\\) cạnh \\(a\\). \\(\\overrightarrow{AB}\\cdot\\overrightarrow{AC}\\) bằng', opts: ['a^2', '\\tfrac{a^2}{2}', '-\\tfrac{a^2}{2}', '\\tfrac{a^2\\sqrt3}{2}'], ans: 1, sol: 'a\\cdot a\\cdot\\cos 60^\\circ = \\tfrac{a^2}{2}.' },
  { q: 'Tam giác đều \\(ABC\\) cạnh \\(a\\). \\(\\overrightarrow{AB}\\cdot\\overrightarrow{BC}\\) bằng', opts: ['\\tfrac{a^2}{2}', '-\\tfrac{a^2}{2}', 'a^2', '0'], ans: 1, sol: '\\text{Góc giữa } \\overrightarrow{AB}, \\overrightarrow{BC} \\text{ là } 120^\\circ.' },
  { q: '\\(\\vec a^2\\) (bình phương vô hướng) bằng', opts: ['|\\vec a|', '|\\vec a|^2', '2|\\vec a|', '0'], ans: 1, sol: '\\vec a\\cdot\\vec a = |\\vec a|^2\\cos 0^\\circ.' },
  { q: 'Nếu \\(\\vec a\\cdot\\vec b < 0\\) thì góc giữa hai vectơ', opts: ['\\text{nhọn}', '\\text{vuông}', '\\text{tù}', '\\text{bằng } 0^\\circ'], ans: 2, sol: '\\cos < 0.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-11-best" />;
