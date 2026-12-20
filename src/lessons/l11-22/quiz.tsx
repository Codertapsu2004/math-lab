import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho tứ diện \(ABCD\) có \(AB \perp CD\). Gọi \(M, N, P\) lần lượt là trung điểm \(BC, AC, BD\). Góc giữa \(MN\) và \(MP\) bằng`, opts: [r`90^\circ`, r`60^\circ`, r`45^\circ`, r`30^\circ`], ans: 0, sol: r`MN \parallel AB,\ MP \parallel CD \text{ và } AB \perp CD.` },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\). Góc giữa \\(AB\\) và \\(DD\'\\) bằng', opts: ['90^\\circ', '45^\\circ', '60^\\circ', '0^\\circ'], ans: 0, sol: 'DD\'\\parallel AA\'\\perp AB.' },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\). Góc giữa \\(AC\\) và \\(A\'D\'\\) bằng', opts: ['45^\\circ', '90^\\circ', '60^\\circ', '30^\\circ'], ans: 0, sol: 'A\'D\'\\parallel AD,\\ \\widehat{CAD} = 45^\\circ.' },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\). Góc giữa \\(A\'B\\) và \\(B\'C\\) bằng', opts: ['60^\\circ', '90^\\circ', '45^\\circ', '30^\\circ'], ans: 0, sol: 'B\'C\\parallel A\'D,\\ \\text{tam giác } A\'BD \\text{ đều}.' },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\). Góc giữa \\(AC\\) và \\(B\'D\'\\) bằng', opts: ['90^\\circ', '60^\\circ', '45^\\circ', '0^\\circ'], ans: 0, sol: 'B\'D\'\\parallel BD\\perp AC.' },
  { lv: 'VD', q: r`Cho hình chóp \(S.ABCD\) có đáy là hình vuông cạnh \(a\), \(SA \perp (ABCD)\), \(SA = a\). Góc giữa hai đường thẳng \(SB\) và \(CD\) bằng`, opts: [r`45^\circ`, r`60^\circ`, r`90^\circ`, r`30^\circ`], ans: 0, sol: r`CD \parallel AB \text{ nên góc bằng } \widehat{SBA}; \text{ tam giác } SAB \text{ vuông cân tại } A.` },
  { q: 'Tứ diện đều \\(ABCD\\). Góc giữa \\(AB\\) và \\(CD\\) bằng', opts: ['90^\\circ', '60^\\circ', '45^\\circ', '30^\\circ'], ans: 0, sol: 'CD\\perp (ABM),\\ M\\ \\text{là trung điểm}\\ CD.' },
  { q: 'Hình chóp \\(S.ABCD\\) đáy vuông, mọi cạnh bằng \\(a\\). Góc giữa \\(SA\\) và \\(CD\\) bằng', opts: ['60^\\circ', '90^\\circ', '45^\\circ', '30^\\circ'], ans: 0, sol: 'CD\\parallel AB,\\ \\text{tam giác}\\ SAB\\ \\text{đều}.' },
  { q: 'Tứ diện \\(ABCD\\) có \\(AB = CD = 2a\\), \\(M, N\\) là trung điểm \\(BC, AD\\), \\(MN = a\\sqrt2\\). Góc giữa \\(AB\\) và \\(CD\\) bằng', opts: ['90^\\circ', '60^\\circ', '45^\\circ', '30^\\circ'], ans: 0, sol: 'PM = PN = a,\\ MN^2 = PM^2 + PN^2.' },
  { lv: 'VDC', q: r`Cho tứ diện \(ABCD\) có \(AB = CD = a\); \(I, J\) lần lượt là trung điểm \(BC, AD\) và \(IJ = \tfrac{a\sqrt3}{2}\). Góc giữa hai đường thẳng \(AB\) và \(CD\) bằng`, opts: [r`60^\circ`, r`120^\circ`, r`30^\circ`, r`90^\circ`], ans: 0, sol: r`M \text{ trung điểm } AC: MI = MJ = \tfrac a2. \ \cos\widehat{IMJ} = \dfrac{\frac{a^2}{4} + \frac{a^2}{4} - \frac{3a^2}{4}}{2 \cdot \frac{a^2}{4}} = -\tfrac12, \ \widehat{IMJ} = 120^\circ, \text{ góc giữa hai đường thẳng là } 60^\circ.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-22-best" />;
