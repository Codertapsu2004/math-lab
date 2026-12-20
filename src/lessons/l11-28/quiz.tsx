import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Hai xạ thủ bắn độc lập, xác suất trúng lần lượt là 0,7 và 0,8. Xác suất để có ít nhất một người bắn trượt là`, opts: [r`0{,}44`, r`0{,}06`, r`0{,}56`, r`0{,}94`], ans: 0, sol: r`1 - 0{,}7 \cdot 0{,}8 = 0{,}44.` },
  { lv: 'VD', q: r`Gieo một xúc xắc hai lần. \(A\): "lần đầu ra mặt chẵn", \(B\): "tổng hai lần bằng 7". Xác suất \(P(AB)\) là`, opts: [r`\tfrac{1}{12}`, r`\tfrac16`, r`\tfrac12`, r`\tfrac{1}{36}`], ans: 0, sol: r`AB = \{(2;5), (4;3), (6;1)\}: \tfrac{3}{36} = \tfrac{1}{12} = P(A)P(B), \text{ nên } A, B \text{ độc lập.}` },
  { lv: 'VDC', q: r`Một tòa nhà có 3 thiết bị báo cháy hoạt động độc lập, mỗi thiết bị báo đúng với xác suất 0,9. Xác suất có ít nhất hai thiết bị báo đúng khi có cháy là`, opts: [r`0{,}972`, r`0{,}729`, r`0{,}999`, r`0{,}243`], ans: 0, sol: r`\text{Đúng hai: } 3 \cdot 0{,}9^2 \cdot 0{,}1 = 0{,}243; \text{ cả ba: } 0{,}729.` },
  { q: 'Gieo một xúc xắc. \\(A\\): mặt chẵn; \\(B\\): mặt lớn hơn 4. \\(P(A\\cup B)\\) bằng', opts: ['\\tfrac23', '\\tfrac12', '\\tfrac56', '\\tfrac13'], ans: 0, sol: 'A\\cup B = \\{2; 4; 5; 6\\}.' },
  { q: 'Hai người bắn, \\(A\\), \\(B\\) là người thứ nhất, thứ hai bắn trúng. "Cả hai bắn trượt" là', opts: ['\\overline{A}\\,\\overline{B}', '\\overline{AB}', 'A\\cup B', 'A\\overline{B}'], ans: 0, sol: '\\text{Cả hai không trúng.}' },
  { q: 'Hai người bắn như trên. "Đúng một người bắn trúng" là', opts: ['A\\overline{B}\\cup\\overline{A}B', 'A\\cup B', 'AB', '\\overline{A}\\,\\overline{B}'], ans: 0, sol: '\\text{Hoặc chỉ người 1, hoặc chỉ người 2.}' },
  { q: '\\(A\\), \\(B\\) độc lập, \\(P(A) = 0{,}4\\), \\(P(B) = 0{,}5\\). \\(P(AB)\\) bằng', opts: ['0{,}2', '0{,}9', '0{,}1', '0{,}45'], ans: 0, sol: '0{,}4\\cdot 0{,}5.' },
  { q: 'Rút lần lượt hai bi có hoàn lại từ hộp 3 đỏ, 2 xanh. "Bi 1 đỏ" và "bi 2 đỏ" là hai biến cố', opts: ['\\text{độc lập}', '\\text{xung khắc}', '\\text{đối nhau}', '\\text{không độc lập}'], ans: 0, sol: '\\text{Hộp trở về như cũ.}' },
  { q: 'Nếu \\(A\\), \\(B\\) độc lập thì cặp nào sau đây cũng độc lập?', opts: ['\\overline{A}\\ \\text{và}\\ B', 'A\\ \\text{và}\\ \\overline{A}', 'A\\ \\text{và}\\ A\\cup B', 'B\\ \\text{và}\\ \\overline{B}'], ans: 0, sol: '\\text{Tính chất.}' },
  { q: 'Rút một thẻ trong 20 thẻ số 1 đến 20. \\(A\\): chia hết cho 2; \\(B\\): chia hết cho 5. \\(P(AB)\\) bằng', opts: ['\\tfrac1{10}', '\\tfrac15', '\\tfrac7{10}', '\\tfrac12'], ans: 0, sol: '\\{10; 20\\}.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-28-best" />;
