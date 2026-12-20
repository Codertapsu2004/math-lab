import { Quiz, type Q } from '../../ui/Quiz';
const r = String.raw;
/** Đề kiểm tra 15 phút, mỗi câu 1 điểm. */
export const RAW: Q[] = [
  { q: '\\(P(A) = 0{,}4\\), \\(P(B \\mid A) = 0{,}5\\), \\(P(B \\mid \\overline A) = 0{,}2\\). Tính \\(P(B)\\).', opts: ['0{,}32', '0{,}7', '0{,}2', '0{,}12'], ans: 0, sol: '0{,}2 + 0{,}12' },
  { q: 'Với số liệu câu 1, \\(P(A \\mid B)\\) bằng', opts: ['0{,}625', '0{,}5', '0{,}4', '0{,}32'], ans: 0, sol: '\\tfrac{0{,}2}{0{,}32}' },
  { lv: 'VD', q: r`Một nhà máy có ba phân xưởng làm ra lần lượt 50%, 30%, 20% sản phẩm, với tỉ lệ lỗi tương ứng 1%, 2%, 3%. Tỉ lệ sản phẩm lỗi của cả nhà máy là`, opts: [r`0{,}017`, r`0{,}02`, r`0{,}06`, r`0{,}006`], ans: 0, sol: r`0{,}5 \cdot 0{,}01 + 0{,}3 \cdot 0{,}02 + 0{,}2 \cdot 0{,}03 = 0{,}017.` },
  { q: 'Hộp I: 3 đỏ, 2 xanh; hộp II: 1 đỏ, 4 xanh. Chọn hộp ngẫu nhiên rồi lấy 1 bi. Xác suất đỏ là', opts: ['\\tfrac25', '\\tfrac35', '\\tfrac15', '\\tfrac45'], ans: 0, sol: '\\tfrac12(\\tfrac35 + \\tfrac15)' },
  { q: 'Ở câu 4, biết bi đỏ. Xác suất bi từ hộp I là', opts: ['\\tfrac34', '\\tfrac35', '\\tfrac12', '\\tfrac14'], ans: 0, sol: '\\tfrac{0{,}3}{0{,}4}' },
  { q: 'Máy I làm 60% hàng, lỗi 2%; máy II lỗi 5%. Tỉ lệ lỗi chung là', opts: ['3{,}2\\%', '3{,}5\\%', '7\\%', '2{,}6\\%'], ans: 0, sol: '1{,}2 + 2' },
  { q: 'Ở câu 6, một sản phẩm lỗi. Xác suất do máy I làm là', opts: ['0{,}375', '0{,}6', '0{,}625', '0{,}02'], ans: 0, sol: '\\tfrac{1{,}2}{3{,}2}' },
  { q: 'Tỉ lệ bệnh 1%, độ nhạy 0,9, dương tính giả 0,05. \\(P(+)\\) bằng', opts: ['0{,}0585', '0{,}95', '0{,}009', '0{,}05'], ans: 0, sol: '0{,}009 + 0{,}0495' },
  { lv: 'VDC', q: r`Ở câu 8 (tỉ lệ bệnh 1%, độ nhạy 0,9, dương tính giả 0,05), một người làm hai lần xét nghiệm độc lập và cả hai đều dương tính. Xác suất người đó mắc bệnh xấp xỉ`, opts: [r`0{,}77`, r`0{,}15`, r`0{,}9`, r`0{,}5`], ans: 0, sol: r`\dfrac{0{,}01 \cdot 0{,}9^2}{0{,}01 \cdot 0{,}81 + 0{,}99 \cdot 0{,}05^2} = \dfrac{0{,}0081}{0{,}010575} \approx 0{,}77.` },
  { lv: 'VD', q: r`Với nhà máy ở câu 3, chọn ngẫu nhiên một sản phẩm và thấy nó bị lỗi. Xác suất sản phẩm đó do phân xưởng thứ ba làm ra xấp xỉ`, opts: [r`0{,}35`, r`0{,}2`, r`0{,}03`, r`0{,}29`], ans: 0, sol: r`\dfrac{0{,}2 \cdot 0{,}03}{0{,}017} \approx 0{,}35.` },
];
export const Quiz15 = () => <Quiz raw={RAW} store="ml-12-19-best" />;
