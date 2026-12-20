import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Dãy nào là cấp số nhân?', opts: ['3;\\ 6;\\ 12;\\ 24', '3;\\ 6;\\ 9;\\ 12', '1;\\ 4;\\ 9;\\ 16', '2;\\ 4;\\ 8;\\ 14'], ans: 0, sol: 'q = 2.' },
  { q: 'Cấp số nhân có \\(u_1 = 2,\\ q = 3\\). Số hạng \\(u_5\\) là', opts: ['162', '54', '486', '30'], ans: 0, sol: '2\\cdot 3^4 = 162.' },
  { q: 'Cấp số nhân có \\(u_1 = 5,\\ u_4 = 40\\). Công bội bằng', opts: ['2', '3', '8', '\\tfrac{35}{3}'], ans: 0, sol: 'q^3 = 8.' },
  { q: 'Tổng 6 số hạng đầu của cấp số nhân \\(u_1 = 1,\\ q = 2\\) là', opts: ['63', '64', '32', '127'], ans: 0, sol: '\\tfrac{2^6 - 1}{2 - 1} = 63.' },
  { q: 'Ba số dương \\(4;\\ x;\\ 9\\) lập thành cấp số nhân. Giá trị \\(x\\) là', opts: ['6', '6{,}5', '5', '36'], ans: 0, sol: 'x^2 = 36.' },
  { q: 'Dãy \\(u_n = 5\\cdot 3^n\\) là cấp số nhân có công bội', opts: ['3', '5', '15', '\\tfrac53'], ans: 0, sol: '\\tfrac{u_{n+1}}{u_n} = 3.' },
  { q: 'Cấp số nhân \\(1;\\ -2;\\ 4;\\ -8;\\ \\ldots\\) có số hạng thứ 7 là', opts: ['64', '-64', '128', '-128'], ans: 0, sol: '(-2)^6 = 64.' },
  { q: 'Số 256 là số hạng thứ mấy của cấp số nhân \\(1;\\ 2;\\ 4;\\ \\ldots\\)?', opts: ['9', '8', '10', '128'], ans: 0, sol: '2^{n-1} = 2^8.' },
  { q: 'Gửi 100 triệu, lãi kép 6\\%/năm. Sau 2 năm có', opts: ['112{,}36\\ \\text{triệu}', '112\\ \\text{triệu}', '106\\ \\text{triệu}', '113{,}2\\ \\text{triệu}'], ans: 0, sol: '100\\cdot 1{,}06^2 = 112{,}36.' },
  { q: 'Cấp số nhân có \\(u_2 = 4,\\ u_4 = 16\\), các số hạng dương. Tổng \\(S_5\\) bằng', opts: ['62', '31', '64', '124'], ans: 0, sol: 'q = 2,\\ u_1 = 2,\\ S_5 = 2(2^5 - 1).' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-07-best" />;
