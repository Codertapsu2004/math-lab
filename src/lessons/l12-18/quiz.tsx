import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: '\\(P(AB) = 0{,}2\\), \\(P(B) = 0{,}5\\). Khi đó \\(P(A \\mid B)\\) bằng', opts: ['0{,}4', '0{,}1', '0{,}7', '0{,}25'], ans: 0, sol: '\\tfrac{0{,}2}{0{,}5}' },
  { q: '\\(P(A) = 0{,}6\\), \\(P(B \\mid A) = 0{,}5\\). Khi đó \\(P(AB)\\) bằng', opts: ['0{,}3', '1{,}1', '0{,}1', '0{,}83'], ans: 0, sol: '0{,}6\\cdot 0{,}5' },
  { q: 'Gieo một xúc xắc, biết ra mặt chẵn. Xác suất ra mặt 6 là', opts: ['\\tfrac13', '\\tfrac16', '\\tfrac12', '\\tfrac23'], ans: 0, sol: '\\{2, 4, 6\\}' },
  { q: 'Hộp 4 đỏ, 2 xanh, rút lần lượt 2 bi không hoàn lại. Xác suất cả hai đỏ là', opts: ['\\tfrac25', '\\tfrac49', '\\tfrac23', '\\tfrac13'], ans: 0, sol: '\\tfrac46\\cdot\\tfrac35' },
  { q: 'Hộp trên, biết bi đầu đỏ. Xác suất bi thứ hai đỏ là', opts: ['\\tfrac35', '\\tfrac23', '\\tfrac45', '\\tfrac12'], ans: 0, sol: '3 \\text{ đỏ trên } 5 \\text{ bi}' },
  { q: '\\(A, B\\) độc lập, \\(P(A) = 0{,}3\\). Khi đó \\(P(A \\mid B)\\) bằng', opts: ['0{,}3', '0{,}7', '0{,}09', '1'], ans: 0, sol: '\\text{Độc lập}' },
  { q: 'Lớp 40 bạn, 18 nữ, 9 nữ giỏi Toán. Gọi một bạn nữ, xác suất giỏi Toán là', opts: ['\\tfrac12', '\\tfrac{9}{40}', '\\tfrac{18}{40}', '\\tfrac{9}{22}'], ans: 0, sol: '\\tfrac{9}{18}' },
  { q: 'Công thức nào đúng?', opts: ['P(AB) = P(B)P(A \\mid B)', 'P(AB) = P(A) + P(B)', 'P(A \\mid B) = P(B \\mid A)', 'P(A \\mid B) = P(A)P(B)'], ans: 0, sol: '\\text{Quy tắc nhân}' },
  { q: 'Gieo 2 xúc xắc, biết tổng bằng 7. Xác suất có mặt 1 chấm là', opts: ['\\tfrac13', '\\tfrac16', '\\tfrac12', '\\tfrac{1}{36}'], ans: 0, sol: '2 \\text{ trên } 6 \\text{ kết quả}' },
  { q: '\\(P(A \\mid B) = 0{,}8\\). Khi đó \\(P(\\overline A \\mid B)\\) bằng', opts: ['0{,}2', '0{,}8', '0{,}64', '\\text{không xác định}'], ans: 0, sol: '1 - 0{,}8' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-18-best" />;
