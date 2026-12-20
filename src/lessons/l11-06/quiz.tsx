import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cấp số cộng \((u_n)\) có \(u_3 = 7\) và \(u_7 = 19\). Tổng 10 số hạng đầu bằng`, opts: ['145', '150', '135', '175'], ans: 0, sol: r`4d = 12,\ d = 3,\ u_1 = 1. \ S_{10} = 5(2 + 27) = 145.` },
  { q: 'Cấp số cộng có \\(u_1 = 3,\\ d = 4\\). Số hạng \\(u_{10}\\) là', opts: ['39', '43', '40', '36'], ans: 0, sol: '3 + 9\\cdot 4 = 39.' },
  { q: 'Cấp số cộng có \\(u_1 = -2,\\ u_5 = 10\\). Công sai bằng', opts: ['3', '2', '4', '\\tfrac{12}{5}'], ans: 0, sol: '4d = 12.' },
  { q: 'Tổng 20 số hạng đầu của cấp số cộng \\(u_1 = 1,\\ d = 2\\) là', opts: ['400', '420', '380', '200'], ans: 0, sol: '\\tfrac{20(2 + 38)}{2} = 400.' },
  { q: 'Cho ba số \\(2;\\ x;\\ 14\\) lập thành cấp số cộng. Giá trị của \\(x\\) là', opts: ['8', '6', '7', '10'], ans: 0, sol: 'x = \\tfrac{2 + 14}{2}.' },
  { lv: 'VD', q: r`Ba góc của một tam giác lập thành cấp số cộng, góc nhỏ nhất bằng \(30^\circ\). Góc lớn nhất bằng`, opts: [r`90^\circ`, r`60^\circ`, r`120^\circ`, r`80^\circ`], ans: 0, sol: r`\text{Tổng } 3u_2 = 180^\circ \Rightarrow u_2 = 60^\circ, \text{ góc lớn nhất } 2 \cdot 60^\circ - 30^\circ = 90^\circ.` },
  { lv: 'VDC', q: r`Một cấp số cộng có \(S_5 = 25\) và \(S_{10} = 100\). Tổng \(S_{15}\) bằng`, opts: ['225', '175', '250', '200'], ans: 0, sol: r`S_n = An^2 + Bn: \ 25A + 5B = 25,\ 100A + 10B = 100 \Rightarrow A = 1,\ B = 0. \ S_{15} = 225.` },
  { q: 'Số 50 là số hạng thứ mấy của cấp số cộng \\(2;\\ 5;\\ 8;\\ \\ldots\\)?', opts: ['17', '16', '18', '25'], ans: 0, sol: '2 + 3(n - 1) = 50 \\Rightarrow n = 17.' },
  { q: 'Cấp số cộng có \\(u_2 + u_8 = 20\\). Tổng \\(S_9\\) bằng', opts: ['90', '180', '100', '45'], ans: 0, sol: 'u_1 + u_9 = u_2 + u_8 = 20,\\ S_9 = \\tfrac{9\\cdot 20}{2}.' },
  { q: 'Cấp số cộng có \\(S_n = n^2 + 2n\\). Công sai là', opts: ['2', '1', '3', '4'], ans: 0, sol: 'u_1 = S_1 = 3,\\ u_2 = S_2 - S_1 = 5.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-06-best" />;
