import type { ApplySet } from './apply';
/** Tạo từ bản soạn, không sửa tay. */
export const APPLY12: Record<string, ApplySet> = {
 "12-1": {
  "stem": "Nồng độ một loại thuốc khác trong máu sau \\(t\\) giờ (\\(t > 0\\)) được mô hình bởi \\(C(t) = \\frac{6t}{t^2 + 9}\\) (mg/l).",
  "items": [
   [
    "\\(C'(t) = \\frac{6(9 - t^2)}{(t^2 + 9)^2}\\).",
    true,
    "Đạo hàm thương: \\(\\frac{6(t^2 + 9) - 6t\\cdot2t}{(t^2 + 9)^2}\\)."
   ],
   [
    "Nồng độ thuốc tăng trong 3 giờ đầu.",
    true,
    "\\(C'(t) > 0\\) khi \\(0 < t < 3\\)."
   ],
   [
    "Nồng độ cao nhất là 2 mg/l.",
    false,
    "\\(C'\\) đổi dấu từ + sang − tại \\(t = 3\\), nồng độ cao nhất là \\(C(3) = \\frac{18}{18} = 1\\) mg/l."
   ],
   [
    "Sau 6 giờ nồng độ thấp hơn sau 1 giờ.",
    false,
    "\\(C(6) = \\frac{36}{45} = 0{,}8\\), còn \\(C(1) = \\frac{6}{10} = 0{,}6\\)."
   ]
  ]
 },
 "12-2": {
  "stem": "Bác An có 40 m lưới để rào một mảnh vườn hình chữ nhật sát một bức tường dài (cạnh sát tường không cần rào). Gọi \\(x\\) (m) là độ dài mỗi cạnh vuông góc với tường.",
  "items": [
   [
    "Diện tích vườn là \\(S(x) = x(40 - 2x)\\).",
    true,
    "Cạnh song song với tường dài \\(40 - 2x\\)."
   ],
   [
    "Ta tìm giá trị lớn nhất của \\(S\\) trên khoảng \\((0;\\,20)\\).",
    true,
    "Cần \\(x > 0\\) và \\(40 - 2x > 0\\)."
   ],
   [
    "Diện tích lớn nhất khi mảnh vườn là hình vuông.",
    false,
    "\\(S' = 40 - 4x = 0\\) tại \\(x = 10\\); vườn \\(10\\times20\\), không phải hình vuông."
   ],
   [
    "Diện tích lớn nhất là 200 m².",
    true,
    "\\(S(10) = 10\\cdot20 = 200\\)."
   ]
  ]
 },
 "12-3": {
  "stem": "Chi phí trung bình để sản xuất mỗi sản phẩm khi làm \\(x\\) sản phẩm là \\(C(x) = \\frac{40x + 3000}{x}\\) (nghìn đồng), \\(x > 0\\).",
  "items": [
   [
    "Đồ thị của \\(C\\) có tiệm cận ngang \\(y = 40\\).",
    true,
    "\\(\\lim_{x\\to+\\infty}\\frac{40x + 3000}{x} = 40\\)."
   ],
   [
    "Đường thẳng \\(x = 0\\) là tiệm cận đứng.",
    true,
    "\\(\\lim_{x\\to0^+}C(x) = +\\infty\\)."
   ],
   [
    "Sản xuất đủ nhiều thì chi phí trung bình xuống dưới 40 nghìn đồng.",
    false,
    "\\(C(x) = 40 + \\frac{3000}{x} > 40\\) với mọi \\(x > 0\\)."
   ],
   [
    "Muốn chi phí trung bình dưới 50 nghìn đồng thì phải làm hơn 300 sản phẩm.",
    true,
    "\\(\\frac{3000}{x} < 10 \\iff x > 300\\)."
   ]
  ]
 },
 "12-4": {
  "stem": "Phần mềm vẽ đồ thị \\(y = f(x) = x^3 - 3x^2 + 2\\) trong khung \\(-1 \\le x \\le 3\\). Ta khảo sát để kiểm tra hình vẽ.",
  "items": [
   [
    "Hàm số đạt cực đại tại \\(x = 0\\), giá trị cực đại bằng 2.",
    true,
    "\\(f' = 3x^2 - 6x\\) đổi dấu + sang − tại 0; \\(f(0) = 2\\)."
   ],
   [
    "Đồ thị có tâm đối xứng là điểm \\((1;\\,0)\\).",
    true,
    "\\(f'' = 6x - 6 = 0\\) tại \\(x = 1\\), \\(f(1) = 0\\)."
   ],
   [
    "Phương trình \\(f(x) = 3\\) có ba nghiệm phân biệt.",
    false,
    "Ba nghiệm khi \\(-2 < m < 2\\) (giữa cực tiểu và cực đại). Với \\(m = 3\\) chỉ có một nghiệm."
   ],
   [
    "Đồ thị có tiệm cận ngang.",
    false,
    "Hàm bậc ba có \\(\\lim_{x\\to\\pm\\infty}f = \\pm\\infty\\)."
   ]
  ]
 },
 "12-5": {
  "stem": "Nhân viên cứu hộ đứng ở điểm \\(O\\) trên mép nước. Người đuối nước ở \\(B\\), cách bờ 40 m; hình chiếu của \\(B\\) lên bờ là \\(H\\), \\(OH = 100\\) m. Nhân viên chạy dọc bờ với tốc độ 5 m/s tới điểm \\(M\\) (\\(MH = x\\)) rồi bơi thẳng tới \\(B\\) với tốc độ 2 m/s.",
  "items": [
   [
    "Thời gian là \\(T(x) = \\frac{100 - x}{5} + \\frac{\\sqrt{x^2 + 1600}}{2}\\) (giây), \\(0 \\le x \\le 100\\).",
    true,
    "Chạy \\(100 - x\\) mét, bơi \\(MB = \\sqrt{x^2 + 40^2}\\) mét."
   ],
   [
    "Bơi thẳng từ \\(O\\) tới \\(B\\) mất khoảng 53,9 giây.",
    true,
    "\\(x = 100\\): \\(\\frac{\\sqrt{11\\,600}}{2} \\approx 53{,}9\\)."
   ],
   [
    "Chạy tới đúng \\(H\\) rồi bơi thẳng ra là cách nhanh nhất.",
    false,
    "Cách đó mất \\(20 + 20 = 40\\) giây, chậm hơn cách tốt nhất."
   ],
   [
    "Thời gian ngắn nhất khoảng 38,3 giây.",
    true,
    "\\(T' = 0 \\iff \\frac{x}{\\sqrt{x^2 + 1600}} = \\frac25 \\iff x = \\frac{80}{\\sqrt{21}} \\approx 17{,}5\\); khi đó \\(T \\approx 38{,}3\\)."
   ]
  ]
 },
 "12-6": {
  "stem": "Một thùng hàng dạng hình hộp chữ nhật \\(ABCD.A' B' C' D'\\) có \\(AB = 3\\), \\(AD = 4\\), \\(AA' = 12\\) (dm). Một sợi dây căng thẳng từ \\(A\\) tới \\(C'\\).",
  "items": [
   [
    "\\(\\overrightarrow{AC'} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}\\).",
    true,
    "Quy tắc hình hộp."
   ],
   [
    "Sợi dây dài 13 dm.",
    true,
    "Ba vectơ đôi một vuông góc: \\(AC'^2 = 9 + 16 + 144 = 169\\)."
   ],
   [
    "\\(\\overrightarrow{AB}\\cdot\\overrightarrow{AD} = 12\\).",
    false,
    "\\(AB \\perp AD\\) nên tích vô hướng bằng 0."
   ],
   [
    "Góc giữa \\(\\overrightarrow{AB}\\) và \\(\\overrightarrow{AC'}\\) bằng \\(60^\\circ\\).",
    false,
    "\\(\\overrightarrow{AB}\\cdot\\overrightarrow{AC'} = AB^2 = 9\\), nên \\(\\cos\\varphi = \\frac{9}{3\\cdot13} \\approx 0{,}23\\), góc khoảng \\(76{,}7^\\circ\\)."
   ]
  ]
 },
 "12-7": {
  "stem": "Một flycam cất cánh tại \\(O\\). Chọn hệ trục \\(Oxyz\\) (mét) với \\(Ox\\) hướng đông, \\(Oy\\) hướng bắc, \\(Oz\\) hướng thẳng lên. Flycam đang ở \\(M(30;\\,40;\\,50)\\).",
  "items": [
   [
    "Flycam đang bay ở độ cao 50 m.",
    true,
    "Độ cao là tọa độ \\(z\\)."
   ],
   [
    "Điểm trên mặt đất ngay dưới flycam là \\((30;\\,40;\\,0)\\).",
    true,
    "Hình chiếu lên mặt phẳng \\((Oxy)\\): cho \\(z = 0\\)."
   ],
   [
    "Flycam cách điểm cất cánh 50 m.",
    false,
    "\\(OM = \\sqrt{900 + 1600 + 2500} = \\sqrt{5000} \\approx 70{,}7\\) m. 50 m là khoảng cách tới trục \\(Oz\\)."
   ],
   [
    "Điểm đối xứng với \\(M\\) qua mặt đất là \\((30;\\,40;\\,-50)\\).",
    true,
    "Đối xứng qua \\((Oxy)\\) thì đổi dấu \\(z\\)."
   ]
  ]
 },
 "12-8": {
  "stem": "Lực \\(\\vec F = (2;\\,3;\\,-1)\\) (N) kéo một vật đi thẳng từ \\(A(1;\\,0;\\,2)\\) tới \\(B(4;\\,2;\\,1)\\) (đơn vị mét). Công của lực là \\(A = \\vec F\\cdot\\overrightarrow{AB}\\).",
  "items": [
   [
    "\\(\\overrightarrow{AB} = (3;\\,2;\\,-1)\\).",
    true,
    "\\(B - A\\) theo từng tọa độ."
   ],
   [
    "Công của lực là 13 J.",
    true,
    "\\(2\\cdot3 + 3\\cdot2 + (-1)(-1) = 13\\)."
   ],
   [
    "Công bằng \\(|\\vec F|\\cdot|\\overrightarrow{AB}| = 14\\) J.",
    false,
    "Chỉ đúng khi lực cùng hướng dịch chuyển; ở đây \\(\\cos\\varphi = \\frac{13}{14}\\)."
   ],
   [
    "Lực vuông góc với hướng dịch chuyển.",
    false,
    "Tích vô hướng bằng 13, khác 0."
   ]
  ]
 },
 "12-9": {
  "stem": "Thời gian giao vải (ngày) của nhà cung cấp X trong 40 đơn hàng: \\([2;\\,4)\\): 4 đơn, \\([4;\\,6)\\): 16 đơn, \\([6;\\,8)\\): 14 đơn, \\([8;\\,10)\\): 6 đơn.",
  "items": [
   [
    "Khoảng biến thiên là 8 ngày.",
    true,
    "\\(10 - 2 = 8\\)."
   ],
   [
    "\\(Q_1 = 4{,}75\\).",
    true,
    "\\(\\frac n4 = 10\\) thuộc nhóm \\([4;\\,6)\\): \\(Q_1 = 4 + \\frac{10 - 4}{16}\\cdot2 = 4{,}75\\)."
   ],
   [
    "\\(Q_3\\) thuộc nhóm \\([8;\\,10)\\).",
    false,
    "\\(\\frac{3n}{4} = 30\\); tần số tích lũy 4, 20, 34: \\(Q_3\\) thuộc nhóm \\([6;\\,8)\\)."
   ],
   [
    "Khoảng tứ phân vị khoảng 2,68 ngày.",
    true,
    "\\(Q_3 = 6 + \\frac{30 - 20}{14}\\cdot2 \\approx 7{,}43\\), nên \\(\\Delta_Q \\approx 7{,}43 - 4{,}75 = 2{,}68\\)."
   ]
  ]
 },
 "12-10": {
  "stem": "Lợi nhuận tháng (%) của quỹ đầu tư A trong 20 tháng: \\([-2;\\,0)\\): 2 tháng, \\([0;\\,2)\\): 6 tháng, \\([2;\\,4)\\): 8 tháng, \\([4;\\,6)\\): 4 tháng.",
  "items": [
   [
    "Lợi nhuận trung bình là 2,4% mỗi tháng.",
    true,
    "\\(\\frac{2(-1) + 6\\cdot1 + 8\\cdot3 + 4\\cdot5}{20} = \\frac{48}{20}\\)."
   ],
   [
    "Phương sai là 3,24.",
    true,
    "\\(\\frac{2 + 6 + 72 + 100}{20} - 2{,}4^2 = 9 - 5{,}76\\)."
   ],
   [
    "Độ lệch chuẩn là 3,24%.",
    false,
    "Độ lệch chuẩn là \\(\\sqrt{3{,}24} = 1{,}8\\)%."
   ],
   [
    "Quỹ B có cùng lợi nhuận trung bình, độ lệch chuẩn 3% thì quỹ B ít rủi ro hơn quỹ A.",
    false,
    "Độ lệch chuẩn lớn hơn nghĩa là lợi nhuận dao động nhiều hơn: B rủi ro hơn."
   ]
  ]
 },
 "12-11": {
  "stem": "Nước chảy vào một bể với tốc độ \\(v(t) = 3t^2 + 2t\\) (lít/phút). Lúc \\(t = 0\\) bể có sẵn 10 lít. Gọi \\(V(t)\\) là lượng nước trong bể sau \\(t\\) phút.",
  "items": [
   [
    "\\(V'(t) = v(t)\\).",
    true,
    "Tốc độ thay đổi lượng nước là tốc độ chảy vào."
   ],
   [
    "\\(V(t) = t^3 + t^2 + 10\\).",
    true,
    "Nguyên hàm \\(t^3 + t^2 + C\\), và \\(V(0) = 10\\) cho \\(C = 10\\)."
   ],
   [
    "Sau 2 phút bể có 12 lít.",
    false,
    "\\(V(2) = 8 + 4 + 10 = 22\\) lít."
   ],
   [
    "\\(\\int(3t^2 + 2t)\\,dt = 6t + 2 + C\\).",
    false,
    "Đó là đạo hàm. Nguyên hàm là \\(t^3 + t^2 + C\\)."
   ]
  ]
 },
 "12-12": {
  "stem": "Vận tốc của một thang máy là \\(v(t) = 6t - 3t^2\\) (m/s) với \\(0 \\le t \\le 3\\), chiều dương hướng lên.",
  "items": [
   [
    "Thang đi lên trong 2 giây đầu.",
    true,
    "\\(v(t) = 3t(2 - t) \\ge 0\\) khi \\(0 \\le t \\le 2\\)."
   ],
   [
    "Trong 2 giây đầu thang lên được 4 m.",
    true,
    "\\(\\int_0^2(6t - 3t^2)\\,dt = \\left[3t^2 - t^3\\right]_0^2 = 4\\)."
   ],
   [
    "\\(\\int_0^3 v(t)\\,dt = 0\\) nên trong 3 giây thang không di chuyển.",
    false,
    "Thang lên 4 m rồi xuống 4 m; tích phân bằng 0 chỉ cho biết thang trở về chỗ cũ."
   ],
   [
    "Quãng đường thang đi được trong 3 giây là 8 m.",
    true,
    "\\(\\int_0^3|v(t)|\\,dt = 4 + 4 = 8\\)."
   ]
  ]
 },
 "12-13": {
  "stem": "Một chiếc bình gốm có hình khối tròn xoay, sinh ra khi quay phần mặt phẳng giới hạn bởi \\(y = \\sqrt x\\), trục \\(Ox\\), \\(x = 0\\) và \\(x = 4\\) quanh trục \\(Ox\\) (đơn vị dm).",
  "items": [
   [
    "Thể tích bình là \\(V = \\pi\\int_0^4(\\sqrt x)^2\\,dx\\).",
    true,
    "Mặt cắt tại \\(x\\) là hình tròn bán kính \\(\\sqrt x\\)."
   ],
   [
    "Bình chứa khoảng 25,1 lít.",
    true,
    "\\(V = \\pi\\left[\\frac{x^2}{2}\\right]_0^4 = 8\\pi \\approx 25{,}1\\) dm³."
   ],
   [
    "\\(V = \\pi\\int_0^4\\sqrt x\\,dx\\).",
    false,
    "Phải bình phương bán kính: diện tích mặt cắt là \\(\\pi(\\sqrt x)^2\\)."
   ],
   [
    "Bình chứa được 30 lít nước.",
    false,
    "Thể tích chỉ khoảng 25,1 lít."
   ]
  ]
 },
 "12-14": {
  "stem": "Một tấm pin trên mái nhà nằm trong mặt phẳng \\((P)\\) đi qua ba điểm \\(A(2;\\,0;\\,0)\\), \\(B(0;\\,4;\\,0)\\), \\(C(0;\\,0;\\,3)\\) (đơn vị mét).",
  "items": [
   [
    "Phương trình \\((P)\\) là \\(6x + 3y + 4z - 12 = 0\\).",
    true,
    "Đoạn chắn \\(\\frac x2 + \\frac y4 + \\frac z3 = 1\\), nhân 12."
   ],
   [
    "Một vectơ pháp tuyến của \\((P)\\) là \\((2;\\,4;\\,3)\\).",
    false,
    "Pháp tuyến là \\((6;\\,3;\\,4)\\); \\((2;\\,4;\\,3)\\) chỉ là ba đoạn chắn."
   ],
   [
    "Điểm \\((1;\\,2;\\,0)\\) nằm trên \\((P)\\).",
    true,
    "\\(6 + 6 + 0 - 12 = 0\\)."
   ],
   [
    "Khoảng cách từ gốc \\(O\\) tới \\((P)\\) khoảng 1,54 m.",
    true,
    "\\(\\frac{|-12|}{\\sqrt{36 + 9 + 16}} = \\frac{12}{\\sqrt{61}} \\approx 1{,}54\\)."
   ]
  ]
 },
 "12-15": {
  "stem": "Một tia laser phát ra từ \\(A(1;\\,2;\\,0)\\) theo hướng \\(\\vec u = (2;\\,-1;\\,3)\\) và chiếu tới tấm chắn nằm trong mặt phẳng \\(z = 6\\) (đơn vị mét).",
  "items": [
   [
    "Tia nằm trên đường thẳng \\(x = 1 + 2t,\\ y = 2 - t,\\ z = 3t\\).",
    true,
    "Qua \\(A\\), chỉ phương \\(\\vec u\\)."
   ],
   [
    "Tia gặp tấm chắn tại \\((5;\\,0;\\,6)\\).",
    true,
    "\\(3t = 6 \\Rightarrow t = 2\\)."
   ],
   [
    "Điểm \\((3;\\,1;\\,4)\\) nằm trên tia.",
    false,
    "\\(x = 3\\) cho \\(t = 1\\), khi đó \\(z = 3 \\ne 4\\)."
   ],
   [
    "Quãng đường tia đi từ \\(A\\) tới tấm chắn là \\(2\\sqrt{14}\\) m.",
    true,
    "\\(t = 2\\), nên quãng đường bằng \\(2|\\vec u| = 2\\sqrt{14} \\approx 7{,}48\\)."
   ]
  ]
 },
 "12-16": {
  "stem": "Mặt đất là mặt phẳng \\((Oxy)\\). Một tấm pin nằm trong mặt phẳng \\((P): x + z - 3 = 0\\). Ánh nắng chiếu theo hướng \\(\\vec u = (0;\\,1;\\,-1)\\).",
  "items": [
   [
    "Góc giữa tấm pin và mặt đất là \\(45^\\circ\\).",
    true,
    "\\(\\cos\\varphi = \\frac{|(1;\\,0;\\,1)\\cdot(0;\\,0;\\,1)|}{\\sqrt2\\cdot1} = \\frac{1}{\\sqrt2}\\)."
   ],
   [
    "Góc giữa tia nắng và tấm pin là \\(30^\\circ\\).",
    true,
    "\\(\\sin\\varphi = \\frac{|\\vec u\\cdot\\vec n|}{|\\vec u||\\vec n|} = \\frac{1}{\\sqrt2\\cdot\\sqrt2} = \\frac12\\)."
   ],
   [
    "Góc giữa tia nắng và tấm pin được tính bằng \\(\\cos\\varphi = \\frac{|\\vec u\\cdot\\vec n|}{|\\vec u||\\vec n|}\\).",
    false,
    "Với đường thẳng và mặt phẳng dùng \\(\\sin\\), vì góc với pháp tuyến phụ với góc cần tìm."
   ],
   [
    "Nắng chiếu theo hướng \\((1;\\,0;\\,-1)\\) thì vuông góc với tấm pin.",
    false,
    "\\((1;\\,0;\\,-1)\\cdot(1;\\,0;\\,1) = 0\\): hướng đó song song với tấm pin."
   ]
  ]
 },
 "12-17": {
  "stem": "Một trạm phát sóng đặt tại \\(I(1;\\,2;\\,3)\\), phủ sóng mọi điểm cách nó không quá 5 km. Mặt đất là mặt phẳng \\(z = 0\\) (đơn vị km).",
  "items": [
   [
    "Biên vùng phủ sóng là mặt cầu \\((x - 1)^2 + (y - 2)^2 + (z - 3)^2 = 25\\).",
    true,
    "Tâm \\(I\\), bán kính 5."
   ],
   [
    "Một máy bay ở \\((1;\\,2;\\,9)\\) nằm trong vùng phủ sóng.",
    false,
    "Máy bay cách \\(I\\) đúng 6 km, xa hơn 5 km."
   ],
   [
    "Vùng phủ sóng trên mặt đất là hình tròn bán kính 4 km.",
    true,
    "\\(d(I, z = 0) = 3\\), nên \\(r = \\sqrt{25 - 9} = 4\\)."
   ],
   [
    "Mặt phẳng \\(z = 8\\) tiếp xúc với mặt cầu.",
    true,
    "Khoảng cách từ \\(I\\) tới mặt phẳng là \\(8 - 3 = 5 = R\\)."
   ]
  ]
 },
 "12-18": {
  "stem": "Một hộp có 5 thẻ đỏ và 3 thẻ xanh. Rút lần lượt hai thẻ, không hoàn lại.",
  "items": [
   [
    "Xác suất lần hai ra đỏ, biết lần một ra đỏ, là \\(\\frac47\\).",
    true,
    "Còn 7 thẻ, trong đó 4 thẻ đỏ."
   ],
   [
    "Xác suất cả hai thẻ đều đỏ là \\(\\frac{5}{14}\\).",
    true,
    "Công thức nhân: \\(\\frac58\\cdot\\frac47 = \\frac{20}{56}\\)."
   ],
   [
    "Xác suất lần hai ra đỏ (chưa biết lần một) là \\(\\frac47\\).",
    false,
    "Cộng hai nhánh: \\(\\frac58\\cdot\\frac47 + \\frac38\\cdot\\frac57 = \\frac{35}{56} = \\frac58\\)."
   ],
   [
    "Hai biến cố \"lần một ra đỏ\" và \"lần hai ra đỏ\" độc lập.",
    false,
    "\\(P(\\text{lần hai đỏ}\\mid\\text{lần một đỏ}) = \\frac47 \\ne \\frac58\\)."
   ]
  ]
 },
 "12-19": {
  "stem": "30% số thư gửi tới một hộp thư là thư rác. Bộ lọc gắn nhãn \"rác\" cho 95% thư rác, nhưng cũng gắn nhầm nhãn đó cho 2% thư thường.",
  "items": [
   [
    "Xác suất một thư bất kì bị gắn nhãn \"rác\" là 0,299.",
    true,
    "Toàn phần: \\(0{,}3\\cdot0{,}95 + 0{,}7\\cdot0{,}02 = 0{,}299\\)."
   ],
   [
    "Một thư đã bị gắn nhãn \"rác\" thì xác suất nó thật sự là thư rác khoảng 0,953.",
    true,
    "Bayes: \\(\\frac{0{,}285}{0{,}299} \\approx 0{,}953\\)."
   ],
   [
    "Trong các thư bị gắn nhãn \"rác\", chỉ khoảng 2% là thư thường.",
    false,
    "\\(\\frac{0{,}014}{0{,}299} \\approx 4{,}7\\%\\). Con số 2% tính trong các thư thường, không phải trong các thư bị gắn nhãn."
   ],
   [
    "Một thư không bị gắn nhãn thì xác suất nó là thư rác khoảng 0,021.",
    true,
    "\\(\\frac{0{,}3\\cdot0{,}05}{0{,}701} \\approx 0{,}021\\)."
   ]
  ]
 }
};
