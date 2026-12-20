import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Hộp I có 3 bi đỏ, 2 bi xanh; hộp II có 2 bi đỏ, 3 bi xanh. Lấy mỗi hộp một bi. Xác suất hai bi cùng màu là`, opts: [r`\tfrac{12}{25}`, r`\tfrac{13}{25}`, r`\tfrac{6}{25}`, r`\tfrac12`], ans: 0, sol: r`\tfrac35 \cdot \tfrac25 + \tfrac25 \cdot \tfrac35 = \tfrac{12}{25}.` },
  { q: 'Hai xạ thủ bắn độc lập, xác suất trúng 0,8 và 0,7. Xác suất cả hai trúng là', opts: ['0{,}56', '1{,}5', '0{,}94', '0{,}06'], ans: 0, sol: '0{,}8\\cdot 0{,}7.' },
  { q: 'Hai xạ thủ như trên. Xác suất cả hai trượt là', opts: ['0{,}06', '0{,}56', '0{,}5', '0{,}44'], ans: 0, sol: '0{,}2\\cdot 0{,}3.' },
  { q: 'Hai xạ thủ như trên. Xác suất có ít nhất một người trúng là', opts: ['0{,}94', '0{,}56', '0{,}06', '0{,}38'], ans: 0, sol: '1 - 0{,}06.' },
  { q: 'Hai xạ thủ như trên. Xác suất đúng một người trúng là', opts: ['0{,}38', '0{,}44', '0{,}56', '0{,}94'], ans: 0, sol: '0{,}8\\cdot 0{,}3 + 0{,}2\\cdot 0{,}7.' },
  { lv: 'VD', q: r`Một xạ thủ bắn 3 phát độc lập, mỗi phát trúng với xác suất 0,6. Xác suất trúng ít nhất một phát là`, opts: [r`0{,}936`, r`0{,}216`, r`0{,}784`, r`0{,}064`], ans: 0, sol: r`1 - 0{,}4^3 = 0{,}936.` },
  { lv: 'VDC', q: r`Mỗi phát bắn trúng mục tiêu với xác suất 0,8, các phát độc lập. Cần bắn ít nhất bao nhiêu phát để xác suất có ít nhất một phát trúng không nhỏ hơn 0,999?`, opts: ['5', '4', '3', '6'], ans: 0, sol: r`1 - 0{,}2^n \ge 0{,}999 \Leftrightarrow 0{,}2^n \le 0{,}001 \Leftrightarrow n \ge 4{,}29.` },
  { q: '\\(P(A) = 0{,}4\\), \\(P(B) = 0{,}5\\), \\(P(AB) = 0{,}2\\). Hai biến cố', opts: ['\\text{độc lập}', '\\text{xung khắc}', '\\text{đối nhau}', '\\text{không độc lập}'], ans: 0, sol: '0{,}4\\cdot 0{,}5 = 0{,}2.' },
  { q: 'Một máy có 3 bộ phận hoạt động độc lập, mỗi bộ phận tốt với xác suất 0,9. Xác suất cả ba cùng tốt là', opts: ['0{,}729', '0{,}9', '0{,}27', '0{,}999'], ans: 0, sol: '0{,}9^3.' },
  { q: '\\(A\\), \\(B\\) độc lập, \\(P(A) = 0{,}3\\), \\(P(B) = 0{,}6\\). \\(P(A\\cup B)\\) bằng', opts: ['0{,}72', '0{,}9', '0{,}18', '0{,}28'], ans: 0, sol: '0{,}3 + 0{,}6 - 0{,}18.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-30-best" />;
