import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
const T = 'Bảng tần số: \\([0;10)\\) có 3, \\([10;20)\\) có 7, \\([20;30)\\) có 10, \\([30;40)\\) có 6, \\([40;50)\\) có 4.';
export const RAW: Q[] = [
  { q: `${T} Cỡ mẫu là`, opts: ['30', '40', '10', '50'], ans: 0, sol: '3 + 7 + 10 + 6 + 4 = 30.' },
  { q: `${T} Số trung bình xấp xỉ`, opts: ['25{,}33', '24', '26{,}5', '20'], ans: 0, sol: '\\tfrac{15 + 105 + 250 + 210 + 180}{30} = \\tfrac{760}{30} \\approx 25{,}33.' },
  { q: `${T} Nhóm chứa trung vị là`, opts: ['[20;30)', '[10;20)', '[30;40)', '[40;50)'], ans: 0, sol: '\\tfrac n2 = 15;\\ \\text{tích lũy } 3, 10, 20 \\ge 15.' },
  { q: `${T} Trung vị là`, opts: ['25', '20', '24', '27{,}5'], ans: 0, sol: '20 + \\tfrac{15 - 10}{10}\\cdot 10 = 25.' },
  { q: `${T} Nhóm chứa \\(Q_1\\) là`, opts: ['[10;20)', '[0;10)', '[20;30)', '[30;40)'], ans: 0, sol: '\\tfrac n4 = 7{,}5;\\ \\text{tích lũy } 3, 10.' },
  { q: `${T} \\(Q_1\\) xấp xỉ`, opts: ['16{,}43', '15', '17{,}5', '12{,}5'], ans: 0, sol: '10 + \\tfrac{7{,}5 - 3}{7}\\cdot 10 \\approx 16{,}43.' },
  { q: `${T} Mốt xấp xỉ`, opts: ['24{,}29', '25', '22{,}5', '26{,}67'], ans: 0, sol: '20 + \\tfrac{10 - 7}{(10 - 7) + (10 - 6)}\\cdot 10 \\approx 24{,}29.' },
  { q: `${T} \\(Q_3\\) xấp xỉ`, opts: ['34{,}17', '35', '32{,}5', '37{,}5'], ans: 0, sol: '\\tfrac{3n}{4} = 22{,}5:\\ 30 + \\tfrac{22{,}5 - 20}{6}\\cdot 10.' },
  { q: 'Trong công thức trung vị, \\(C\\) là', opts: ['\\text{tổng tần số các nhóm trước nhóm chứa trung vị}', '\\text{tần số nhóm chứa trung vị}', '\\text{cỡ mẫu}', '\\text{độ dài nhóm}'], ans: 0, sol: '\\text{Theo định nghĩa.}' },
  { q: 'Số đặc trưng nào bị ảnh hưởng nhiều nhất bởi giá trị rất lớn?', opts: ['\\text{Số trung bình}', '\\text{Trung vị}', '\\text{Mốt}', '\\text{Tứ phân vị thứ nhất}'], ans: 0, sol: '\\text{Trung bình dùng mọi giá trị.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-09-best" />;
