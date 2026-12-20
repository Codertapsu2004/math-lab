import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Hình chữ nhật chu vi 40 m có diện tích lớn nhất là', opts: ['100\\text{ m}^2', '80\\text{ m}^2', '96\\text{ m}^2', '400\\text{ m}^2'], ans: 0, sol: '\\text{Hình vuông cạnh } 10' },
  { q: '\\(s(t) = t^3 - 6t^2 + 15t\\). Vận tốc nhỏ nhất đạt tại', opts: ['t = 2', 't = 0', 't = 1', 't = 3'], ans: 0, sol: 'v = 3t^2 - 12t + 15,\\ v\' = 0 \\Rightarrow t = 2' },
  { q: 'Hộp không nắp từ tấm bìa vuông cạnh 6, thể tích lớn nhất khi cắt góc cạnh', opts: ['1', '2', '1{,}5', '0{,}5'], ans: 0, sol: 'x = \\tfrac66 = 1' },
  { lv: 'VD', q: r`Một cửa hàng nhập hàng giá 40 nghìn đồng mỗi sản phẩm. Nếu bán giá \(x\) nghìn đồng thì mỗi ngày bán được \(120 - x\) sản phẩm. Giá bán để lãi mỗi ngày lớn nhất là`, opts: [r`80\ \text{nghìn đồng}`, r`60\ \text{nghìn đồng}`, r`120\ \text{nghìn đồng}`, r`100\ \text{nghìn đồng}`], ans: 0, sol: r`L(x) = (x - 40)(120 - x), \ L'(x) = 160 - 2x = 0 \Leftrightarrow x = 80.` },
  { lv: 'VD', q: r`Một bể hình hộp chữ nhật không nắp, đáy hình vuông, thể tích \(32\ \text{dm}^3\). Diện tích nhỏ nhất của tôn dùng làm bể (đáy và bốn mặt bên) là`, opts: [r`48\ \text{dm}^2`, r`64\ \text{dm}^2`, r`32\ \text{dm}^2`, r`56\ \text{dm}^2`], ans: 0, sol: r`\text{Cạnh đáy } x, \ S = x^2 + \dfrac{128}{x}, \ S' = 2x - \dfrac{128}{x^2} = 0 \Leftrightarrow x = 4: \ S = 16 + 32.` },
  { q: 'Lon trụ thể tích cố định tốn ít vật liệu nhất khi', opts: ['h = 2r', 'h = r', 'h = 3r', 'h = \\pi r'], ans: 0, sol: 'S\' = 0 \\Rightarrow h = 2r' },
  { q: 'Chi phí trung bình \\(\\bar C(x) = x + \\tfrac{100}{x}\\) nhỏ nhất khi \\(x\\) bằng', opts: ['10', '100', '20', '5'], ans: 0, sol: '1 - \\tfrac{100}{x^2} = 0' },
  { q: 'Số dân \\(N(t) = 100 + 10t - t^2\\) tăng nhanh nhất lúc', opts: ['t = 0', 't = 5', 't = 10', 't = 2'], ans: 0, sol: 'N\'(t) = 10 - 2t \\text{ giảm dần}' },
  { lv: 'VDC', q: r`Một người ở ngọn hải đăng \(A\) cách bờ 3 km (\(B\) là điểm trên bờ gần \(A\) nhất) muốn đến điểm \(C\) trên bờ cách \(B\) 6 km. Người đó chèo thuyền với vận tốc 4 km/h đến điểm \(M\) trên đoạn \(BC\) rồi đi bộ với vận tốc 6 km/h. Để đến \(C\) nhanh nhất, \(M\) cách \(B\) khoảng`, opts: [r`2{,}68\ \text{km}`, r`3\ \text{km}`, r`6\ \text{km}`, r`1{,}5\ \text{km}`], ans: 0, sol: r`T(x) = \dfrac{\sqrt{9 + x^2}}{4} + \dfrac{6 - x}{6}, \ T' = 0 \Leftrightarrow 6x = 4\sqrt{9 + x^2} \Leftrightarrow x^2 = 7{,}2,\ x \approx 2{,}68.` },
  { q: 'Rào 60 m sát tường (không rào cạnh tường), diện tích lớn nhất là', opts: ['450\\text{ m}^2', '225\\text{ m}^2', '900\\text{ m}^2', '400\\text{ m}^2'], ans: 0, sol: 'x = 15,\\ S = 15 \\cdot 30' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-5-best" />;
