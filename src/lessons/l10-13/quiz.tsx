import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
const RAW: Q[] = [
  { q: 'Số trung bình của mẫu \\(2;\\ 4;\\ 6;\\ 8;\\ 10\\) là', opts: ['5', '6', '7', '30'], ans: 1, sol: '\\tfrac{30}{5} = 6.' },
  { q: 'Trung vị của mẫu \\(5;\\ 1;\\ 9;\\ 3;\\ 7\\) là', opts: ['9', '3', '5', '7'], ans: 2, sol: '\\text{Xếp: } 1;3;5;7;9 \\Rightarrow M_e = 5.' },
  { q: 'Trung vị của mẫu \\(2;\\ 4;\\ 7;\\ 9;\\ 10;\\ 12\\) là', opts: ['7', '8', '9', '7{,}5'], ans: 1, sol: '\\tfrac{7 + 9}{2} = 8.' },
  { q: 'Mốt của mẫu \\(3;\\ 5;\\ 5;\\ 6;\\ 7;\\ 7;\\ 7;\\ 8\\) là', opts: ['5', '6', '7', '8'], ans: 2, sol: '7 \\text{ xuất hiện 3 lần}.' },
  { q: 'Mẫu \\(1;\\ 2;\\ 3;\\ 4;\\ 5;\\ 6;\\ 7;\\ 8\\) có \\(Q_1\\) bằng', opts: ['2', '2{,}5', '3', '1{,}5'], ans: 1, sol: '\\text{Nửa dưới } 1;2;3;4 \\Rightarrow Q_1 = 2{,}5.' },
  { q: 'Mẫu \\(1;\\ 3;\\ 5;\\ 7;\\ 9;\\ 11;\\ 13\\) có \\(Q_3\\) bằng', opts: ['9', '10', '11', '12'], ans: 2, sol: '\\text{Nửa trên (bỏ 7): } 9;11;13 \\Rightarrow Q_3 = 11.' },
  { q: 'Bảng: giá trị \\(1;\\ 2;\\ 3\\) có tần số \\(2;\\ 3;\\ 5\\). Số trung bình là', opts: ['2', '2{,}3', '2{,}5', '6'], ans: 1, sol: '\\tfrac{2 + 6 + 15}{10} = 2{,}3.' },
  { q: 'Khi mẫu có giá trị bất thường rất lớn, số đại diện nên dùng là', opts: ['\\text{số trung bình}', '\\text{trung vị}', '\\text{giá trị lớn nhất}', '\\text{tổng}'], ans: 1, sol: '\\text{Trung vị ít bị ảnh hưởng.}' },
  { q: 'Thêm giá trị \\(100\\) vào mẫu \\(4;\\ 5;\\ 6\\), số nào thay đổi nhiều nhất?', opts: ['\\text{số trung bình}', '\\text{trung vị}', '\\text{mốt}', '\\text{Không số nào}'], ans: 0, sol: '\\bar x: 5 \\to 28{,}75;\\ M_e: 5 \\to 5{,}5.' },
  { q: 'Khoảng bao nhiêu phần trăm số liệu nhỏ hơn hoặc bằng \\(Q_1\\)?', opts: ['10\\%', '25\\%', '50\\%', '75\\%'], ans: 1, sol: '\\text{Tứ phân vị chia mẫu thành 4 phần.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-13-best" />;
