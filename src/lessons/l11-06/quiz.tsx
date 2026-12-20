import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Dãy nào là cấp số cộng?', opts: ['2;\\ 5;\\ 8;\\ 11', '1;\\ 2;\\ 4;\\ 8', '1;\\ 4;\\ 9;\\ 16', '3;\\ 1;\\ 3;\\ 1'], ans: 0, sol: 'd = 3.' },
  { q: 'Cấp số cộng có \\(u_1 = 3,\\ d = 4\\). Số hạng \\(u_{10}\\) là', opts: ['39', '43', '40', '36'], ans: 0, sol: '3 + 9\\cdot 4 = 39.' },
  { q: 'Cấp số cộng có \\(u_1 = -2,\\ u_5 = 10\\). Công sai bằng', opts: ['3', '2', '4', '\\tfrac{12}{5}'], ans: 0, sol: '4d = 12.' },
  { q: 'Tổng 20 số hạng đầu của cấp số cộng \\(u_1 = 1,\\ d = 2\\) là', opts: ['400', '420', '380', '200'], ans: 0, sol: '\\tfrac{20(2 + 38)}{2} = 400.' },
  { q: 'Cho ba số \\(2;\\ x;\\ 14\\) lập thành cấp số cộng. Giá trị của \\(x\\) là', opts: ['8', '6', '7', '10'], ans: 0, sol: 'x = \\tfrac{2 + 14}{2}.' },
  { q: 'Dãy \\(u_n = 7 - 2n\\) là cấp số cộng có công sai', opts: ['-2', '2', '7', '5'], ans: 0, sol: 'u_{n+1} - u_n = -2.' },
  { q: 'Tổng \\(1 + 2 + \\cdots + 100\\) bằng', opts: ['5050', '5000', '10100', '4950'], ans: 0, sol: '\\tfrac{100\\cdot 101}{2}.' },
  { q: 'Số 50 là số hạng thứ mấy của cấp số cộng \\(2;\\ 5;\\ 8;\\ \\ldots\\)?', opts: ['17', '16', '18', '25'], ans: 0, sol: '2 + 3(n - 1) = 50 \\Rightarrow n = 17.' },
  { q: 'Cấp số cộng có \\(u_2 + u_8 = 20\\). Tổng \\(S_9\\) bằng', opts: ['90', '180', '100', '45'], ans: 0, sol: 'u_1 + u_9 = u_2 + u_8 = 20,\\ S_9 = \\tfrac{9\\cdot 20}{2}.' },
  { q: 'Cấp số cộng có \\(S_n = n^2 + 2n\\). Công sai là', opts: ['2', '1', '3', '4'], ans: 0, sol: 'u_1 = S_1 = 3,\\ u_2 = S_2 - S_1 = 5.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-06-best" />;
