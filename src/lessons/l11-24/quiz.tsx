import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho hình chóp \(S.ABC\) có đáy là tam giác đều cạnh \(a\), \(SA \perp (ABC)\), \(SA = \tfrac{a\sqrt3}{2}\), \(M\) là trung điểm \(BC\). Góc giữa \(SM\) và \((ABC)\) bằng`, opts: [r`45^\circ`, r`30^\circ`, r`60^\circ`, r`90^\circ`], ans: 0, sol: r`\tan\widehat{SMA} = \dfrac{SA}{AM} = \dfrac{a\sqrt3/2}{a\sqrt3/2} = 1.` },
  { lv: 'VD', q: r`Cho lăng trụ đứng \(ABC.A'B'C'\) có đáy là tam giác vuông cân tại \(A\), \(AB = a\), \(AA' = a\sqrt2\). Góc giữa \(A'C\) và \((ABC)\) xấp xỉ`, opts: [r`54{,}7^\circ`, r`45^\circ`, r`60^\circ`, r`35{,}3^\circ`], ans: 0, sol: r`\text{Hình chiếu của } A'C \text{ là } AC = a: \ \tan = \tfrac{a\sqrt2}{a} = \sqrt2.` },
  { q: 'Chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(SA\\perp(ABCD)\\), \\(SA = a\\). Góc giữa \\(SB\\) và đáy bằng', opts: ['45^\\circ', '60^\\circ', '30^\\circ', '90^\\circ'], ans: 0, sol: '\\tan\\widehat{SBA} = 1.' },
  { q: 'Chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(SA\\perp(ABCD)\\), \\(SA = a\\sqrt6\\). Góc giữa \\(SC\\) và đáy bằng', opts: ['60^\\circ', '45^\\circ', '30^\\circ', '90^\\circ'], ans: 0, sol: '\\tan\\widehat{SCA} = \\tfrac{a\\sqrt6}{a\\sqrt2} = \\sqrt3.' },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\). Góc giữa \\(AB\'\\) và \\((ABCD)\\) bằng', opts: ['45^\\circ', '60^\\circ', '30^\\circ', '90^\\circ'], ans: 0, sol: '\\text{Tam giác } ABB\' \\text{ vuông cân.}' },
  { q: 'Hình chóp tứ giác đều có mọi cạnh bằng \\(a\\). Góc giữa cạnh bên và đáy bằng', opts: ['45^\\circ', '60^\\circ', '30^\\circ', '90^\\circ'], ans: 0, sol: '\\cos = \\tfrac{a\\sqrt2/2}{a}.' },
  { q: 'Đoạn thẳng dài 6 tạo với mặt phẳng góc \\(60^\\circ\\). Hình chiếu của nó dài', opts: ['3', '3\\sqrt3', '6', '2\\sqrt3'], ans: 0, sol: '6\\cos 60^\\circ = 3.' },
  { q: 'Chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(SA\\perp(ABCD)\\). Hình chiếu của \\(SC\\) lên \\((SAB)\\) là', opts: ['SB', 'SA', 'AB', 'BC'], ans: 0, sol: 'CB\\perp(SAB).' },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\). Giá trị \\(\\tan\\) của góc giữa \\(A\'C\\) và \\((ABCD)\\) là', opts: ['\\tfrac{\\sqrt2}{2}', '1', '\\sqrt2', '\\tfrac{\\sqrt3}{3}'], ans: 0, sol: '\\tfrac{AA\'}{AC} = \\tfrac{a}{a\\sqrt2}.' },
  { lv: 'VDC', q: r`Cho hình chóp \(S.ABCD\) có đáy là hình vuông cạnh \(a\), \(SA \perp (ABCD)\), \(SA = a\sqrt2\). Góc giữa \(SC\) và mặt phẳng \((SAB)\) bằng`, opts: [r`30^\circ`, r`45^\circ`, r`60^\circ`, r`90^\circ`], ans: 0, sol: r`BC \perp (SAB) \text{ nên hình chiếu của } SC \text{ là } SB. \ \tan\widehat{CSB} = \dfrac{BC}{SB} = \dfrac{a}{a\sqrt3}.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-24-best" />;
