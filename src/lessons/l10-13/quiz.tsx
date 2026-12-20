import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Điểm 5 bài kiểm tra của Lan là 7; 8; 6; \(x\); 9 và có trung bình 7,6. Giá trị của \(x\) là`, opts: ['8', '7', '9', r`7{,}6`], ans: 0, sol: r`7 + 8 + 6 + x + 9 = 5 \cdot 7{,}6 = 38 \Rightarrow x = 8.` },
  { q: 'Trung vị của mẫu \\(5;\\ 1;\\ 9;\\ 3;\\ 7\\) là', opts: ['9', '3', '5', '7'], ans: 2, sol: '\\text{Xếp: } 1;3;5;7;9 \\Rightarrow M_e = 5.' },
  { q: 'Trung vị của mẫu \\(2;\\ 4;\\ 7;\\ 9;\\ 10;\\ 12\\) là', opts: ['7', '8', '9', '7{,}5'], ans: 1, sol: '\\tfrac{7 + 9}{2} = 8.' },
  { lv: 'VD', q: r`Tứ phân vị thứ ba của mẫu số liệu 1; 3; 4; 6; 8; 9; 12; 15; 20 là`, opts: [r`13{,}5`, '12', '15', r`3{,}5`], ans: 0, sol: r`\text{Trung vị là } 8; \text{ nửa trên } 9; 12; 15; 20 \text{ có trung vị } \tfrac{12 + 15}{2} = 13{,}5.` },
  { q: 'Mẫu \\(1;\\ 2;\\ 3;\\ 4;\\ 5;\\ 6;\\ 7;\\ 8\\) có \\(Q_1\\) bằng', opts: ['2', '2{,}5', '3', '1{,}5'], ans: 1, sol: '\\text{Nửa dưới } 1;2;3;4 \\Rightarrow Q_1 = 2{,}5.' },
  { q: 'Mẫu \\(1;\\ 3;\\ 5;\\ 7;\\ 9;\\ 11;\\ 13\\) có \\(Q_3\\) bằng', opts: ['9', '10', '11', '12'], ans: 2, sol: '\\text{Nửa trên (bỏ 7): } 9;11;13 \\Rightarrow Q_3 = 11.' },
  { q: 'Bảng: giá trị \\(1;\\ 2;\\ 3\\) có tần số \\(2;\\ 3;\\ 5\\). Số trung bình là', opts: ['2', '2{,}3', '2{,}5', '6'], ans: 1, sol: '\\tfrac{2 + 6 + 15}{10} = 2{,}3.' },
  { q: 'Khi mẫu có giá trị bất thường rất lớn, số đại diện nên dùng là', opts: ['\\text{số trung bình}', '\\text{trung vị}', '\\text{giá trị lớn nhất}', '\\text{tổng}'], ans: 1, sol: '\\text{Trung vị ít bị ảnh hưởng.}' },
  { q: 'Thêm giá trị \\(100\\) vào mẫu \\(4;\\ 5;\\ 6\\), số nào thay đổi nhiều nhất?', opts: ['\\text{số trung bình}', '\\text{trung vị}', '\\text{mốt}', '\\text{Không số nào}'], ans: 0, sol: '\\bar x: 5 \\to 28{,}75;\\ M_e: 5 \\to 5{,}5.' },
  { lv: 'VDC', q: r`Một mẫu gồm 5 số nguyên dương có số trung bình bằng 7, trung vị bằng 7 và một mốt duy nhất là 10. Giá trị nhỏ nhất của mẫu lớn nhất có thể bằng bao nhiêu?`, opts: ['3', '4', '2', '1'], ans: 0, sol: r`a \le b \le 7 \le d \le e;\ \text{mốt 10 buộc } d = e = 10;\ a + b = 8. \ b = 7 \text{ hay } a = b \text{ đều tạo mốt thứ hai, nên } a < b \le 6: \ a \le 3.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-13-best" />;
