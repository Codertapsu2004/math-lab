import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Góc giữa đường thẳng có vectơ chỉ phương \((1;\,1;\,\sqrt2)\) và mặt phẳng \(z = 0\) bằng`, opts: [r`45^\circ`, r`30^\circ`, r`60^\circ`, r`90^\circ`], ans: 0, sol: r`\sin = \dfrac{\sqrt2}{\sqrt{1 + 1 + 2}} = \dfrac{\sqrt2}{2}.` },
  { q: 'Góc giữa hai đường thẳng có chỉ phương \\((1;1;0)\\) và \\((0;1;0)\\) là', opts: ['45^\\circ', '30^\\circ', '60^\\circ', '90^\\circ'], ans: 0, sol: '\\cos = \\tfrac{1}{\\sqrt2}' },
  { q: 'Góc giữa đường thẳng chỉ phương \\((0;0;1)\\) và mặt phẳng \\(z = 0\\) là', opts: ['90^\\circ', '0^\\circ', '45^\\circ', '60^\\circ'], ans: 0, sol: '\\sin = 1' },
  { q: 'Góc giữa hai mặt phẳng \\(x = 0\\) và \\(y = 0\\) là', opts: ['90^\\circ', '0^\\circ', '45^\\circ', '60^\\circ'], ans: 0, sol: '\\vec i\\cdot\\vec j = 0' },
  { q: 'Góc giữa \\(x - y = 0\\) và \\(y - z = 0\\) là', opts: ['60^\\circ', '30^\\circ', '45^\\circ', '90^\\circ'], ans: 0, sol: '\\cos = \\tfrac12' },
  { lv: 'VD', q: r`Côsin của góc giữa hai mặt phẳng \(2x - y + 2z = 0\) và \(x + y = 0\) là`, opts: [r`\tfrac{\sqrt2}{6}`, r`\tfrac13`, r`\tfrac{\sqrt2}{2}`, r`\tfrac16`], ans: 0, sol: r`\dfrac{|2 - 1|}{3 \cdot \sqrt2} = \dfrac{1}{3\sqrt2}.` },
  { lv: 'VDC', q: r`Hình chóp \(S.ABCD\) có đáy là hình vuông cạnh 1, \(SA \perp (ABCD)\), \(SA = 1\). Dùng hệ tọa độ, góc giữa hai đường thẳng \(SB\) và \(AC\) bằng`, opts: [r`60^\circ`, r`45^\circ`, r`90^\circ`, r`30^\circ`], ans: 0, sol: r`A(0;0;0),\ B(1;0;0),\ C(1;1;0),\ S(0;0;1): \ \overrightarrow{SB} = (1;0;-1),\ \overrightarrow{AC} = (1;1;0), \ \cos = \tfrac12.` },
  { q: 'Hình lập phương, góc giữa \\(AC\'\\) và mặt đáy có sin bằng', opts: ['\\tfrac{1}{\\sqrt3}', '\\tfrac{1}{\\sqrt2}', '\\tfrac{\\sqrt2}{\\sqrt3}', '\\tfrac12'], ans: 0, sol: '\\vec u = (1;1;1), \\vec n = (0;0;1)' },
  { q: 'Đường thẳng chỉ phương \\((1;2;0)\\) và mặt phẳng \\(z = 5\\)', opts: ['\\text{tạo góc } 0^\\circ', '\\text{vuông góc}', '\\text{tạo góc } 45^\\circ', '\\text{tạo góc } 60^\\circ'], ans: 0, sol: '\\vec u\\cdot\\vec n = 0' },
  { q: 'Hai mặt phẳng \\(x + y + z = 0\\) và \\(x - y = 0\\)', opts: ['\\text{vuông góc}', '\\text{song song}', '\\text{tạo góc } 60^\\circ', '\\text{tạo góc } 45^\\circ'], ans: 0, sol: '1 - 1 + 0 = 0' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-16-best" />;
