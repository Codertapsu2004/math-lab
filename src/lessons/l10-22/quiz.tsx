import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
const RAW: Q[] = [
  { q: 'Phương trình chính tắc của elip là', opts: ['\\tfrac{x^2}{25} + \\tfrac{y^2}{16} = 1', '\\tfrac{x^2}{25} - \\tfrac{y^2}{16} = 1', 'y^2 = 4x', '\\tfrac{x^2}{16} + \\tfrac{y^2}{25} = -1'], ans: 0, sol: '\\text{Dạng } \\tfrac{x^2}{a^2} + \\tfrac{y^2}{b^2} = 1,\\ a > b > 0.' },
  { q: 'Elip \\(\\tfrac{x^2}{25} + \\tfrac{y^2}{16} = 1\\) có tiêu cự', opts: ['6', '3', '9', '\\sqrt{41}'], ans: 0, sol: 'c = 3,\\ 2c = 6.' },
  { q: 'Độ dài trục lớn của elip \\(\\tfrac{x^2}{25} + \\tfrac{y^2}{16} = 1\\) là', opts: ['10', '5', '8', '25'], ans: 0, sol: '2a = 10.' },
  { q: 'Hypebol \\(\\tfrac{x^2}{9} - \\tfrac{y^2}{16} = 1\\) có tiêu điểm', opts: ['(\\pm 5;\\,0)', '(\\pm\\sqrt7;\\,0)', '(0;\\,\\pm 5)', '(\\pm 3;\\,0)'], ans: 0, sol: 'c^2 = 9 + 16 = 25.' },
  { q: 'Tiệm cận của hypebol \\(\\tfrac{x^2}{9} - \\tfrac{y^2}{16} = 1\\) là', opts: ['y = \\pm\\tfrac43 x', 'y = \\pm\\tfrac34 x', 'y = \\pm\\tfrac{16}{9} x', 'y = \\pm 12x'], ans: 0, sol: 'y = \\pm\\tfrac ba x.' },
  { q: 'Parabol \\(y^2 = 12x\\) có tiêu điểm', opts: ['(3;\\,0)', '(6;\\,0)', '(12;\\,0)', '(0;\\,3)'], ans: 0, sol: 'p = 6,\\ \\tfrac p2 = 3.' },
  { q: 'Đường chuẩn của parabol \\(y^2 = 4x\\) là', opts: ['x = -1', 'x = 1', 'x = -2', 'y = -1'], ans: 0, sol: 'p = 2,\\ x = -\\tfrac p2.' },
  { q: 'Elip có \\(a = 5\\), \\(c = 4\\) thì \\(b^2\\) bằng', opts: ['9', '41', '1', '3'], ans: 0, sol: '25 - 16 = 9.' },
  { q: 'Với mọi \\(M\\) trên elip \\(\\tfrac{x^2}{36} + \\tfrac{y^2}{20} = 1\\), \\(MF_1 + MF_2\\) bằng', opts: ['12', '6', '8', '36'], ans: 0, sol: '2a = 12.' },
  { q: 'Parabol có tiêu điểm \\(F(2;\\,0)\\) là', opts: ['y^2 = 8x', 'y^2 = 4x', 'y^2 = 2x', 'x^2 = 8y'], ans: 0, sol: 'p = 4,\\ 2p = 8.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-22-best" />;
