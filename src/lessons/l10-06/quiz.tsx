import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Tam giác \(ABC\) có \(AB = 5,\ AC = 8,\ BC = 7\). Độ dài đường trung tuyến \(AM\) là`, opts: [r`\tfrac{\sqrt{129}}{2}`, r`\sqrt{129}`, r`\tfrac{129}{4}`, r`\tfrac{\sqrt{129}}{4}`], ans: 0, sol: r`AM^2 = \dfrac{2 \cdot 64 + 2 \cdot 25 - 49}{4} = \dfrac{129}{4}.` },
  { q: 'Tam giác \\(ABC\\) có \\(b = 3,\\ c = 5,\\ \\widehat{A} = 60^\\circ\\). Cạnh \\(a\\) bằng', opts: ['\\sqrt{19}', '7', '\\sqrt{34}', '4'], ans: 0, sol: 'a^2 = 9 + 25 - 2\\cdot 3\\cdot 5\\cdot \\tfrac12 = 19.' },
  { q: 'Tam giác \\(ABC\\) có \\(a = 3,\\ b = 5,\\ c = 7\\). Góc \\(C\\) bằng', opts: ['60^\\circ', '90^\\circ', '120^\\circ', '150^\\circ'], ans: 2, sol: '\\cos C = \\dfrac{9 + 25 - 49}{30} = -\\tfrac12 \\Rightarrow C = 120^\\circ.' },
  { lv: 'VD', q: r`Hai người đứng tại \(A\), \(B\) cách nhau 300 m cùng nhìn một khinh khí cầu \(C\), đo được \(\widehat{CAB} = 60^\circ\), \(\widehat{CBA} = 75^\circ\). Khoảng cách \(AC\) xấp xỉ bằng`, opts: [r`409{,}8\ \text{m}`, r`367{,}4\ \text{m}`, r`300\ \text{m}`, r`212{,}1\ \text{m}`], ans: 0, sol: r`\widehat C = 45^\circ. \ AC = \dfrac{300\sin 75^\circ}{\sin 45^\circ} \approx 409{,}8\ \text{m}.` },
  { q: 'Tam giác có \\(a = 6\\) và \\(\\widehat{A} = 30^\\circ\\). Bán kính đường tròn ngoại tiếp là', opts: ['3', '6', '12', '6\\sqrt3'], ans: 1, sol: '2R = \\dfrac{6}{\\sin 30^\\circ} = 12 \\Rightarrow R = 6.' },
  { q: 'Tam giác \\(ABC\\) có \\(b = 4,\\ c = 6,\\ \\widehat{A} = 30^\\circ\\). Diện tích là', opts: ['12', '6', '6\\sqrt3', '24'], ans: 1, sol: 'S = \\tfrac12 bc\\sin A = \\tfrac12\\cdot 4\\cdot 6\\cdot \\tfrac12 = 6.' },
  { q: 'Tam giác có ba cạnh \\(5, 12, 13\\). Diện tích theo Heron là', opts: ['30', '60', '32{,}5', '15'], ans: 0, sol: 'p = 15,\\ S = \\sqrt{15\\cdot 10\\cdot 3\\cdot 2} = 30.' },
  { q: 'Tam giác có ba cạnh \\(5, 12, 13\\). Bán kính đường tròn nội tiếp \\(r\\) là', opts: ['1', '2', '3', '6{,}5'], ans: 1, sol: 'r = \\dfrac{S}{p} = \\dfrac{30}{15} = 2.' },
  { lv: 'VDC', q: r`Tam giác \(ABC\) thỏa mãn \(\sin A = 2\sin B\cos C\). Tam giác \(ABC\) là tam giác`, opts: [r`\text{cân tại } A`, r`\text{vuông tại } A`, r`\text{đều}`, r`\text{vuông cân tại } B`], ans: 0, sol: r`\text{Theo định lí sin và côsin: } a = 2b \cdot \dfrac{a^2 + b^2 - c^2}{2ab} \Rightarrow a^2 = a^2 + b^2 - c^2 \Rightarrow b = c.` },
  { q: 'Tam giác \\(ABC\\) có \\(\\widehat{B} = 45^\\circ,\\ \\widehat{C} = 75^\\circ,\\ a = 10\\). Cạnh \\(b\\) gần bằng', opts: ['8{,}16', '11{,}15', '7{,}07', '12{,}25'], ans: 0, sol: 'A = 60^\\circ,\\ b = \\dfrac{a\\sin B}{\\sin A} = \\dfrac{10\\cdot 0{,}7071}{0{,}8660} \\approx 8{,}16.' },
];

export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-06-best" />;
