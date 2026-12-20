import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Mặt phẳng được xác định duy nhất khi biết', opts: ['\\text{ba điểm không thẳng hàng}', '\\text{ba điểm phân biệt}', '\\text{hai điểm phân biệt}', '\\text{một đường thẳng và một điểm}'], ans: 0, sol: '\\text{Ba điểm phân biệt có thể thẳng hàng; điểm có thể nằm trên đường thẳng.}' },
  { q: 'Hình chóp tứ giác có số cạnh là', opts: ['8', '6', '5', '4'], ans: 0, sol: '4 + 4 = 8.' },
  { q: 'Hình chóp có 10 cạnh thì số mặt của nó là', opts: ['6', '5', '7', '10'], ans: 0, sol: '2n = 10 \\Rightarrow n = 5;\\ 5 + 1 = 6.' },
  { q: 'Cho 5 điểm, không có 4 điểm nào đồng phẳng. Số mặt phẳng đi qua 3 trong 5 điểm đó là', opts: ['10', '5', '20', '60'], ans: 0, sol: 'C_5^3 = 10.' },
  { q: 'Cho hình chóp \\(S.ABCD\\) có \\(O = AC\\cap BD\\). Giao tuyến của \\((SAC)\\) và \\((SBD)\\) là', opts: ['SO', 'SA', 'BD', 'AC'], ans: 0, sol: 'S,\\ O\\ \\text{là hai điểm chung}.' },
  { q: 'Cho tứ diện \\(ABCD\\), \\(M\\) là trung điểm \\(AB\\). Giao tuyến của \\((MCD)\\) và \\((ABD)\\) là', opts: ['MD', 'MC', 'CD', 'AD'], ans: 0, sol: 'M,\\ D\\ \\text{là hai điểm chung}.' },
  { q: 'Hai mặt phẳng phân biệt có hai điểm chung \\(A, B\\) thì', opts: ['\\text{giao tuyến là } AB', '\\text{chúng trùng nhau}', '\\text{chúng không có điểm chung khác}', '\\text{chúng song song}'], ans: 0, sol: '\\text{Mọi điểm chung đều nằm trên đường } AB.' },
  { q: 'Cho hình chóp \\(S.ABCD\\), \\(AB\\) cắt \\(CD\\) tại \\(E\\). Điểm nào thuộc giao tuyến của \\((SAB)\\) và \\((SCD)\\) ngoài \\(S\\)?', opts: ['E', 'A', 'C', 'O'], ans: 0, sol: 'E\\in AB\\subset(SAB),\\ E\\in CD\\subset(SCD).' },
  { q: 'Muốn tìm giao điểm của đường thẳng \\(d\\) với mặt phẳng \\((P)\\), ta thường', opts: ['\\text{dùng mặt phẳng phụ chứa } d', '\\text{nối hai điểm bất kì}', '\\text{kẻ đường vuông góc}', '\\text{lấy trung điểm của } d'], ans: 0, sol: '\\text{Giao điểm của } d \\text{ với giao tuyến của mặt phụ và } (P).' },
  { q: 'Mệnh đề nào sai?', opts: ['\\text{Bốn điểm bất kì luôn đồng phẳng}', '\\text{Hai đường thẳng cắt nhau xác định một mặt phẳng}', '\\text{Tứ diện có 4 mặt}', '\\text{Tứ diện có 6 cạnh}'], ans: 0, sol: '\\text{Có bốn điểm không đồng phẳng (tính chất 4).}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-10-best" />;
