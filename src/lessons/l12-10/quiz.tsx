import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
const T = '\\([0;4): 2,\\ [4;8): 4,\\ [8;12): 4\\)';
export const RAW: Q[] = [
  { q: `Mẫu ${T}. Giá trị đại diện của nhóm \\([4;8)\\) là`, opts: ['6', '4', '8', '5'], ans: 0, sol: '\\tfrac{4 + 8}{2}' },
  { q: `Mẫu ${T}. Số trung bình là`, opts: ['7{,}2', '6', '8', '6{,}8'], ans: 0, sol: '\\tfrac{4 + 24 + 40}{10}' },
  { q: `Mẫu ${T}. \\(\\sum n_ix_i^2\\) bằng`, opts: ['552', '480', '600', '520'], ans: 0, sol: '8 + 144 + 400' },
  { q: `Mẫu ${T}. Phương sai là`, opts: ['3{,}36', '5{,}52', '4', '2{,}56'], ans: 0, sol: '55{,}2 - 51{,}84' },
  { q: `Mẫu ${T}. Độ lệch chuẩn xấp xỉ`, opts: ['1{,}83', '3{,}36', '1{,}5', '2{,}2'], ans: 0, sol: '\\sqrt{3{,}36}' },
  { q: 'Phương sai bằng 9 thì độ lệch chuẩn bằng', opts: ['3', '81', '9', '4{,}5'], ans: 0, sol: '\\sqrt9' },
  { q: 'Cộng thêm 10 vào mọi giá trị, phương sai', opts: ['\\text{không đổi}', '\\text{tăng } 10', '\\text{tăng } 100', '\\text{giảm}'], ans: 0, sol: '\\text{Tịnh tiến không đổi độ phân tán}' },
  { q: 'Nhân mọi giá trị với 3, độ lệch chuẩn', opts: ['\\text{gấp } 3', '\\text{gấp } 9', '\\text{không đổi}', '\\text{gấp } \\sqrt3'], ans: 0, sol: 's\\cdot|3|' },
  { q: 'Hai mẫu cùng trung bình, \\(s_1 = 2\\), \\(s_2 = 5\\). Mẫu nào đồng đều hơn?', opts: ['\\text{Mẫu 1}', '\\text{Mẫu 2}', '\\text{Như nhau}', '\\text{Không biết}'], ans: 0, sol: 's \\text{ nhỏ hơn}' },
  { q: 'Mẫu có mọi giá trị đều nằm trong một nhóm thì phương sai bằng', opts: ['0', '1', 'h', '\\tfrac h2'], ans: 0, sol: '\\text{Mọi } x_i = \\bar x' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-10-best" />;
