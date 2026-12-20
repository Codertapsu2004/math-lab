import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho hình chóp \(S.ABC\) có đáy là tam giác đều cạnh \(a\), \(SA \perp (ABC)\), \(SA = a\). Khoảng cách từ \(A\) đến \((SBC)\) bằng`, opts: [r`\tfrac{a\sqrt{21}}{7}`, r`\tfrac{a\sqrt3}{2}`, r`\tfrac{a\sqrt7}{7}`, r`\tfrac{a\sqrt2}{2}`], ans: 0, sol: r`M \text{ trung điểm } BC, \ AH \perp SM: \ AH = \dfrac{SA \cdot AM}{SM} = \dfrac{a \cdot \frac{a\sqrt3}{2}}{\frac{a\sqrt7}{2}}.` },
  { q: 'Hình lập phương cạnh \\(a\\). Khoảng cách giữa \\(AB\\) và \\(CC\'\\) bằng', opts: ['a', 'a\\sqrt2', '\\tfrac{a\\sqrt2}{2}', '\\tfrac a2'], ans: 0, sol: 'BC\\ \\text{là đoạn vuông góc chung}.' },
  { q: 'Hình lập phương cạnh \\(a\\). Khoảng cách từ \\(A\\) đến \\((BDD\'B\')\\) bằng', opts: ['\\tfrac{a\\sqrt2}{2}', 'a', 'a\\sqrt2', '\\tfrac{a\\sqrt3}{3}'], ans: 0, sol: 'AO = \\tfrac{AC}{2}.' },
  { q: 'Hình lập phương cạnh \\(a\\). Khoảng cách từ \\(A\\) đến \\((A\'BD)\\) bằng', opts: ['\\tfrac{a\\sqrt3}{3}', '\\tfrac{a\\sqrt2}{2}', 'a', '\\tfrac{a\\sqrt3}{2}'], ans: 0, sol: '\\tfrac1{h^2} = \\tfrac3{a^2}.' },
  { q: 'Chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(SA\\perp(ABCD)\\), \\(SA = a\\). Khoảng cách từ \\(A\\) đến \\((SBC)\\) bằng', opts: ['\\tfrac{a\\sqrt2}{2}', 'a', '\\tfrac a2', 'a\\sqrt2'], ans: 0, sol: '\\tfrac1{AH^2} = \\tfrac2{a^2}.' },
  { q: 'Chóp tứ giác đều có chiều cao 3, cạnh đáy 8. Khoảng cách từ tâm đáy đến một mặt bên bằng', opts: ['2{,}4', '2{,}5', '4', '1{,}5'], ans: 0, sol: '\\tfrac{3\\cdot 4}{5}.' },
  { lv: 'VD', q: r`Hình hộp chữ nhật \(ABCD.A'B'C'D'\) có \(AB = 3\), \(AD = 4\), \(AA' = 5\). Khoảng cách từ \(A\) đến mặt phẳng \((BDD'B')\) bằng`, opts: [r`\tfrac{12}{5}`, '5', r`\tfrac{12}{7}`, '3'], ans: 0, sol: r`\text{Bằng đường cao từ } A \text{ của tam giác vuông } ABD: \ \tfrac{3 \cdot 4}{5}.` },
  { q: 'Đường thẳng \\(AB\\) cắt \\((P)\\) tại \\(I\\), \\(IA = 2IB\\), \\(d(B, (P)) = 3\\). Khi đó \\(d(A, (P))\\) bằng', opts: ['6', '3', '1{,}5', '9'], ans: 0, sol: '\\tfrac{d(A)}{d(B)} = \\tfrac{IA}{IB} = 2.' },
  { q: 'Tứ diện \\(OABC\\) có \\(OA, OB, OC\\) đôi một vuông góc, \\(OA = OB = OC = 1\\). Khoảng cách từ \\(O\\) đến \\((ABC)\\) bằng', opts: ['\\tfrac{\\sqrt3}{3}', '\\tfrac{\\sqrt2}{2}', '1', '\\tfrac13'], ans: 0, sol: '\\tfrac1{h^2} = 3.' },
  { lv: 'VDC', q: r`Cho hình chóp \(S.ABCD\) có đáy là hình vuông cạnh \(a\), \(SA \perp (ABCD)\), \(SA = a\). Khoảng cách giữa hai đường thẳng \(AB\) và \(SC\) bằng`, opts: [r`\tfrac{a\sqrt2}{2}`, 'a', r`\tfrac{a\sqrt3}{3}`, r`\tfrac a2`], ans: 0, sol: r`AB \parallel (SCD) \Rightarrow d = d(A, (SCD)) = \dfrac{SA \cdot AD}{SD} = \dfrac{a^2}{a\sqrt2}.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-26-best" />;
