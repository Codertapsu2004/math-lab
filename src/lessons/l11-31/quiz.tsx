import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Tiếp tuyến của đồ thị \(y = x^2 - 2x + 3\) song song với đường thẳng \(y = 4x - 1\) là`, opts: [r`y = 4x - 6`, r`y = 4x + 6`, r`y = 4x - 3`, r`y = 4x`], ans: 0, sol: r`y' = 2x - 2 = 4 \Rightarrow x = 3,\ y = 6: \ y = 4(x - 3) + 6.` },
  { lv: 'VD', q: r`Một vật rơi tự do theo quy luật \(s(t) = 4{,}9t^2\) (m) từ độ cao 122,5 m. Vận tốc lúc chạm đất là`, opts: [r`49\ \text{m/s}`, r`24{,}5\ \text{m/s}`, r`98\ \text{m/s}`, r`122{,}5\ \text{m/s}`], ans: 0, sol: r`4{,}9t^2 = 122{,}5 \Rightarrow t = 5; \ v = s' = 9{,}8t = 49.` },
  { q: 'Đạo hàm của \\(y = x^3\\) là', opts: ['3x^2', 'x^2', '3x^3', '3x'], ans: 0, sol: '(x^n)\' = nx^{n-1}.' },
  { q: 'Hệ số góc tiếp tuyến của \\(y = x^2\\) tại điểm có hoành độ \\(-1\\) là', opts: ['-2', '2', '1', '-1'], ans: 0, sol: '2\\cdot(-1).' },
  { q: 'Tiếp tuyến của \\(y = x^3\\) tại \\(M(1; 1)\\) là', opts: ['y = 3x - 2', 'y = 3x + 1', 'y = x', 'y = 3x - 1'], ans: 0, sol: 'y = 3(x - 1) + 1.' },
  { q: 'Quãng đường \\(s = 5t^2\\) (m, s). Vận tốc tức thời tại \\(t = 2\\) là', opts: ['20', '10', '5', '40'], ans: 0, sol: 's\' = 10t.' },
  { lv: 'VDC', q: r`Có bao nhiêu tiếp tuyến của đồ thị \(y = x^3 - 3x\) đi qua điểm \(A(2;\,2)\)?`, opts: ['2', '3', '1', '0'], ans: 0, sol: r`\text{Tiếp tuyến tại } x_0 \text{ qua } A: \ 2 = (3x_0^2 - 3)(2 - x_0) + x_0^3 - 3x_0 \Leftrightarrow (x_0 + 1)(x_0 - 2)^2 = 0: \ x_0 = -1, 2.` },
  { q: 'Đạo hàm của \\(y = \\sqrt x\\) tại \\(x = 4\\) là', opts: ['\\tfrac14', '\\tfrac12', '2', '4'], ans: 0, sol: '\\tfrac1{2\\sqrt4}.' },
  { q: 'Hàm số nào liên tục tại 0 nhưng không có đạo hàm tại 0?', opts: ['y = |x|', 'y = x^2', 'y = x', 'y = x^3'], ans: 0, sol: '\\text{Đồ thị gãy tại } 0.' },
  { q: 'Điện lượng \\(q(t) = 2t^2 + t\\) (C). Cường độ dòng điện tại \\(t = 1\\) là', opts: ['5', '3', '4', '2'], ans: 0, sol: 'q\' = 4t + 1.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-31-best" />;
