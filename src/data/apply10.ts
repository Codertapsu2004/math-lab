import type { ApplySet } from './apply';
/** Tạo từ bản soạn, không sửa tay. */
export const APPLY10: Record<string, ApplySet> = {
 "10-1": {
  "stem": "Bạn Minh phát biểu: \"Nếu tứ giác \\(ABCD\\) là hình vuông thì nó có hai đường chéo bằng nhau.\" Gọi \\(P\\): \"\\(ABCD\\) là hình vuông\", \\(Q\\): \"\\(ABCD\\) có hai đường chéo bằng nhau\".",
  "items": [
   [
    "Mệnh đề \\(P \\Rightarrow Q\\) đúng.",
    true,
    "Hình vuông là hình chữ nhật nên hai đường chéo bằng nhau."
   ],
   [
    "\\(P\\) là điều kiện cần để có \\(Q\\).",
    false,
    "Trong định lí \\(P \\Rightarrow Q\\), \\(P\\) là điều kiện đủ, \\(Q\\) mới là điều kiện cần."
   ],
   [
    "\"Có hai đường chéo bằng nhau\" là điều kiện cần để \\(ABCD\\) là hình vuông.",
    true,
    "Đã là hình vuông thì chắc chắn có hai đường chéo bằng nhau."
   ],
   [
    "\"Có hai đường chéo bằng nhau\" là điều kiện đủ để \\(ABCD\\) là hình vuông.",
    false,
    "Phản ví dụ: hình chữ nhật không vuông cũng có hai đường chéo bằng nhau."
   ]
  ]
 },
 "10-3": {
  "stem": "Thịt có 20 g đạm và giá 30 nghìn đồng mỗi lạng; đậu phụ có 10 g đạm và giá 8 nghìn đồng mỗi lạng. Một bữa ăn dùng \\(x\\) lạng thịt, \\(y\\) lạng đậu, cần ít nhất 60 g đạm, ăn không quá 4 lạng thịt và không quá 5 lạng đậu. Chi phí là \\(T = 30x + 8y\\) (nghìn đồng).",
  "items": [
   [
    "Các điều kiện là \\(2x + y \\ge 6,\\ 0 \\le x \\le 4,\\ 0 \\le y \\le 5\\).",
    true,
    "\\(20x + 10y \\ge 60\\) chia cho 10 được \\(2x + y \\ge 6\\), cùng giới hạn lượng ăn."
   ],
   [
    "Bữa ăn 1 lạng thịt và 3 lạng đậu thỏa mãn các điều kiện.",
    false,
    "\\(2\\cdot1 + 3 = 5 < 6\\): chưa đủ đạm."
   ],
   [
    "Ăn 3 lạng thịt, không ăn đậu là cách rẻ nhất.",
    false,
    "Cách đó tốn \\(T = 90\\) nghìn, đắt hơn nhiều so với đỉnh \\((0{,}5;\\,5)\\)."
   ],
   [
    "Chi phí nhỏ nhất là 55 nghìn đồng, khi ăn nửa lạng thịt và 5 lạng đậu.",
    true,
    "Miền nghiệm có các đỉnh \\((0{,}5;\\,5), (3;\\,0), (4;\\,0), (4;\\,5)\\), cho \\(T\\) lần lượt 55, 90, 120, 160."
   ]
  ]
 },
 "10-5": {
  "stem": "Một con dốc dài 120 m, đỉnh dốc cao hơn chân dốc 18 m. Gọi \\(\\alpha\\) là góc nghiêng của mặt dốc so với phương nằm ngang. Dùng máy tính cầm tay ở chế độ độ.",
  "items": [
   [
    "\\(\\sin\\alpha = 0{,}15\\).",
    true,
    "\\(\\sin\\alpha = \\frac{18}{120} = 0{,}15\\)."
   ],
   [
    "\\(\\alpha \\approx 8{,}6^\\circ\\).",
    true,
    "Bấm SHIFT sin 0,15 được khoảng \\(8{,}63^\\circ\\)."
   ],
   [
    "Góc giữa mặt dốc và phương thẳng đứng khoảng \\(8{,}6^\\circ\\).",
    false,
    "Góc đó phụ với \\(\\alpha\\): khoảng \\(90^\\circ - 8{,}6^\\circ = 81{,}4^\\circ\\)."
   ],
   [
    "Để máy ở chế độ radian, bấm SHIFT sin 0,15 vẫn ra khoảng 8,6.",
    false,
    "Ở chế độ radian máy cho khoảng 0,15 (radian). Phải để chế độ độ, chữ D trên màn hình."
   ]
  ]
 },
 "10-6": {
  "stem": "Hai điểm \\(A, B\\) trên bờ sông cách nhau 100 m. Từ \\(A\\) và \\(B\\) nhìn một cây \\(C\\) ở bờ bên kia, đo được \\(\\widehat{CAB} = 60^\\circ\\) và \\(\\widehat{CBA} = 75^\\circ\\).",
  "items": [
   [
    "\\(\\widehat{ACB} = 45^\\circ\\).",
    true,
    "\\(180^\\circ - 60^\\circ - 75^\\circ = 45^\\circ\\)."
   ],
   [
    "\\(AC \\approx 136{,}6\\) m.",
    true,
    "Định lí sin: \\(AC = \\frac{AB\\sin 75^\\circ}{\\sin 45^\\circ} \\approx \\frac{100\\cdot0{,}966}{0{,}707} \\approx 136{,}6\\)."
   ],
   [
    "\\(BC \\approx 141{,}4\\) m.",
    false,
    "\\(BC = \\frac{AB\\sin 60^\\circ}{\\sin 45^\\circ} \\approx 122{,}5\\) m."
   ],
   [
    "Khoảng cách từ cây \\(C\\) tới đường thẳng \\(AB\\) khoảng 118,3 m.",
    true,
    "Khoảng cách bằng \\(AC\\sin 60^\\circ \\approx 136{,}6\\cdot0{,}866 \\approx 118{,}3\\) m."
   ]
  ]
 },
 "10-7": {
  "stem": "Một chiếc thuyền chạy với vận tốc 12 km/h hướng Bắc so với mặt nước. Dòng nước chảy về hướng Đông với vận tốc 5 km/h. Gọi \\(\\vec v_1\\) là vận tốc của thuyền so với nước, \\(\\vec v_2\\) là vận tốc của dòng nước.",
  "items": [
   [
    "\\(\\vec v_1, \\vec v_2\\) là đại lượng có hướng, còn thời gian thuyền chạy là đại lượng vô hướng.",
    true,
    "Vận tốc có độ lớn và hướng; thời gian chỉ là một con số."
   ],
   [
    "\\(\\vec v_1\\) và \\(\\vec v_2\\) không cùng phương.",
    true,
    "Hướng Bắc và hướng Đông vuông góc nhau."
   ],
   [
    "Chỉ cần biết \\(|\\vec v_1| = 12\\) km/h là biết đầy đủ chuyển động của thuyền so với nước.",
    false,
    "Còn thiếu hướng chạy."
   ],
   [
    "Hai chiếc thuyền cùng chạy 12 km/h, một chiếc hướng Bắc, một chiếc hướng Nam, có hai vectơ vận tốc bằng nhau.",
    false,
    "Cùng độ lớn nhưng ngược hướng, nên hai vectơ không bằng nhau."
   ]
  ]
 },
 "10-8": {
  "stem": "Hai người kéo một chiếc xe bằng hai sợi dây. Lực kéo \\(\\vec F_1\\) có độ lớn 40 N, \\(\\vec F_2\\) có độ lớn 30 N, hai dây vuông góc với nhau. Gọi \\(\\vec F = \\vec F_1 + \\vec F_2\\) là hợp lực.",
  "items": [
   [
    "Hợp lực được vẽ theo đường chéo của hình chữ nhật dựng trên \\(\\vec F_1, \\vec F_2\\).",
    true,
    "Quy tắc hình bình hành, ở đây là hình chữ nhật vì hai lực vuông góc."
   ],
   [
    "\\(|\\vec F| = 70\\) N.",
    false,
    "Hai lực không cùng hướng nên độ lớn không cộng thẳng."
   ],
   [
    "\\(|\\vec F| = 50\\) N.",
    true,
    "\\(\\sqrt{40^2 + 30^2} = 50\\)."
   ],
   [
    "Muốn giữ xe đứng yên, cần thêm một lực 50 N cùng hướng với \\(\\vec F\\).",
    false,
    "Lực thêm vào phải ngược hướng \\(\\vec F\\) để tổng các lực bằng \\(\\vec 0\\)."
   ]
  ]
 },
 "10-9": {
  "stem": "Máy chiếu đặt tại \\(O\\). Mỗi điểm \\(M\\) trên phim cho ảnh \\(M'\\) trên màn với \\(\\overrightarrow{OM'} = 40\\,\\overrightarrow{OM}\\). Trên phim có một đoạn \\(AB\\) dài 3 cm.",
  "items": [
   [
    "\\(O, M, M'\\) thẳng hàng.",
    true,
    "\\(\\overrightarrow{OM'}\\) cùng phương với \\(\\overrightarrow{OM}\\)."
   ],
   [
    "Ảnh \\(A' B'\\) trên màn dài 120 cm.",
    true,
    "\\(\\overrightarrow{A' B'} = \\overrightarrow{OB'} - \\overrightarrow{OA'} = 40\\overrightarrow{AB}\\), nên dài \\(40\\cdot3 = 120\\) cm."
   ],
   [
    "\\(\\overrightarrow{A' B'}\\) ngược hướng với \\(\\overrightarrow{AB}\\).",
    false,
    "\\(\\overrightarrow{A' B'} = 40\\overrightarrow{AB}\\) với \\(40 > 0\\) nên cùng hướng."
   ],
   [
    "Đổi tỉ số thành 60 thì ảnh của \\(AB\\) vẫn dài 120 cm.",
    false,
    "Ảnh dài \\(60\\cdot3 = 180\\) cm."
   ]
  ]
 },
 "10-10": {
  "stem": "Trên màn hình trò chơi, nhân vật xuất phát tại \\(A(2;\\,3)\\), mỗi giây dịch chuyển theo vectơ \\(\\vec v = (3;\\,4)\\) (đơn vị: ô). Kho báu nằm ở \\(B(14;\\,19)\\).",
  "items": [
   [
    "Sau 2 giây nhân vật ở điểm \\((8;\\,11)\\).",
    true,
    "\\((2;\\,3) + 2(3;\\,4) = (8;\\,11)\\)."
   ],
   [
    "Nhân vật tới kho báu sau 4 giây.",
    true,
    "\\(\\overrightarrow{AB} = (12;\\,16) = 4\\vec v\\)."
   ],
   [
    "Quãng đường nhân vật đi từ \\(A\\) tới \\(B\\) là 28 ô.",
    false,
    "\\(AB = \\sqrt{12^2 + 16^2} = 20\\) ô. 28 là tổng \\(12 + 16\\), không phải độ dài."
   ],
   [
    "Đổi vectơ dịch chuyển thành \\((4;\\,3)\\) thì nhân vật vẫn đi qua \\(B\\).",
    false,
    "\\(\\overrightarrow{AB} = (12;\\,16)\\) không cùng phương với \\((4;\\,3)\\)."
   ]
  ]
 },
 "10-11": {
  "stem": "Một người kéo thùng hàng trượt 10 m trên sàn nằm ngang bằng lực \\(\\vec F\\) có độ lớn 50 N. Dây kéo hợp với phương ngang góc \\(60^\\circ\\).",
  "items": [
   [
    "Công của lực kéo là 250 J.",
    true,
    "\\(A = |\\vec F|\\cdot|\\vec d|\\cos 60^\\circ = 50\\cdot10\\cdot\\frac12 = 250\\)."
   ],
   [
    "Trọng lực của thùng sinh công khác 0.",
    false,
    "Trọng lực thẳng đứng, vuông góc với dịch chuyển nằm ngang nên công bằng 0."
   ],
   [
    "Nếu kéo dây theo phương ngang thì công của lực kéo là 500 J.",
    true,
    "\\(\\cos 0^\\circ = 1\\): \\(A = 50\\cdot10 = 500\\)."
   ],
   [
    "Nếu dây kéo thẳng đứng lên (góc \\(90^\\circ\\)) thì lực kéo vẫn sinh công dương.",
    false,
    "\\(\\cos 90^\\circ = 0\\): lực vuông góc với dịch chuyển, không sinh công."
   ]
  ]
 },
 "10-12": {
  "stem": "Một mảnh vườn hình chữ nhật đo được chiều dài \\(25{,}0 \\pm 0{,}1\\) m và chiều rộng \\(12{,}0 \\pm 0{,}1\\) m.",
  "items": [
   [
    "Chiều dài thật nằm trong đoạn \\([24{,}9;\\ 25{,}1]\\) m.",
    true,
    "\\(25{,}0 \\pm 0{,}1\\)."
   ],
   [
    "Phép đo chiều rộng chính xác hơn phép đo chiều dài.",
    false,
    "Sai số tương đối của chiều rộng \\(\\frac{0{,}1}{12} \\approx 0{,}83\\%\\), lớn hơn của chiều dài \\(\\frac{0{,}1}{25} = 0{,}4\\%\\)."
   ],
   [
    "Diện tích thật nằm giữa 296,31 m² và 303,71 m².",
    true,
    "\\(24{,}9\\cdot11{,}9 = 296{,}31\\) và \\(25{,}1\\cdot12{,}1 = 303{,}71\\)."
   ],
   [
    "Ghi diện tích là 300,00 m² là hợp lí.",
    false,
    "Diện tích có thể lệch khoảng 4 m², nên hai chữ số thập phân là vô nghĩa."
   ]
  ]
 },
 "10-13": {
  "stem": "Lương tháng (triệu đồng) của 9 nhân viên một cửa hàng là: 7; 7; 7; 8; 8; 9; 10; 12; 40.",
  "items": [
   [
    "Câu \"lương trung bình 12 triệu\" phản ánh đúng mức lương của đa số nhân viên.",
    false,
    "Trung bình đúng là \\(\\frac{108}{9} = 12\\), nhưng 8 trong 9 người nhận không quá 12 triệu; người lương 40 triệu kéo trung bình lên."
   ],
   [
    "Trung vị của mẫu là 8 triệu đồng.",
    true,
    "Số đứng thứ 5 trong 9 số đã sắp xếp là 8."
   ],
   [
    "Mốt của mẫu là 8 triệu đồng.",
    false,
    "Giá trị 7 xuất hiện nhiều nhất (3 lần), nên mốt là 7."
   ],
   [
    "Bỏ người lương 40 triệu ra, số trung bình thay đổi nhiều hơn trung vị.",
    true,
    "Trung bình giảm từ 12 xuống \\(\\frac{68}{8} = 8{,}5\\); trung vị chỉ giảm từ 8 xuống 7,5."
   ]
  ]
 },
 "10-14": {
  "stem": "Khối lượng (kg) 5 túi gạo do máy A đóng: 4,9; 5,0; 5,0; 5,1; 5,0. Do máy B đóng: 4,7; 5,2; 5,0; 5,3; 4,8.",
  "items": [
   [
    "Khối lượng trung bình của hai máy bằng nhau và bằng 5 kg.",
    true,
    "Tổng mỗi máy đều là 25 kg."
   ],
   [
    "Độ lệch chuẩn của máy B khoảng 0,052 kg.",
    false,
    "0,052 là phương sai: \\(\\frac{0{,}09 + 0{,}04 + 0 + 0{,}09 + 0{,}04}{5} = 0{,}052\\). Độ lệch chuẩn là \\(\\sqrt{0{,}052} \\approx 0{,}23\\) kg."
   ],
   [
    "Máy B đóng gạo ổn định hơn máy A.",
    false,
    "Phương sai của A là 0,004, nhỏ hơn nhiều của B, nên A ổn định hơn."
   ],
   [
    "Khoảng biến thiên của máy B gấp 3 lần máy A.",
    true,
    "B: \\(5{,}3 - 4{,}7 = 0{,}6\\); A: \\(5{,}1 - 4{,}9 = 0{,}2\\)."
   ]
  ]
 },
 "10-19": {
  "stem": "Hãng taxi A tính cước \\(y = 15x + 12\\) (nghìn đồng, \\(x\\) là số km). Hãng B tính mở cửa 20 nghìn, mỗi km 13 nghìn, tức \\(y = 13x + 20\\).",
  "items": [
   [
    "Đi 10 km bằng hãng A hết 162 nghìn đồng.",
    true,
    "\\(15\\cdot10 + 12 = 162\\)."
   ],
   [
    "Đồ thị cước của hai hãng là hai đường thẳng song song.",
    false,
    "Hệ số góc 15 và 13 khác nhau nên hai đường cắt nhau."
   ],
   [
    "Hai hãng có giá bằng nhau khi đi 4 km.",
    true,
    "\\(15x + 12 = 13x + 20 \\iff x = 4\\)."
   ],
   [
    "Đi 6 km thì hãng A rẻ hơn hãng B.",
    false,
    "A: \\(15\\cdot6 + 12 = 102\\); B: \\(13\\cdot6 + 20 = 98\\). Hãng B rẻ hơn."
   ]
  ]
 },
 "10-20": {
  "stem": "Trên bản đồ (mỗi đơn vị ứng với 100 m), đường cao tốc là \\(d: 3x - 4y + 2 = 0\\), một tuyến đường khác là \\(d': x + 7y - 3 = 0\\), một ngôi nhà ở \\(M(4;\\,-1)\\).",
  "items": [
   [
    "Ngôi nhà cách đường cao tốc 360 m.",
    true,
    "\\(d(M, d) = \\frac{|3\\cdot4 - 4\\cdot(-1) + 2|}{\\sqrt{3^2 + 4^2}} = \\frac{18}{5} = 3{,}6\\) đơn vị, tức 360 m."
   ],
   [
    "Theo quy định nhà phải cách cao tốc ít nhất 400 m, ngôi nhà này đạt quy định.",
    false,
    "360 m nhỏ hơn 400 m."
   ],
   [
    "Góc giữa hai tuyến đường \\(d\\) và \\(d'\\) là \\(45^\\circ\\).",
    true,
    "Pháp tuyến \\((3;\\,-4)\\) và \\((1;\\,7)\\): \\(\\cos\\varphi = \\frac{|3 - 28|}{5\\sqrt{50}} = \\frac{25}{25\\sqrt2} = \\frac{1}{\\sqrt2}\\)."
   ],
   [
    "Hai tuyến đường \\(d\\) và \\(d'\\) vuông góc với nhau.",
    false,
    "Tích vô hướng hai pháp tuyến \\(3\\cdot1 + (-4)\\cdot7 = -25 \\ne 0\\)."
   ]
  ]
 },
 "10-21": {
  "stem": "Một điện thoại cách trạm phát \\(A(0;\\,0)\\) đúng 5 km và cách trạm \\(B(6;\\,0)\\) đúng 5 km (đơn vị trên trục là km).",
  "items": [
   [
    "Điện thoại nằm trên đường tròn \\((x - 6)^2 + y^2 = 25\\).",
    true,
    "Đường tròn tâm \\(B(6;\\,0)\\), bán kính 5."
   ],
   [
    "Hai đường tròn tâm \\(A\\) và tâm \\(B\\) cắt nhau tại \\((3;\\,4)\\) và \\((3;\\,-4)\\).",
    true,
    "Trừ hai phương trình được \\(x = 3\\), thay vào \\(x^2 + y^2 = 25\\) được \\(y = \\pm4\\)."
   ],
   [
    "Biết thêm điện thoại cách trạm \\(C(3;\\,8)\\) đúng 4 km thì điện thoại ở \\((3;\\,-4)\\).",
    false,
    "\\((3;\\,4)\\) cách \\(C\\) đúng 4 km, còn \\((3;\\,-4)\\) cách \\(C\\) 12 km. Điện thoại ở \\((3;\\,4)\\)."
   ],
   [
    "Tiếp tuyến của đường tròn tâm \\(A\\) tại điểm \\((3;\\,4)\\) là \\(3x + 4y - 25 = 0\\).",
    true,
    "Tiếp tuyến vuông góc với bán kính \\((3;\\,4)\\): \\(3(x - 3) + 4(y - 4) = 0\\)."
   ]
  ]
 },
 "10-22": {
  "stem": "Mặt cắt của một chảo ăng-ten là parabol \\(y^2 = 8x\\) (đơn vị dm), đỉnh chảo ở gốc tọa độ. Đầu thu sóng phải đặt tại tiêu điểm.",
  "items": [
   [
    "Tiêu điểm của parabol là \\(F(2;\\,0)\\).",
    true,
    "\\(y^2 = 2px\\) với \\(2p = 8\\), nên \\(p = 4\\) và \\(F\\left(\\frac p2;\\,0\\right) = (2;\\,0)\\)."
   ],
   [
    "Đầu thu phải đặt cách đỉnh chảo 4 dm.",
    false,
    "Tiêu điểm cách đỉnh \\(\\frac p2 = 2\\) dm."
   ],
   [
    "Nếu miệng chảo rộng 16 dm thì chảo sâu 8 dm.",
    true,
    "Mép chảo có \\(y = \\pm8\\), nên \\(x = \\frac{64}{8} = 8\\)."
   ],
   [
    "Điểm \\(M(2;\\,4)\\) trên chảo cách đầu thu 4 dm.",
    true,
    "Với parabol, \\(MF = x_M + \\frac p2 = 2 + 2 = 4\\)."
   ]
  ]
 },
 "10-23": {
  "stem": "Một loại biển số xe gồm 2 chữ cái (chọn trong 20 chữ cái) đứng trước, rồi 4 chữ số (từ 0 đến 9). Các kí tự được phép lặp lại.",
  "items": [
   [
    "Có tất cả 4 000 000 biển số.",
    true,
    "Quy tắc nhân: \\(20^2\\cdot10^4 = 4\\,000\\,000\\)."
   ],
   [
    "Nếu hai chữ cái phải khác nhau thì có \\(20\\cdot19\\cdot9\\cdot10^3\\) biển số.",
    false,
    "Chỉ hai chữ cái phải khác nhau; bốn chữ số vẫn tự do: \\(20\\cdot19\\cdot10^4 = 3\\,800\\,000\\)."
   ],
   [
    "Thêm một chữ số nữa thì số biển số tăng thêm 10 000.",
    false,
    "Thêm một vị trí có 10 lựa chọn thì số biển gấp 10 lần, tức 40 000 000."
   ],
   [
    "Có \\(20^2\\cdot10\\cdot9\\cdot8\\cdot7 = 2\\,016\\,000\\) biển số có bốn chữ số khác nhau.",
    true,
    "Chữ số thứ nhất 10 cách, thứ hai 9 cách, thứ ba 8, thứ tư 7."
   ]
  ]
 },
 "10-24": {
  "stem": "Một giải bóng đá có 8 đội. Vòng bảng đá vòng tròn một lượt (mỗi cặp đội gặp nhau đúng một trận). Cuối giải, ban tổ chức trao huy chương vàng, bạc, đồng cho 3 đội.",
  "items": [
   [
    "Vòng bảng có 28 trận.",
    true,
    "Mỗi trận là một tổ hợp 2 đội: \\(C_8^2 = 28\\)."
   ],
   [
    "Có 56 kết quả trao huy chương vàng, bạc, đồng.",
    false,
    "Huy chương có thứ tự nên là chỉnh hợp: \\(A_8^3 = 336\\)."
   ],
   [
    "Nếu đá vòng tròn hai lượt (lượt đi và lượt về) thì có 56 trận.",
    true,
    "Mỗi cặp đá hai trận: \\(2\\cdot28 = 56\\)."
   ],
   [
    "Có 336 cách chọn 3 đội vào nhóm hạt giống (không phân thứ tự).",
    false,
    "Không có thứ tự nên là tổ hợp: \\(C_8^3 = 56\\)."
   ]
  ]
 },
 "10-25": {
  "stem": "Gửi 100 triệu đồng, lãi kép 2% mỗi tháng. Sau 5 tháng số tiền là \\(100\\cdot1{,}02^5\\) triệu đồng. Ta ước lượng bằng khai triển \\((1 + 0{,}02)^5\\).",
  "items": [
   [
    "Khai triển \\((1 + 0{,}02)^5\\) có 6 số hạng.",
    true,
    "Lũy thừa bậc 5 có \\(5 + 1 = 6\\) số hạng."
   ],
   [
    "Hai số hạng đầu cho ước lượng 110 triệu đồng.",
    true,
    "\\(1 + 5\\cdot0{,}02 = 1{,}1\\), nhân 100 được 110."
   ],
   [
    "Số hạng thứ ba của khai triển là \\(5\\cdot0{,}02^2 = 0{,}002\\).",
    false,
    "Số hạng thứ ba là \\(C_5^2\\cdot0{,}02^2 = 10\\cdot0{,}0004 = 0{,}004\\)."
   ],
   [
    "Số tiền thật sau 5 tháng nhỏ hơn 110 triệu đồng.",
    false,
    "Các số hạng bỏ đi đều dương, số tiền thật khoảng 110,41 triệu, lớn hơn 110."
   ]
  ]
 },
 "10-26": {
  "stem": "An và Bình tung hai con xúc xắc cân đối. An thắng nếu tích hai số chấm là số chẵn, Bình thắng nếu tích là số lẻ.",
  "items": [
   [
    "Không gian mẫu có 36 kết quả.",
    true,
    "\\(6\\cdot6 = 36\\)."
   ],
   [
    "Có 18 kết quả cho tích lẻ.",
    false,
    "Tích lẻ khi cả hai số đều lẻ: \\(3\\cdot3 = 9\\) kết quả."
   ],
   [
    "Trò chơi này công bằng.",
    false,
    "Bình thắng với xác suất \\(\\frac{9}{36} = \\frac14\\), An thắng với xác suất \\(\\frac34\\)."
   ],
   [
    "Xác suất An thắng là \\(\\frac34\\).",
    true,
    "\\(1 - \\frac{9}{36} = \\frac{27}{36} = \\frac34\\)."
   ]
  ]
 },
 "10-27": {
  "stem": "Một bài trắc nghiệm có 4 câu, mỗi câu có 4 phương án và chỉ một phương án đúng. Một bạn không học bài nên chọn ngẫu nhiên một phương án cho mỗi câu.",
  "items": [
   [
    "Có 256 cách chọn đáp án cho cả bài.",
    true,
    "\\(4^4 = 256\\)."
   ],
   [
    "Xác suất bạn đó làm đúng cả 4 câu là \\(\\frac{1}{256}\\).",
    true,
    "Chỉ có 1 cách chọn đúng hết."
   ],
   [
    "Xác suất bạn đó sai cả 4 câu là \\(\\frac{1}{256}\\).",
    false,
    "Mỗi câu có 3 phương án sai: \\(\\frac{3^4}{256} = \\frac{81}{256}\\)."
   ],
   [
    "Xác suất bạn đó đúng ít nhất 1 câu nhỏ hơn \\(\\frac12\\).",
    false,
    "\\(1 - \\frac{81}{256} = \\frac{175}{256} \\approx 0{,}68\\), lớn hơn \\(\\frac12\\). Đánh lụi vẫn dễ đúng vài câu, nhưng rất khó đúng hết."
   ]
  ]
 }
};
