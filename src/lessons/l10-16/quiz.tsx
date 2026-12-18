import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã tính lại từng câu. */
const RAW: Q[] = [
  { q: 'Hàm số nào dưới đây là hàm số bậc hai?', opts: ['y = 2x - 1', 'y = x^3 + x', 'y = -3x^2 + x', 'y = \\dfrac{1}{x^2}'], ans: 2, sol: 'y = -3x^2 + x \\text{ có dạng } ax^2+bx+c \\text{ với } a = -3 \\ne 0.' },
  { q: 'Đỉnh của parabol \\(y = x^2 - 6x + 5\\) là', opts: ['I(3;\\,-4)', 'I(-3;\\,32)', 'I(3;\\,4)', 'I(6;\\,5)'], ans: 0, sol: 'x_I = -\\dfrac{-6}{2} = 3,\\ y_I = 9 - 18 + 5 = -4.' },
  { q: 'Trục đối xứng của parabol \\(y = -2x^2 + 4x - 1\\) là', opts: ['x = 1', 'x = -1', 'x = 2', 'x = -2'], ans: 0, sol: 'x = -\\dfrac{4}{2\\cdot(-2)} = 1.' },
  { q: 'Hàm số \\(y = -x^2 + 2x + 3\\) đồng biến trên khoảng', opts: ['(-\\infty;\\,1)', '(1;\\,+\\infty)', '(-\\infty;\\,4)', '(-1;\\,3)'], ans: 0, sol: 'a = -1 < 0,\\ x_I = 1 \\Rightarrow \\text{đồng biến trên } (-\\infty;\\,1).' },
  { q: 'Giá trị nhỏ nhất của hàm số \\(y = x^2 + 4x + 1\\) là', opts: ['-3', '-2', '1', '5'], ans: 0, sol: 'x_I = -2,\\ y_I = 4 - 8 + 1 = -3.' },
  { q: 'Parabol \\(y = x^2 - 2x - 3\\) cắt trục hoành tại các điểm', opts: ['(-1;\\,0) \\text{ và } (3;\\,0)', '(1;\\,0) \\text{ và } (-3;\\,0)', '(0;\\,-3)', '\\text{Không cắt}'], ans: 0, sol: 'x^2 - 2x - 3 = 0 \\Leftrightarrow x = -1 \\text{ hoặc } x = 3.' },
  { q: 'Bề lõm của parabol \\(y = -3x^2 + x + 2\\)', opts: ['\\text{hướng lên}', '\\text{hướng xuống}', '\\text{hướng sang phải}', '\\text{hướng sang trái}'], ans: 1, sol: 'a = -3 < 0 \\Rightarrow \\text{bề lõm hướng xuống.}' },
  { q: 'Parabol \\(y = x^2 + bx + c\\) có đỉnh \\(I(1;\\,2)\\). Khi đó', opts: ['b = -2,\\ c = 3', 'b = 2,\\ c = 3', 'b = -2,\\ c = 1', 'b = -1,\\ c = 2'], ans: 0, sol: '-\\dfrac{b}{2} = 1 \\Rightarrow b = -2;\\ 1 - 2 + c = 2 \\Rightarrow c = 3.' },
  { q: 'Số giao điểm của parabol \\(y = x^2 - 4x + 4\\) với trục hoành là', opts: ['0', '1', '2', '3'], ans: 1, sol: '\\Delta = 16 - 16 = 0 \\Rightarrow \\text{tiếp xúc } Ox \\text{ tại } (2;\\,0).' },
  { q: 'Một quả bóng được ném lên, độ cao (mét) sau \\(t\\) giây là \\(h(t) = -5t^2 + 20t + 1\\). Độ cao lớn nhất của bóng là', opts: ['21 \\text{ m}', '20 \\text{ m}', '41 \\text{ m}', '16 \\text{ m}'], ans: 0, sol: 't = -\\dfrac{20}{2\\cdot(-5)} = 2,\\ h(2) = -20 + 40 + 1 = 21.' },
];

export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-16-best" />;
