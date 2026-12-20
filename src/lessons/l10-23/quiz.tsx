import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Từ các chữ số 0, 1, 2, 3, 4, 5 lập được bao nhiêu số tự nhiên có ba chữ số đôi một khác nhau?`, opts: ['100', '120', '180', '60'], ans: 0, sol: r`\text{Chữ số đầu: 5 cách (khác 0); hai chữ số sau: } 5 \cdot 4. \ 5 \cdot 5 \cdot 4 = 100.` },
  { q: 'Có 5 quả cam và 4 quả táo khác nhau. Chọn một quả cam và một quả táo, số cách là', opts: ['20', '9', '10', '45'], ans: 0, sol: '5 \\cdot 4 = 20.' },
  { lv: 'VD', q: r`Số \(360 = 2^3 \cdot 3^2 \cdot 5\) có bao nhiêu ước nguyên dương?`, opts: ['24', '12', '36', '18'], ans: 0, sol: r`\text{Mỗi ước } 2^a 3^b 5^c: \ 4 \cdot 3 \cdot 2 = 24.` },
  { q: 'Từ 1, 2, 3, 4, 5 lập được bao nhiêu số có ba chữ số khác nhau?', opts: ['60', '125', '10', '15'], ans: 0, sol: '5 \\cdot 4 \\cdot 3 = 60.' },
  { q: 'Từ 1, 2, 3, 4, 5 lập được bao nhiêu số có ba chữ số (được lặp)?', opts: ['125', '60', '15', '243'], ans: 0, sol: '5^3 = 125.' },
  { q: 'Một mã PIN gồm 4 chữ số (0 đến 9). Số mã có thể là', opts: ['10^4', '4^{10}', '40', '10 \\cdot 9 \\cdot 8 \\cdot 7'], ans: 0, sol: '10 \\cdot 10 \\cdot 10 \\cdot 10.' },
  { q: 'Từ 1, 2, ..., 9 lập được bao nhiêu số lẻ có hai chữ số (được lặp)?', opts: ['45', '81', '40', '36'], ans: 0, sol: '9 \\cdot 5 = 45.' },
  { q: 'Số ước nguyên dương của \\(72 = 2^3 \\cdot 3^2\\) là', opts: ['12', '6', '5', '72'], ans: 0, sol: '4 \\cdot 3 = 12.' },
  { q: 'Từ A đến B có 3 đường, B đến C có 4 đường. Số cách đi A đến C rồi quay về A qua B, không đi lại đường cũ, là', opts: ['72', '144', '12', '36'], ans: 0, sol: '3 \\cdot 4 \\cdot 3 \\cdot 2 = 72.' },
  { lv: 'VDC', q: r`Từ các chữ số 0, 1, …, 9 lập được bao nhiêu số tự nhiên có bốn chữ số đôi một khác nhau và chia hết cho 5?`, opts: ['952', '1008', '504', '896'], ans: 0, sol: r`\text{Tận cùng 0: } 9 \cdot 8 \cdot 7 = 504. \text{ Tận cùng 5: chữ số đầu 8 cách, hai chữ số giữa } 8 \cdot 7: 448. \text{ Tổng } 952.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-23-best" />;
