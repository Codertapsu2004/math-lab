import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Biến cố "\\(A\\) hoặc \\(B\\) xảy ra" là', opts: ['A\\cup B', 'A\\cap B', '\\overline{A}', '\\overline{A}\\,\\overline{B}'], ans: 0, sol: '\\text{Biến cố hợp.}' },
  { q: 'Hai biến cố \\(A\\), \\(B\\) xung khắc khi', opts: ['A\\cap B = \\varnothing', 'A\\cup B = \\Omega', 'P(AB) = P(A)P(B)', 'A = B'], ans: 0, sol: '\\text{Định nghĩa.}' },
  { q: 'Gieo một xúc xắc. \\(A\\): mặt chẵn; \\(B\\): mặt lớn hơn 4. \\(AB\\) là', opts: ['\\{6\\}', '\\{5; 6\\}', '\\{2; 4; 5; 6\\}', '\\{4; 6\\}'], ans: 0, sol: '\\{2; 4; 6\\}\\cap\\{5; 6\\}.' },
  { q: 'Gieo một xúc xắc. \\(A\\): mặt chẵn; \\(B\\): mặt lớn hơn 4. \\(P(A\\cup B)\\) bằng', opts: ['\\tfrac23', '\\tfrac12', '\\tfrac56', '\\tfrac13'], ans: 0, sol: 'A\\cup B = \\{2; 4; 5; 6\\}.' },
  { q: 'Hai người bắn, \\(A\\), \\(B\\) là người thứ nhất, thứ hai bắn trúng. "Cả hai bắn trượt" là', opts: ['\\overline{A}\\,\\overline{B}', '\\overline{AB}', 'A\\cup B', 'A\\overline{B}'], ans: 0, sol: '\\text{Cả hai không trúng.}' },
  { q: 'Hai người bắn như trên. "Đúng một người bắn trúng" là', opts: ['A\\overline{B}\\cup\\overline{A}B', 'A\\cup B', 'AB', '\\overline{A}\\,\\overline{B}'], ans: 0, sol: '\\text{Hoặc chỉ người 1, hoặc chỉ người 2.}' },
  { q: '\\(A\\), \\(B\\) độc lập, \\(P(A) = 0{,}4\\), \\(P(B) = 0{,}5\\). \\(P(AB)\\) bằng', opts: ['0{,}2', '0{,}9', '0{,}1', '0{,}45'], ans: 0, sol: '0{,}4\\cdot 0{,}5.' },
  { q: 'Rút lần lượt hai bi có hoàn lại từ hộp 3 đỏ, 2 xanh. "Bi 1 đỏ" và "bi 2 đỏ" là hai biến cố', opts: ['\\text{độc lập}', '\\text{xung khắc}', '\\text{đối nhau}', '\\text{không độc lập}'], ans: 0, sol: '\\text{Hộp trở về như cũ.}' },
  { q: 'Nếu \\(A\\), \\(B\\) độc lập thì cặp nào sau đây cũng độc lập?', opts: ['\\overline{A}\\ \\text{và}\\ B', 'A\\ \\text{và}\\ \\overline{A}', 'A\\ \\text{và}\\ A\\cup B', 'B\\ \\text{và}\\ \\overline{B}'], ans: 0, sol: '\\text{Tính chất.}' },
  { q: 'Rút một thẻ trong 20 thẻ số 1 đến 20. \\(A\\): chia hết cho 2; \\(B\\): chia hết cho 5. \\(P(AB)\\) bằng', opts: ['\\tfrac1{10}', '\\tfrac15', '\\tfrac7{10}', '\\tfrac12'], ans: 0, sol: '\\{10; 20\\}.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-28-best" />;
