import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho hình chóp \(S.ABCD\) có đáy là hình thang, \(AB \parallel CD\), \(AB > CD\). Gọi \(I = AD \cap BC\). Giao tuyến của \((SAD)\) và \((SBC)\) là`, opts: [r`SI`, r`SO,\ O = AC \cap BD`, r`\text{đường thẳng qua } S \text{ song song } AB`, r`SA`], ans: 0, sol: r`S \text{ và } I \text{ cùng thuộc hai mặt phẳng.}` },
  { q: 'Hình chóp tứ giác có số cạnh là', opts: ['8', '6', '5', '4'], ans: 0, sol: '4 + 4 = 8.' },
  { q: 'Hình chóp có 10 cạnh thì số mặt của nó là', opts: ['6', '5', '7', '10'], ans: 0, sol: '2n = 10 \\Rightarrow n = 5;\\ 5 + 1 = 6.' },
  { q: 'Cho 5 điểm, không có 4 điểm nào đồng phẳng. Số mặt phẳng đi qua 3 trong 5 điểm đó là', opts: ['10', '5', '20', '60'], ans: 0, sol: 'C_5^3 = 10.' },
  { q: 'Cho hình chóp \\(S.ABCD\\) có \\(O = AC\\cap BD\\). Giao tuyến của \\((SAC)\\) và \\((SBD)\\) là', opts: ['SO', 'SA', 'BD', 'AC'], ans: 0, sol: 'S,\\ O\\ \\text{là hai điểm chung}.' },
  { q: 'Cho tứ diện \\(ABCD\\), \\(M\\) là trung điểm \\(AB\\). Giao tuyến của \\((MCD)\\) và \\((ABD)\\) là', opts: ['MD', 'MC', 'CD', 'AD'], ans: 0, sol: 'M,\\ D\\ \\text{là hai điểm chung}.' },
  { lv: 'VD', q: r`Cho tứ diện \(ABCD\), \(M \in AB\), \(N \in AC\) sao cho \(MN\) không song song với \(BC\). Giao điểm của \(MN\) với \((BCD)\) là`, opts: [r`K = MN \cap BC`, r`K = MN \cap CD`, r`K = MN \cap BD`, r`\text{không tồn tại}`], ans: 0, sol: r`MN \text{ và } BC \text{ cùng nằm trong } (ABC), \text{ cắt nhau tại } K \in BC \subset (BCD).` },
  { q: 'Cho hình chóp \\(S.ABCD\\), \\(AB\\) cắt \\(CD\\) tại \\(E\\). Điểm nào thuộc giao tuyến của \\((SAB)\\) và \\((SCD)\\) ngoài \\(S\\)?', opts: ['E', 'A', 'C', 'O'], ans: 0, sol: 'E\\in AB\\subset(SAB),\\ E\\in CD\\subset(SCD).' },
  { lv: 'VDC', q: r`Cho hình chóp \(S.ABCD\) có đáy là hình bình hành tâm \(O\), \(M\) là trung điểm \(SC\). Đường thẳng \(AM\) cắt \((SBD)\) tại \(I\). Tỉ số \(\dfrac{IA}{IM}\) bằng`, opts: ['2', '1', '3', r`\tfrac12`], ans: 0, sol: r`I = AM \cap SO \text{ là trọng tâm tam giác } SAC \Rightarrow IA = 2IM.` },
  { q: 'Mệnh đề nào sai?', opts: ['\\text{Bốn điểm bất kì luôn đồng phẳng}', '\\text{Hai đường thẳng cắt nhau xác định một mặt phẳng}', '\\text{Tứ diện có 4 mặt}', '\\text{Tứ diện có 6 cạnh}'], ans: 0, sol: '\\text{Có bốn điểm không đồng phẳng (tính chất 4).}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-10-best" />;
