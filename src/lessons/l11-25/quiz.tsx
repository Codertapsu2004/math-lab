import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho hình chóp \(S.ABC\) có \(SA \perp (ABC)\) và tam giác \(ABC\) vuông tại \(B\). Mặt phẳng \((SBC)\) vuông góc với mặt phẳng`, opts: [r`(SAB)`, r`(SAC)`, r`(ABC)`, r`\text{không mặt nào trong ba mặt kia}`], ans: 0, sol: r`BC \perp (SAB) \text{ và } BC \subset (SBC).` },
  { lv: 'VD', q: r`Cho lăng trụ đứng \(ABC.A'B'C'\) có đáy là tam giác đều cạnh \(a\), \(AA' = \tfrac{a\sqrt3}{2}\). Số đo góc nhị diện \([A, BC, A']\) bằng`, opts: [r`45^\circ`, r`30^\circ`, r`60^\circ`, r`90^\circ`], ans: 0, sol: r`M \text{ trung điểm } BC: \text{ góc phẳng nhị diện là } \widehat{AMA'}, \ \tan = \tfrac{AA'}{AM} = 1.` },
  { q: 'Chóp \\(S.ABCD\\) đáy vuông, \\(SA\\perp(ABCD)\\). Mặt nào vuông góc với \\((SAC)\\)?', opts: ['(SBD)', '(SAB)', '(SCD)', '(SBC)'], ans: 0, sol: 'BD\\perp(SAC).' },
  { q: 'Chóp tứ giác đều cạnh đáy \\(a\\), chiều cao \\(\\tfrac a2\\). Góc giữa mặt bên và đáy bằng', opts: ['45^\\circ', '60^\\circ', '30^\\circ', '90^\\circ'], ans: 0, sol: '\\tan = \\tfrac{a/2}{a/2} = 1.' },
  { q: 'Chóp \\(S.ABCD\\) đáy vuông cạnh \\(a\\), \\(SA\\perp(ABCD)\\), \\(SA = a\\sqrt3\\). Góc giữa \\((SBC)\\) và đáy bằng', opts: ['60^\\circ', '45^\\circ', '30^\\circ', '90^\\circ'], ans: 0, sol: '\\tan\\widehat{SBA} = \\sqrt3.' },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\). Góc giữa \\((ABCD)\\) và \\((ABC\'D\')\\) bằng', opts: ['45^\\circ', '90^\\circ', '60^\\circ', '30^\\circ'], ans: 0, sol: '\\widehat{DAD\'} = 45^\\circ.' },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\). Góc giữa \\((ACC\'A\')\\) và \\((BDD\'B\')\\) bằng', opts: ['90^\\circ', '45^\\circ', '60^\\circ', '0^\\circ'], ans: 0, sol: 'AC\\perp(BDD\'B\').' },
  { q: 'Hai mặt phẳng cắt nhau cùng vuông góc với \\((P)\\) thì giao tuyến của chúng', opts: ['\\text{vuông góc với } (P)', '\\text{song song với } (P)', '\\text{nằm trong } (P)', '\\text{tạo với } (P) \\text{ góc } 45^\\circ'], ans: 0, sol: '\\text{Tính chất.}' },
  { lv: 'VDC', q: r`Cho hình chóp \(S.ABCD\) có đáy là hình vuông cạnh \(a\), \(SA \perp (ABCD)\), \(SA = a\). Góc giữa hai mặt phẳng \((SBC)\) và \((SCD)\) bằng`, opts: [r`60^\circ`, r`90^\circ`, r`45^\circ`, r`30^\circ`], ans: 0, sol: r`\text{Kẻ } BH \perp SC, \text{ khi đó } DH \perp SC; \ BH = DH = \tfrac{a\sqrt6}{3},\ BD = a\sqrt2: \cos\widehat{BHD} = -\tfrac12, \text{ góc nhị diện } 120^\circ, \text{ góc giữa hai mặt } 60^\circ.` },
  { q: 'Mệnh đề nào sai?', opts: ['\\text{Hai mặt cùng vuông góc mặt thứ ba thì song song}', '\\text{Lăng trụ đứng có mặt bên vuông góc đáy}', '\\text{Góc hai mặt phẳng không quá } 90^\\circ', '\\text{Hình lập phương là lăng trụ đều}'], ans: 0, sol: '\\text{Hai bức tường kề nhau.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-25-best" />;
