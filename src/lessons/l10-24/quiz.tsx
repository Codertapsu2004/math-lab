import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Số cách xếp 5 người vào một hàng 5 ghế là', opts: ['120', '25', '60', '3125'], ans: 0, sol: '5! = 120.' },
  { lv: 'VD', q: r`Một nhóm có 6 nam và 4 nữ. Có bao nhiêu cách chọn 3 người trong đó có ít nhất một nữ?`, opts: ['100', '120', '60', '80'], ans: 0, sol: r`C_{10}^3 - C_6^3 = 120 - 20 = 100.` },
  { lv: 'VD', q: r`Có bao nhiêu cách xếp 3 bạn nam và 3 bạn nữ thành một hàng ngang sao cho nam và nữ đứng xen kẽ?`, opts: ['72', '36', '720', '144'], ans: 0, sol: r`\text{Hai kiểu (nam đứng đầu hoặc nữ đứng đầu), mỗi kiểu } 3! \cdot 3! = 36.` },
  { q: 'Chọn 2 trong 8 bạn làm lớp trưởng và lớp phó. Số cách là', opts: ['A_8^2', 'C_8^2', '8^2', '2^8'], ans: 0, sol: '\\text{Hai chức khác nhau: có thứ tự}.' },
  { q: 'Chọn 3 trong 10 bạn đi lao động. Số cách là', opts: ['C_{10}^3', 'A_{10}^3', '10^3', '3!'], ans: 0, sol: '\\text{Không thứ tự}.' },
  { q: 'Giải vòng tròn một lượt 8 đội có số trận là', opts: ['28', '56', '16', '64'], ans: 0, sol: 'C_8^2 = 28.' },
  { q: 'Số đường chéo của lục giác lồi là', opts: ['9', '15', '6', '12'], ans: 0, sol: 'C_6^2 - 6 = 9.' },
  { q: 'Từ 5 nam, 3 nữ chọn 2 nam và 1 nữ. Số cách là', opts: ['30', '56', '13', '15'], ans: 0, sol: 'C_5^2 \\cdot C_3^1 = 10 \\cdot 3.' },
  { q: 'Nghiệm của \\(A_n^2 = 20\\) là', opts: ['n = 5', 'n = 4', 'n = 10', 'n = 6'], ans: 0, sol: 'n(n - 1) = 20.' },
  { lv: 'VDC', q: r`Cho 10 điểm phân biệt, trong đó có đúng 4 điểm thẳng hàng, ngoài ra không có ba điểm nào thẳng hàng. Số tam giác có ba đỉnh lấy từ 10 điểm này là`, opts: ['116', '120', '112', '96'], ans: 0, sol: r`C_{10}^3 - C_4^3 = 120 - 4 = 116.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-24-best" />;
