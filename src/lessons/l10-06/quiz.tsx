import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. Đáp án đã soát lại từng câu. */
const RAW: Q[] = [
  { q: 'Trong tam giác \\(ABC\\), định lí côsin cho', opts: ['a^2 = b^2 + c^2 + 2bc\\cos A', 'a^2 = b^2 + c^2 - 2bc\\cos A', 'a^2 = b^2 + c^2 - bc\\cos A', 'a^2 = b^2 - c^2 - 2bc\\cos A'], ans: 1, sol: 'a^2 = b^2 + c^2 - 2bc\\cos A.' },
  { q: 'Tam giác \\(ABC\\) có \\(b = 3,\\ c = 5,\\ \\widehat{A} = 60^\\circ\\). Cạnh \\(a\\) bằng', opts: ['\\sqrt{19}', '7', '\\sqrt{34}', '4'], ans: 0, sol: 'a^2 = 9 + 25 - 2\\cdot 3\\cdot 5\\cdot \\tfrac12 = 19.' },
  { q: 'Tam giác \\(ABC\\) có \\(a = 3,\\ b = 5,\\ c = 7\\). Góc \\(C\\) bằng', opts: ['60^\\circ', '90^\\circ', '120^\\circ', '150^\\circ'], ans: 2, sol: '\\cos C = \\dfrac{9 + 25 - 49}{30} = -\\tfrac12 \\Rightarrow C = 120^\\circ.' },
  { q: 'Định lí sin: \\(\\dfrac{a}{\\sin A}\\) bằng', opts: ['R', '2R', '\\tfrac{R}{2}', 'R^2'], ans: 1, sol: '\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C} = 2R.' },
  { q: 'Tam giác có \\(a = 6\\) và \\(\\widehat{A} = 30^\\circ\\). Bán kính đường tròn ngoại tiếp là', opts: ['3', '6', '12', '6\\sqrt3'], ans: 1, sol: '2R = \\dfrac{6}{\\sin 30^\\circ} = 12 \\Rightarrow R = 6.' },
  { q: 'Tam giác \\(ABC\\) có \\(b = 4,\\ c = 6,\\ \\widehat{A} = 30^\\circ\\). Diện tích là', opts: ['12', '6', '6\\sqrt3', '24'], ans: 1, sol: 'S = \\tfrac12 bc\\sin A = \\tfrac12\\cdot 4\\cdot 6\\cdot \\tfrac12 = 6.' },
  { q: 'Tam giác có ba cạnh \\(5, 12, 13\\). Diện tích theo Heron là', opts: ['30', '60', '32{,}5', '15'], ans: 0, sol: 'p = 15,\\ S = \\sqrt{15\\cdot 10\\cdot 3\\cdot 2} = 30.' },
  { q: 'Tam giác có ba cạnh \\(5, 12, 13\\). Bán kính đường tròn nội tiếp \\(r\\) là', opts: ['1', '2', '3', '6{,}5'], ans: 1, sol: 'r = \\dfrac{S}{p} = \\dfrac{30}{15} = 2.' },
  { q: 'Trong tam giác \\(ABC\\), nếu \\(a^2 > b^2 + c^2\\) thì', opts: ['\\widehat{A} \\text{ nhọn}', '\\widehat{A} \\text{ vuông}', '\\widehat{A} \\text{ tù}', '\\text{không kết luận được}'], ans: 2, sol: '\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc} < 0.' },
  { q: 'Tam giác \\(ABC\\) có \\(\\widehat{B} = 45^\\circ,\\ \\widehat{C} = 75^\\circ,\\ a = 10\\). Cạnh \\(b\\) gần bằng', opts: ['8{,}16', '11{,}15', '7{,}07', '12{,}25'], ans: 0, sol: 'A = 60^\\circ,\\ b = \\dfrac{a\\sin B}{\\sin A} = \\dfrac{10\\cdot 0{,}7071}{0{,}8660} \\approx 8{,}16.' },
];

export const Quiz15 = () => <Quiz raw={RAW} store="ml-10-06-best" />;
