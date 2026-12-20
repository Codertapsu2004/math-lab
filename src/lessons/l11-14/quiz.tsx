import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Điểm \(C\) thuộc đoạn \(AB\) với \(AC = 3CB\). Qua phép chiếu song song, \(A, B, C\) có ảnh \(A', B', C'\) với \(A'B' = 12\). Độ dài \(A'C'\) là`, opts: ['9', '4', '3', '8'], ans: 0, sol: r`\text{Phép chiếu song song giữ tỉ số: } A'C' = \tfrac34 \cdot 12.` },
  { lv: 'VD', q: r`Tam giác \(ABC\) có trọng tâm \(G\), \(M\) là trung điểm \(BC\). Qua phép chiếu song song lên một mặt phẳng, tỉ số \(\dfrac{A'G'}{G'M'}\) bằng`, opts: ['2', r`\tfrac12`, '3', '1'], ans: 0, sol: r`AG = 2GM \text{ và tỉ số trên một đường thẳng được giữ nguyên.}` },
  { lv: 'VDC', q: r`Hình thang \(ABCD\) có \(AB \parallel CD\) và \(AB = 3CD\). Hình chiếu song song của nó là hình thang \(A'B'C'D'\) với \(A'B' = 12\). Độ dài \(C'D'\) là`, opts: ['4', '12', '36', '6'], ans: 0, sol: r`\text{Hai đoạn song song có ảnh song song và giữ tỉ số độ dài: } C'D' = \tfrac{12}{3}.` },
  { q: 'Hình chiếu song song của trung điểm đoạn \\(AB\\) là', opts: ['\\text{trung điểm của } A\'B\'', 'A\'', 'B\'', '\\text{điểm bất kì trên } A\'B\''], ans: 0, sol: '\\text{Giữ tỉ số } 1:1.' },
  { q: '\\(AM : MB = 2 : 3\\), \\(A\'B\' = 10\\). Khi đó \\(A\'M\'\\) bằng', opts: ['4', '6', '5', '2'], ans: 0, sol: '\\tfrac25\\cdot 10 = 4.' },
  { q: 'Đoạn \\(AB\\parallel CD\\), \\(AB = 2CD\\). Hình chiếu thỏa mãn', opts: ['A\'B\' = 2C\'D\'', 'A\'B\' = C\'D\'', 'C\'D\' = 2A\'B\'', '\\text{không xác định}'], ans: 0, sol: '\\text{Giữ tỉ số hai đoạn song song.}' },
  { q: 'Hình chiếu song song của một đường thẳng cùng phương với phương chiếu là', opts: ['\\text{một điểm}', '\\text{một đường thẳng}', '\\text{một đoạn thẳng}', '\\text{một tia}'], ans: 0, sol: '\\text{Mọi điểm của nó chiếu về cùng một điểm.}' },
  { q: 'Hình biểu diễn của tam giác đều là', opts: ['\\text{tam giác bất kì}', '\\text{tam giác đều}', '\\text{tam giác vuông}', '\\text{tam giác cân}'], ans: 0, sol: '\\text{Góc và độ dài không được giữ.}' },
  { q: 'Trọng tâm \\(G\\) của tam giác \\(ABC\\) có hình chiếu là', opts: ['\\text{trọng tâm của } A\'B\'C\'', '\\text{trực tâm của } A\'B\'C\'', '\\text{tâm ngoại tiếp của } A\'B\'C\'', 'A\''], ans: 0, sol: '\\text{Giữ trung điểm và tỉ số } 2:1.' },
  { q: 'Phép chiếu song song biến hai đường thẳng song song thành', opts: ['\\text{hai đường song song hoặc trùng nhau}', '\\text{hai đường cắt nhau}', '\\text{hai đường chéo nhau}', '\\text{luôn trùng nhau}'], ans: 0, sol: '\\text{Tính chất 3.}' },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-14-best" />;
