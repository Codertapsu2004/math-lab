import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Chọn ngẫu nhiên một số nguyên từ 1 đến 100. Xác suất để số đó chia hết cho 3 hoặc cho 5 là`, opts: [r`0{,}47`, r`0{,}53`, r`0{,}33`, r`0{,}06`], ans: 0, sol: r`33 + 20 - 6 = 47 \text{ số.}` },
  { lv: 'VD', q: r`Lớp có 35 bạn, 20 bạn chơi bơi, 15 bạn chơi cầu lông, 7 bạn chơi cả hai. Chọn ngẫu nhiên một bạn. Xác suất bạn đó không chơi môn nào là`, opts: [r`\tfrac15`, r`\tfrac27`, r`\tfrac45`, r`\tfrac17`], ans: 0, sol: r`\text{Chơi ít nhất một môn: } 20 + 15 - 7 = 28; \ \tfrac{7}{35}.` },
  { q: '\\(P(A) = 0{,}6\\), \\(P(B) = 0{,}5\\), \\(P(AB) = 0{,}3\\). \\(P(A\\cup B)\\) bằng', opts: ['0{,}8', '1{,}1', '0{,}3', '0{,}9'], ans: 0, sol: '0{,}6 + 0{,}5 - 0{,}3.' },
  { lv: 'VDC', q: r`Rút ngẫu nhiên 2 lá từ bộ bài 52 lá. Xác suất để hai lá cùng chất hoặc cùng số là`, opts: [r`\tfrac{5}{17}`, r`\tfrac{4}{17}`, r`\tfrac{1}{17}`, r`\tfrac{6}{17}`], ans: 0, sol: r`\text{Hai biến cố xung khắc. Cùng chất: } 4C_{13}^2 = 312; \text{ cùng số: } 13C_4^2 = 78. \ \tfrac{390}{1326} = \tfrac{5}{17}.` },
  { q: 'Hộp 4 bi đỏ, 3 bi xanh, lấy 2 bi. Xác suất hai bi cùng màu là', opts: ['\\tfrac37', '\\tfrac27', '\\tfrac47', '\\tfrac17'], ans: 0, sol: '\\tfrac{6 + 3}{21}.' },
  { q: 'Chọn một số từ 1 đến 30. Xác suất số đó chia hết cho 2 hoặc 3 là', opts: ['\\tfrac23', '\\tfrac56', '\\tfrac12', '\\tfrac13'], ans: 0, sol: '\\tfrac{15 + 10 - 5}{30}.' },
  { q: 'Lớp 40 bạn, 25 thích Toán, 20 thích Văn, 10 thích cả hai. Xác suất chọn được bạn thích ít nhất một môn là', opts: ['\\tfrac78', '\\tfrac98', '\\tfrac14', '\\tfrac58'], ans: 0, sol: '\\tfrac{35}{40}.' },
  { q: '\\(P(A) = 0{,}5\\), \\(P(B) = 0{,}4\\), \\(P(A\\cup B) = 0{,}7\\). \\(P(AB)\\) bằng', opts: ['0{,}2', '0{,}9', '0{,}1', '0{,}3'], ans: 0, sol: '0{,}5 + 0{,}4 - 0{,}7.' },
  { q: 'Gieo hai xúc xắc. Xác suất tổng bằng 7 hoặc bằng 11 là', opts: ['\\tfrac29', '\\tfrac16', '\\tfrac1{18}', '\\tfrac14'], ans: 0, sol: '\\tfrac{6 + 2}{36}.' },
  { q: 'Gieo một xúc xắc. Xác suất được mặt lẻ hoặc mặt lớn hơn 4 là', opts: ['\\tfrac23', '\\tfrac56', '\\tfrac12', '\\tfrac13'], ans: 0, sol: '\\{1; 3; 5; 6\\}.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-29-best" />;
