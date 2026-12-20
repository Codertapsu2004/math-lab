import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Đường thẳng \\(d\\) vuông góc với mặt phẳng \\((P)\\) khi \\(d\\) vuông góc với', opts: ['\\text{hai đường cắt nhau trong } (P)', '\\text{hai đường song song trong } (P)', '\\text{một đường trong } (P)', '\\text{một đường song song với } (P)'], ans: 0, sol: '\\text{Điều kiện đường vuông góc mặt.}' },
  { q: 'Chóp \\(S.ABCD\\) đáy vuông, \\(SA\\perp(ABCD)\\). Khi đó \\(BC\\) vuông góc với', opts: ['(SAB)', '(SAC)', '(SCD)', '(SAD)'], ans: 0, sol: 'BC\\perp AB,\\ BC\\perp SA.' },
  { q: 'Chóp \\(S.ABCD\\) đáy vuông, \\(SA\\perp(ABCD)\\). Khi đó \\(BD\\) vuông góc với', opts: ['(SAC)', '(SAB)', '(SBC)', '(SAD)'], ans: 0, sol: 'BD\\perp AC,\\ BD\\perp SA.' },
  { q: 'Qua một điểm cho trước có bao nhiêu đường thẳng vuông góc với một mặt phẳng?', opts: ['1', '2', '0', '\\text{vô số}'], ans: 0, sol: '\\text{Có duy nhất.}' },
  { q: 'Hai đường thẳng phân biệt cùng vuông góc với một mặt phẳng thì', opts: ['\\text{song song}', '\\text{cắt nhau}', '\\text{chéo nhau}', '\\text{vuông góc}'], ans: 0, sol: '\\text{Tính chất liên hệ.}' },
  { q: 'Chóp \\(S.ABC\\), \\(SA\\perp(ABC)\\), \\(SA = 3\\), \\(AC = 4\\). Độ dài \\(SC\\) bằng', opts: ['5', '7', '\\sqrt7', '1'], ans: 0, sol: 'SA\\perp AC:\\ SC = \\sqrt{9 + 16}.' },
  { q: 'Chóp tứ giác đều, cạnh đáy \\(3\\sqrt2\\), cạnh bên 5. Chiều cao bằng', opts: ['4', '3', '\\sqrt7', '\\sqrt{14}'], ans: 0, sol: 'OA = 3,\\ SO = \\sqrt{25 - 9}.' },
  { q: 'Tập hợp các điểm cách đều \\(A\\) và \\(B\\) trong không gian là', opts: ['\\text{mặt phẳng trung trực của } AB', '\\text{đường trung trực của } AB', '\\text{mặt cầu đường kính } AB', '\\text{trung điểm của } AB'], ans: 0, sol: '\\text{Mặt qua trung điểm, vuông góc với } AB.' },
  { q: 'Tứ diện \\(ABCD\\) có \\(AB = AC\\), \\(DB = DC\\). Khẳng định đúng là', opts: ['BC\\perp AD', 'AB\\perp CD', 'AC\\perp BD', 'AB\\perp AC'], ans: 0, sol: 'BC\\perp(ADM),\\ M\\ \\text{trung điểm}\\ BC.' },
  { q: 'Cho \\(SH\\perp(P)\\), \\(M\\in(P)\\), \\(a\\) nằm trong \\((P)\\) và \\(a\\perp HM\\). Khi đó', opts: ['a\\perp SM', 'a\\parallel SM', 'a\\parallel HM', 'a\\ \\text{cắt}\\ SH'], ans: 0, sol: '\\text{Định lí ba đường vuông góc.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-23-best" />;
