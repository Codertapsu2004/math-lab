import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
const RAW: Q[] = [
  { q: 'Có 5 quả cam và 4 quả táo khác nhau. Chọn một quả, số cách là', opts: ['9', '20', '5', '4'], ans: 0, sol: '5 + 4 = 9.' },
  { q: 'Có 5 quả cam và 4 quả táo khác nhau. Chọn một quả cam và một quả táo, số cách là', opts: ['20', '9', '10', '45'], ans: 0, sol: '5 \\cdot 4 = 20.' },
  { q: 'Số các số có hai chữ số (từ 10 đến 99) là', opts: ['90', '100', '89', '81'], ans: 0, sol: '9 \\cdot 10 = 90.' },
  { q: 'Từ 1, 2, 3, 4, 5 lập được bao nhiêu số có ba chữ số khác nhau?', opts: ['60', '125', '10', '15'], ans: 0, sol: '5 \\cdot 4 \\cdot 3 = 60.' },
  { q: 'Từ 1, 2, 3, 4, 5 lập được bao nhiêu số có ba chữ số (được lặp)?', opts: ['125', '60', '15', '243'], ans: 0, sol: '5^3 = 125.' },
  { q: 'Một mã PIN gồm 4 chữ số (0 đến 9). Số mã có thể là', opts: ['10^4', '4^{10}', '40', '10 \\cdot 9 \\cdot 8 \\cdot 7'], ans: 0, sol: '10 \\cdot 10 \\cdot 10 \\cdot 10.' },
  { q: 'Từ 1, 2, ..., 9 lập được bao nhiêu số lẻ có hai chữ số (được lặp)?', opts: ['45', '81', '40', '36'], ans: 0, sol: '9 \\cdot 5 = 45.' },
  { q: 'Số ước nguyên dương của \\(72 = 2^3 \\cdot 3^2\\) là', opts: ['12', '6', '5', '72'], ans: 0, sol: '4 \\cdot 3 = 12.' },
  { q: 'Từ A đến B có 3 đường, B đến C có 4 đường. Số cách đi A đến C rồi quay về A qua B, không đi lại đường cũ, là', opts: ['72', '144', '12', '36'], ans: 0, sol: '3 \\cdot 4 \\cdot 3 \\cdot 2 = 72.' },
  { q: 'Lớp có 20 nam, 18 nữ. Chọn một nam và một nữ đi dự trại, số cách là', opts: ['360', '38', '380', '342'], ans: 0, sol: '20 \\cdot 18 = 360.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-23-best" />;
