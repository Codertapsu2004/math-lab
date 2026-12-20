import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Hình lập phương cạnh \\(a\\). Khoảng cách từ \\(A\'\\) đến \\((ABCD)\\) bằng', opts: ['a', 'a\\sqrt2', '\\tfrac{a\\sqrt2}{2}', 'a\\sqrt3'], ans: 0, sol: 'A\'A\\perp(ABCD).' },
  { q: 'Hình lập phương cạnh \\(a\\). Khoảng cách giữa \\(AB\\) và \\(CC\'\\) bằng', opts: ['a', 'a\\sqrt2', '\\tfrac{a\\sqrt2}{2}', '\\tfrac a2'], ans: 0, sol: 'BC\\ \\text{là đoạn vuông góc chung}.' },
  { q: 'Hình lập phương cạnh \\(a\\). Khoảng cách từ \\(A\\) đến \\((BDD\'B\')\\) bằng', opts: ['\\tfrac{a\\sqrt2}{2}', 'a', 'a\\sqrt2', '\\tfrac{a\\sqrt3}{3}'], ans: 0, sol: 'AO = \\tfrac{AC}{2}.' },
  { q: 'Hình lập phương cạnh \\(a\\). Khoảng cách từ \\(A\\) đến \\((A\'BD)\\) bằng', opts: ['\\tfrac{a\\sqrt3}{3}', '\\tfrac{a\\sqrt2}{2}', 'a', '\\tfrac{a\\sqrt3}{2}'], ans: 0, sol: '\\tfrac1{h^2} = \\tfrac3{a^2}.' },
  { q: 'Chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(SA\\perp(ABCD)\\), \\(SA = a\\). Khoảng cách từ \\(A\\) đến \\((SBC)\\) bằng', opts: ['\\tfrac{a\\sqrt2}{2}', 'a', '\\tfrac a2', 'a\\sqrt2'], ans: 0, sol: '\\tfrac1{AH^2} = \\tfrac2{a^2}.' },
  { q: 'Chóp tứ giác đều có chiều cao 3, cạnh đáy 8. Khoảng cách từ tâm đáy đến một mặt bên bằng', opts: ['2{,}4', '2{,}5', '4', '1{,}5'], ans: 0, sol: '\\tfrac{3\\cdot 4}{5}.' },
  { q: 'Hai đường thẳng chéo nhau có bao nhiêu đường vuông góc chung?', opts: ['1', '0', '2', '\\text{vô số}'], ans: 0, sol: '\\text{Duy nhất.}' },
  { q: 'Đường thẳng \\(AB\\) cắt \\((P)\\) tại \\(I\\), \\(IA = 2IB\\), \\(d(B, (P)) = 3\\). Khi đó \\(d(A, (P))\\) bằng', opts: ['6', '3', '1{,}5', '9'], ans: 0, sol: '\\tfrac{d(A)}{d(B)} = \\tfrac{IA}{IB} = 2.' },
  { q: 'Tứ diện \\(OABC\\) có \\(OA, OB, OC\\) đôi một vuông góc, \\(OA = OB = OC = 1\\). Khoảng cách từ \\(O\\) đến \\((ABC)\\) bằng', opts: ['\\tfrac{\\sqrt3}{3}', '\\tfrac{\\sqrt2}{2}', '1', '\\tfrac13'], ans: 0, sol: '\\tfrac1{h^2} = 3.' },
  { q: 'Khoảng cách giữa hai mặt phẳng song song là', opts: ['\\text{khoảng cách từ một điểm bất kì của mặt này tới mặt kia}', '\\text{khoảng cách giữa hai điểm bất kì}', '\\text{luôn bằng } 0', '\\text{không xác định}'], ans: 0, sol: '\\text{Định nghĩa.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-26-best" />;
