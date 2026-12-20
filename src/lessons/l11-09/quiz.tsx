import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
const T = 'Bảng tần số: \\([0;10)\\) có 3, \\([10;20)\\) có 7, \\([20;30)\\) có 10, \\([30;40)\\) có 6, \\([40;50)\\) có 4.';
export const RAW: Q[] = [
  { lv: 'VD', q: r`Chiều cao (cm) của 40 học sinh: \([150;155)\) có 5, \([155;160)\) có 15, \([160;165)\) có 12, \([165;170)\) có 8. Trung vị của mẫu số liệu là`, opts: ['160', r`157{,}5`, r`162{,}5`, '158'], ans: 0, sol: r`\tfrac n2 = 20; \text{ tích lũy } 5, 20: \ M_e = 155 + \tfrac{20 - 5}{15} \cdot 5 = 160.` },
  { q: `${T} Số trung bình xấp xỉ`, opts: ['25{,}33', '24', '26{,}5', '20'], ans: 0, sol: '\\tfrac{15 + 105 + 250 + 210 + 180}{30} = \\tfrac{760}{30} \\approx 25{,}33.' },
  { q: `${T} Nhóm chứa trung vị là`, opts: ['[20;30)', '[10;20)', '[30;40)', '[40;50)'], ans: 0, sol: '\\tfrac n2 = 15;\\ \\text{tích lũy } 3, 10, 20 \\ge 15.' },
  { q: `${T} Trung vị là`, opts: ['25', '20', '24', '27{,}5'], ans: 0, sol: '20 + \\tfrac{15 - 10}{10}\\cdot 10 = 25.' },
  { q: `${T} Nhóm chứa \\(Q_1\\) là`, opts: ['[10;20)', '[0;10)', '[20;30)', '[30;40)'], ans: 0, sol: '\\tfrac n4 = 7{,}5;\\ \\text{tích lũy } 3, 10.' },
  { q: `${T} \\(Q_1\\) xấp xỉ`, opts: ['16{,}43', '15', '17{,}5', '12{,}5'], ans: 0, sol: '10 + \\tfrac{7{,}5 - 3}{7}\\cdot 10 \\approx 16{,}43.' },
  { q: `${T} Mốt xấp xỉ`, opts: ['24{,}29', '25', '22{,}5', '26{,}67'], ans: 0, sol: '20 + \\tfrac{10 - 7}{(10 - 7) + (10 - 6)}\\cdot 10 \\approx 24{,}29.' },
  { q: `${T} \\(Q_3\\) xấp xỉ`, opts: ['34{,}17', '35', '32{,}5', '37{,}5'], ans: 0, sol: '\\tfrac{3n}{4} = 22{,}5:\\ 30 + \\tfrac{22{,}5 - 20}{6}\\cdot 10.' },
  { lv: 'VD', q: r`Chiều cao (cm) của 40 học sinh: \([150;155)\) có 5, \([155;160)\) có 15, \([160;165)\) có 12, \([165;170)\) có 8. Mốt của mẫu số liệu xấp xỉ`, opts: [r`158{,}85`, r`157{,}5`, r`160`, r`156{,}25`], ans: 0, sol: r`155 + \dfrac{15 - 5}{(15 - 5) + (15 - 12)} \cdot 5 \approx 158{,}85.` },
  { lv: 'VDC', q: r`${T} Thêm vào mẫu 5 giá trị đều thuộc nhóm \([40;50)\). Số trung bình của mẫu mới xấp xỉ`, opts: [r`28{,}14`, r`25{,}33`, r`29{,}1`, r`27{,}5`], ans: 0, sol: r`\text{Tổng cũ } 760; \text{ thêm } 5 \cdot 45 = 225; \ \tfrac{985}{35} \approx 28{,}14.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-09-best" />;
