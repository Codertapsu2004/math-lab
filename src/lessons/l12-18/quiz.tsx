import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: '\\(P(AB) = 0{,}2\\), \\(P(B) = 0{,}5\\). Khi đó \\(P(A \\mid B)\\) bằng', opts: ['0{,}4', '0{,}1', '0{,}7', '0{,}25'], ans: 0, sol: '\\tfrac{0{,}2}{0{,}5}' },
  { q: '\\(P(A) = 0{,}6\\), \\(P(B \\mid A) = 0{,}5\\). Khi đó \\(P(AB)\\) bằng', opts: ['0{,}3', '1{,}1', '0{,}1', '0{,}83'], ans: 0, sol: '0{,}6\\cdot 0{,}5' },
  { lv: 'VD', q: r`Gieo hai con xúc xắc. Biết có ít nhất một con ra mặt 6, xác suất tổng số chấm không nhỏ hơn 10 là`, opts: [r`\tfrac{5}{11}`, r`\tfrac16`, r`\tfrac{5}{36}`, r`\tfrac{6}{11}`], ans: 0, sol: r`\text{Có 11 kết quả chứa mặt 6, trong đó tổng} \ge 10: (6;4), (4;6), (6;5), (5;6), (6;6).` },
  { q: 'Hộp 4 đỏ, 2 xanh, rút lần lượt 2 bi không hoàn lại. Xác suất cả hai đỏ là', opts: ['\\tfrac25', '\\tfrac49', '\\tfrac23', '\\tfrac13'], ans: 0, sol: '\\tfrac46\\cdot\\tfrac35' },
  { q: 'Hộp trên, biết bi đầu đỏ. Xác suất bi thứ hai đỏ là', opts: ['\\tfrac35', '\\tfrac23', '\\tfrac45', '\\tfrac12'], ans: 0, sol: '3 \\text{ đỏ trên } 5 \\text{ bi}' },
  { lv: 'VD', q: r`Lớp 40 bạn có 25 bạn thích Toán, 15 bạn thích Vật lí, 10 bạn thích cả hai. Chọn ngẫu nhiên một bạn thích Vật lí, xác suất bạn đó cũng thích Toán là`, opts: [r`\tfrac23`, r`\tfrac25`, r`\tfrac14`, r`\tfrac38`], ans: 0, sol: r`\tfrac{10}{15}.` },
  { q: 'Lớp 40 bạn, 18 nữ, 9 nữ giỏi Toán. Gọi một bạn nữ, xác suất giỏi Toán là', opts: ['\\tfrac12', '\\tfrac{9}{40}', '\\tfrac{18}{40}', '\\tfrac{9}{22}'], ans: 0, sol: '\\tfrac{9}{18}' },
  { lv: 'VDC', q: r`Hộp có 5 bi đỏ và 3 bi xanh. Rút lần lượt 2 bi không hoàn lại. Biết bi thứ hai màu đỏ, xác suất bi thứ nhất cũng màu đỏ là`, opts: [r`\tfrac47`, r`\tfrac58`, r`\tfrac{5}{14}`, r`\tfrac37`], ans: 0, sol: r`P(\text{bi 2 đỏ}) = \tfrac58,\ P(\text{cả hai đỏ}) = \tfrac58 \cdot \tfrac47 = \tfrac{5}{14}. \ \tfrac{5/14}{5/8} = \tfrac47.` },
  { q: 'Gieo 2 xúc xắc, biết tổng bằng 7. Xác suất có mặt 1 chấm là', opts: ['\\tfrac13', '\\tfrac16', '\\tfrac12', '\\tfrac{1}{36}'], ans: 0, sol: '2 \\text{ trên } 6 \\text{ kết quả}' },
  { q: '\\(P(A \\mid B) = 0{,}8\\). Khi đó \\(P(\\overline A \\mid B)\\) bằng', opts: ['0{,}2', '0{,}8', '0{,}64', '\\text{không xác định}'], ans: 0, sol: '1 - 0{,}8' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-18-best" />;
