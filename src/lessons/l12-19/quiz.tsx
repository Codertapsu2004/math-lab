import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: '\\(P(A) = 0{,}4\\), \\(P(B \\mid A) = 0{,}5\\), \\(P(B \\mid \\overline A) = 0{,}2\\). Tính \\(P(B)\\).', opts: ['0{,}32', '0{,}7', '0{,}2', '0{,}12'], ans: 0, sol: '0{,}2 + 0{,}12' },
  { q: 'Với số liệu câu 1, \\(P(A \\mid B)\\) bằng', opts: ['0{,}625', '0{,}5', '0{,}4', '0{,}32'], ans: 0, sol: '\\tfrac{0{,}2}{0{,}32}' },
  { q: 'Công thức xác suất toàn phần là', opts: ['P(B) = P(A)P(B \\mid A) + P(\\overline A)P(B \\mid \\overline A)', 'P(B) = P(A) + P(B \\mid A)', 'P(B) = P(A \\mid B)P(A)', 'P(B) = 1 - P(A)'], ans: 0, sol: '\\text{Định nghĩa}' },
  { q: 'Hộp I: 3 đỏ, 2 xanh; hộp II: 1 đỏ, 4 xanh. Chọn hộp ngẫu nhiên rồi lấy 1 bi. Xác suất đỏ là', opts: ['\\tfrac25', '\\tfrac35', '\\tfrac15', '\\tfrac45'], ans: 0, sol: '\\tfrac12(\\tfrac35 + \\tfrac15)' },
  { q: 'Ở câu 4, biết bi đỏ. Xác suất bi từ hộp I là', opts: ['\\tfrac34', '\\tfrac35', '\\tfrac12', '\\tfrac14'], ans: 0, sol: '\\tfrac{0{,}3}{0{,}4}' },
  { q: 'Máy I làm 60% hàng, lỗi 2%; máy II lỗi 5%. Tỉ lệ lỗi chung là', opts: ['3{,}2\\%', '3{,}5\\%', '7\\%', '2{,}6\\%'], ans: 0, sol: '1{,}2 + 2' },
  { q: 'Ở câu 6, một sản phẩm lỗi. Xác suất do máy I làm là', opts: ['0{,}375', '0{,}6', '0{,}625', '0{,}02'], ans: 0, sol: '\\tfrac{1{,}2}{3{,}2}' },
  { q: 'Tỉ lệ bệnh 1%, độ nhạy 0,9, dương tính giả 0,05. \\(P(+)\\) bằng', opts: ['0{,}0585', '0{,}95', '0{,}009', '0{,}05'], ans: 0, sol: '0{,}009 + 0{,}0495' },
  { q: 'Ở câu 8, \\(P(\\text{bệnh} \\mid +)\\) xấp xỉ', opts: ['0{,}15', '0{,}9', '0{,}5', '0{,}01'], ans: 0, sol: '\\tfrac{0{,}009}{0{,}0585}' },
  { q: 'Trong Bayes, \\(P(A)\\) được gọi là', opts: ['\\text{xác suất ban đầu}', '\\text{xác suất hậu nghiệm}', '\\text{độ nhạy}', '\\text{xác suất toàn phần}'], ans: 0, sol: '\\text{Trước khi quan sát } B' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-19-best" />;
