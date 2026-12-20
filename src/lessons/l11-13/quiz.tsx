import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Hai mặt phẳng song song khi', opts: ['\\text{chúng không có điểm chung}', '\\text{chúng có một điểm chung}', '\\text{chúng chứa hai đường song song}', '\\text{chúng có một giao tuyến}'], ans: 0, sol: '\\text{Định nghĩa.}' },
  { q: '\\((P)\\parallel(Q)\\) nếu \\((P)\\) chứa', opts: ['\\text{hai đường cắt nhau cùng song song với } (Q)', '\\text{một đường song song với } (Q)', '\\text{hai đường song song cùng song song với } (Q)', '\\text{vô số đường song song với } (Q)'], ans: 0, sol: '\\text{Điều kiện hai mặt phẳng song song.}' },
  { q: 'Hình lăng trụ ngũ giác có số cạnh là', opts: ['15', '10', '12', '7'], ans: 0, sol: '3\\cdot 5 = 15.' },
  { q: 'Hình lăng trụ có 12 đỉnh thì có số mặt là', opts: ['8', '6', '12', '18'], ans: 0, sol: '2n = 12 \\Rightarrow n = 6;\\ 6 + 2 = 8.' },
  { q: 'Ba mặt phẳng song song chắn trên \\(a\\): \\(AB = 2,\\ BC = 3\\), trên \\(a\'\\): \\(A\'B\' = 4\\). Khi đó \\(B\'C\'\\) bằng', opts: ['6', '5', '4{,}5', '8'], ans: 0, sol: '\\tfrac{4\\cdot 3}{2} = 6.' },
  { q: 'Mặt phẳng \\((R)\\) cắt hai mặt phẳng song song \\((P), (Q)\\) theo các giao tuyến \\(a, b\\). Khi đó', opts: ['a\\parallel b', 'a\\ \\text{cắt}\\ b', 'a,\\ b\\ \\text{chéo nhau}', 'a\\equiv b'], ans: 0, sol: '\\text{Tính chất 2.}' },
  { q: 'Trong hình hộp \\(ABCD.A\'B\'C\'D\'\\), mặt phẳng \\((ABCD)\\) song song với', opts: ['(A\'B\'C\'D\')', '(ABB\'A\')', '(BCC\'B\')', '(ACC\'A\')'], ans: 0, sol: '\\text{Hai đáy của hình hộp.}' },
  { q: 'Các mặt bên của hình lăng trụ là', opts: ['\\text{hình bình hành}', '\\text{hình vuông}', '\\text{tam giác}', '\\text{hình thang cân}'], ans: 0, sol: '\\text{Cạnh bên song song và bằng nhau.}' },
  { q: 'Mệnh đề nào sai?', opts: ['\\text{Hai đường nằm trong hai mặt song song thì song song}', '\\text{Hai mặt cùng song song mặt thứ ba thì song song}', '\\text{Hình hộp có 6 mặt}', '\\text{Hai đáy lăng trụ bằng nhau}'], ans: 0, sol: '\\text{Chúng có thể chéo nhau.}' },
  { q: 'Qua điểm \\(A\\) nằm ngoài \\((Q)\\) có bao nhiêu mặt phẳng song song với \\((Q)\\)?', opts: ['1', '0', '2', '\\text{vô số}'], ans: 0, sol: '\\text{Tính chất 1.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-13-best" />;
