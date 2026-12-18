import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút Bài 18. Đáp án đã tính lại từng câu. */
const RAW: Q[] = [
  { q: r`Tập nghiệm của phương trình \(\sqrt{x^2 - 3x + 5} = \sqrt{x + 2}\) là`, opts: [r`\{1;\,3\}`, r`\{1\}`, r`\{3\}`, r`\varnothing`], ans: 0, sol: r`x^2 - 4x + 3 = 0 \Leftrightarrow x = 1 \text{ hoặc } x = 3;\ x + 2 \text{ lần lượt bằng } 3 \text{ và } 5 \text{ nên cả hai đều nhận.}` },
  { q: r`Tập nghiệm của phương trình \(\sqrt{2x - 3} = x - 3\) là`, opts: [r`\{6\}`, r`\{2;\,6\}`, r`\{2\}`, r`\varnothing`], ans: 0, sol: r`x \ge 3.\ 2x - 3 = x^2 - 6x + 9 \Leftrightarrow x^2 - 8x + 12 = 0 \Leftrightarrow x = 2 \text{ (loại) hoặc } x = 6.` },
  { q: r`Giải phương trình \(\sqrt{f(x)} = \sqrt{g(x)}\) bằng cách bình phương hai vế. Sau đó cần thử lại nghiệm với điều kiện nào?`, opts: [r`g(x) \ge 0 \text{ (hoặc } f(x) \ge 0\text{), chỉ cần một trong hai}`, r`f(x) > 0 \text{ và } g(x) > 0`, r`x \ge 0`, r`\text{Không cần thử lại}`], ans: 0, sol: r`\text{Khi } f(x) = g(x) \text{ thì hai biểu thức bằng nhau, nên một cái không âm thì cái kia cũng vậy.}` },
  { q: r`Nghiệm của phương trình \(\sqrt{x + 2} = x\) là`, opts: [r`x = 2`, r`x = -1`, r`x = -1 \text{ và } x = 2`, r`\text{Vô nghiệm}`], ans: 0, sol: r`x \ge 0.\ x + 2 = x^2 \Leftrightarrow x = -1 \text{ (loại) hoặc } x = 2.` },
  { q: r`Phương trình \(\sqrt{2x^2 - x - 2} = \sqrt{x^2 + x + 1}\) có bao nhiêu nghiệm?`, opts: ['2', '1', '0', '3'], ans: 0, sol: r`x^2 - 2x - 3 = 0 \Leftrightarrow x = -1 \text{ hoặc } x = 3;\ x^2 + x + 1 > 0\ \forall x \text{ nên cả hai đều nhận.}` },
  { q: r`Tập nghiệm của phương trình \(\sqrt{2x^2 - 2x - 4} = \sqrt{x^2 - 4}\) là`, opts: [r`\{2\}`, r`\{0;\,2\}`, r`\{0\}`, r`\varnothing`], ans: 0, sol: r`x^2 - 2x = 0 \Leftrightarrow x = 0 \text{ hoặc } x = 2.\ \text{Tại } x = 0:\ x^2 - 4 = -4 < 0 \text{ nên loại.}` },
  { q: r`Tổng các nghiệm của phương trình \(\sqrt{2x^2 + 2x + 4} = x + 2\) là`, opts: ['2', '0', '-2', '4'], ans: 0, sol: r`x \ge -2.\ 2x^2 + 2x + 4 = x^2 + 4x + 4 \Leftrightarrow x^2 - 2x = 0 \Leftrightarrow x = 0 \text{ hoặc } x = 2,\ \text{đều nhận. Tổng bằng } 2.` },
  { q: r`Tập nghiệm của phương trình \(\sqrt{x - 5} = \sqrt{3 - x}\) là`, opts: [r`\varnothing`, r`\{4\}`, r`[3;\,5]`, r`\{5\}`], ans: 0, sol: r`x - 5 = 3 - x \Leftrightarrow x = 4, \text{ nhưng } x - 5 = -1 < 0 \text{ nên loại.}` },
  { q: r`Tập nghiệm của phương trình \(\sqrt{2x^2 - 2x - 2} = \sqrt{x^2 + 1}\) là`, opts: [r`\{-1;\,3\}`, r`\{3\}`, r`\{1;\,-3\}`, r`\{-1\}`], ans: 0, sol: r`x^2 - 2x - 3 = 0 \Leftrightarrow x = -1 \text{ hoặc } x = 3;\ x^2 + 1 > 0 \text{ nên cả hai đều nhận.}` },
  { q: r`Đảo \(I\) cách bờ biển 3 km, hình chiếu của đảo trên bờ cách nhà máy \(A\) 6 km. Kéo 7 km dây điện: dọc bờ từ \(A\) đến \(C\) rồi đi thẳng ra đảo. Khoảng cách \(AC\) là`, opts: [r`2 \text{ km}`, r`4 \text{ km}`, r`3 \text{ km}`, r`2{,}5 \text{ km}`], ans: 0, sol: r`x + \sqrt{(6 - x)^2 + 9} = 7 \Leftrightarrow \sqrt{x^2 - 12x + 45} = 7 - x \Rightarrow 2x = 4 \Leftrightarrow x = 2.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-18-best" />;
