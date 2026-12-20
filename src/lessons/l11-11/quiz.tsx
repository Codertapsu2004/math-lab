import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { lv: 'VD', q: r`Cho hình chóp \(S.ABCD\) có đáy là hình bình hành. Giao tuyến của \((SAB)\) và \((SCD)\) là`, opts: [r`\text{đường thẳng qua } S \text{ song song với } AB`, r`SO,\ O = AC \cap BD`, r`\text{đường thẳng qua } S \text{ song song với } AD`, r`SI,\ I = AD \cap BC`], ans: 0, sol: r`AB \parallel CD \text{ nên giao tuyến qua } S \text{ song song với chúng.}` },
  { lv: 'VD', q: r`Cho tứ diện \(ABCD\), \(M, N, P, Q\) lần lượt là trung điểm \(AB, BC, CD, DA\). Tứ giác \(MNPQ\) là`, opts: [r`\text{hình bình hành}`, r`\text{hình chữ nhật}`, r`\text{hình thang không phải hình bình hành}`, r`\text{tứ giác không phẳng}`], ans: 0, sol: r`MN \parallel AC \parallel PQ \text{ và } MN = PQ = \tfrac12 AC.` },
  { q: 'Trong hình lập phương \\(ABCD.A\'B\'C\'D\'\\), đường thẳng \\(AB\\) và \\(C\'D\'\\)', opts: ['\\text{song song}', '\\text{chéo nhau}', '\\text{cắt nhau}', '\\text{trùng nhau}'], ans: 0, sol: 'AB\\parallel CD\\parallel C\'D\'.' },
  { q: 'Trong hình lập phương \\(ABCD.A\'B\'C\'D\'\\), đường thẳng \\(AB\\) và \\(DD\'\\)', opts: ['\\text{chéo nhau}', '\\text{song song}', '\\text{cắt nhau}', '\\text{trùng nhau}'], ans: 0, sol: '\\text{Không có mặt phẳng nào chứa cả hai.}' },
  { q: 'Số cạnh của hình lập phương chéo nhau với cạnh \\(AB\\) là', opts: ['4', '3', '2', '6'], ans: 0, sol: 'CC\',\\ DD\',\\ A\'D\',\\ B\'C\'.' },
  { q: 'Tứ diện \\(ABCD\\): cạnh chéo nhau với \\(AC\\) là', opts: ['BD', 'AB', 'CD', 'BC'], ans: 0, sol: '\\text{Cạnh không có đỉnh chung với } AC.' },
  { q: 'Cho hình chóp \\(S.ABCD\\) đáy là hình bình hành. Giao tuyến của \\((SAD)\\) và \\((SBC)\\) song song với', opts: ['AD', 'AB', 'AC', 'SA'], ans: 0, sol: 'AD\\parallel BC\\ \\text{nên giao tuyến qua } S \\text{ song song với } AD.' },
  { q: 'Ba mặt phẳng đôi một cắt nhau theo ba giao tuyến phân biệt thì ba giao tuyến', opts: ['\\text{đồng quy hoặc đôi một song song}', '\\text{luôn đồng quy}', '\\text{luôn song song}', '\\text{đôi một chéo nhau}'], ans: 0, sol: '\\text{Định lí về giao tuyến của ba mặt phẳng.}' },
  { q: 'Cho tứ diện \\(ABCD\\), \\(M, N\\) là trung điểm \\(AB, AC\\). Đường thẳng \\(MN\\) song song với', opts: ['BC', 'CD', 'BD', 'AD'], ans: 0, sol: '\\text{Đường trung bình của tam giác } ABC.' },
  { lv: 'VDC', q: r`Cho tứ diện \(ABCD\) có \(AC = BD = 6\) và \(AC \perp BD\). Gọi \(M, N, P, Q\) là trung điểm \(AB, BC, CD, DA\). Diện tích tứ giác \(MNPQ\) bằng`, opts: ['9', '18', '36', r`4{,}5`], ans: 0, sol: r`MNPQ \text{ là hình bình hành cạnh } \tfrac{AC}{2} = 3, \tfrac{BD}{2} = 3, \text{ hai cạnh vuông góc: hình vuông cạnh 3.}` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-11-11-best" />;
