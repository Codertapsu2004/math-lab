import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cấp số nhân có các số hạng dương, \(u_1 + u_3 = 10\) và \(u_2 + u_4 = 30\). Tổng 5 số hạng đầu bằng`, opts: ['121', '364', '81', '40'], ans: 0, sol: r`q = \tfrac{30}{10} = 3,\ u_1(1 + 9) = 10 \Rightarrow u_1 = 1. \ S_5 = \tfrac{3^5 - 1}{2} = 121.` },
  { lv: 'VD', q: r`Ba số \(x,\ x + 2,\ x + 6\) theo thứ tự lập thành một cấp số nhân. Giá trị của \(x\) là`, opts: ['2', '4', '1', '3'], ans: 0, sol: r`(x + 2)^2 = x(x + 6) \Leftrightarrow 4x + 4 = 6x \Leftrightarrow x = 2.` },
  { q: 'Cấp số nhân có \\(u_1 = 5,\\ u_4 = 40\\). Công bội bằng', opts: ['2', '3', '8', '\\tfrac{35}{3}'], ans: 0, sol: 'q^3 = 8.' },
  { q: 'Tổng 6 số hạng đầu của cấp số nhân \\(u_1 = 1,\\ q = 2\\) là', opts: ['63', '64', '32', '127'], ans: 0, sol: '\\tfrac{2^6 - 1}{2 - 1} = 63.' },
  { q: 'Ba số dương \\(4;\\ x;\\ 9\\) lập thành cấp số nhân. Giá trị \\(x\\) là', opts: ['6', '6{,}5', '5', '36'], ans: 0, sol: 'x^2 = 36.' },
  { lv: 'VDC', q: r`Ba số lập thành cấp số cộng có công sai dương và tổng bằng 15. Nếu cộng thêm lần lượt 1, 4, 19 vào ba số đó thì được một cấp số nhân. Số thứ ba của cấp số cộng là`, opts: ['8', '11', '5', '-16'], ans: 0, sol: r`\text{Ba số } 5 - d, 5, 5 + d. \ (6 - d)(24 + d) = 81 \Leftrightarrow d^2 + 18d - 63 = 0 \Rightarrow d = 3 \ (d > 0): 2, 5, 8.` },
  { q: 'Cấp số nhân \\(1;\\ -2;\\ 4;\\ -8;\\ \\ldots\\) có số hạng thứ 7 là', opts: ['64', '-64', '128', '-128'], ans: 0, sol: '(-2)^6 = 64.' },
  { q: 'Số 256 là số hạng thứ mấy của cấp số nhân \\(1;\\ 2;\\ 4;\\ \\ldots\\)?', opts: ['9', '8', '10', '128'], ans: 0, sol: '2^{n-1} = 2^8.' },
  { q: 'Gửi 100 triệu, lãi kép 6\\%/năm. Sau 2 năm có', opts: ['112{,}36\\ \\text{triệu}', '112\\ \\text{triệu}', '106\\ \\text{triệu}', '113{,}2\\ \\text{triệu}'], ans: 0, sol: '100\\cdot 1{,}06^2 = 112{,}36.' },
  { q: 'Cấp số nhân có \\(u_2 = 4,\\ u_4 = 16\\), các số hạng dương. Tổng \\(S_5\\) bằng', opts: ['62', '31', '64', '124'], ans: 0, sol: 'q = 2,\\ u_1 = 2,\\ S_5 = 2(2^5 - 1).' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-07-best" />;
