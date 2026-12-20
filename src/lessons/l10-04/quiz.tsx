import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Giá trị nhỏ nhất của \(F = x + 2y\) trên miền nghiệm của hệ \(\begin{cases} x + y \ge 2 \\ 0 \le x \le 3 \\ y \ge 0 \end{cases}\) là`, opts: ['2', '3', '4', '0'], ans: 0, sol: r`\text{Miền có các đỉnh } (2;0), (3;0), (0;2) \text{ và kéo dài lên trên, nơi } F \text{ tăng. } F(2;0) = 2,\ F(3;0) = 3,\ F(0;2) = 4.` },
  { lv: 'VD', q: r`Diện tích miền nghiệm của hệ \(\begin{cases} x \ge 0,\ y \ge 0 \\ x + 2y \le 8 \\ 2x + y \le 10 \end{cases}\) là`, opts: ['13', '20', '16', '10'], ans: 0, sol: r`\text{Tứ giác có đỉnh } (0;0), (5;0), (4;2), (0;4). \text{ Công thức tọa độ: } S = \tfrac12|5 \cdot 2 + 4 \cdot 4| = 13.` },
  { lv: 'VDC', q: r`Tìm \(m\) để miền nghiệm của hệ \(\begin{cases} x + y \le 2 \\ x - y \le 2 \\ x \ge m \end{cases}\) là một tam giác có diện tích bằng 4.`, opts: [r`m = 0`, r`m = -2`, r`m = 1`, r`m = 4`], ans: 0, sol: r`\text{Miền là tam giác đỉnh } (2;0), \text{ cạnh đáy trên đường } x = m \text{ dài } 2(2 - m), \text{ cao } 2 - m. \ S = (2 - m)^2 = 4,\ m < 2 \Rightarrow m = 0.` },
  { q: 'Miền nghiệm của hệ \\(\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\\\ x + y \\le 3 \\end{cases}\\) là', opts: ['\\text{một tam giác}', '\\text{một tứ giác}', '\\text{một nửa mặt phẳng}', '\\text{một đường thẳng}'], ans: 0, sol: '\\text{Tam giác với các đỉnh } (0;0),\\ (3;0),\\ (0;3).' },
  { q: 'Diện tích miền nghiệm của hệ ở câu 4 là', opts: ['9', '4{,}5', '3', '6'], ans: 1, sol: '\\tfrac12 \\cdot 3 \\cdot 3 = 4{,}5.' },
  { q: 'Giá trị lớn nhất của \\(F = 2x + y\\) trên miền nghiệm của hệ ở câu 4 là', opts: ['3', '6', '9', '4'], ans: 1, sol: 'F(0;0) = 0,\\ F(3;0) = 6,\\ F(0;3) = 3.\\ \\max F = 6.' },
  { q: 'Miền nghiệm của hệ \\(\\begin{cases} x + 2y \\le 6 \\\\ x \\ge 0 \\\\ y \\ge 0 \\\\ x \\le 4 \\end{cases}\\) có các đỉnh là', opts: ['(0;0),\\ (4;0),\\ (4;1),\\ (0;3)', '(0;0),\\ (6;0),\\ (0;3)', '(0;0),\\ (4;0),\\ (0;3)', '(0;0),\\ (4;0),\\ (4;2),\\ (0;3)'], ans: 0, sol: 'x = 4 \\text{ cắt } x + 2y = 6 \\text{ tại } (4;\\,1).' },
  { q: 'Với miền ở câu 7, giá trị nhỏ nhất của \\(F = x - y\\) là', opts: ['-3', '0', '3', '4'], ans: 0, sol: 'F: 0,\\ 4,\\ 3,\\ -3 \\text{ tại bốn đỉnh; nhỏ nhất } -3 \\text{ tại } (0;3).' },
  { q: 'Một gia đình nuôi \\(x\\) con gà và \\(y\\) con vịt, chuồng chứa tối đa 30 con và số gà không ít hơn số vịt. Hệ nào mô tả?', opts: ['\\begin{cases} x + y \\le 30 \\\\ x \\ge y \\\\ x, y \\ge 0 \\end{cases}', '\\begin{cases} x + y \\ge 30 \\\\ x \\ge y \\end{cases}', '\\begin{cases} x + y \\le 30 \\\\ x \\le y \\\\ x, y \\ge 0 \\end{cases}', '\\begin{cases} x + y < 30 \\\\ x > y \\end{cases}'], ans: 0, sol: '\\text{"tối đa" là } \\le,\\ \\text{"không ít hơn" là } \\ge.' },
  { q: 'Bán một bàn lãi 3 triệu, một ghế lãi 2 triệu, với ràng buộc \\(2x + y \\le 8,\\ x + 2y \\le 7,\\ x, y \\ge 0\\). Lãi lớn nhất là', opts: ['12 \\text{ triệu}', '13 \\text{ triệu}', '14 \\text{ triệu}', '7 \\text{ triệu}'], ans: 1, sol: '\\text{Các đỉnh } (0;0),(4;0),(3;2),(0;3{,}5);\\ F = 3x + 2y \\text{ lớn nhất } 13 \\text{ tại } (3;2).' },
];

export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-04-best" />;
