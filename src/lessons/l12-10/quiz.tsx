import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
const T = '\\([0;4): 2,\\ [4;8): 4,\\ [8;12): 4\\)';
export const RAW: Q[] = [
  { q: `Mẫu ${T}. Giá trị đại diện của nhóm \\([4;8)\\) là`, opts: ['6', '4', '8', '5'], ans: 0, sol: '\\tfrac{4 + 8}{2}' },
  { q: `Mẫu ${T}. Số trung bình là`, opts: ['6{,}8', '6', '8', '7{,}2'], ans: 0, sol: '\\tfrac{2 \\cdot 2 + 4 \\cdot 6 + 4 \\cdot 10}{10} = \\tfrac{68}{10} = 6{,}8' },
  { q: `Mẫu ${T}. \\(\\sum n_ix_i^2\\) bằng`, opts: ['552', '480', '600', '520'], ans: 0, sol: '8 + 144 + 400' },
  { q: `Mẫu ${T}. Phương sai là`, opts: ['8{,}96', '5{,}52', '3{,}36', '9{,}6'], ans: 0, sol: '\\tfrac{552}{10} - 6{,}8^2 = 55{,}2 - 46{,}24 = 8{,}96' },
  { q: `Mẫu ${T}. Độ lệch chuẩn xấp xỉ`, opts: ['2{,}99', '8{,}96', '1{,}83', '3{,}5'], ans: 0, sol: '\\sqrt{8{,}96} \\approx 2{,}99' },
  { lv: 'VD', q: r`Mẫu ghép nhóm \([0;4)\) có 2, \([4;8)\) có 6, \([8;12)\) có 2. Phương sai của mẫu là`, opts: [r`6{,}4`, r`2{,}53`, '6', '4'], ans: 0, sol: r`\text{Đại diện } 2, 6, 10; \ \bar x = 6, \ s^2 = \tfrac{2 \cdot 16 + 0 + 2 \cdot 16}{10}.` },
  { lv: 'VD', q: r`Một mẫu có phương sai bằng 4. Nhân mọi giá trị với 2 rồi cộng thêm 5, phương sai mới là`, opts: ['16', '8', '13', '21'], ans: 0, sol: r`\text{Cộng hằng số không đổi phương sai; nhân với 2 thì phương sai nhân 4.}` },
  { q: 'Nhân mọi giá trị với 3, độ lệch chuẩn', opts: ['\\text{gấp } 3', '\\text{gấp } 9', '\\text{không đổi}', '\\text{gấp } \\sqrt3'], ans: 0, sol: 's\\cdot|3|' },
  { q: 'Hai mẫu cùng trung bình, \\(s_1 = 2\\), \\(s_2 = 5\\). Mẫu nào đồng đều hơn?', opts: ['\\text{Mẫu 1}', '\\text{Mẫu 2}', '\\text{Như nhau}', '\\text{Không biết}'], ans: 0, sol: 's \\text{ nhỏ hơn}' },
  { lv: 'VDC', q: r`Hai mẫu ghép nhóm cùng nhóm \([0;10), [10;20), [20;30)\): mẫu A có tần số 2, 6, 2; mẫu B có tần số 4, 2, 4. Tỉ số độ lệch chuẩn \(\dfrac{s_B}{s_A}\) là`, opts: [r`\sqrt2`, '2', '1', '4'], ans: 0, sol: r`\text{Cả hai có trung bình 15.} \ s_A^2 = \tfrac{2 \cdot 100 + 2 \cdot 100}{10} = 40, \ s_B^2 = \tfrac{4 \cdot 100 + 4 \cdot 100}{10} = 80.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-10-best" />;
