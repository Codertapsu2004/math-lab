import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
const RAW: Q[] = [
  { q: 'Khoảng biến thiên của mẫu \\(3;\\ 9;\\ 4;\\ 12;\\ 7\\) là', opts: ['9', '12', '8', '5'], ans: 0, sol: '12 - 3 = 9.' },
  { q: 'Mẫu \\(1;\\ 2;\\ 4;\\ 6;\\ 7;\\ 9;\\ 10;\\ 12\\) có khoảng tứ phân vị là', opts: ['6', '6{,}5', '7', '11'], ans: 1, sol: 'Q_1 = 3,\\ Q_3 = 9{,}5,\\ \\Delta_Q = 6{,}5.' },
  { q: 'Phương sai của mẫu \\(1;\\ 3;\\ 5\\) là', opts: ['\\tfrac83', '4', '2', '\\tfrac{8}{9}'], ans: 0, sol: '\\bar x = 3,\\ s^2 = \\tfrac{4 + 0 + 4}{3} = \\tfrac83.' },
  { q: 'Mẫu có phương sai \\(s^2 = 6{,}25\\). Độ lệch chuẩn là', opts: ['3{,}125', '2{,}5', '39{,}0625', '6{,}25'], ans: 1, sol: '\\sqrt{6{,}25} = 2{,}5.' },
  { q: 'Mọi số liệu đều bằng 7. Phương sai bằng', opts: ['7', '49', '0', '1'], ans: 2, sol: '\\text{Mọi độ lệch bằng 0.}' },
  { q: 'Cộng thêm 3 vào mọi số liệu thì độ lệch chuẩn', opts: ['\\text{tăng 3}', '\\text{tăng 9}', '\\text{không đổi}', '\\text{giảm 3}'], ans: 2, sol: '\\text{Độ lệch } x_i - \\bar x \\text{ không đổi.}' },
  { q: 'Giá trị \\(x\\) là ngoại lệ khi', opts: ['x > Q_3 + 1{,}5\\Delta_Q', 'x > Q_3', 'x > \\bar x + s', 'x > Q_2 + \\Delta_Q'], ans: 0, sol: '\\text{Hoặc } x < Q_1 - 1{,}5\\Delta_Q.' },
  { q: 'Cho \\(Q_1 = 10,\\ Q_3 = 14\\). Giá trị nào là ngoại lệ?', opts: ['19', '21', '5', '20'], ans: 1, sol: '\\Delta_Q = 4,\\ \\text{mốc } 4 \\text{ và } 20 \\Rightarrow 21.' },
  { q: 'Số đo độ phân tán ít bị ảnh hưởng bởi giá trị ngoại lệ nhất là', opts: ['R', '\\Delta_Q', 's^2', 's'], ans: 1, sol: '\\Delta_Q \\text{ chỉ dùng 50\\% số liệu giữa.}' },
  { q: 'Biết \\(\\bar x = 4\\) và trung bình các bình phương \\(\\overline{x^2} = 20\\). Phương sai là', opts: ['16', '4', '2', '20'], ans: 1, sol: 's^2 = 20 - 16 = 4.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-14-best" />;
