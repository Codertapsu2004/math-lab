import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Đường thẳng \\(d\\) song song với mặt phẳng \\((P)\\) khi', opts: ['d\\ \\text{và}\\ (P)\\ \\text{không có điểm chung}', 'd\\ \\text{có một điểm chung với}\\ (P)', 'd\\subset(P)', 'd\\ \\text{song song với một đường trong}\\ (P)'], ans: 0, sol: '\\text{Định nghĩa.}' },
  { q: 'Điều kiện đủ để \\(d\\parallel(P)\\) là', opts: ['d\\not\\subset(P),\\ d\\parallel d\'\\subset(P)', 'd\\parallel d\'\\subset(P)', 'd\\ \\text{không cắt một đường trong}\\ (P)', 'd\\not\\subset(P)'], ans: 0, sol: '\\text{Cần cả điều kiện } d\\not\\subset(P).' },
  { q: 'Cho hình chóp \\(S.ABCD\\) đáy hình bình hành. Đường thẳng \\(AB\\) song song với mặt phẳng', opts: ['(SCD)', '(SAB)', '(SBC)', '(SAC)'], ans: 0, sol: 'AB\\parallel CD\\subset(SCD).' },
  { q: 'Cho tứ diện \\(ABCD\\), \\(M, N\\) là trung điểm \\(AB, AC\\). Đường thẳng \\(MN\\) song song với mặt phẳng', opts: ['(BCD)', '(ABC)', '(ABD)', '(ACD)'], ans: 0, sol: 'MN\\parallel BC\\subset(BCD).' },
  { q: 'Nếu \\(d\\parallel(P)\\) và \\((Q)\\supset d\\) cắt \\((P)\\) theo giao tuyến \\(a\\) thì', opts: ['a\\parallel d', 'a\\ \\text{cắt}\\ d', 'a,\\ d\\ \\text{chéo nhau}', 'a\\equiv d'], ans: 0, sol: '\\text{Tính chất 1.}' },
  { q: 'Tứ diện \\(ABCD\\), \\(BC = 9\\), \\(M\\in AB\\) với \\(AM = \\tfrac13 AB\\). Mặt phẳng qua \\(M\\) song song \\(BC\\) cắt \\(AC\\) tại \\(N\\). \\(MN\\) bằng', opts: ['3', '6', '4{,}5', '9'], ans: 0, sol: '\\tfrac13\\cdot 9 = 3.' },
  { q: 'Thiết diện của tứ diện với mặt phẳng song song với hai cạnh đối là', opts: ['\\text{hình bình hành}', '\\text{tam giác}', '\\text{hình thang cân}', '\\text{ngũ giác}'], ans: 0, sol: '\\text{Hai cặp cạnh lần lượt song song với hai cạnh đối.}' },
  { q: 'Hai đường thẳng cùng song song với một mặt phẳng thì', opts: ['\\text{có thể cắt, song song hoặc chéo nhau}', '\\text{luôn song song}', '\\text{luôn chéo nhau}', '\\text{luôn cắt nhau}'], ans: 0, sol: '\\text{Không xác định được.}' },
  { q: 'Hình lập phương \\(ABCD.A\'B\'C\'D\'\\): \\(BD\\) song song với mặt phẳng', opts: ['(A\'B\'C\'D\')', '(ABCD)', '(ABB\'A\')', '(BCC\'B\')'], ans: 0, sol: 'BD\\parallel B\'D\'.' },
  { q: 'Hai mặt phẳng cắt nhau cùng song song với đường thẳng \\(d\\) thì giao tuyến của chúng', opts: ['\\text{song song hoặc trùng với } d', '\\text{cắt } d', '\\text{chéo với } d', '\\text{vuông góc với } d'], ans: 0, sol: '\\text{Tính chất 2.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-12-best" />;
