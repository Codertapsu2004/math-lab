import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho hình chóp \(S.ABCD\) có đáy là hình bình hành tâm \(O\), \(M\) là trung điểm \(SA\). Đường thẳng \(SC\) song song với mặt phẳng`, opts: [r`(MBD)`, r`(MAB)`, r`(MCD)`, r`(SBD)`], ans: 0, sol: r`MO \text{ là đường trung bình tam giác } SAC: MO \parallel SC, \ MO \subset (MBD).` },
  { lv: 'VD', q: r`Cho tứ diện \(ABCD\), \(G_1, G_2\) lần lượt là trọng tâm các tam giác \(ABC\), \(ABD\). Đường thẳng \(G_1G_2\) song song với đường thẳng`, opts: [r`CD`, r`AB`, r`BC`, r`AD`], ans: 0, sol: r`\text{Với } E \text{ trung điểm } AB: \ \tfrac{EG_1}{EC} = \tfrac{EG_2}{ED} = \tfrac13 \Rightarrow G_1G_2 \parallel CD.` },
  { q: 'Cho hình chóp \\(S.ABCD\\) đáy hình bình hành. Đường thẳng \\(AB\\) song song với mặt phẳng', opts: ['(SCD)', '(SAB)', '(SBC)', '(SAC)'], ans: 0, sol: 'AB\\parallel CD\\subset(SCD).' },
  { q: 'Cho tứ diện \\(ABCD\\), \\(M, N\\) là trung điểm \\(AB, AC\\). Đường thẳng \\(MN\\) song song với mặt phẳng', opts: ['(BCD)', '(ABC)', '(ABD)', '(ACD)'], ans: 0, sol: 'MN\\parallel BC\\subset(BCD).' },
  { q: 'Nếu \\(d\\parallel(P)\\) và \\((Q)\\supset d\\) cắt \\((P)\\) theo giao tuyến \\(a\\) thì', opts: ['a\\parallel d', 'a\\ \\text{cắt}\\ d', 'a,\\ d\\ \\text{chéo nhau}', 'a\\equiv d'], ans: 0, sol: '\\text{Tính chất 1.}' },
  { q: 'Tứ diện \\(ABCD\\), \\(BC = 9\\), \\(M\\in AB\\) với \\(AM = \\tfrac13 AB\\). Mặt phẳng qua \\(M\\) song song \\(BC\\) cắt \\(AC\\) tại \\(N\\). \\(MN\\) bằng', opts: ['3', '6', '4{,}5', '9'], ans: 0, sol: '\\tfrac13\\cdot 9 = 3.' },
  { q: 'Thiết diện của tứ diện với mặt phẳng song song với hai cạnh đối là', opts: ['\\text{hình bình hành}', '\\text{tam giác}', '\\text{hình thang cân}', '\\text{ngũ giác}'], ans: 0, sol: '\\text{Hai cặp cạnh lần lượt song song với hai cạnh đối.}' },
  { lv: 'VDC', q: r`Cho tứ diện \(ABCD\) có \(AC = BD = 9\), \(M\) thuộc cạnh \(AB\) với \(AM = 2MB\). Mặt phẳng qua \(M\), song song với \(AC\) và \(BD\) cắt tứ diện theo một hình bình hành. Chu vi hình bình hành đó là`, opts: ['18', '12', '24', '15'], ans: 0, sol: r`\text{Cạnh song song } AC \text{ dài } \tfrac{BM}{BA} \cdot 9 = 3; \text{ cạnh song song } BD \text{ dài } \tfrac{AM}{AB} \cdot 9 = 6. \text{ Chu vi } 2(3 + 6) = 18.` },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\): \\(BD\\) song song với mặt phẳng', opts: ['(A\'B\'C\'D\')', '(ABCD)', '(ABB\'A\')', '(BCC\'B\')'], ans: 0, sol: 'BD\\parallel B\'D\'.' },
  { q: 'Hai mặt phẳng cắt nhau cùng song song với đường thẳng \\(d\\) thì giao tuyến của chúng', opts: ['\\text{song song hoặc trùng với } d', '\\text{cắt } d', '\\text{chéo với } d', '\\text{vuông góc với } d'], ans: 0, sol: '\\text{Tính chất 2.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-12-best" />;
