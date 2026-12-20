import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Bảng dùng chung: nhóm [0;10), [10;20), [20;30), [30;40), [40;50) có tần số 4, 9, 12, 10, 5. */
const T = 'Bảng tần số: \\([0;10)\\) có 4, \\([10;20)\\) có 9, \\([20;30)\\) có 12, \\([30;40)\\) có 10, \\([40;50)\\) có 5.';
export const RAW: Q[] = [
  { lv: 'VD', q: r`${T} Tỉ lệ các giá trị từ 20 trở lên là`, opts: [r`67{,}5\%`, r`30\%`, r`42{,}5\%`, r`55\%`], ans: 0, sol: r`\tfrac{12 + 10 + 5}{40} = 67{,}5\%.` },
  { lv: 'VD', q: r`Điểm thi (số nguyên) được chia thành các nhóm \([5;9]\), \([10;14]\), \([15;19]\). Khi chuyển sang các nhóm liền nhau, nhóm thứ hai trở thành`, opts: [r`[9{,}5;\,14{,}5)`, r`[10;\,15)`, r`[9;\,14)`, r`[10{,}5;\,14{,}5)`], ans: 0, sol: r`\text{Lấy trung điểm giữa hai nhóm kề nhau: } 9{,}5 \text{ và } 14{,}5.` },
  { q: `${T} Giá trị đại diện của nhóm \\([20;30)\\) là`, opts: ['25', '20', '30', '12'], ans: 0, sol: '\\tfrac{20 + 30}{2}.' },
  { q: `${T} Số giá trị nhỏ hơn 20 là`, opts: ['13', '9', '25', '4'], ans: 0, sol: '4 + 9.' },
  { q: `${T} Nhóm có tần số lớn nhất là`, opts: ['[20;30)', '[30;40)', '[10;20)', '[40;50)'], ans: 0, sol: '\\text{Tần số 12.}' },
  { q: `${T} Tần số tương đối của nhóm \\([30;40)\\) là`, opts: ['25\\%', '10\\%', '20\\%', '40\\%'], ans: 0, sol: '\\tfrac{10}{40} = 25\\%.' },
  { q: `${T} Tần số tích lũy của nhóm \\([30;40)\\) là`, opts: ['35', '10', '25', '40'], ans: 0, sol: '4 + 9 + 12 + 10 = 35.' },
  { q: 'Giá trị \\(30\\) thuộc nhóm nào trong các nhóm \\([20;30),\\ [30;40)\\)?', opts: ['[30;40)', '[20;30)', '\\text{cả hai}', '\\text{không nhóm nào}'], ans: 0, sol: '\\text{Mút phải không thuộc nhóm.}' },
  { q: 'Nhóm số nguyên \\([40;\\ 49]\\) được đổi thành nhóm liền nào?', opts: ['[39{,}5;\\ 49{,}5)', '[40;\\ 49)', '[40;\\ 50)', '[39;\\ 49)'], ans: 0, sol: '\\text{Lùi và tiến } 0{,}5 \\text{ ở hai đầu.}' },
  { lv: 'VDC', q: r`${T} Coi các giá trị trong mỗi nhóm rải đều. Ước lượng có khoảng bao nhiêu giá trị nhỏ hơn 25?`, opts: ['19', '25', '13', '16'], ans: 0, sol: r`4 + 9 + 12 \cdot \tfrac{25 - 20}{10} = 19.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-08-best" />;
