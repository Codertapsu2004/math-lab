import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
const RAW: Q[] = [
  { q: 'Số cách xếp 5 người vào một hàng 5 ghế là', opts: ['120', '25', '60', '3125'], ans: 0, sol: '5! = 120.' },
  { q: '\\(A_6^2\\) bằng', opts: ['30', '15', '36', '12'], ans: 0, sol: '6 \\cdot 5 = 30.' },
  { q: '\\(C_7^3\\) bằng', opts: ['35', '210', '21', '343'], ans: 0, sol: '\\tfrac{7\\cdot 6\\cdot 5}{6} = 35.' },
  { q: 'Chọn 2 trong 8 bạn làm lớp trưởng và lớp phó. Số cách là', opts: ['A_8^2', 'C_8^2', '8^2', '2^8'], ans: 0, sol: '\\text{Hai chức khác nhau: có thứ tự}.' },
  { q: 'Chọn 3 trong 10 bạn đi lao động. Số cách là', opts: ['C_{10}^3', 'A_{10}^3', '10^3', '3!'], ans: 0, sol: '\\text{Không thứ tự}.' },
  { q: 'Giải vòng tròn một lượt 8 đội có số trận là', opts: ['28', '56', '16', '64'], ans: 0, sol: 'C_8^2 = 28.' },
  { q: 'Số đường chéo của lục giác lồi là', opts: ['9', '15', '6', '12'], ans: 0, sol: 'C_6^2 - 6 = 9.' },
  { q: 'Từ 5 nam, 3 nữ chọn 2 nam và 1 nữ. Số cách là', opts: ['30', '56', '13', '15'], ans: 0, sol: 'C_5^2 \\cdot C_3^1 = 10 \\cdot 3.' },
  { q: 'Nghiệm của \\(A_n^2 = 20\\) là', opts: ['n = 5', 'n = 4', 'n = 10', 'n = 6'], ans: 0, sol: 'n(n - 1) = 20.' },
  { q: '\\(C_{10}^7\\) bằng', opts: ['C_{10}^3', 'C_{10}^{17}', 'A_{10}^3', '7!'], ans: 0, sol: 'C_n^k = C_n^{n-k}.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-24-best" />;
