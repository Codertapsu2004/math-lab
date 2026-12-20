import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Hai đường thẳng chéo nhau thì', opts: ['\\text{không đồng phẳng}', '\\text{có một điểm chung}', '\\text{song song}', '\\text{cùng nằm trong một mặt phẳng}'], ans: 0, sol: '\\text{Theo định nghĩa.}' },
  { q: 'Hai đường thẳng không có điểm chung thì', opts: ['\\text{song song hoặc chéo nhau}', '\\text{song song}', '\\text{chéo nhau}', '\\text{trùng nhau}'], ans: 0, sol: '\\text{Đồng phẳng thì song song, không đồng phẳng thì chéo nhau.}' },
  { q: 'Trong hình lập phương \\(ABCD.A\'B\'C\'D\'\\), đường thẳng \\(AB\\) và \\(C\'D\'\\)', opts: ['\\text{song song}', '\\text{chéo nhau}', '\\text{cắt nhau}', '\\text{trùng nhau}'], ans: 0, sol: 'AB\\parallel CD\\parallel C\'D\'.' },
  { q: 'Trong hình lập phương \\(ABCD.A\'B\'C\'D\'\\), đường thẳng \\(AB\\) và \\(DD\'\\)', opts: ['\\text{chéo nhau}', '\\text{song song}', '\\text{cắt nhau}', '\\text{trùng nhau}'], ans: 0, sol: '\\text{Không có mặt phẳng nào chứa cả hai.}' },
  { q: 'Số cạnh của hình lập phương chéo nhau với cạnh \\(AB\\) là', opts: ['4', '3', '2', '6'], ans: 0, sol: 'CC\',\\ DD\',\\ A\'D\',\\ B\'C\'.' },
  { q: 'Tứ diện \\(ABCD\\): cạnh chéo nhau với \\(AC\\) là', opts: ['BD', 'AB', 'CD', 'BC'], ans: 0, sol: '\\text{Cạnh không có đỉnh chung với } AC.' },
  { q: 'Cho hình chóp \\(S.ABCD\\) đáy là hình bình hành. Giao tuyến của \\((SAD)\\) và \\((SBC)\\) song song với', opts: ['AD', 'AB', 'AC', 'SA'], ans: 0, sol: 'AD\\parallel BC\\ \\text{nên giao tuyến qua } S \\text{ song song với } AD.' },
  { q: 'Ba mặt phẳng đôi một cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến', opts: ['\\text{đồng quy hoặc đôi một song song}', '\\text{luôn đồng quy}', '\\text{luôn song song}', '\\text{đôi một chéo nhau}'], ans: 0, sol: '\\text{Định lí về giao tuyến của ba mặt phẳng.}' },
  { q: 'Cho tứ diện \\(ABCD\\), \\(M, N\\) là trung điểm \\(AB, AC\\). Đường thẳng \\(MN\\) song song với', opts: ['BC', 'CD', 'BD', 'AD'], ans: 0, sol: '\\text{Đường trung bình của tam giác } ABC.' },
  { q: 'Nếu \\(a\\parallel b\\) và \\(b\\parallel c\\) (ba đường thẳng phân biệt) thì', opts: ['a\\parallel c', 'a\\ \\text{cắt}\\ c', 'a,\\ c\\ \\text{chéo nhau}', 'a\\equiv c'], ans: 0, sol: '\\text{Tính chất bắc cầu.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-11-best" />;
