import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: 'Hình hộp \\(ABCD.A\'B\'C\'D\'\\): \\(\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA\'}\\) bằng', opts: ['\\overrightarrow{AC\'}', '\\overrightarrow{AC}', '\\overrightarrow{BD\'}', '\\overrightarrow{CA\'}'], ans: 0, sol: '\\text{Quy tắc hình hộp}' },
  { lv: 'VD', q: r`Cho tứ diện đều \(ABCD\) cạnh \(a\). Giá trị \(\overrightarrow{AB} \cdot (\overrightarrow{AC} + \overrightarrow{AD})\) là`, opts: [r`a^2`, r`\tfrac{a^2}{2}`, '0', r`2a^2`], ans: 0, sol: r`\text{Mỗi tích } \overrightarrow{AB} \cdot \overrightarrow{AC} = \overrightarrow{AB} \cdot \overrightarrow{AD} = a^2\cos 60^\circ = \tfrac{a^2}{2}.` },
  { q: 'Hình lập phương cạnh 2, \\(|\\overrightarrow{AC\'}|\\) bằng', opts: ['2\\sqrt3', '2\\sqrt2', '6', '4'], ans: 0, sol: '\\sqrt{4 + 4 + 4}' },
  { q: 'Hình lập phương: góc giữa \\(\\overrightarrow{AB}\\) và \\(\\overrightarrow{A\'C\'}\\) là', opts: ['45^\\circ', '90^\\circ', '60^\\circ', '30^\\circ'], ans: 0, sol: '\\overrightarrow{A\'C\'} = \\overrightarrow{AC}' },
  { q: 'Hình lập phương cạnh 1: \\(\\overrightarrow{AB}\\cdot\\overrightarrow{AC\'}\\) bằng', opts: ['1', '\\sqrt3', '0', '3'], ans: 0, sol: '\\overrightarrow{AB}^2 = 1' },
  { lv: 'VD', q: r`Cho hình lập phương \(ABCD.A'B'C'D'\) cạnh \(a\). Giá trị \((\overrightarrow{AB} + \overrightarrow{AD}) \cdot \overrightarrow{A'C'}\) là`, opts: [r`2a^2`, r`a^2`, r`a^2\sqrt2`, '0'], ans: 0, sol: r`\overrightarrow{AB} + \overrightarrow{AD} = \overrightarrow{AC} = \overrightarrow{A'C'}, \ |\overrightarrow{AC}|^2 = 2a^2.` },
  { lv: 'VDC', q: r`Cho tứ diện \(ABCD\), \(M\) và \(N\) lần lượt là trung điểm \(AB\) và \(CD\). Vectơ \(\overrightarrow{MN}\) bằng`, opts: [r`\tfrac12(\overrightarrow{AC} + \overrightarrow{BD})`, r`\tfrac12(\overrightarrow{AC} - \overrightarrow{BD})`, r`\overrightarrow{AC} + \overrightarrow{BD}`, r`\tfrac12(\overrightarrow{AB} + \overrightarrow{CD})`], ans: 0, sol: r`\overrightarrow{MN} = \overrightarrow{MA} + \overrightarrow{AC} + \overrightarrow{CN} = \overrightarrow{MB} + \overrightarrow{BD} + \overrightarrow{DN}; \text{ cộng lại: } 2\overrightarrow{MN} = \overrightarrow{AC} + \overrightarrow{BD}.` },
  { q: '\\(|\\vec u| = 2,\\ |\\vec v| = 3,\\ (\\vec u, \\vec v) = 60^\\circ\\). \\(\\vec u\\cdot\\vec v\\) bằng', opts: ['3', '6', '3\\sqrt3', '1'], ans: 0, sol: '2 \\cdot 3 \\cdot \\tfrac12' },
  { q: '\\(G\\) là trọng tâm tứ diện \\(ABCD\\). \\(\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD}\\) bằng', opts: ['\\vec 0', '4\\overrightarrow{GA}', '\\overrightarrow{AD}', '\\overrightarrow{AG}'], ans: 0, sol: '\\text{Tính chất trọng tâm tứ diện}' },
  { q: 'Hình lập phương: \\(\\overrightarrow{AC}\\cdot\\overrightarrow{B\'D\'}\\) bằng', opts: ['0', '1', '-1', 'a^2'], ans: 0, sol: 'AC \\perp BD' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-6-best" />;
