import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
const RAW: Q[] = [
  { q: 'Tung một đồng xu 2 lần. Số phần tử của không gian mẫu là', opts: ['4', '2', '3', '8'], ans: 0, sol: '\\{SS, SN, NS, NN\\}.' },
  { q: 'Gieo một xúc xắc. Xác suất ra mặt chẵn là', opts: ['\\tfrac12', '\\tfrac13', '\\tfrac16', '\\tfrac23'], ans: 0, sol: '\\tfrac36.' },
  { q: 'Gieo hai xúc xắc. Xác suất tổng bằng 7 là', opts: ['\\tfrac16', '\\tfrac{7}{36}', '\\tfrac{1}{12}', '\\tfrac{1}{11}'], ans: 0, sol: '\\tfrac{6}{36}.' },
  { q: 'Gieo hai xúc xắc. Xác suất hai mặt giống nhau là', opts: ['\\tfrac16', '\\tfrac{1}{36}', '\\tfrac{1}{12}', '\\tfrac13'], ans: 0, sol: '\\tfrac{6}{36}.' },
  { q: 'Tung đồng xu 3 lần. Xác suất có đúng 2 lần sấp là', opts: ['\\tfrac38', '\\tfrac14', '\\tfrac23', '\\tfrac12'], ans: 0, sol: '\\tfrac{C_3^2}{8}.' },
  { q: 'Hộp có 4 bi đỏ, 6 bi xanh. Lấy 1 bi, xác suất bi đỏ là', opts: ['\\tfrac25', '\\tfrac23', '\\tfrac14', '\\tfrac35'], ans: 0, sol: '\\tfrac{4}{10}.' },
  { q: 'Hộp có 4 bi đỏ, 6 bi xanh. Lấy 2 bi, xác suất cả hai xanh là', opts: ['\\tfrac13', '\\tfrac{9}{25}', '\\tfrac35', '\\tfrac{2}{15}'], ans: 0, sol: '\\tfrac{C_6^2}{C_{10}^2} = \\tfrac{15}{45}.' },
  { q: 'Biết \\(P(A) = 0{,}3\\). Khi đó \\(P(\\overline A)\\) bằng', opts: ['0{,}7', '0{,}3', '1{,}3', '0'], ans: 0, sol: '1 - 0{,}3.' },
  { q: 'Tung đồng xu 4 lần. Xác suất có ít nhất một lần ngửa là', opts: ['\\tfrac{15}{16}', '\\tfrac{1}{16}', '\\tfrac14', '\\tfrac12'], ans: 0, sol: '1 - \\tfrac{1}{16}.' },
  { q: 'Chọn ngẫu nhiên một số từ 1 đến 20. Xác suất số đó chia hết cho 4 là', opts: ['\\tfrac14', '\\tfrac15', '\\tfrac{1}{20}', '\\tfrac12'], ans: 0, sol: '\\tfrac{5}{20}.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-26-best" />;
