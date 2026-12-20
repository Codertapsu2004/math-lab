import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho hình chóp \(S.ABC\) có \(SA \perp (ABC)\), tam giác \(ABC\) vuông tại \(B\), \(AH\) là đường cao của tam giác \(SAB\). Đường thẳng \(AH\) vuông góc với mặt phẳng`, opts: [r`(SBC)`, r`(SAC)`, r`(ABC)`, r`(SAB)`], ans: 0, sol: r`BC \perp (SAB) \Rightarrow BC \perp AH; \text{ lại có } AH \perp SB.` },
  { q: 'Chóp \\(S.ABCD\\) đáy vuông, \\(SA\\perp(ABCD)\\). Khi đó \\(BC\\) vuông góc với', opts: ['(SAB)', '(SAC)', '(SCD)', '(SAD)'], ans: 0, sol: 'BC\\perp AB,\\ BC\\perp SA.' },
  { q: 'Chóp \\(S.ABCD\\) đáy vuông, \\(SA\\perp(ABCD)\\). Khi đó \\(BD\\) vuông góc với', opts: ['(SAC)', '(SAB)', '(SBC)', '(SAD)'], ans: 0, sol: 'BD\\perp AC,\\ BD\\perp SA.' },
  { lv: 'VD', q: r`Cho hình chóp \(S.ABCD\) có đáy là hình vuông tâm \(O\) và \(SA = SB = SC = SD\). Khẳng định nào đúng?`, opts: [r`SO \perp (ABCD)`, r`SA \perp (ABCD)`, r`SO \perp SA`, r`AC \perp (SAB)`], ans: 0, sol: r`SA = SC \Rightarrow SO \perp AC;\ SB = SD \Rightarrow SO \perp BD.` },
  { lv: 'VDC', q: r`Tứ diện \(OABC\) có \(OA, OB, OC\) đôi một vuông góc, \(OA = 1\), \(OB = OC = 2\). Khoảng cách từ \(O\) đến mặt phẳng \((ABC)\) bằng`, opts: [r`\tfrac{\sqrt6}{3}`, r`\tfrac23`, r`\tfrac{\sqrt6}{2}`, r`\tfrac32`], ans: 0, sol: r`\dfrac{1}{OH^2} = \dfrac11 + \dfrac14 + \dfrac14 = \dfrac32 \Rightarrow OH = \sqrt{\tfrac23}.` },
  { q: 'Chóp \\(S.ABC\\), \\(SA\\perp(ABC)\\), \\(SA = 3\\), \\(AC = 4\\). Độ dài \\(SC\\) bằng', opts: ['5', '7', '\\sqrt7', '1'], ans: 0, sol: 'SA\\perp AC:\\ SC = \\sqrt{9 + 16}.' },
  { q: 'Chóp tứ giác đều, cạnh đáy \\(3\\sqrt2\\), cạnh bên 5. Chiều cao bằng', opts: ['4', '3', '\\sqrt7', '\\sqrt{14}'], ans: 0, sol: 'OA = 3,\\ SO = \\sqrt{25 - 9}.' },
  { q: 'Tập hợp các điểm cách đều \\(A\\) và \\(B\\) trong không gian là', opts: ['\\text{mặt phẳng trung trực của } AB', '\\text{đường trung trực của } AB', '\\text{mặt cầu đường kính } AB', '\\text{trung điểm của } AB'], ans: 0, sol: '\\text{Mặt qua trung điểm, vuông góc với } AB.' },
  { q: 'Tứ diện \\(ABCD\\) có \\(AB = AC\\), \\(DB = DC\\). Khẳng định đúng là', opts: ['BC\\perp AD', 'AB\\perp CD', 'AC\\perp BD', 'AB\\perp AC'], ans: 0, sol: 'BC\\perp(ADM),\\ M\\ \\text{trung điểm}\\ BC.' },
  { q: 'Cho \\(SH\\perp(P)\\), \\(M\\in(P)\\), \\(a\\) nằm trong \\((P)\\) và \\(a\\perp HM\\). Khi đó', opts: ['a\\perp SM', 'a\\parallel SM', 'a\\parallel HM', 'a\\ \\text{cắt}\\ SH'], ans: 0, sol: '\\text{Định lí ba đường vuông góc.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-23-best" />;
