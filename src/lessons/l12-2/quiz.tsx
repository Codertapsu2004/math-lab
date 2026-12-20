import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Giá trị lớn nhất của hàm số \(y = x + \sqrt{4 - x^2}\) là`, opts: [r`2\sqrt2`, '2', '4', r`2 + \sqrt2`], ans: 0, sol: r`\text{Trên } [-2;2]: y' = 1 - \dfrac{x}{\sqrt{4 - x^2}} = 0 \Leftrightarrow x = \sqrt2; \ y(\sqrt2) = 2\sqrt2,\ y(\pm2) = \pm2.` },
  { q: 'GTNN của \\(y = x^2 - 2x + 3\\) trên \\([0;3]\\) là', opts: ['2', '3', '6', '0'], ans: 0, sol: 'y(1) = 2' },
  { q: 'GTLN của \\(y = x^3 - 3x\\) trên \\([0;2]\\) là', opts: ['2', '0', '-2', '4'], ans: 0, sol: 'y(0) = 0,\\ y(1) = -2,\\ y(2) = 2' },
  { q: 'GTNN của \\(y = x + \\tfrac{4}{x}\\) trên \\((0;+\\infty)\\) là', opts: ['4', '2', '5', '0'], ans: 0, sol: 'y(2) = 4' },
  { lv: 'VD', q: r`Giá trị nhỏ nhất của hàm số \(y = x^2 + \dfrac{16}{x}\) trên khoảng \((0;\,+\infty)\) là`, opts: ['12', '8', '16', '10'], ans: 0, sol: r`y' = 2x - \dfrac{16}{x^2} = 0 \Leftrightarrow x = 2; \ y(2) = 4 + 8 = 12.` },
  { lv: 'VDC', q: r`Có bao nhiêu số nguyên \(m\) để giá trị lớn nhất của \(|x^2 - 2x + m|\) trên đoạn \([0;\,3]\) không vượt quá 5?`, opts: ['7', '6', '8', '11'], ans: 0, sol: r`\text{Trên } [0;3], \ x^2 - 2x + m \in [m - 1;\, m + 3]. \text{ Cần } |m - 1| \le 5 \text{ và } |m + 3| \le 5 \Leftrightarrow -4 \le m \le 2.` },
  { q: 'GTNN của \\(y = x^4 - 2x^2 + 3\\) trên \\(\\mathbb R\\) là', opts: ['2', '3', '1', '0'], ans: 0, sol: 'y(\\pm1) = 2' },
  { q: 'Hình chữ nhật chu vi 20 có diện tích lớn nhất bằng', opts: ['25', '20', '24', '100'], ans: 0, sol: '\\text{Hình vuông cạnh } 5' },
  { q: 'GTLN của \\(y = \\tfrac{x - 1}{x + 1}\\) trên \\([0;2]\\) là', opts: ['\\tfrac13', '-1', '0', '1'], ans: 0, sol: 'y\' > 0 \\Rightarrow \\max = y(2) = \\tfrac13' },
  { q: 'GTLN của \\(y = x(6 - x)\\) trên \\([0;6]\\) là', opts: ['9', '6', '12', '36'], ans: 0, sol: 'y(3) = 9' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-2-best" />;
