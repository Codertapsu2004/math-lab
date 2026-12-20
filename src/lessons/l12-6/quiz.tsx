import { Quiz, type Q } from '../../ui/Quiz';
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Hình hộp \\(ABCD.A\'B\'C\'D\'\\): \\(\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA\'}\\) bằng', opts: ['\\overrightarrow{AC\'}', '\\overrightarrow{AC}', '\\overrightarrow{BD\'}', '\\overrightarrow{CA\'}'], ans: 0, sol: '\\text{Quy tắc hình hộp}' },
  { q: '\\(\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CD}\\) bằng', opts: ['\\overrightarrow{AD}', '\\overrightarrow{DA}', '\\vec 0', '\\overrightarrow{AC}'], ans: 0, sol: '\\text{Quy tắc ba điểm hai lần}' },
  { q: 'Hình lập phương cạnh 2, \\(|\\overrightarrow{AC\'}|\\) bằng', opts: ['2\\sqrt3', '2\\sqrt2', '6', '4'], ans: 0, sol: '\\sqrt{4 + 4 + 4}' },
  { q: 'Hình lập phương: góc giữa \\(\\overrightarrow{AB}\\) và \\(\\overrightarrow{A\'C\'}\\) là', opts: ['45^\\circ', '90^\\circ', '60^\\circ', '30^\\circ'], ans: 0, sol: '\\overrightarrow{A\'C\'} = \\overrightarrow{AC}' },
  { q: 'Hình lập phương cạnh 1: \\(\\overrightarrow{AB}\\cdot\\overrightarrow{AC\'}\\) bằng', opts: ['1', '\\sqrt3', '0', '3'], ans: 0, sol: '\\overrightarrow{AB}^2 = 1' },
  { q: '\\(\\vec u\\cdot\\vec v = 0\\) với hai vectơ khác \\(\\vec 0\\) thì góc giữa chúng là', opts: ['90^\\circ', '0^\\circ', '180^\\circ', '45^\\circ'], ans: 0, sol: '\\cos\\varphi = 0' },
  { q: '\\(\\overrightarrow{AB} - \\overrightarrow{AC}\\) bằng', opts: ['\\overrightarrow{CB}', '\\overrightarrow{BC}', '\\overrightarrow{AA}', '\\overrightarrow{CA}'], ans: 0, sol: '\\text{Quy tắc hiệu}' },
  { q: '\\(|\\vec u| = 2,\\ |\\vec v| = 3,\\ (\\vec u, \\vec v) = 60^\\circ\\). \\(\\vec u\\cdot\\vec v\\) bằng', opts: ['3', '6', '3\\sqrt3', '1'], ans: 0, sol: '2 \\cdot 3 \\cdot \\tfrac12' },
  { q: '\\(G\\) là trọng tâm tứ diện \\(ABCD\\). \\(\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD}\\) bằng', opts: ['\\vec 0', '4\\overrightarrow{GA}', '\\overrightarrow{AD}', '\\overrightarrow{AG}'], ans: 0, sol: '\\text{Tính chất trọng tâm tứ diện}' },
  { q: 'Hình lập phương: \\(\\overrightarrow{AC}\\cdot\\overrightarrow{B\'D\'}\\) bằng', opts: ['0', '1', '-1', 'a^2'], ans: 0, sol: 'AC \\perp BD' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-6-best" />;
