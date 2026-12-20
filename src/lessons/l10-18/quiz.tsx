import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút Bài 18. Đáp án đã tính lại từng câu. */
export const RAW: Q[] = [
  { q: r`Tập nghiệm của phương trình \(\sqrt{x^2 - 3x + 5} = \sqrt{x + 2}\) là`, opts: [r`\{1;\,3\}`, r`\{1\}`, r`\{3\}`, r`\varnothing`], ans: 0, sol: r`x^2 - 4x + 3 = 0 \Leftrightarrow x = 1 \text{ hoặc } x = 3;\ x + 2 \text{ lần lượt bằng } 3 \text{ và } 5 \text{ nên cả hai đều nhận.}` },
  { q: r`Tập nghiệm của phương trình \(\sqrt{2x - 3} = x - 3\) là`, opts: [r`\{6\}`, r`\{2;\,6\}`, r`\{2\}`, r`\varnothing`], ans: 0, sol: r`x \ge 3.\ 2x - 3 = x^2 - 6x + 9 \Leftrightarrow x^2 - 8x + 12 = 0 \Leftrightarrow x = 2 \text{ (loại) hoặc } x = 6.` },
  { lv: 'VD', q: r`Phương trình \(\sqrt{x^2 + 2x + 4} = 2 - x\) có bao nhiêu nghiệm?`, opts: ['1', '2', '0', '3'], ans: 0, sol: r`x \le 2: \ x^2 + 2x + 4 = 4 - 4x + x^2 \Leftrightarrow x = 0 \text{ (thỏa mãn).}` },
  { lv: 'VD', q: r`Tổng các nghiệm của phương trình \(\sqrt{3x^2 - 4x + 1} = x + 1\) là`, opts: ['3', '0', '2', '6'], ans: 0, sol: r`x \ge -1: \ 3x^2 - 4x + 1 = x^2 + 2x + 1 \Leftrightarrow 2x^2 - 6x = 0 \Leftrightarrow x = 0 \text{ hoặc } x = 3.` },
  { q: r`Phương trình \(\sqrt{2x^2 - x - 2} = \sqrt{x^2 + x + 1}\) có bao nhiêu nghiệm?`, opts: ['2', '1', '0', '3'], ans: 0, sol: r`x^2 - 2x - 3 = 0 \Leftrightarrow x = -1 \text{ hoặc } x = 3;\ x^2 + x + 1 > 0\ \forall x \text{ nên cả hai đều nhận.}` },
  { q: r`Tập nghiệm của phương trình \(\sqrt{2x^2 - 2x - 4} = \sqrt{x^2 - 4}\) là`, opts: [r`\{2\}`, r`\{0;\,2\}`, r`\{0\}`, r`\varnothing`], ans: 0, sol: r`x^2 - 2x = 0 \Leftrightarrow x = 0 \text{ hoặc } x = 2.\ \text{Tại } x = 0:\ x^2 - 4 = -4 < 0 \text{ nên loại.}` },
  { q: r`Tổng các nghiệm của phương trình \(\sqrt{2x^2 + 2x + 4} = x + 2\) là`, opts: ['2', '0', '-2', '4'], ans: 0, sol: r`x \ge -2.\ 2x^2 + 2x + 4 = x^2 + 4x + 4 \Leftrightarrow x^2 - 2x = 0 \Leftrightarrow x = 0 \text{ hoặc } x = 2,\ \text{đều nhận. Tổng bằng } 2.` },
  { lv: 'VDC', q: r`Phương trình \(\sqrt{x^2 - 2x + m} = x - 1\) có vô số nghiệm khi và chỉ khi`, opts: [r`m = 1`, r`m = 0`, r`m > 1`, r`\text{không có } m`], ans: 0, sol: r`\text{Với } x \ge 1, \text{ bình phương: } x^2 - 2x + m = x^2 - 2x + 1 \Leftrightarrow m = 1. \text{ Khi } m = 1 \text{ mọi } x \ge 1 \text{ đều là nghiệm; khi } m \ne 1 \text{ vô nghiệm.}` },
  { q: r`Tập nghiệm của phương trình \(\sqrt{2x^2 - 2x - 2} = \sqrt{x^2 + 1}\) là`, opts: [r`\{-1;\,3\}`, r`\{3\}`, r`\{1;\,-3\}`, r`\{-1\}`], ans: 0, sol: r`x^2 - 2x - 3 = 0 \Leftrightarrow x = -1 \text{ hoặc } x = 3;\ x^2 + 1 > 0 \text{ nên cả hai đều nhận.}` },
  { q: r`Đảo \(I\) cách bờ biển 3 km, hình chiếu của đảo trên bờ cách nhà máy \(A\) 6 km. Kéo 7 km dây điện: dọc bờ từ \(A\) đến \(C\) rồi đi thẳng ra đảo. Khoảng cách \(AC\) là`, opts: [r`2 \text{ km}`, r`4 \text{ km}`, r`3 \text{ km}`, r`2{,}5 \text{ km}`], ans: 0, sol: r`x + \sqrt{(6 - x)^2 + 9} = 7 \Leftrightarrow \sqrt{x^2 - 12x + 45} = 7 - x \Rightarrow 2x = 4 \Leftrightarrow x = 2.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-18-best" />;
