import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Hình chữ nhật chu vi 40 m có diện tích lớn nhất là', opts: ['100\\text{ m}^2', '80\\text{ m}^2', '96\\text{ m}^2', '400\\text{ m}^2'], ans: 0, sol: '\\text{Hình vuông cạnh } 10' },
  { q: '\\(s(t) = t^3 - 6t^2 + 15t\\). Vận tốc nhỏ nhất đạt tại', opts: ['t = 2', 't = 0', 't = 1', 't = 3'], ans: 0, sol: 'v = 3t^2 - 12t + 15,\\ v\' = 0 \\Rightarrow t = 2' },
  { q: 'Hộp không nắp từ tấm bìa vuông cạnh 6, thể tích lớn nhất khi cắt góc cạnh', opts: ['1', '2', '1{,}5', '0{,}5'], ans: 0, sol: 'x = \\tfrac66 = 1' },
  { q: 'Lợi nhuận \\(P(x) = -x^2 + 40x - 100\\) lớn nhất bằng', opts: ['300', '400', '200', '100'], ans: 0, sol: 'P(20) = 300' },
  { q: 'Tổng hai số dương bằng 10, tích lớn nhất là', opts: ['25', '24', '20', '50'], ans: 0, sol: '5 \\cdot 5' },
  { q: 'Lon trụ thể tích cố định tốn ít vật liệu nhất khi', opts: ['h = 2r', 'h = r', 'h = 3r', 'h = \\pi r'], ans: 0, sol: 'S\' = 0 \\Rightarrow h = 2r' },
  { q: 'Chi phí trung bình \\(\\bar C(x) = x + \\tfrac{100}{x}\\) nhỏ nhất khi \\(x\\) bằng', opts: ['10', '100', '20', '5'], ans: 0, sol: '1 - \\tfrac{100}{x^2} = 0' },
  { q: 'Số dân \\(N(t) = 100 + 10t - t^2\\) tăng nhanh nhất lúc', opts: ['t = 0', 't = 5', 't = 10', 't = 2'], ans: 0, sol: 'N\'(t) = 10 - 2t \\text{ giảm dần}' },
  { q: 'Hàm \\(T(x)\\) đạt nhỏ nhất tại điểm tới hạn khi \\(T\'\\) đổi dấu', opts: ['- \\to +', '+ \\to -', '\\text{không đổi}', '0 \\to 0'], ans: 0, sol: '\\text{Cực tiểu}' },
  { q: 'Rào 60 m sát tường (không rào cạnh tường), diện tích lớn nhất là', opts: ['450\\text{ m}^2', '225\\text{ m}^2', '900\\text{ m}^2', '400\\text{ m}^2'], ans: 0, sol: 'x = 15,\\ S = 15 \\cdot 30' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-5-best" />;
