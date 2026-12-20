import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Gieo hai con xúc xắc cân đối. Xác suất để tổng số chấm chia hết cho 4 là`, opts: [r`\tfrac14`, r`\tfrac16`, r`\tfrac13`, r`\tfrac{5}{36}`], ans: 0, sol: r`\text{Tổng 4: 3 kết quả, tổng 8: 5, tổng 12: 1; } \tfrac{9}{36}.` },
  { lv: 'VD', q: r`Chọn ngẫu nhiên hai số khác nhau từ các số 1, 2, …, 10. Xác suất để tổng hai số là số lẻ là`, opts: [r`\tfrac59`, r`\tfrac49`, r`\tfrac12`, r`\tfrac29`], ans: 0, sol: r`\text{Một lẻ một chẵn: } 5 \cdot 5 = 25 \text{ trên } C_{10}^2 = 45.` },
  { q: 'Gieo hai xúc xắc. Xác suất tổng bằng 7 là', opts: ['\\tfrac16', '\\tfrac{7}{36}', '\\tfrac{1}{12}', '\\tfrac{1}{11}'], ans: 0, sol: '\\tfrac{6}{36}.' },
  { q: 'Gieo hai xúc xắc. Xác suất hai mặt giống nhau là', opts: ['\\tfrac16', '\\tfrac{1}{36}', '\\tfrac{1}{12}', '\\tfrac13'], ans: 0, sol: '\\tfrac{6}{36}.' },
  { q: 'Tung đồng xu 3 lần. Xác suất có đúng 2 lần sấp là', opts: ['\\tfrac38', '\\tfrac14', '\\tfrac23', '\\tfrac12'], ans: 0, sol: '\\tfrac{C_3^2}{8}.' },
  { q: 'Hộp có 4 bi đỏ, 6 bi xanh. Lấy 1 bi, xác suất bi đỏ là', opts: ['\\tfrac25', '\\tfrac23', '\\tfrac14', '\\tfrac35'], ans: 0, sol: '\\tfrac{4}{10}.' },
  { q: 'Hộp có 4 bi đỏ, 6 bi xanh. Lấy 2 bi, xác suất cả hai xanh là', opts: ['\\tfrac13', '\\tfrac{9}{25}', '\\tfrac35', '\\tfrac{2}{15}'], ans: 0, sol: '\\tfrac{C_6^2}{C_{10}^2} = \\tfrac{15}{45}.' },
  { lv: 'VDC', q: r`Xếp ngẫu nhiên 3 bạn nam và 3 bạn nữ thành một hàng ngang. Xác suất để không có hai bạn nữ nào đứng cạnh nhau là`, opts: [r`\tfrac15`, r`\tfrac{1}{10}`, r`\tfrac{1}{20}`, r`\tfrac25`], ans: 0, sol: r`\text{Xếp 3 nam: } 3!; \text{ đặt 3 nữ vào 4 chỗ trống: } A_4^3 = 24. \ \tfrac{6 \cdot 24}{720} = \tfrac15.` },
  { q: 'Tung đồng xu 4 lần. Xác suất có ít nhất một lần ngửa là', opts: ['\\tfrac{15}{16}', '\\tfrac{1}{16}', '\\tfrac14', '\\tfrac12'], ans: 0, sol: '1 - \\tfrac{1}{16}.' },
  { q: 'Chọn ngẫu nhiên một số từ 1 đến 20. Xác suất số đó chia hết cho 4 là', opts: ['\\tfrac14', '\\tfrac15', '\\tfrac{1}{20}', '\\tfrac12'], ans: 0, sol: '\\tfrac{5}{20}.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-26-best" />;
