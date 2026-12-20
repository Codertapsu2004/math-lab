import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Hai vectơ \(\vec u = (1;\,m;\,2)\) và \(\vec v = (m + 1;\,2;\,1)\) vuông góc khi`, opts: [r`m = -1`, r`m = 1`, r`m = -3`, r`m = 3`], ans: 0, sol: r`m + 1 + 2m + 2 = 0 \Leftrightarrow m = -1.` },
  { lv: 'VD', q: r`Cho \(A(1;\,0;\,0)\), \(B(0;\,2;\,0)\), \(C(0;\,0;\,2)\). Giá trị \(\cos\widehat{BAC}\) là`, opts: [r`\tfrac15`, r`\tfrac25`, r`-\tfrac15`, r`\tfrac{1}{\sqrt5}`], ans: 0, sol: r`\overrightarrow{AB} = (-1;2;0),\ \overrightarrow{AC} = (-1;0;2): \ \dfrac{1}{\sqrt5 \cdot \sqrt5}.` },
  { q: 'Độ dài \\(\\vec u = (2;\\ -1;\\ 2)\\) là', opts: ['3', '9', '\\sqrt5', '5'], ans: 0, sol: '\\sqrt{4 + 1 + 4}' },
  { q: '\\(\\vec u = (1;\\ m;\\ 1)\\) vuông góc \\(\\vec v = (2;\\ 1;\\ -4)\\) khi \\(m\\) bằng', opts: ['2', '-2', '4', '6'], ans: 0, sol: '2 + m - 4 = 0' },
  { lv: 'VDC', q: r`Diện tích tam giác \(ABC\) với \(A(1;\,0;\,0)\), \(B(0;\,2;\,0)\), \(C(0;\,0;\,2)\) là`, opts: [r`\sqrt6`, r`2\sqrt6`, r`\sqrt3`, '3'], ans: 0, sol: r`[\overrightarrow{AB}, \overrightarrow{AC}] = (4;\,2;\,2), \ S = \tfrac12\sqrt{24} = \sqrt6.` },
  { q: 'Góc giữa \\(\\vec a = (1;\\ 0;\\ 0)\\) và \\(\\vec b = (1;\\ 1;\\ 0)\\) là', opts: ['45^\\circ', '30^\\circ', '60^\\circ', '90^\\circ'], ans: 0, sol: '\\cos = \\tfrac{1}{\\sqrt2}' },
  { q: '\\([\\vec i, \\vec j]\\) bằng', opts: ['\\vec k', '-\\vec k', '\\vec 0', '\\vec i'], ans: 0, sol: '(0;\\ 0;\\ 1)' },
  { q: '\\([\\vec a, \\vec b]\\) với \\(\\vec a = (1;\\ 2;\\ 0)\\), \\(\\vec b = (0;\\ 1;\\ 1)\\) là', opts: ['(2;\\ -1;\\ 1)', '(-2;\\ 1;\\ -1)', '(2;\\ 1;\\ 1)', '(0;\\ 2;\\ 0)'], ans: 0, sol: '(2\\cdot1 - 0;\\ 0 - 1;\\ 1 - 0)' },
  { q: 'Trọng tâm tam giác với \\(A(1;0;0), B(0;3;0), C(2;0;6)\\) là', opts: ['(1;\\ 1;\\ 2)', '(3;\\ 3;\\ 6)', '(1;\\ 1;\\ 3)', '(\\tfrac32;\\ \\tfrac32;\\ 3)'], ans: 0, sol: '\\tfrac{A + B + C}{3}' },
  { q: 'Diện tích tam giác \\(OAB\\) với \\(A(2;0;0)\\), \\(B(0;2;0)\\) là', opts: ['2', '4', '1', '2\\sqrt2'], ans: 0, sol: '\\tfrac12\\cdot|(0;\\ 0;\\ 4)|' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-8-best" />;
