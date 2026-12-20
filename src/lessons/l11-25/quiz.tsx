import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Hai mặt phẳng vuông góc khi', opts: ['\\text{một mặt chứa đường vuông góc với mặt kia}', '\\text{chúng cắt nhau}', '\\text{chúng cùng vuông góc với mặt thứ ba}', '\\text{một mặt chứa đường song song với mặt kia}'], ans: 0, sol: '\\text{Điều kiện vuông góc.}' },
  { q: 'Số đo của góc nhị diện thuộc', opts: ['[0^\\circ;\\ 180^\\circ]', '[0^\\circ;\\ 90^\\circ]', '(0^\\circ;\\ 90^\\circ)', '[0^\\circ;\\ 360^\\circ)'], ans: 0, sol: '\\text{Theo định nghĩa.}' },
  { q: 'Chóp \\(S.ABCD\\) đáy vuông, \\(SA\\perp(ABCD)\\). Mặt nào vuông góc với \\((SAC)\\)?', opts: ['(SBD)', '(SAB)', '(SCD)', '(SBC)'], ans: 0, sol: 'BD\\perp(SAC).' },
  { q: 'Chóp tứ giác đều cạnh đáy \\(a\\), chiều cao \\(\\tfrac a2\\). Góc giữa mặt bên và đáy bằng', opts: ['45^\\circ', '60^\\circ', '30^\\circ', '90^\\circ'], ans: 0, sol: '\\tan = \\tfrac{a/2}{a/2} = 1.' },
  { q: 'Chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(SA\\perp(ABCD)\\), \\(SA = a\\sqrt3\\). Góc giữa \\((SBC)\\) và đáy bằng', opts: ['60^\\circ', '45^\\circ', '30^\\circ', '90^\\circ'], ans: 0, sol: '\\tan\\widehat{SBA} = \\sqrt3.' },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\). Góc giữa \\((ABCD)\\) và \\((ABC\'D\')\\) bằng', opts: ['45^\\circ', '90^\\circ', '60^\\circ', '30^\\circ'], ans: 0, sol: '\\widehat{DAD\'} = 45^\\circ.' },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\). Góc giữa \\((ACC\'A\')\\) và \\((BDD\'B\')\\) bằng', opts: ['90^\\circ', '45^\\circ', '60^\\circ', '0^\\circ'], ans: 0, sol: 'AC\\perp(BDD\'B\').' },
  { q: 'Hai mặt phẳng cắt nhau cùng vuông góc với \\((P)\\) thì giao tuyến của chúng', opts: ['\\text{vuông góc với } (P)', '\\text{song song với } (P)', '\\text{nằm trong } (P)', '\\text{tạo với } (P) \\text{ góc } 45^\\circ'], ans: 0, sol: '\\text{Tính chất.}' },
  { q: 'Hình chóp đều là hình chóp có', opts: ['\\text{đáy đa giác đều, chân đường cao là tâm đáy}', '\\text{các cạnh bên bằng cạnh đáy}', '\\text{đáy là tam giác đều}', '\\text{một cạnh bên vuông góc với đáy}'], ans: 0, sol: '\\text{Định nghĩa.}' },
  { q: 'Mệnh đề nào sai?', opts: ['\\text{Hai mặt cùng vuông góc mặt thứ ba thì song song}', '\\text{Lăng trụ đứng có mặt bên vuông góc đáy}', '\\text{Góc hai mặt phẳng không quá } 90^\\circ', '\\text{Hình lập phương là lăng trụ đều}'], ans: 0, sol: '\\text{Hai bức tường kề nhau.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-25-best" />;
