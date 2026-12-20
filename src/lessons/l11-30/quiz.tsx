import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Nếu \\(A\\), \\(B\\) độc lập thì \\(P(AB)\\) bằng', opts: ['P(A)P(B)', 'P(A) + P(B)', 'P(A) - P(B)', '0'], ans: 0, sol: '\\text{Công thức nhân.}' },
  { q: 'Hai xạ thủ bắn độc lập, xác suất trúng 0,8 và 0,7. Xác suất cả hai trúng là', opts: ['0{,}56', '1{,}5', '0{,}94', '0{,}06'], ans: 0, sol: '0{,}8\\cdot 0{,}7.' },
  { q: 'Hai xạ thủ như trên. Xác suất cả hai trượt là', opts: ['0{,}06', '0{,}56', '0{,}5', '0{,}44'], ans: 0, sol: '0{,}2\\cdot 0{,}3.' },
  { q: 'Hai xạ thủ như trên. Xác suất có ít nhất một người trúng là', opts: ['0{,}94', '0{,}56', '0{,}06', '0{,}38'], ans: 0, sol: '1 - 0{,}06.' },
  { q: 'Hai xạ thủ như trên. Xác suất đúng một người trúng là', opts: ['0{,}38', '0{,}44', '0{,}56', '0{,}94'], ans: 0, sol: '0{,}8\\cdot 0{,}3 + 0{,}2\\cdot 0{,}7.' },
  { q: 'Gieo một đồng xu 3 lần. Xác suất cả ba lần đều sấp là', opts: ['\\tfrac18', '\\tfrac38', '\\tfrac12', '\\tfrac16'], ans: 0, sol: '\\left(\\tfrac12\\right)^3.' },
  { q: 'Gieo hai xúc xắc. Xác suất cả hai đều ra mặt 6 là', opts: ['\\tfrac1{36}', '\\tfrac16', '\\tfrac1{12}', '\\tfrac1{18}'], ans: 0, sol: '\\tfrac16\\cdot\\tfrac16.' },
  { q: '\\(P(A) = 0{,}4\\), \\(P(B) = 0{,}5\\), \\(P(AB) = 0{,}2\\). Hai biến cố', opts: ['\\text{độc lập}', '\\text{xung khắc}', '\\text{đối nhau}', '\\text{không độc lập}'], ans: 0, sol: '0{,}4\\cdot 0{,}5 = 0{,}2.' },
  { q: 'Một máy có 3 bộ phận hoạt động độc lập, mỗi bộ phận tốt với xác suất 0,9. Xác suất cả ba cùng tốt là', opts: ['0{,}729', '0{,}9', '0{,}27', '0{,}999'], ans: 0, sol: '0{,}9^3.' },
  { q: '\\(A\\), \\(B\\) độc lập, \\(P(A) = 0{,}3\\), \\(P(B) = 0{,}6\\). \\(P(A\\cup B)\\) bằng', opts: ['0{,}72', '0{,}9', '0{,}18', '0{,}28'], ans: 0, sol: '0{,}3 + 0{,}6 - 0{,}18.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-30-best" />;
