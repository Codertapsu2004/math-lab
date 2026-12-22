import type { ApplySet } from './apply';
/** Tạo từ bản soạn, không sửa tay. */
export const APPLY11: Record<string, ApplySet> = {
 "11-1": {
  "stem": "Bánh trước của một xe đạp có bán kính 30 cm. Nhìn từ bên phải xe, khi xe chạy về phía trước thì bánh xe quay theo chiều kim đồng hồ. Xe chạy cho tới khi bánh trước quay đúng 5 vòng. Gọi \\(M\\) là một điểm trên vành bánh.",
  "items": [
   [
    "Góc lượng giác mà bánh xe quay được có số đo \\(-10\\pi\\) rad.",
    true,
    "Mỗi vòng là \\(2\\pi\\); quay theo chiều kim đồng hồ là chiều âm."
   ],
   [
    "Xe đi được \\(3\\pi\\) m, khoảng 9,42 m.",
    true,
    "Độ dài cung \\(l = R\\alpha = 30\\cdot10\\pi = 300\\pi\\) cm \\(= 3\\pi\\) m."
   ],
   [
    "Góc \\(10\\pi\\) rad bằng \\(3600^\\circ\\).",
    false,
    "\\(\\pi\\) rad \\(= 180^\\circ\\), nên \\(10\\pi\\) rad \\(= 1800^\\circ\\)."
   ],
   [
    "Sau 5 vòng, điểm \\(M\\) ở vị trí khác vị trí ban đầu.",
    false,
    "Quay nguyên vòng thì điểm cuối trùng điểm đầu: các góc hơn kém nhau \\(k2\\pi\\)."
   ]
  ]
 },
 "11-2": {
  "stem": "Hai âm thoa cùng phát âm, mô tả bởi \\(u_1 = \\sin(880\\pi t)\\) và \\(u_2 = \\sin(876\\pi t)\\) (\\(t\\) tính bằng giây). Tai nghe âm tổng hợp \\(u = u_1 + u_2\\).",
  "items": [
   [
    "\\(u = 2\\sin(878\\pi t)\\cos(2\\pi t)\\).",
    true,
    "Công thức \\(\\sin a + \\sin b = 2\\sin\\frac{a + b}{2}\\cos\\frac{a - b}{2}\\)."
   ],
   [
    "Biên độ của âm tổng hợp không vượt quá 2.",
    true,
    "\\(|u| \\le 2|\\cos 2\\pi t| \\le 2\\)."
   ],
   [
    "Tai nghe âm to lên rồi nhỏ đi 4 lần mỗi giây.",
    false,
    "Biên độ \\(|2\\cos 2\\pi t|\\) lặp lại sau 0,5 s, nên âm to nhỏ 2 lần mỗi giây."
   ],
   [
    "Tại \\(t = 0{,}25\\) s, âm tổng hợp im lặng.",
    true,
    "\\(\\cos(2\\pi\\cdot0{,}25) = \\cos\\frac\\pi2 = 0\\), nên \\(u = 0\\)."
   ]
  ]
 },
 "11-3": {
  "stem": "Mực nước ở một cảng biển được mô tả bởi \\(h(t) = 2\\sin\\frac{\\pi t}{6} + 4\\) (mét), với \\(t\\) là số giờ tính từ 0 giờ.",
  "items": [
   [
    "Mực nước thay đổi tuần hoàn với chu kì 12 giờ.",
    true,
    "\\(T = \\frac{2\\pi}{\\pi/6} = 12\\)."
   ],
   [
    "Mực nước cao nhất là 6 m, lúc 3 giờ.",
    true,
    "\\(\\sin\\frac{\\pi t}{6} = 1\\) khi \\(t = 3\\), lúc đó \\(h = 6\\)."
   ],
   [
    "Mực nước thấp nhất là 0 m.",
    false,
    "\\(\\sin\\) nhỏ nhất bằng \\(-1\\), nên \\(h\\) nhỏ nhất là \\(-2 + 4 = 2\\) m."
   ],
   [
    "Từ 3 giờ đến 9 giờ mực nước tăng dần.",
    false,
    "Trong khoảng đó \\(\\frac{\\pi t}{6}\\) đi từ \\(\\frac\\pi2\\) tới \\(\\frac{3\\pi}2\\), \\(\\sin\\) giảm, nên nước rút dần."
   ]
  ]
 },
 "11-4": {
  "stem": "Mực nước ở cảng là \\(h(t) = 3\\cos\\frac{\\pi t}{6} + 5\\) (mét, \\(t\\) là giờ trong ngày, \\(0 \\le t \\le 24\\)). Một tàu chỉ vào cảng được khi mực nước ít nhất 3,5 m.",
  "items": [
   [
    "\\(h(t) = 3{,}5 \\iff \\cos\\frac{\\pi t}{6} = -\\frac12\\).",
    true,
    "\\(3\\cos\\frac{\\pi t}{6} = -1{,}5\\)."
   ],
   [
    "Trong một ngày có đúng 2 thời điểm mực nước bằng 3,5 m.",
    false,
    "\\(\\frac{\\pi t}{6} = \\pm\\frac{2\\pi}{3} + k2\\pi\\) cho \\(t = \\pm4 + 12k\\): trong \\([0;\\,24]\\) có 4 thời điểm 4, 8, 16, 20 giờ."
   ],
   [
    "Lúc 6 giờ sáng tàu vào cảng được.",
    false,
    "\\(h(6) = 3\\cos\\pi + 5 = 2\\) m, thấp hơn 3,5 m."
   ],
   [
    "Từ 8 giờ đến 16 giờ tàu vào cảng được.",
    true,
    "Trong khoảng đó \\(\\cos\\frac{\\pi t}{6} \\ge -\\frac12\\), nên \\(h \\ge 3{,}5\\)."
   ]
  ]
 },
 "11-5": {
  "stem": "Gửi 50 triệu đồng với lãi kép 8% mỗi năm. Gọi \\(u_n\\) là số tiền (triệu đồng) sau \\(n\\) năm.",
  "items": [
   [
    "\\(u_1 = 54\\).",
    true,
    "\\(50\\cdot1{,}08 = 54\\)."
   ],
   [
    "Hệ thức truy hồi là \\(u_{n+1} = u_n + 4\\).",
    false,
    "Lãi tính trên cả số tiền đã có: \\(u_{n+1} = 1{,}08\\,u_n\\)."
   ],
   [
    "\\(u_3 \\approx 62{,}99\\).",
    true,
    "\\(50\\cdot1{,}08^3 = 62{,}9856\\)."
   ],
   [
    "Dãy \\((u_n)\\) bị chặn trên bởi 100.",
    false,
    "\\(u_n = 50\\cdot1{,}08^n\\) tăng mãi, ví dụ \\(u_{10} \\approx 107{,}9\\)."
   ]
  ]
 },
 "11-6": {
  "stem": "Một rạp hát có 20 hàng ghế. Hàng đầu có 15 ghế, mỗi hàng sau nhiều hơn hàng liền trước 2 ghế.",
  "items": [
   [
    "Hàng thứ 10 có 33 ghế.",
    true,
    "\\(u_{10} = 15 + 9\\cdot2 = 33\\)."
   ],
   [
    "Hàng cuối có 55 ghế.",
    false,
    "\\(u_{20} = 15 + 19\\cdot2 = 53\\)."
   ],
   [
    "Rạp có tất cả 680 ghế.",
    true,
    "\\(S_{20} = \\frac{20(15 + 53)}{2} = 680\\)."
   ],
   [
    "Có một hàng có đúng 40 ghế.",
    false,
    "\\(15 + 2(n - 1)\\) luôn là số lẻ."
   ]
  ]
 },
 "11-7": {
  "stem": "Một loại vi khuẩn cứ 20 phút phân đôi một lần. Ban đầu có 1000 con.",
  "items": [
   [
    "Số vi khuẩn sau mỗi lần phân đôi lập thành cấp số nhân công bội 2.",
    true,
    "Mỗi lần số vi khuẩn nhân 2."
   ],
   [
    "Sau 2 giờ có 64 000 con.",
    true,
    "2 giờ là 6 lần phân đôi: \\(1000\\cdot2^6 = 64\\,000\\)."
   ],
   [
    "Sau 1 giờ có 6000 con.",
    false,
    "1 giờ là 3 lần: \\(1000\\cdot2^3 = 8000\\)."
   ],
   [
    "Phải hơn 4 giờ thì số vi khuẩn mới vượt 1 triệu con.",
    false,
    "\\(1000\\cdot2^{10} = 1\\,024\\,000\\): sau 10 lần, tức 200 phút (3 giờ 20 phút), đã vượt 1 triệu."
   ]
  ]
 },
 "11-8": {
  "stem": "Thời gian dùng điện thoại mỗi ngày (giờ) của 40 học sinh: nhóm \\([0;\\,2)\\) có 6 bạn, \\([2;\\,4)\\) có 14 bạn, \\([4;\\,6)\\) có 12 bạn, \\([6;\\,8)\\) có 8 bạn.",
  "items": [
   [
    "Cỡ mẫu là 40.",
    true,
    "\\(6 + 14 + 12 + 8 = 40\\)."
   ],
   [
    "Giá trị đại diện của nhóm \\([2;\\,4)\\) là 3.",
    true,
    "Trung điểm \\(\\frac{2 + 4}{2} = 3\\)."
   ],
   [
    "Có 32 học sinh dùng điện thoại từ 4 giờ trở lên mỗi ngày.",
    false,
    "Từ 4 giờ trở lên là hai nhóm cuối: \\(12 + 8 = 20\\) bạn."
   ],
   [
    "Một bạn dùng đúng 4 giờ được đếm vào nhóm \\([2;\\,4)\\).",
    false,
    "Mút phải không thuộc nhóm, nên 4 giờ thuộc nhóm \\([4;\\,6)\\)."
   ]
  ]
 },
 "11-9": {
  "stem": "Thu nhập tháng (triệu đồng) của 50 hộ gia đình: \\([5;\\,10)\\): 8 hộ, \\([10;\\,15)\\): 20 hộ, \\([15;\\,20)\\): 12 hộ, \\([20;\\,25)\\): 6 hộ, \\([25;\\,30)\\): 4 hộ.",
  "items": [
   [
    "Thu nhập trung bình khoảng 15,3 triệu đồng.",
    true,
    "\\(\\frac{8\\cdot7{,}5 + 20\\cdot12{,}5 + 12\\cdot17{,}5 + 6\\cdot22{,}5 + 4\\cdot27{,}5}{50} = \\frac{765}{50} = 15{,}3\\)."
   ],
   [
    "Nhóm chứa trung vị là \\([15;\\,20)\\).",
    false,
    "\\(\\frac n2 = 25\\); tần số tích lũy 8, 28: nhóm đầu tiên đạt 25 là \\([10;\\,15)\\)."
   ],
   [
    "Trung vị khoảng 14,25 triệu đồng.",
    true,
    "\\(M_e = 10 + \\frac{25 - 8}{20}\\cdot5 = 14{,}25\\)."
   ],
   [
    "Mốt lớn hơn thu nhập trung bình.",
    false,
    "\\(M_o = 10 + \\frac{20 - 8}{(20 - 8) + (20 - 12)}\\cdot5 = 13\\), nhỏ hơn 15,3."
   ]
  ]
 },
 "11-10": {
  "stem": "Một chiếc lều có dạng hình chóp \\(S.ABCD\\), đáy \\(ABCD\\) là hình bình hành tâm \\(O\\) nằm trên mặt đất. Gọi \\(M\\) là trung điểm của \\(SC\\).",
  "items": [
   [
    "Giao tuyến của hai mặt phẳng \\((SAC)\\) và \\((SBD)\\) là đường thẳng \\(SO\\).",
    true,
    "\\(S\\) và \\(O\\) là hai điểm chung của hai mặt phẳng."
   ],
   [
    "Bốn điểm \\(S, A, B, C\\) cùng nằm trong một mặt phẳng.",
    false,
    "\\(S\\) không nằm trong mặt đáy \\((ABC)\\)."
   ],
   [
    "Giao điểm của \\(AM\\) với mặt phẳng \\((SBD)\\) là giao điểm của \\(AM\\) và \\(SO\\).",
    true,
    "\\(AM\\) nằm trong \\((SAC)\\); \\((SAC)\\) cắt \\((SBD)\\) theo \\(SO\\), và \\(AM, SO\\) cắt nhau trong \\((SAC)\\)."
   ],
   [
    "Giao tuyến của \\((SAB)\\) và \\((SCD)\\) là đường thẳng \\(SO\\).",
    false,
    "\\(O\\) không thuộc mặt phẳng \\((SAB)\\), nên \\(SO\\) không nằm trong \\((SAB)\\)."
   ]
  ]
 },
 "11-11": {
  "stem": "Mái một nhà kho có dạng hình chóp \\(S.ABCD\\), đáy \\(ABCD\\) là hình thang với \\(AB \\parallel CD\\). Gọi \\(M, N\\) lần lượt là trung điểm của \\(SA, SB\\).",
  "items": [
   [
    "\\(MN \\parallel AB\\).",
    true,
    "\\(MN\\) là đường trung bình của tam giác \\(SAB\\)."
   ],
   [
    "\\(MN \\parallel CD\\).",
    true,
    "\\(MN \\parallel AB\\) và \\(AB \\parallel CD\\), hai đường cùng song song với đường thứ ba."
   ],
   [
    "\\(SA\\) và \\(BC\\) song song với nhau.",
    false,
    "\\(SA\\) và \\(BC\\) không cùng nằm trong một mặt phẳng nào: chúng chéo nhau."
   ],
   [
    "Giao tuyến của \\((SAB)\\) và \\((SCD)\\) cắt đường thẳng \\(AB\\).",
    false,
    "Hai mặt chứa hai đường song song \\(AB, CD\\), nên giao tuyến là đường qua \\(S\\) song song với \\(AB\\)."
   ]
  ]
 },
 "11-12": {
  "stem": "Hình chóp \\(S.ABCD\\) có đáy \\(ABCD\\) là hình bình hành. Gọi \\(M, N\\) lần lượt là trung điểm của \\(SA, SD\\).",
  "items": [
   [
    "\\(MN \\parallel AD\\).",
    true,
    "Đường trung bình của tam giác \\(SAD\\)."
   ],
   [
    "\\(MN \\parallel (ABCD)\\).",
    true,
    "\\(MN\\) không nằm trong \\((ABCD)\\) và song song với \\(AD \\subset (ABCD)\\)."
   ],
   [
    "\\(MN \\parallel (SAD)\\).",
    false,
    "\\(MN\\) nằm trong mặt phẳng \\((SAD)\\)."
   ],
   [
    "Mặt phẳng \\((MNC)\\) đi qua điểm \\(B\\).",
    true,
    "\\(MN \\parallel BC\\) (cùng song song với \\(AD\\)), nên \\(M, N, B, C\\) cùng nằm trong một mặt phẳng."
   ]
  ]
 },
 "11-13": {
  "stem": "Sàn các tầng của một tòa nhà là các mặt phẳng song song, các tầng cao bằng nhau. Một cầu thang thẳng nối sàn tầng 1 với sàn tầng 3 dài 12 m.",
  "items": [
   [
    "Đoạn cầu thang nằm giữa sàn tầng 1 và sàn tầng 2 dài 6 m.",
    true,
    "Định lí Thalès: các mặt song song cách đều chắn trên cát tuyến các đoạn bằng nhau."
   ],
   [
    "Một bức tường phẳng cắt hai sàn liên tiếp theo hai đường thẳng song song.",
    true,
    "Mặt phẳng cắt hai mặt song song theo hai giao tuyến song song."
   ],
   [
    "Một dây cáp thẳng nối sàn tầng 1 với sàn tầng 4 thì phần dây giữa sàn tầng 2 và tầng 3 bằng nửa dây.",
    false,
    "Bốn sàn cách đều chia dây thành ba đoạn bằng nhau, nên phần đó bằng \\(\\frac13\\) dây."
   ],
   [
    "Mặt phẳng sàn tầng 2 cắt mặt phẳng sàn tầng 3.",
    false,
    "Hai mặt phẳng song song không có điểm chung."
   ]
  ]
 },
 "11-14": {
  "stem": "Dưới nắng (các tia sáng song song), khung cửa sổ hình chữ nhật \\(ABCD\\) với \\(AB = 1{,}2\\) m, \\(BC = 0{,}8\\) m in bóng xuống sàn thành hình \\(A' B' C' D'\\). Gọi \\(M\\) là trung điểm \\(AB\\), \\(M'\\) là bóng của \\(M\\).",
  "items": [
   [
    "\\(A' B' C' D'\\) là hình bình hành.",
    true,
    "Phép chiếu song song biến hai cạnh song song thành hai đoạn song song."
   ],
   [
    "\\(M'\\) là trung điểm của \\(A' B'\\).",
    true,
    "Phép chiếu song song giữ tỉ số trên một đường thẳng."
   ],
   [
    "Bóng \\(A' B'\\) luôn dài đúng 1,2 m.",
    false,
    "Phép chiếu song song không giữ độ dài; bóng dài ngắn theo hướng nắng."
   ],
   [
    "Bóng \\(A' B' C' D'\\) luôn là hình chữ nhật.",
    false,
    "Góc không được giữ, nên bóng có thể là hình bình hành không vuông."
   ]
  ]
 },
 "11-15": {
  "stem": "Thả một quả bóng từ độ cao 8 m. Mỗi lần chạm đất, bóng nảy lên bằng một nửa độ cao lần trước.",
  "items": [
   [
    "Độ cao lần nảy thứ \\(n\\) là \\(8\\cdot\\left(\\frac12\\right)^n\\) m.",
    true,
    "Lần đầu \\(4\\), rồi \\(2, 1, \\ldots\\): cấp số nhân \\(u_1 = 4, q = \\frac12\\)."
   ],
   [
    "Độ cao các lần nảy có giới hạn bằng 0.",
    true,
    "\\(\\lim q^n = 0\\) với \\(|q| < 1\\)."
   ],
   [
    "Tổng các độ cao nảy lên là 16 m.",
    false,
    "\\(S = \\frac{4}{1 - \\frac12} = 8\\) m."
   ],
   [
    "Tổng quãng đường bóng đi được là 24 m.",
    true,
    "Rơi 8 m ban đầu, mỗi lần nảy đi lên rồi rơi xuống: \\(8 + 2\\cdot8 = 24\\)."
   ]
  ]
 },
 "11-16": {
  "stem": "Một bể chứa 1000 lít nước sạch. Người ta bơm vào bể nước muối nồng độ 30 g/l với tốc độ 20 lít mỗi phút. Sau \\(t\\) phút, nồng độ muối trong bể là \\(C(t) = \\frac{30t}{t + 50}\\) (g/l).",
  "items": [
   [
    "Sau 50 phút nồng độ muối đạt 20 g/l.",
    false,
    "\\(C(50) = \\frac{1500}{100} = 15\\) g/l."
   ],
   [
    "\\(\\lim_{t\\to+\\infty}C(t) = 30\\).",
    true,
    "Chia tử và mẫu cho \\(t\\): \\(\\frac{30}{1 + 50/t} \\to 30\\)."
   ],
   [
    "Có lúc nồng độ trong bể vượt 30 g/l.",
    false,
    "\\(C(t) = 30 - \\frac{1500}{t + 50} < 30\\) với mọi \\(t \\ge 0\\)."
   ],
   [
    "Sau 100 phút nồng độ là 20 g/l.",
    true,
    "\\(C(100) = \\frac{3000}{150} = 20\\)."
   ]
  ]
 },
 "11-17": {
  "stem": "Phí gửi xe (nghìn đồng) theo số giờ \\(x\\) là \\(f(x) = 5\\) khi \\(0 < x \\le 2\\) và \\(f(x) = 3x + m\\) khi \\(x > 2\\).",
  "items": [
   [
    "\\(\\lim_{x\\to2^-}f(x) = 5\\).",
    true,
    "Bên trái 2 hàm hằng bằng 5."
   ],
   [
    "\\(f\\) liên tục tại \\(x = 2\\) khi \\(m = -1\\).",
    true,
    "\\(\\lim_{x\\to2^+}f(x) = 6 + m\\), cần bằng \\(f(2) = 5\\)."
   ],
   [
    "Với \\(m = 0\\), \\(f\\) liên tục tại \\(x = 2\\).",
    false,
    "Khi đó giới hạn bên phải bằng 6, khác 5: phí nhảy lên đột ngột."
   ],
   [
    "Với \\(m = -1\\), gửi 4 giờ phải trả 12 nghìn đồng.",
    false,
    "\\(f(4) = 3\\cdot4 - 1 = 11\\) nghìn đồng."
   ]
  ]
 },
 "11-18": {
  "stem": "Gửi 200 triệu đồng, lãi suất 6% một năm, kì hạn 3 tháng: mỗi quý lãi 1,5% và lãi nhập vào gốc. Sau \\(t\\) năm, số tiền là \\(T(t) = 200\\cdot1{,}015^{4t}\\) triệu đồng (\\(t\\) có thể không nguyên, ví dụ 2,5 năm là 10 quý).",
  "items": [
   [
    "Sau 1 năm có khoảng 212,27 triệu đồng.",
    true,
    "\\(200\\cdot1{,}015^4 \\approx 212{,}27\\)."
   ],
   [
    "Sau 2 năm rưỡi có khoảng 232,1 triệu đồng.",
    true,
    "\\(t = 2{,}5\\): \\(200\\cdot1{,}015^{10} \\approx 232{,}11\\)."
   ],
   [
    "Tiền lãi thực nhận sau 1 năm đúng bằng 6% số tiền gửi.",
    false,
    "\\(1{,}015^4 \\approx 1{,}0614\\): lãi thực khoảng 6,14%, nhiều hơn 6% vì lãi các quý trước cũng sinh lãi."
   ],
   [
    "Có thể viết \\(T(t) = 200\\cdot1{,}06^{t/4}\\).",
    false,
    "Mỗi năm có 4 quý nên số mũ là \\(4t\\), và cơ số là \\(1{,}015\\) chứ không phải \\(1{,}06\\)."
   ]
  ]
 },
 "11-19": {
  "stem": "Độ pH của dung dịch là \\(\\text{pH} = -\\log[\\text{H}^+]\\), với \\([\\text{H}^+]\\) là nồng độ ion hydro (mol/l). Một mẫu nước có \\([\\text{H}^+] = 2\\cdot10^{-4}\\) mol/l.",
  "items": [
   [
    "Mẫu nước có pH khoảng 3,7.",
    true,
    "\\(-\\log(2\\cdot10^{-4}) = 4 - \\log2 \\approx 3{,}70\\)."
   ],
   [
    "Dung dịch pH 3 có nồng độ ion hydro gấp 10 lần dung dịch pH 4.",
    true,
    "\\(10^{-3} = 10\\cdot10^{-4}\\)."
   ],
   [
    "Pha loãng để nồng độ ion hydro giảm 10 lần thì pH tăng thêm 10.",
    false,
    "\\(-\\log\\frac{x}{10} = -\\log x + 1\\): pH chỉ tăng thêm 1."
   ],
   [
    "Hai dung dịch pH 2 và pH 6 có nồng độ ion hydro chênh nhau 4 lần.",
    false,
    "\\(\\frac{10^{-2}}{10^{-6}} = 10^4\\): chênh nhau 10 000 lần."
   ]
  ]
 },
 "11-20": {
  "stem": "Iốt phóng xạ I-131 có chu kì bán rã 8 ngày. Từ 100 g ban đầu, khối lượng còn lại sau \\(t\\) ngày là \\(m(t) = 100\\cdot\\left(\\frac12\\right)^{t/8}\\) (gam).",
  "items": [
   [
    "Hàm \\(m(t)\\) nghịch biến.",
    true,
    "Hàm mũ cơ số \\(\\frac12 < 1\\)."
   ],
   [
    "Sau 24 ngày còn 12,5 g.",
    true,
    "24 ngày là 3 chu kì: \\(100\\cdot\\frac18 = 12{,}5\\)."
   ],
   [
    "Sau 16 ngày còn 50 g.",
    false,
    "16 ngày là 2 chu kì: còn \\(100\\cdot\\frac14 = 25\\) g."
   ],
   [
    "Đồ thị \\(m(t)\\) cắt trục hoành, tức có lúc chất phóng xạ hết hẳn.",
    false,
    "\\(m(t) > 0\\) với mọi \\(t\\): đồ thị hàm mũ chỉ tiến sát trục hoành."
   ]
  ]
 },
 "11-21": {
  "stem": "Một ô tô mua mới giá 800 triệu đồng, mỗi năm giá trị giảm 10% so với năm trước. Giá trị sau \\(t\\) năm là \\(V(t) = 800\\cdot0{,}9^t\\) triệu đồng.",
  "items": [
   [
    "Sau 2 năm xe còn 648 triệu đồng.",
    true,
    "\\(800\\cdot0{,}81 = 648\\)."
   ],
   [
    "\\(V(t) < 400 \\iff t > \\log_{0{,}9}0{,}5\\).",
    true,
    "\\(0{,}9^t < 0{,}5\\), cơ số nhỏ hơn 1 nên đổi chiều khi lấy lôgarit."
   ],
   [
    "Sau 6 năm giá trị xe đã dưới 400 triệu đồng.",
    false,
    "\\(800\\cdot0{,}9^6 \\approx 425{,}2\\) triệu. Phải sau 7 năm, vì \\(\\log_{0{,}9}0{,}5 \\approx 6{,}58\\)."
   ],
   [
    "Bất phương trình \\(0{,}9^t < 0{,}5\\) tương đương \\(t < \\log_{0{,}9}0{,}5\\).",
    false,
    "Cơ số \\(0{,}9 < 1\\) nên phải đổi chiều."
   ]
  ]
 },
 "11-22": {
  "stem": "Khung một căn phòng là hình lập phương \\(ABCD.A' B' C' D'\\) cạnh 3 m.",
  "items": [
   [
    "Góc giữa hai thanh \\(AA'\\) và \\(BC\\) bằng \\(90^\\circ\\).",
    true,
    "\\(AA' \\parallel BB'\\) và \\(BB' \\perp BC\\)."
   ],
   [
    "Góc giữa \\(AB\\) và \\(B' C'\\) bằng \\(90^\\circ\\).",
    true,
    "\\(B' C' \\parallel BC\\) và \\(AB \\perp BC\\)."
   ],
   [
    "Góc giữa \\(A' B\\) và \\(AC\\) bằng \\(90^\\circ\\).",
    false,
    "\\(A' B \\parallel D' C\\), tam giác \\(ACD'\\) có ba cạnh là ba đường chéo mặt nên đều: góc là \\(60^\\circ\\)."
   ],
   [
    "Góc giữa \\(AD\\) và \\(B' C'\\) bằng \\(90^\\circ\\).",
    false,
    "\\(AD \\parallel B' C'\\), góc bằng \\(0^\\circ\\)."
   ]
  ]
 },
 "11-23": {
  "stem": "Cột cờ \\(SA\\) cao 6 m dựng thẳng đứng tại \\(A\\) trên sân phẳng. Trên sân có \\(B, C\\) với tam giác \\(ABC\\) vuông tại \\(B\\), \\(AB = 3\\) m, \\(BC = 4\\) m. Hai dây néo nối \\(S\\) với \\(B\\) và \\(C\\).",
  "items": [
   [
    "\\(SA \\perp BC\\).",
    true,
    "\\(SA\\) vuông góc với mặt sân nên vuông góc với mọi đường trên sân."
   ],
   [
    "\\(AC \\perp (SAB)\\).",
    false,
    "\\(BC\\) mới vuông góc với \\((SAB)\\), vì \\(BC \\perp AB\\) và \\(BC \\perp SA\\)."
   ],
   [
    "Dây \\(SB\\) vuông góc với \\(BC\\).",
    true,
    "Định lí ba đường vuông góc: \\(BC \\perp AB\\) (hình chiếu của \\(SB\\)) nên \\(BC \\perp SB\\)."
   ],
   [
    "Dây \\(SC\\) dài 11 m.",
    false,
    "\\(AC = 5\\), nên \\(SC = \\sqrt{36 + 25} = \\sqrt{61} \\approx 7{,}8\\) m."
   ]
  ]
 },
 "11-24": {
  "stem": "Thanh gỗ \\(AB\\) của một mái hiên dài 4 m. Đầu \\(A\\) gắn vào tường ở độ cao 3,5 m, đầu \\(B\\) ở độ cao 1,5 m. Gọi \\(H\\) là hình chiếu của \\(A\\) trên mặt phẳng nằm ngang đi qua \\(B\\).",
  "items": [
   [
    "Góc giữa thanh \\(AB\\) và mặt phẳng nằm ngang là \\(30^\\circ\\).",
    true,
    "\\(AH = 2\\) m, \\(\\sin\\varphi = \\frac{AH}{AB} = \\frac12\\)."
   ],
   [
    "Hình chiếu của \\(AB\\) trên mặt phẳng nằm ngang dài khoảng 3,46 m.",
    true,
    "\\(HB = 4\\cos30^\\circ = 2\\sqrt3 \\approx 3{,}46\\)."
   ],
   [
    "Góc giữa thanh \\(AB\\) và phương thẳng đứng là \\(30^\\circ\\).",
    false,
    "Góc đó phụ với \\(30^\\circ\\), bằng \\(60^\\circ\\)."
   ],
   [
    "Thanh gỗ đủ thoải để làm lối đi xe lăn (cần dốc không quá \\(5^\\circ\\)).",
    false,
    "\\(30^\\circ\\) dốc hơn rất nhiều so với \\(5^\\circ\\)."
   ]
  ]
 },
 "11-25": {
  "stem": "Tấm pin mặt trời hình chữ nhật \\(ABCD\\) có \\(AB = 2\\) m, \\(BC = 1\\) m. Mép \\(AB\\) đặt trên mặt đất, mép \\(CD\\) được kê cao 0,5 m so với mặt đất.",
  "items": [
   [
    "Góc giữa tấm pin và mặt đất là \\(30^\\circ\\).",
    true,
    "\\(BC \\perp AB\\), độ cao 0,5 m, nên \\(\\sin\\varphi = \\frac{0{,}5}{1}\\)."
   ],
   [
    "Góc đó bằng góc giữa \\(BC\\) và hình chiếu của \\(BC\\) trên mặt đất.",
    true,
    "\\(BC \\perp AB\\) và theo ba đường vuông góc, hình chiếu của \\(BC\\) cũng vuông góc với \\(AB\\)."
   ],
   [
    "Bóng của tấm pin trên mặt đất (nắng chiếu thẳng đứng) có diện tích 2 m².",
    false,
    "Hình chiếu là hình chữ nhật \\(2\\times\\cos30^\\circ\\), diện tích \\(\\sqrt3 \\approx 1{,}73\\) m²."
   ],
   [
    "Kê mép \\(CD\\) cao 1 m thì góc nghiêng là \\(60^\\circ\\).",
    false,
    "\\(\\sin\\varphi = 1\\): tấm pin dựng đứng, góc \\(90^\\circ\\)."
   ]
  ]
 },
 "11-26": {
  "stem": "Khung một nhà kho là hình lập phương \\(ABCD.A' B' C' D'\\) cạnh 2 m. Các thanh dọc theo các cạnh, các dây căng theo các đường thẳng nêu dưới đây.",
  "items": [
   [
    "Khoảng cách từ \\(A\\) tới mặt phẳng \\((BCC' B')\\) là 2 m.",
    true,
    "\\(AB \\perp (BCC' B')\\) và \\(AB = 2\\)."
   ],
   [
    "Khoảng cách giữa hai thanh \\(AA'\\) và \\(CC'\\) là \\(2\\sqrt2\\) m.",
    true,
    "Hai thanh song song; khoảng cách là đường chéo đáy \\(AC = 2\\sqrt2\\)."
   ],
   [
    "Khoảng cách giữa hai thanh chéo nhau \\(AB\\) và \\(CC'\\) là \\(2\\sqrt2\\) m.",
    false,
    "\\(BC\\) vuông góc với cả hai, là đoạn vuông góc chung: khoảng cách 2 m."
   ],
   [
    "Khoảng cách từ \\(A\\) tới mặt phẳng \\((A' BD)\\) khoảng 1,15 m.",
    true,
    "Tứ diện vuông tại \\(A\\): \\(\\frac{1}{h^2} = \\frac14 + \\frac14 + \\frac14\\), nên \\(h = \\frac{2}{\\sqrt3} \\approx 1{,}15\\)."
   ]
  ]
 },
 "11-27": {
  "stem": "Một chiếc xô có dạng khối chóp cụt đều: đáy là hình vuông cạnh 20 cm, miệng là hình vuông cạnh 30 cm, chiều cao 30 cm.",
  "items": [
   [
    "Diện tích đáy và miệng xô là 400 cm² và 900 cm².",
    true,
    "\\(20^2\\) và \\(30^2\\)."
   ],
   [
    "Thể tích xô là 19 000 cm³, tức 19 lít.",
    true,
    "\\(V = \\frac{30}{3}(400 + 900 + \\sqrt{400\\cdot900}) = 10\\cdot1900 = 19\\,000\\)."
   ],
   [
    "Lấy trung bình hai diện tích đáy nhân chiều cao cho đúng thể tích xô.",
    false,
    "Cách đó cho \\(\\frac{400 + 900}{2}\\cdot30 = 19\\,500\\) cm³, lớn hơn thể tích thật."
   ],
   [
    "Xô đựng vừa 20 lít nước.",
    false,
    "Xô chỉ chứa 19 lít."
   ]
  ]
 },
 "11-28": {
  "stem": "Một tòa nhà lắp hai cảm biến khói. Gọi \\(A\\): \"cảm biến 1 phát hiện khói\", \\(B\\): \"cảm biến 2 phát hiện khói\". Hai cảm biến hoạt động độc lập. Hệ thống báo cháy khi ít nhất một cảm biến phát hiện khói.",
  "items": [
   [
    "Biến cố \"hệ thống báo cháy\" là \\(A \\cup B\\).",
    true,
    "\"Ít nhất một\" là hợp."
   ],
   [
    "Biến cố \"cả hai cảm biến không phát hiện\" là \\(\\overline{A}\\,\\overline{B}\\).",
    true,
    "Giao của hai biến cố đối."
   ],
   [
    "\\(A\\) và \\(B\\) là hai biến cố xung khắc.",
    false,
    "Hai cảm biến hoàn toàn có thể cùng phát hiện khói."
   ],
   [
    "Biến cố \"chỉ đúng một cảm biến phát hiện\" là \\(A \\cap B\\).",
    false,
    "\\(A\\cap B\\) là cả hai cùng phát hiện. \"Đúng một\" là \\(A\\overline{B}\\cup\\overline{A}B\\)."
   ]
  ]
 },
 "11-29": {
  "stem": "Lớp có 40 học sinh: 25 bạn thích bóng đá, 18 bạn thích bóng rổ, 10 bạn thích cả hai môn. Chọn ngẫu nhiên một bạn.",
  "items": [
   [
    "Xác suất chọn được bạn thích bóng đá là \\(\\frac58\\).",
    true,
    "\\(\\frac{25}{40} = \\frac58\\)."
   ],
   [
    "Xác suất chọn được bạn thích ít nhất một môn là \\(\\frac{43}{40}\\).",
    false,
    "Xác suất không thể lớn hơn 1: quên trừ phần chung."
   ],
   [
    "Xác suất chọn được bạn thích ít nhất một môn là \\(\\frac{33}{40}\\).",
    true,
    "\\(P(A\\cup B) = \\frac{25 + 18 - 10}{40} = \\frac{33}{40}\\)."
   ],
   [
    "Xác suất chọn được bạn chỉ thích bóng rổ là \\(\\frac{18}{40}\\).",
    false,
    "Chỉ thích bóng rổ: \\(18 - 10 = 8\\) bạn, xác suất \\(\\frac{8}{40}\\)."
   ]
  ]
 },
 "11-30": {
  "stem": "Hai xạ thủ bắn độc lập, mỗi người một viên vào bia. Xác suất trúng của xạ thủ A là 0,8, của xạ thủ B là 0,7.",
  "items": [
   [
    "Xác suất cả hai cùng trúng là 0,56.",
    true,
    "\\(0{,}8\\cdot0{,}7\\)."
   ],
   [
    "Xác suất có ít nhất một viên trúng là 0,94.",
    true,
    "\\(1 - 0{,}2\\cdot0{,}3 = 0{,}94\\)."
   ],
   [
    "Xác suất đúng một người bắn trúng là 0,5.",
    false,
    "\\(0{,}8\\cdot0{,}3 + 0{,}2\\cdot0{,}7 = 0{,}38\\)."
   ],
   [
    "Xác suất cả hai cùng trượt là 0,1.",
    false,
    "\\(0{,}2\\cdot0{,}3 = 0{,}06\\)."
   ]
  ]
 },
 "11-31": {
  "stem": "Một vật rơi tự do, quãng đường rơi sau \\(t\\) giây là \\(s(t) = 4{,}9t^2\\) (mét).",
  "items": [
   [
    "Vận tốc tức thời tại \\(t = 2\\) là 19,6 m/s.",
    true,
    "\\(s'(t) = 9{,}8t\\), nên \\(s'(2) = 19{,}6\\)."
   ],
   [
    "Vận tốc trung bình từ giây thứ 2 tới giây thứ 3 là 24,5 m/s.",
    true,
    "\\(\\frac{s(3) - s(2)}{1} = 4{,}9(9 - 4) = 24{,}5\\)."
   ],
   [
    "Vận tốc tức thời tại \\(t = 3\\) là 44,1 m/s.",
    false,
    "44,1 là quãng đường \\(s(3)\\). Vận tốc là \\(s'(3) = 29{,}4\\) m/s."
   ],
   [
    "\\(s'(t) = 4{,}9t\\).",
    false,
    "\\((t^2)' = 2t\\), nên \\(s'(t) = 9{,}8t\\)."
   ]
  ]
 },
 "11-32": {
  "stem": "Một cốc trà để nguội trong phòng, nhiệt độ sau \\(t\\) phút là \\(T(t) = 25 + 70e^{-0{,}1t}\\) (°C).",
  "items": [
   [
    "Lúc vừa pha, trà có nhiệt độ 95°C.",
    true,
    "\\(T(0) = 25 + 70 = 95\\)."
   ],
   [
    "\\(T'(t) = -7e^{-0{,}1t}\\).",
    true,
    "Hàm hợp: \\(\\left(e^{-0{,}1t}\\right)' = -0{,}1e^{-0{,}1t}\\), nhân 70."
   ],
   [
    "Nhiệt độ cốc trà tăng dần theo thời gian.",
    false,
    "\\(T'(t) < 0\\) với mọi \\(t\\): trà nguội dần."
   ],
   [
    "Sau 10 phút, trà nguội với tốc độ 7°C mỗi phút.",
    false,
    "\\(T'(10) = -7e^{-1} \\approx -2{,}6\\): tốc độ khoảng 2,6°C mỗi phút."
   ]
  ]
 },
 "11-33": {
  "stem": "Một thang máy đi lên, độ cao (mét) sau \\(t\\) giây là \\(s(t) = -t^3 + 6t^2\\) với \\(0 \\le t \\le 4\\).",
  "items": [
   [
    "Vận tốc tại \\(t = 1\\) là 9 m/s.",
    true,
    "\\(v = s' = -3t^2 + 12t\\), \\(v(1) = 9\\)."
   ],
   [
    "Gia tốc là \\(a(t) = -6t + 12\\).",
    true,
    "\\(a = v' = s''\\)."
   ],
   [
    "Lúc \\(t = 1\\), người trong thang thấy nhẹ đi.",
    false,
    "\\(a(1) = 6 > 0\\): thang đang tăng tốc đi lên, người thấy nặng hơn."
   ],
   [
    "Thang đi nhanh nhất lúc \\(t = 2\\), với vận tốc 12 m/s.",
    true,
    "\\(a(2) = 0\\), \\(v\\) đổi từ tăng sang giảm; \\(v(2) = -12 + 24 = 12\\)."
   ]
  ]
 }
};
