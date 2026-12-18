import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
const RAW: Q[] = [
  { q: 'Lấy đồng thời 2 bi từ hộp 7 bi. Số phần tử của không gian mẫu là', opts: ['21', '42', '49', '14'], ans: 0, sol: 'C_7^2.' },
  { q: 'Hộp có 3 bi đỏ, 5 bi xanh. Lấy 2 bi, xác suất được 1 đỏ 1 xanh là', opts: ['\\tfrac{15}{28}', '\\tfrac{3}{8}', '\\tfrac{15}{56}', '\\tfrac12'], ans: 0, sol: '\\tfrac{3\\cdot 5}{C_8^2} = \\tfrac{15}{28}.' },
  { q: 'Hộp có 3 bi đỏ, 5 bi xanh. Lấy 3 bi, xác suất có ít nhất 1 bi đỏ là', opts: ['\\tfrac{23}{28}', '\\tfrac{5}{28}', '\\tfrac{3}{8}', '\\tfrac{1}{56}'], ans: 0, sol: '1 - \\tfrac{C_5^3}{C_8^3} = 1 - \\tfrac{10}{56}.' },
  { q: 'Xếp 4 bạn vào hàng 4 ghế. Xác suất bạn An ngồi đầu hàng (bên trái) là', opts: ['\\tfrac14', '\\tfrac12', '\\tfrac{1}{24}', '\\tfrac16'], ans: 0, sol: '\\tfrac{3!}{4!}.' },
  { q: 'Xếp 5 bạn vào hàng 5 ghế. Xác suất An và Bình ngồi cạnh nhau là', opts: ['\\tfrac25', '\\tfrac15', '\\tfrac{1}{10}', '\\tfrac12'], ans: 0, sol: '\\tfrac{2\\cdot 4!}{5!}.' },
  { q: 'Gieo hai xúc xắc. Xác suất có ít nhất một mặt 6 là', opts: ['\\tfrac{11}{36}', '\\tfrac13', '\\tfrac{1}{36}', '\\tfrac{25}{36}'], ans: 0, sol: '1 - \\tfrac{25}{36}.' },
  { q: 'Lớp 10 nam, 5 nữ. Chọn 2 bạn, xác suất cả 2 là nữ là', opts: ['\\tfrac{2}{21}', '\\tfrac13', '\\tfrac19', '\\tfrac{1}{21}'], ans: 0, sol: '\\tfrac{C_5^2}{C_{15}^2} = \\tfrac{10}{105}.' },
  { q: 'Rút 1 lá từ bộ bài 52 lá. Xác suất được lá cơ là', opts: ['\\tfrac14', '\\tfrac{1}{13}', '\\tfrac{1}{52}', '\\tfrac12'], ans: 0, sol: '\\tfrac{13}{52}.' },
  { q: 'Đánh ngẫu nhiên 3 câu trắc nghiệm, mỗi câu 4 phương án. Xác suất đúng cả 3 câu là', opts: ['\\tfrac{1}{64}', '\\tfrac{3}{4}', '\\tfrac{1}{12}', '\\tfrac{27}{64}'], ans: 0, sol: '\\left(\\tfrac14\\right)^3.' },
  { q: 'Đánh ngẫu nhiên 3 câu trắc nghiệm, mỗi câu 4 phương án. Xác suất sai cả 3 câu là', opts: ['\\tfrac{27}{64}', '\\tfrac{1}{64}', '\\tfrac34', '\\tfrac{37}{64}'], ans: 0, sol: '\\left(\\tfrac34\\right)^3.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-27-best" />;
