import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Elip có tiêu cự bằng 8, trục lớn nằm trên \(Ox\) và đi qua điểm \((5;\,0)\) có phương trình chính tắc là`, opts: [r`\tfrac{x^2}{25} + \tfrac{y^2}{9} = 1`, r`\tfrac{x^2}{25} + \tfrac{y^2}{16} = 1`, r`\tfrac{x^2}{16} + \tfrac{y^2}{9} = 1`, r`\tfrac{x^2}{25} + \tfrac{y^2}{41} = 1`], ans: 0, sol: r`a = 5,\ c = 4,\ b^2 = 25 - 16 = 9.` },
  { q: 'Elip \\(\\tfrac{x^2}{25} + \\tfrac{y^2}{16} = 1\\) có tiêu cự', opts: ['6', '3', '9', '\\sqrt{41}'], ans: 0, sol: 'c = 3,\\ 2c = 6.' },
  { lv: 'VD', q: r`Điểm \(M\) thuộc elip \(\tfrac{x^2}{25} + \tfrac{y^2}{9} = 1\) có \(MF_1 = 7\). Khi đó \(MF_2\) bằng`, opts: ['3', '7', '10', '2'], ans: 0, sol: r`MF_1 + MF_2 = 2a = 10.` },
  { q: 'Hypebol \\(\\tfrac{x^2}{9} - \\tfrac{y^2}{16} = 1\\) có tiêu điểm', opts: ['(\\pm 5;\\,0)', '(\\pm\\sqrt7;\\,0)', '(0;\\,\\pm 5)', '(\\pm 3;\\,0)'], ans: 0, sol: 'c^2 = 9 + 16 = 25.' },
  { q: 'Tiệm cận của hypebol \\(\\tfrac{x^2}{9} - \\tfrac{y^2}{16} = 1\\) là', opts: ['y = \\pm\\tfrac43 x', 'y = \\pm\\tfrac34 x', 'y = \\pm\\tfrac{16}{9} x', 'y = \\pm 12x'], ans: 0, sol: 'y = \\pm\\tfrac ba x.' },
  { q: 'Parabol \\(y^2 = 12x\\) có tiêu điểm', opts: ['(3;\\,0)', '(6;\\,0)', '(12;\\,0)', '(0;\\,3)'], ans: 0, sol: 'p = 6,\\ \\tfrac p2 = 3.' },
  { lv: 'VDC', q: r`Mái vòm của một cây cầu có dạng nửa elip, chân vòm rộng 20 m, đỉnh vòm cao 6 m. Tại điểm cách chân vòm 2 m, vòm cao bao nhiêu mét?`, opts: [r`3{,}6`, r`4{,}8`, r`2{,}4`, '3'], ans: 0, sol: r`\tfrac{x^2}{100} + \tfrac{y^2}{36} = 1, \text{ điểm cách chân vòm 2 m có } x = 8: \ y = 6\sqrt{1 - 0{,}64} = 3{,}6.` },
  { q: 'Elip có \\(a = 5\\), \\(c = 4\\) thì \\(b^2\\) bằng', opts: ['9', '41', '1', '3'], ans: 0, sol: '25 - 16 = 9.' },
  { q: 'Với mọi \\(M\\) trên elip \\(\\tfrac{x^2}{36} + \\tfrac{y^2}{20} = 1\\), \\(MF_1 + MF_2\\) bằng', opts: ['12', '6', '8', '36'], ans: 0, sol: '2a = 12.' },
  { q: 'Parabol có tiêu điểm \\(F(2;\\,0)\\) là', opts: ['y^2 = 8x', 'y^2 = 4x', 'y^2 = 2x', 'x^2 = 8y'], ans: 0, sol: 'p = 4,\\ 2p = 8.' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-22-best" />;
