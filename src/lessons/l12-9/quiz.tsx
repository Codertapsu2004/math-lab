import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Mẫu chung: [0;10): 4, [10;20): 6, [20;30): 10, [30;40): 12, [40;50): 8, n = 40. */
const T = '\\([0;10): 4,\\ [10;20): 6,\\ [20;30): 10,\\ [30;40): 12,\\ [40;50): 8\\)';
export const RAW: Q[] = [
  { q: `Mẫu ${T}. Khoảng biến thiên là`, opts: ['50', '40', '12', '8'], ans: 0, sol: '50 - 0' },
  { q: `Mẫu ${T}. Nhóm chứa \\(Q_1\\) là`, opts: ['[10;\\ 20)', '[0;\\ 10)', '[20;\\ 30)', '[30;\\ 40)'], ans: 0, sol: '\\tfrac n4 = 10,\\ \\text{tích lũy } 4, 10' },
  { q: `Mẫu ${T}. \\(Q_1\\) bằng`, opts: ['20', '15', '10', '25'], ans: 0, sol: '10 + \\tfrac{10 - 4}{6}\\cdot 10' },
  { q: `Mẫu ${T}. Nhóm chứa \\(Q_3\\) là`, opts: ['[30;\\ 40)', '[40;\\ 50)', '[20;\\ 30)', '[10;\\ 20)'], ans: 0, sol: '\\tfrac{3n}4 = 30,\\ \\text{tích lũy } 20, 32' },
  { q: `Mẫu ${T}. \\(Q_3\\) bằng`, opts: ['\\tfrac{115}{3}', '35', '40', '38'], ans: 0, sol: '30 + \\tfrac{30 - 20}{12}\\cdot 10' },
  { q: `Mẫu ${T}. \\(\\Delta_Q\\) xấp xỉ`, opts: ['18{,}33', '20', '15{,}5', '23{,}33'], ans: 0, sol: '\\tfrac{115}{3} - 20' },
  { q: 'Số đo nào nhạy nhất với giá trị bất thường?', opts: ['\\text{Khoảng biến thiên}', '\\text{Khoảng tứ phân vị}', '\\text{Trung vị}', 'Q_1'], ans: 0, sol: '\\text{Chỉ dựa vào hai đầu mút}' },
  { q: 'Mẫu \\([5;10): 0,\\ [10;15): 3,\\ [15;20): 5,\\ [20;25): 0\\). Khoảng biến thiên là', opts: ['10', '20', '15', '5'], ans: 0, sol: '20 - 10' },
  { q: 'Biết \\(Q_1 = 12\\), \\(Q_3 = 20\\). Giá trị nào là bất thường?', opts: ['33', '30', '25', '2'], ans: 0, sol: 'Q_3 + 1{,}5\\cdot 8 = 32' },
  { q: 'Hai lớp có \\(\\Delta_Q\\) lần lượt 6 và 11 điểm. Lớp nào có điểm đồng đều hơn?', opts: ['\\text{Lớp thứ nhất}', '\\text{Lớp thứ hai}', '\\text{Như nhau}', '\\text{Không so sánh được}'], ans: 0, sol: '\\Delta_Q \\text{ nhỏ hơn}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-9-best" />;
