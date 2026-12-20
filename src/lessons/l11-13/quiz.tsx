import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho hình hộp \(ABCD.A'B'C'D'\). Mặt phẳng \((A'BD)\) song song với mặt phẳng`, opts: [r`(CB'D')`, r`(ACC')`, r`(BCD')`, r`(ABC')`], ans: 0, sol: r`A'B \parallel D'C \text{ và } BD \parallel B'D' \text{ nên } (A'BD) \parallel (CB'D').` },
  { lv: 'VD', q: r`Ba mặt phẳng song song chắn trên đường thẳng \(d_1\) các đoạn \(AB = 4\), \(BC = 6\) và chắn trên \(d_2\) đoạn \(A'B' = 6\). Độ dài \(B'C'\) là`, opts: ['9', '4', '6', '12'], ans: 0, sol: r`\text{Định lí Thalès: } \tfrac{AB}{BC} = \tfrac{A'B'}{B'C'} \Rightarrow B'C' = 9.` },
  { q: 'Hình lăng trụ ngũ giác có số cạnh là', opts: ['15', '10', '12', '7'], ans: 0, sol: '3\\cdot 5 = 15.' },
  { q: 'Hình lăng trụ có 12 đỉnh thì có số mặt là', opts: ['8', '6', '12', '18'], ans: 0, sol: '2n = 12 \\Rightarrow n = 6;\\ 6 + 2 = 8.' },
  { q: 'Ba mặt phẳng song song chắn trên \\(a\\): \\(AB = 2,\\ BC = 3\\), trên \\(a\'\\): \\(A\'B\' = 4\\). Khi đó \\(B\'C\'\\) bằng', opts: ['6', '5', '4{,}5', '8'], ans: 0, sol: '\\tfrac{4\\cdot 3}{2} = 6.' },
  { q: 'Mặt phẳng \\((R)\\) cắt hai mặt phẳng song song \\((P), (Q)\\) theo các giao tuyến \\(a, b\\). Khi đó', opts: ['a\\parallel b', 'a\\ \\text{cắt}\\ b', 'a,\\ b\\ \\text{chéo nhau}', 'a\\equiv b'], ans: 0, sol: '\\text{Tính chất 2.}' },
  { q: 'Trong hình hộp \\(ABCD.A\'B\'C\'D\'\\), mặt phẳng \\((ABCD)\\) song song với', opts: ['(A\'B\'C\'D\')', '(ABB\'A\')', '(BCC\'B\')', '(ACC\'A\')'], ans: 0, sol: '\\text{Hai đáy của hình hộp.}' },
  { lv: 'VDC', q: r`Cho hình chóp \(S.ABCD\) có đáy là hình bình hành, \(M\) thuộc \(SA\) với \(SM = \tfrac13 SA\). Mặt phẳng qua \(M\) song song với \((ABCD)\) cắt hình chóp theo một thiết diện. Diện tích thiết diện bằng bao nhiêu lần diện tích đáy?`, opts: [r`\tfrac19`, r`\tfrac13`, r`\tfrac29`, r`\tfrac49`], ans: 0, sol: r`\text{Thiết diện đồng dạng với đáy theo tỉ số } \tfrac13, \text{ diện tích tỉ lệ } \left(\tfrac13\right)^2.` },
  { q: 'Mệnh đề nào sai?', opts: ['\\text{Hai đường nằm trong hai mặt song song thì song song}', '\\text{Hai mặt cùng song song mặt thứ ba thì song song}', '\\text{Hình hộp có 6 mặt}', '\\text{Hai đáy lăng trụ bằng nhau}'], ans: 0, sol: '\\text{Chúng có thể chéo nhau.}' },
  { q: 'Qua điểm \\(A\\) nằm ngoài \\((Q)\\) có bao nhiêu mặt phẳng song song với \\((Q)\\)?', opts: ['1', '0', '2', '\\text{vô số}'], ans: 0, sol: '\\text{Tính chất 1.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-13-best" />;
