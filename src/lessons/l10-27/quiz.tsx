import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Hộp có 4 bi đỏ, 5 bi xanh, 6 bi vàng. Lấy ngẫu nhiên 3 bi. Xác suất để 3 bi cùng màu là`, opts: [r`\tfrac{34}{455}`, r`\tfrac{12}{91}`, r`\tfrac13`, r`\tfrac{4}{455}`], ans: 0, sol: r`C_4^3 + C_5^3 + C_6^3 = 4 + 10 + 20 = 34 \text{ trên } C_{15}^3 = 455.` },
  { q: 'Hộp có 3 bi đỏ, 5 bi xanh. Lấy 2 bi, xác suất được 1 đỏ 1 xanh là', opts: ['\\tfrac{15}{28}', '\\tfrac{3}{8}', '\\tfrac{15}{56}', '\\tfrac12'], ans: 0, sol: '\\tfrac{3\\cdot 5}{C_8^2} = \\tfrac{15}{28}.' },
  { q: 'Hộp có 3 bi đỏ, 5 bi xanh. Lấy 3 bi, xác suất có ít nhất 1 bi đỏ là', opts: ['\\tfrac{23}{28}', '\\tfrac{5}{28}', '\\tfrac{3}{8}', '\\tfrac{1}{56}'], ans: 0, sol: '1 - \\tfrac{C_5^3}{C_8^3} = 1 - \\tfrac{10}{56}.' },
  { lv: 'VD', q: r`Đề thi có 10 câu hỏi, An học kĩ 6 câu. Bốc ngẫu nhiên 2 câu. Xác suất An trả lời được ít nhất một câu là`, opts: [r`\tfrac{13}{15}`, r`\tfrac{2}{15}`, r`\tfrac13`, r`\tfrac23`], ans: 0, sol: r`1 - \tfrac{C_4^2}{C_{10}^2} = 1 - \tfrac{6}{45} = \tfrac{13}{15}.` },
  { q: 'Xếp 5 bạn vào hàng 5 ghế. Xác suất An và Bình ngồi cạnh nhau là', opts: ['\\tfrac25', '\\tfrac15', '\\tfrac{1}{10}', '\\tfrac12'], ans: 0, sol: '\\tfrac{2\\cdot 4!}{5!}.' },
  { q: 'Gieo hai xúc xắc. Xác suất có ít nhất một mặt 6 là', opts: ['\\tfrac{11}{36}', '\\tfrac13', '\\tfrac{1}{36}', '\\tfrac{25}{36}'], ans: 0, sol: '1 - \\tfrac{25}{36}.' },
  { q: 'Lớp 10 nam, 5 nữ. Chọn 2 bạn, xác suất cả 2 là nữ là', opts: ['\\tfrac{2}{21}', '\\tfrac13', '\\tfrac19', '\\tfrac{1}{21}'], ans: 0, sol: '\\tfrac{C_5^2}{C_{15}^2} = \\tfrac{10}{105}.' },
  { lv: 'VDC', q: r`Chọn ngẫu nhiên 3 đỉnh của một đa giác đều 12 cạnh. Xác suất để 3 đỉnh đó tạo thành một tam giác vuông là`, opts: [r`\tfrac{3}{11}`, r`\tfrac{1}{11}`, r`\tfrac{6}{11}`, r`\tfrac{3}{22}`], ans: 0, sol: r`\text{Tam giác nội tiếp vuông khi có một cạnh là đường kính: 6 đường kính, mỗi đường kính 10 đỉnh còn lại: 60 tam giác trên } C_{12}^3 = 220.` },
  { q: 'Đánh ngẫu nhiên 3 câu trắc nghiệm, mỗi câu 4 phương án. Xác suất đúng cả 3 câu là', opts: ['\\tfrac{1}{64}', '\\tfrac{3}{4}', '\\tfrac{1}{12}', '\\tfrac{27}{64}'], ans: 0, sol: '\\left(\\tfrac14\\right)^3.' },
  { q: 'Đánh ngẫu nhiên 3 câu trắc nghiệm, mỗi câu 4 phương án. Xác suất sai cả 3 câu là', opts: ['\\tfrac{27}{64}', '\\tfrac{1}{64}', '\\tfrac34', '\\tfrac{37}{64}'], ans: 0, sol: '\\left(\\tfrac34\\right)^3.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-27-best" />;
