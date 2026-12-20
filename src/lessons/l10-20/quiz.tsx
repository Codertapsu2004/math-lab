import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Đường thẳng \(d_1: (m + 1)x - 2y + 3 = 0\) song song với \(d_2: x - y + 1 = 0\) khi`, opts: [r`m = 1`, r`m = -3`, r`m = 2`, r`m = 0`], ans: 0, sol: r`\tfrac{m + 1}{1} = \tfrac{-2}{-1} \Rightarrow m = 1; \text{ khi đó } 2x - 2y + 3 = 0 \text{ không trùng } d_2.` },
  { lv: 'VD', q: r`Các điểm thuộc trục \(Ox\) và cách đường thẳng \(3x - 4y + 2 = 0\) một khoảng bằng 2 là`, opts: [r`\left(\tfrac83;\,0\right) \text{ và } (-4;\,0)`, r`\left(\tfrac83;\,0\right)`, r`(-4;\,0)`, r`(4;\,0) \text{ và } \left(-\tfrac83;\,0\right)`], ans: 0, sol: r`\dfrac{|3x + 2|}{5} = 2 \Leftrightarrow 3x + 2 = \pm 10.` },
  { q: 'Hai đường \\(2x + y - 3 = 0\\) và \\(x - 2y + 1 = 0\\)', opts: ['\\text{song song}', '\\text{trùng nhau}', '\\text{vuông góc}', '\\text{cắt nhau, không vuông góc}'], ans: 2, sol: '2\\cdot 1 + 1\\cdot(-2) = 0.' },
  { q: 'Giao điểm của \\(x + y - 3 = 0\\) và \\(x - y - 1 = 0\\) là', opts: ['(2;\\,1)', '(1;\\,2)', '(3;\\,0)', '(2;\\,-1)'], ans: 0, sol: 'x = 2,\\ y = 1.' },
  { lv: 'VDC', q: r`Cho \(A(1;\,1)\), \(B(4;\,5)\). Các đường thẳng đi qua \(A\) và cách \(B\) một khoảng bằng 3 là`, opts: [r`x = 1 \text{ và } 7x - 24y + 17 = 0`, r`x = 1`, r`y = 1 \text{ và } 24x - 7y - 17 = 0`, r`3x + 4y - 7 = 0`], ans: 0, sol: r`\text{Pháp tuyến } (a;b): \ \dfrac{|3a + 4b|}{\sqrt{a^2 + b^2}} = 3 \Leftrightarrow 24ab + 7b^2 = 0: \ b = 0 \text{ hoặc } (a;b) = (7;-24).` },
  { q: 'Khoảng cách từ \\(M(1;\\,1)\\) đến \\(3x + 4y + 3 = 0\\) là', opts: ['2', '\\tfrac{10}{7}', '10', '\\tfrac25'], ans: 0, sol: '\\tfrac{|3 + 4 + 3|}{5} = 2.' },
  { q: 'Khoảng cách từ \\(O\\) đến \\(x - y + 2 = 0\\) là', opts: ['2', '\\sqrt2', '1', '2\\sqrt2'], ans: 1, sol: '\\tfrac{2}{\\sqrt2} = \\sqrt2.' },
  { q: 'Khoảng cách giữa \\(x + 2y - 1 = 0\\) và \\(x + 2y + 4 = 0\\) là', opts: ['\\sqrt5', '5', '\\tfrac{3}{\\sqrt5}', '1'], ans: 0, sol: 'M(1;\\,0) \\in \\Delta_1,\\ \\tfrac{|1 + 4|}{\\sqrt5} = \\sqrt5.' },
  { q: 'Với giá trị nào của \\(m\\) thì \\(mx + y - 1 = 0\\) vuông góc với \\(x - 2y = 0\\)?', opts: ['m = 2', 'm = -2', 'm = \\tfrac12', 'm = -\\tfrac12'], ans: 0, sol: 'm - 2 = 0.' },
  { q: '\\(\\cos\\) góc giữa \\(x + 2y = 0\\) và \\(2x - y + 3 = 0\\) bằng', opts: ['0', '1', '\\tfrac45', '\\tfrac35'], ans: 0, sol: '1\\cdot 2 + 2\\cdot(-1) = 0.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-20-best" />;
