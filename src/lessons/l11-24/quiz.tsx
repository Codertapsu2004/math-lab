import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Góc giữa đường thẳng và mặt phẳng nhận giá trị trong', opts: ['[0^\\circ;\\ 90^\\circ]', '[0^\\circ;\\ 180^\\circ]', '(0^\\circ;\\ 90^\\circ)', '[0^\\circ;\\ 180^\\circ)'], ans: 0, sol: '\\text{Theo định nghĩa.}' },
  { q: 'Nếu \\(d\\perp(P)\\) thì góc giữa \\(d\\) và \\((P)\\) bằng', opts: ['90^\\circ', '0^\\circ', '45^\\circ', '180^\\circ'], ans: 0, sol: '\\text{Quy ước.}' },
  { q: 'Chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(SA\\perp(ABCD)\\), \\(SA = a\\). Góc giữa \\(SB\\) và đáy bằng', opts: ['45^\\circ', '60^\\circ', '30^\\circ', '90^\\circ'], ans: 0, sol: '\\tan\\widehat{SBA} = 1.' },
  { q: 'Chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(SA\\perp(ABCD)\\), \\(SA = a\\sqrt6\\). Góc giữa \\(SC\\) và đáy bằng', opts: ['60^\\circ', '45^\\circ', '30^\\circ', '90^\\circ'], ans: 0, sol: '\\tan\\widehat{SCA} = \\tfrac{a\\sqrt6}{a\\sqrt2} = \\sqrt3.' },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\). Góc giữa \\(AB\'\\) và \\((ABCD)\\) bằng', opts: ['45^\\circ', '60^\\circ', '30^\\circ', '90^\\circ'], ans: 0, sol: '\\text{Tam giác } ABB\' \\text{ vuông cân.}' },
  { q: 'Hình chóp tứ giác đều có mọi cạnh bằng \\(a\\). Góc giữa cạnh bên và đáy bằng', opts: ['45^\\circ', '60^\\circ', '30^\\circ', '90^\\circ'], ans: 0, sol: '\\cos = \\tfrac{a\\sqrt2/2}{a}.' },
  { q: 'Đoạn thẳng dài 6 tạo với mặt phẳng góc \\(60^\\circ\\). Hình chiếu của nó dài', opts: ['3', '3\\sqrt3', '6', '2\\sqrt3'], ans: 0, sol: '6\\cos 60^\\circ = 3.' },
  { q: 'Chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(SA\\perp(ABCD)\\). Hình chiếu của \\(SC\\) lên \\((SAB)\\) là', opts: ['SB', 'SA', 'AB', 'BC'], ans: 0, sol: 'CB\\perp(SAB).' },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\). Giá trị \\(\\tan\\) của góc giữa \\(A\'C\\) và \\((ABCD)\\) là', opts: ['\\tfrac{\\sqrt2}{2}', '1', '\\sqrt2', '\\tfrac{\\sqrt3}{3}'], ans: 0, sol: '\\tfrac{AA\'}{AC} = \\tfrac{a}{a\\sqrt2}.' },
  { q: 'Mệnh đề nào sai?', opts: ['\\text{Hình chiếu của đường thẳng luôn là đường thẳng}', '\\text{Hình chiếu không dài hơn đoạn ban đầu}', 'd\\parallel(P) \\Rightarrow (d, (P)) = 0^\\circ', '\\text{Góc với mặt là góc nhỏ nhất}'], ans: 0, sol: '\\text{Đường vuông góc với mặt có hình chiếu là một điểm.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-24-best" />;
