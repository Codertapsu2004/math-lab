import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho dãy số \(u_n = \dfrac{2n + 1}{n + 2}\). Khẳng định nào sau đây đúng?`, opts: [r`\text{Dãy tăng và bị chặn}`, r`\text{Dãy giảm và bị chặn}`, r`\text{Dãy tăng, không bị chặn trên}`, r`\text{Dãy không tăng, không giảm}`], ans: 0, sol: r`u_{n+1} - u_n = \dfrac{3}{(n + 2)(n + 3)} > 0;\ u_n = 2 - \dfrac{3}{n + 2} \in [1;\,2).` },
  { q: 'Cho \\(u_1 = 3,\\ u_{n+1} = u_n + 2n\\). Tính \\(u_3\\).', opts: ['9', '7', '11', '5'], ans: 0, sol: 'u_2 = 3 + 2 = 5,\\ u_3 = 5 + 4 = 9.' },
  { q: 'Dãy nào là dãy tăng?', opts: ['u_n = 2n + 5', 'u_n = \\tfrac1n', 'u_n = (-1)^n', 'u_n = 5 - n'], ans: 0, sol: 'u_{n+1} - u_n = 2 > 0.' },
  { q: 'Dãy nào là dãy giảm?', opts: ['u_n = \\tfrac{1}{n+2}', 'u_n = n^2', 'u_n = \\tfrac{n}{n+1}', 'u_n = \\sin n'], ans: 0, sol: '\\text{Mẫu tăng nên phân số giảm.}' },
  { lv: 'VD', q: r`Cho dãy số \(u_1 = 2\), \(u_{n+1} = 2u_n - 1\). Số hạng \(u_5\) là`, opts: ['17', '33', '9', '16'], ans: 0, sol: r`2,\ 3,\ 5,\ 9,\ 17.` },
  { q: 'Số hạng tổng quát của dãy \\(1;\\ 4;\\ 9;\\ 16;\\ \\ldots\\) có thể là', opts: ['u_n = n^2', 'u_n = 3n - 2', 'u_n = 2^n', 'u_n = n + 3'], ans: 0, sol: '\\text{Các số chính phương.}' },
  { q: 'Cho \\(u_n = \\tfrac{n+1}{2n}\\). Số \\(\\tfrac{3}{5}\\) là số hạng thứ', opts: ['5', '3', '4', '6'], ans: 0, sol: '5(n + 1) = 6n \\Rightarrow n = 5.' },
  { lv: 'VDC', q: r`Cho dãy số \(u_n = \dfrac{1}{n(n + 1)}\). Tổng \(u_1 + u_2 + \dots + u_{99}\) bằng`, opts: [r`\tfrac{99}{100}`, '1', r`\tfrac{100}{99}`, r`\tfrac{1}{100}`], ans: 0, sol: r`u_n = \tfrac1n - \tfrac{1}{n + 1}, \text{ tổng rút gọn còn } 1 - \tfrac{1}{100}.` },
  { q: 'Cho \\(u_1 = 1,\\ u_{n+1} = 2u_n\\). Số hạng \\(u_6\\) là', opts: ['32', '64', '16', '12'], ans: 0, sol: 'u_n = 2^{n-1},\\ u_6 = 32.' },
  { q: 'Với \\(u_n = \\tfrac{1}{n(n+1)}\\), hiệu \\(u_{n+1} - u_n\\) bằng', opts: ['-\\tfrac{2}{n(n+1)(n+2)}', '\\tfrac{2}{n(n+1)(n+2)}', '-\\tfrac{1}{n(n+2)}', '\\tfrac{1}{(n+1)(n+2)}'], ans: 0, sol: '\\tfrac{1}{(n+1)(n+2)} - \\tfrac{1}{n(n+1)} = \\tfrac{n - (n+2)}{n(n+1)(n+2)}.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-05-best" />;
