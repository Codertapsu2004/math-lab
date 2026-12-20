import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
export const RAW: Q[] = [
  { q: 'Khoảng biến thiên của mẫu \\(3;\\ 9;\\ 4;\\ 12;\\ 7\\) là', opts: ['9', '12', '8', '5'], ans: 0, sol: '12 - 3 = 9.' },
  { q: 'Mẫu \\(1;\\ 2;\\ 4;\\ 6;\\ 7;\\ 9;\\ 10;\\ 12\\) có khoảng tứ phân vị là', opts: ['6', '6{,}5', '7', '11'], ans: 1, sol: 'Q_1 = 3,\\ Q_3 = 9{,}5,\\ \\Delta_Q = 6{,}5.' },
  { q: 'Phương sai của mẫu \\(1;\\ 3;\\ 5\\) là', opts: ['\\tfrac83', '4', '2', '\\tfrac{8}{9}'], ans: 0, sol: '\\bar x = 3,\\ s^2 = \\tfrac{4 + 0 + 4}{3} = \\tfrac83.' },
  { lv: 'VD', q: r`Phương sai của mẫu số liệu 2; 4; 4; 5; 5; 7; 9 xấp xỉ bằng`, opts: [r`4{,}41`, r`2{,}10`, r`5{,}14`, r`3{,}86`], ans: 0, sol: r`\bar x = \tfrac{36}{7}, \ \overline{x^2} = \tfrac{216}{7}, \ s^2 = \tfrac{216}{7} - \left(\tfrac{36}{7}\right)^2 \approx 4{,}41.` },
  { lv: 'VD', q: r`Một mẫu số liệu có \(Q_1 = 20\), \(Q_3 = 28\). Trong các giá trị 5; 12; 25; 40; 41, có bao nhiêu giá trị bất thường?`, opts: ['2', '3', '1', '0'], ans: 0, sol: r`\Delta_Q = 8. \text{ Bất thường khi nhỏ hơn } 20 - 12 = 8 \text{ hoặc lớn hơn } 28 + 12 = 40: \text{ chỉ có } 5 \text{ và } 41.` },
  { q: 'Cộng thêm 3 vào mọi số liệu thì độ lệch chuẩn', opts: ['\\text{tăng 3}', '\\text{tăng 9}', '\\text{không đổi}', '\\text{giảm 3}'], ans: 2, sol: '\\text{Độ lệch } x_i - \\bar x \\text{ không đổi.}' },
  { q: 'Giá trị \\(x\\) là ngoại lệ khi', opts: ['x > Q_3 + 1{,}5\\Delta_Q', 'x > Q_3', 'x > \\bar x + s', 'x > Q_2 + \\Delta_Q'], ans: 0, sol: '\\text{Hoặc } x < Q_1 - 1{,}5\\Delta_Q.' },
  { q: 'Cho \\(Q_1 = 10,\\ Q_3 = 14\\). Giá trị nào là ngoại lệ?', opts: ['19', '21', '5', '20'], ans: 1, sol: '\\Delta_Q = 4,\\ \\text{mốc } 4 \\text{ và } 20 \\Rightarrow 21.' },
  { lv: 'VDC', q: r`Kết quả 5 lần bắn của hai xạ thủ: A: 8; 9; 10; 9; 9 và B: 10; 7; 10; 8; 10. Độ lệch chuẩn kết quả của B gấp mấy lần của A?`, opts: ['2', '4', r`\sqrt2`, '1'], ans: 0, sol: r`\text{Cả hai có trung bình } 9. \ s_A^2 = \tfrac{1 + 0 + 1 + 0 + 0}{5} = 0{,}4, \ s_B^2 = \tfrac{1 + 4 + 1 + 1 + 1}{5} = 1{,}6. \ \tfrac{s_B}{s_A} = 2.` },
  { q: 'Biết \\(\\bar x = 4\\) và trung bình các bình phương \\(\\overline{x^2} = 20\\). Phương sai là', opts: ['16', '4', '2', '20'], ans: 1, sol: 's^2 = 20 - 16 = 4.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-14-best" />;
