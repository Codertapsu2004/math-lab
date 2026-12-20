import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Góc giữa hai đường thẳng trong không gian nhận giá trị trong', opts: ['[0^\\circ;\\ 90^\\circ]', '[0^\\circ;\\ 180^\\circ]', '(0^\\circ;\\ 90^\\circ)', '[0^\\circ;\\ 180^\\circ)'], ans: 0, sol: '\\text{Ta luôn lấy góc không tù.}' },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\). Góc giữa \\(AB\\) và \\(DD\'\\) bằng', opts: ['90^\\circ', '45^\\circ', '60^\\circ', '0^\\circ'], ans: 0, sol: 'DD\'\\parallel AA\'\\perp AB.' },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\). Góc giữa \\(AC\\) và \\(A\'D\'\\) bằng', opts: ['45^\\circ', '90^\\circ', '60^\\circ', '30^\\circ'], ans: 0, sol: 'A\'D\'\\parallel AD,\\ \\widehat{CAD} = 45^\\circ.' },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\). Góc giữa \\(A\'B\\) và \\(B\'C\\) bằng', opts: ['60^\\circ', '90^\\circ', '45^\\circ', '30^\\circ'], ans: 0, sol: 'B\'C\\parallel A\'D,\\ \\text{tam giác } A\'BD \\text{ đều}.' },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\). Góc giữa \\(AC\\) và \\(B\'D\'\\) bằng', opts: ['90^\\circ', '60^\\circ', '45^\\circ', '0^\\circ'], ans: 0, sol: 'B\'D\'\\parallel BD\\perp AC.' },
  { q: 'Cho \\(a\\perp b\\) và \\(b\\parallel c\\). Khi đó', opts: ['a\\perp c', 'a\\parallel c', 'a\\ \\text{cắt}\\ c', 'a\\ \\text{trùng}\\ c'], ans: 0, sol: '(a, c) = (a, b) = 90^\\circ.' },
  { q: 'Tứ diện đều \\(ABCD\\). Góc giữa \\(AB\\) và \\(CD\\) bằng', opts: ['90^\\circ', '60^\\circ', '45^\\circ', '30^\\circ'], ans: 0, sol: 'CD\\perp (ABM),\\ M\\ \\text{là trung điểm}\\ CD.' },
  { q: 'Hình chóp \\(S.ABCD\\) đáy vuông, mọi cạnh bằng \\(a\\). Góc giữa \\(SA\\) và \\(CD\\) bằng', opts: ['60^\\circ', '90^\\circ', '45^\\circ', '30^\\circ'], ans: 0, sol: 'CD\\parallel AB,\\ \\text{tam giác}\\ SAB\\ \\text{đều}.' },
  { q: 'Tứ diện \\(ABCD\\) có \\(AB = CD = 2a\\), \\(M, N\\) là trung điểm \\(BC, AD\\), \\(MN = a\\sqrt2\\). Góc giữa \\(AB\\) và \\(CD\\) bằng', opts: ['90^\\circ', '60^\\circ', '45^\\circ', '30^\\circ'], ans: 0, sol: 'PM = PN = a,\\ MN^2 = PM^2 + PN^2.' },
  { q: 'Mệnh đề nào đúng?', opts: ['\\text{Hai đường thẳng chéo nhau có thể vuông góc}', '\\text{Hai đường vuông góc thì cắt nhau}', '\\text{Hai đường cùng vuông góc với đường thứ ba thì song song}', '\\text{Góc giữa hai đường có thể tù}'], ans: 0, sol: '\\text{Ví dụ } AB \\text{ và } CC\' \\text{ của hình lập phương.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-22-best" />;
