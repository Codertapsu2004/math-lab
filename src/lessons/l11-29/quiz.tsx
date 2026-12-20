import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Với hai biến cố bất kì, \\(P(A\\cup B)\\) bằng', opts: ['P(A) + P(B) - P(AB)', 'P(A) + P(B)', 'P(A)P(B)', 'P(A) + P(B) + P(AB)'], ans: 0, sol: '\\text{Công thức cộng.}' },
  { q: '\\(A\\), \\(B\\) xung khắc, \\(P(A) = 0{,}3\\), \\(P(B) = 0{,}45\\). \\(P(A\\cup B)\\) bằng', opts: ['0{,}75', '0{,}135', '0{,}615', '0{,}15'], ans: 0, sol: '0{,}3 + 0{,}45.' },
  { q: '\\(P(A) = 0{,}6\\), \\(P(B) = 0{,}5\\), \\(P(AB) = 0{,}3\\). \\(P(A\\cup B)\\) bằng', opts: ['0{,}8', '1{,}1', '0{,}3', '0{,}9'], ans: 0, sol: '0{,}6 + 0{,}5 - 0{,}3.' },
  { q: '\\(P(A) = 0{,}7\\). \\(P(\\overline{A})\\) bằng', opts: ['0{,}3', '0{,}7', '1{,}7', '0'], ans: 0, sol: '1 - 0{,}7.' },
  { q: 'Hộp 4 bi đỏ, 3 bi xanh, lấy 2 bi. Xác suất hai bi cùng màu là', opts: ['\\tfrac37', '\\tfrac27', '\\tfrac47', '\\tfrac17'], ans: 0, sol: '\\tfrac{6 + 3}{21}.' },
  { q: 'Chọn một số từ 1 đến 30. Xác suất số đó chia hết cho 2 hoặc 3 là', opts: ['\\tfrac23', '\\tfrac56', '\\tfrac12', '\\tfrac13'], ans: 0, sol: '\\tfrac{15 + 10 - 5}{30}.' },
  { q: 'Lớp 40 bạn, 25 thích Toán, 20 thích Văn, 10 thích cả hai. Xác suất chọn được bạn thích ít nhất một môn là', opts: ['\\tfrac78', '\\tfrac98', '\\tfrac14', '\\tfrac58'], ans: 0, sol: '\\tfrac{35}{40}.' },
  { q: '\\(P(A) = 0{,}5\\), \\(P(B) = 0{,}4\\), \\(P(A\\cup B) = 0{,}7\\). \\(P(AB)\\) bằng', opts: ['0{,}2', '0{,}9', '0{,}1', '0{,}3'], ans: 0, sol: '0{,}5 + 0{,}4 - 0{,}7.' },
  { q: 'Gieo hai xúc xắc. Xác suất tổng bằng 7 hoặc bằng 11 là', opts: ['\\tfrac29', '\\tfrac16', '\\tfrac1{18}', '\\tfrac14'], ans: 0, sol: '\\tfrac{6 + 2}{36}.' },
  { q: 'Gieo một xúc xắc. Xác suất được mặt lẻ hoặc mặt lớn hơn 4 là', opts: ['\\tfrac23', '\\tfrac56', '\\tfrac12', '\\tfrac13'], ans: 0, sol: '\\{1; 3; 5; 6\\}.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-29-best" />;
