import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Mẫu chung: [0;10): 4, [10;20): 6, [20;30): 10, [30;40): 12, [40;50): 8, n = 40. */
const T = '\\([0;10): 4,\\ [10;20): 6,\\ [20;30): 10,\\ [30;40): 12,\\ [40;50): 8\\)';
export const RAW: Q[] = [
  { q: `Mẫu ${T}. Khoảng biến thiên là`, opts: ['50', '40', '12', '8'], ans: 0, sol: '50 - 0' },
  { q: `Mẫu ${T}. Nhóm chứa \\(Q_1\\) là`, opts: ['[10;\\ 20)', '[0;\\ 10)', '[20;\\ 30)', '[30;\\ 40)'], ans: 0, sol: '\\tfrac n4 = 10,\\ \\text{tích lũy } 4, 10' },
  { q: `Mẫu ${T}. \\(Q_1\\) bằng`, opts: ['20', '15', '10', '25'], ans: 0, sol: '10 + \\tfrac{10 - 4}{6}\\cdot 10' },
  { q: `Mẫu ${T}. Nhóm chứa \\(Q_3\\) là`, opts: ['[30;\\ 40)', '[40;\\ 50)', '[20;\\ 30)', '[10;\\ 20)'], ans: 0, sol: '\\tfrac{3n}4 = 30,\\ \\text{tích lũy } 20, 32' },
  { q: `Mẫu ${T}. \\(Q_3\\) bằng`, opts: ['\\tfrac{115}{3}', '35', '40', '38'], ans: 0, sol: '30 + \\tfrac{30 - 20}{12}\\cdot 10' },
  { q: `Mẫu ${T}. \\(\\Delta_Q\\) xấp xỉ`, opts: ['18{,}33', '20', '15{,}5', '23{,}33'], ans: 0, sol: '\\tfrac{115}{3} - 20' },
  { lv: 'VD', q: r`Mẫu ghép nhóm: \([0;10)\) có 5, \([10;20)\) có 10, \([20;30)\) có 15, \([30;40)\) có 10. Tứ phân vị thứ nhất \(Q_1\) là`, opts: ['15', '10', '20', r`12{,}5`], ans: 0, sol: r`\tfrac n4 = 10 \text{ thuộc } [10;20): \ Q_1 = 10 + \tfrac{10 - 5}{10} \cdot 10.` },
  { lv: 'VD', q: r`Với mẫu ghép nhóm ở câu 7 (\([0;10)\): 5, \([10;20)\): 10, \([20;30)\): 15, \([30;40)\): 10), khoảng tứ phân vị là`, opts: ['15', '10', '20', '30'], ans: 0, sol: r`\tfrac{3n}{4} = 30: \ Q_3 = 20 + \tfrac{30 - 15}{15} \cdot 10 = 30; \ \Delta_Q = 30 - 15.` },
  { q: 'Biết \\(Q_1 = 12\\), \\(Q_3 = 20\\). Giá trị nào là bất thường?', opts: ['33', '30', '25', '2'], ans: 0, sol: 'Q_3 + 1{,}5\\cdot 8 = 32' },
  { lv: 'VDC', q: r`Một mẫu ghép nhóm có \(Q_1 = 15\) và \(Q_3 = 30\). Giá trị lớn nhất chưa bị coi là bất thường theo quy tắc \(Q_3 + 1{,}5\Delta_Q\) là`, opts: [r`52{,}5`, '45', r`37{,}5`, '60'], ans: 0, sol: r`\Delta_Q = 15, \ 30 + 1{,}5 \cdot 15 = 52{,}5.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-9-best" />;
