import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Tìm \(m\) để điểm \(M(m;\,1 - m)\) thuộc miền nghiệm của bất phương trình \(2x - 3y + 1 > 0\).`, opts: [r`m > \tfrac25`, r`m < \tfrac25`, r`m > -\tfrac25`, r`m \ge \tfrac25`], ans: 0, sol: r`2m - 3(1 - m) + 1 = 5m - 2 > 0 \Leftrightarrow m > \tfrac25.` },
  { q: 'Cặp số nào là một nghiệm của bất phương trình \\(x - 2y + 3 > 0\\)?', opts: ['(0;\\,2)', '(1;\\,3)', '(-1;\\,1)', '(2;\\,1)'], ans: 3, sol: '2 - 2 + 3 = 3 > 0.\\ \\text{Các cặp khác cho } -1,\\ -2,\\ 0.' },
  { lv: 'VD', q: r`Bạn An có 60 nghìn đồng, mua \(x\) chiếc bút giá 5 nghìn đồng và \(y\) quyển vở giá 8 nghìn đồng. Phương án nào vượt quá số tiền của An?`, opts: [r`6 \text{ bút, } 4 \text{ vở}`, r`4 \text{ bút, } 5 \text{ vở}`, r`12 \text{ bút, } 0 \text{ vở}`, r`2 \text{ bút, } 6 \text{ vở}`], ans: 0, sol: r`\text{Điều kiện } 5x + 8y \le 60.\ (6;4): 30 + 32 = 62 > 60;\ \text{các phương án khác cho } 60;\ 60;\ 58.` },
  { q: 'Miền nghiệm của bất phương trình \\(x + y \\le 2\\) là nửa mặt phẳng', opts: ['\\text{chứa } O \\text{, kể cả bờ } x + y = 2', '\\text{không chứa } O \\text{, kể cả bờ}', '\\text{chứa } O \\text{, không kể bờ}', '\\text{không chứa } O \\text{, không kể bờ}'], ans: 0, sol: '0 + 0 \\le 2 \\text{ đúng nên chứa } O;\\ \\text{dấu } \\le \\text{ nên lấy cả bờ.}' },
  { q: 'Miền nghiệm của bất phương trình \\(3x - y > 0\\) không chứa điểm nào?', opts: ['(1;\\,1)', '(2;\\,7)', '(1;\\,-1)', '(3;\\,2)'], ans: 1, sol: '3\\cdot 2 - 7 = -1 \\not> 0.\\ \\text{Ba điểm còn lại cho } 2,\\ 4,\\ 7 \\text{ đều dương.}' },
  { q: 'Bờ của miền nghiệm của bất phương trình \\(2x - y < 4\\) là đường thẳng', opts: ['2x - y = 4', 'x - 2y = 4', '2x + y = 4', 'y = 2x'], ans: 0, sol: '\\text{Bờ là đường thẳng } 2x - y = 4 \\text{ (vẽ nét đứt vì dấu ngặt).}' },
  { lv: 'VDC', q: r`Có bao nhiêu cặp số tự nhiên \((x;\,y)\) thỏa mãn bất phương trình \(2x + 3y \le 12\)?`, opts: ['19', '18', '20', '16'], ans: 0, sol: r`y = 0: x \le 6\ (7);\ y = 1: x \le 4\ (5);\ y = 2: x \le 3\ (4);\ y = 3: x \le 1\ (2);\ y = 4: x = 0\ (1).\ \text{Tổng } 19.` },
  { q: 'Giá trị nào của \\(m\\) để điểm \\(M(1;\\,m)\\) thuộc miền nghiệm của \\(x + 2y \\le 5\\)?', opts: ['m = 3', 'm = 2', 'm = 2{,}5', 'm = 4'], ans: 1, sol: '1 + 2m \\le 5 \\Leftrightarrow m \\le 2.\\ \\text{Chỉ } m = 2 \\text{ thỏa mãn.}' },
  { q: 'Một hộp có \\(x\\) bi đỏ nặng 5 g và \\(y\\) bi xanh nặng 8 g, tổng không quá 100 g. Bất phương trình mô tả là', opts: ['5x + 8y \\le 100', '5x + 8y < 100', '8x + 5y \\le 100', '5x + 8y \\ge 100'], ans: 0, sol: '\\text{Khối lượng } 5x + 8y \\text{, "không quá" nghĩa là } \\le.' },
  { q: 'Phần không bị tô (kể cả bờ) là miền nghiệm. Bờ đi qua \\((2;\\,0)\\) và \\((0;\\,3)\\), phần bị tô chứa gốc \\(O\\). Bất phương trình là', opts: ['3x + 2y \\ge 6', '3x + 2y \\le 6', '2x + 3y \\ge 6', '3x + 2y > 6'], ans: 0, sol: '\\text{Bờ } \\tfrac{x}{2} + \\tfrac{y}{3} = 1 \\Leftrightarrow 3x + 2y = 6;\\ O \\text{ bị loại nên chọn } \\ge.' },
];

export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-03-best" />;
