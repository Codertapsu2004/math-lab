import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-12",
 "lid": "10-12",
 "g": 10,
 "t": "Đề luyện sau Bài 12: Số gần đúng và sai số",
 "sub": "Số gần đúng, sai số tuyệt đối, độ chính xác, sai số tương đối, quy tròn",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Quy tròn số \\(2{,}71828\\) đến hàng phần trăm ta được",
   "opts": [
    "2{,}72",
    "2{,}71",
    "2{,}7",
    "2{,}718"
   ],
   "ans": 0,
   "sol": "Chữ số hàng phần nghìn là 8 \\(\\ge 5\\) nên làm tròn lên."
  },
  {
   "lv": "NB",
   "q": "Cho số gần đúng \\(a = 3{,}14\\) của số \\(\\pi\\). Sai số tuyệt đối \\(\\Delta_a = |\\pi - a|\\) thỏa mãn",
   "opts": [
    "\\Delta_a < 0{,}002",
    "\\Delta_a > 0{,}01",
    "\\Delta_a = 0",
    "\\Delta_a > 0{,}1"
   ],
   "ans": 0,
   "sol": "\\(3{,}14 < \\pi < 3{,}142\\), nên \\(|\\pi - 3{,}14| < 0{,}002\\)."
  },
  {
   "lv": "TH",
   "q": "Kết quả đo chiều dài một cây cầu là \\(152 \\text{ m} \\pm 0{,}2 \\text{ m}\\). Sai số tương đối của phép đo không vượt quá",
   "opts": [
    "0{,}13\\%",
    "0{,}2\\%",
    "1{,}3\\%",
    "0{,}02\\%"
   ],
   "ans": 0,
   "sol": "\\(\\delta \\le \\tfrac{0{,}2}{152} \\approx 0{,}0013 = 0{,}13\\%\\)."
  },
  {
   "lv": "TH",
   "q": "Số quy tròn của \\(a = 47\\,516\\) với độ chính xác \\(d = 100\\) là",
   "opts": [
    "48\\,000",
    "47\\,500",
    "47\\,520",
    "47\\,000"
   ],
   "ans": 0,
   "sol": "Độ chính xác đến hàng trăm thì quy tròn đến hàng nghìn (hàng lớn hơn liền kề): \\(48\\,000\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(\\sqrt2 = 1{,}41421\\ldots\\). Số gần đúng \\(1{,}41\\) của \\(\\sqrt2\\) có sai số tuyệt đối không vượt quá",
   "opts": [
    "0{,}005",
    "0{,}001",
    "0{,}0001",
    "0{,}01\\cdot 10^{-2}"
   ],
   "ans": 0,
   "sol": "\\(|\\sqrt2 - 1{,}41| \\approx 0{,}0042 < 0{,}005\\)."
  },
  {
   "lv": "TH",
   "q": "Một hình chữ nhật có các cạnh \\(x = 2{,}56 \\text{ m} \\pm 0{,}01 \\text{ m}\\) và \\(y = 4{,}2 \\text{ m} \\pm 0{,}01 \\text{ m}\\). Chu vi của hình chữ nhật là",
   "opts": [
    "13{,}52 \\text{ m} \\pm 0{,}04 \\text{ m}",
    "13{,}52 \\text{ m} \\pm 0{,}02 \\text{ m}",
    "13{,}52 \\text{ m} \\pm 0{,}01 \\text{ m}",
    "6{,}76 \\text{ m} \\pm 0{,}02 \\text{ m}"
   ],
   "ans": 0,
   "sol": "\\(P = 2(x + y) = 13{,}52\\); sai số không quá \\(2(0{,}01 + 0{,}01) = 0{,}04\\)."
  },
  {
   "lv": "TH",
   "q": "Trong hai phép đo: chiều dài sân bóng \\(105 \\text{ m} \\pm 0{,}5 \\text{ m}\\) và chiều dài một chiếc bút \\(15 \\text{ cm} \\pm 0{,}1 \\text{ cm}\\), phép đo nào chính xác hơn?",
   "opts": [
    "\\text{Phép đo sân bóng (sai số tương đối nhỏ hơn)}",
    "\\text{Phép đo chiếc bút (sai số tuyệt đối nhỏ hơn)}",
    "\\text{Hai phép đo chính xác như nhau}",
    "\\text{Không so sánh được}"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac{0{,}5}{105} \\approx 0{,}48\\%\\), \\(\\tfrac{0{,}1}{15} \\approx 0{,}67\\%\\). So sánh độ chính xác bằng sai số tương đối."
  },
  {
   "lv": "VD",
   "q": "Viết số quy tròn của \\(a = 1{,}7320508\\) với độ chính xác \\(d = 0{,}003\\).",
   "opts": [
    "1{,}73",
    "1{,}732",
    "1{,}7",
    "1{,}7321"
   ],
   "ans": 0,
   "sol": "Độ chính xác đến hàng phần nghìn thì quy tròn đến hàng phần trăm."
  },
  {
   "lv": "VD",
   "q": "Một vật hình vuông có cạnh \\(a = 10 \\text{ cm} \\pm 0{,}1 \\text{ cm}\\). Diện tích \\(S\\) của hình vuông nằm trong khoảng",
   "opts": [
    "[98{,}01;\\,102{,}01] \\text{ cm}^2",
    "[99{,}9;\\,100{,}1] \\text{ cm}^2",
    "[99;\\,101] \\text{ cm}^2",
    "[98;\\,102] \\text{ cm}^2"
   ],
   "ans": 0,
   "sol": "\\(9{,}9^2 = 98{,}01\\) và \\(10{,}1^2 = 102{,}01\\)."
  },
  {
   "lv": "VD",
   "q": "Dùng giá trị gần đúng \\(3{,}1\\) thay cho \\(\\pi\\) để tính chu vi đường tròn bán kính 10 cm. Sai số tuyệt đối của kết quả gần nhất với",
   "opts": [
    "0{,}83 \\text{ cm}",
    "0{,}04 \\text{ cm}",
    "0{,}42 \\text{ cm}",
    "8{,}3 \\text{ cm}"
   ],
   "ans": 0,
   "sol": "\\(|2\\pi \\cdot 10 - 2 \\cdot 3{,}1 \\cdot 10| = 20(\\pi - 3{,}1) \\approx 0{,}83\\)."
  },
  {
   "lv": "VDC",
   "q": "Một hình tròn có bán kính \\(r = 5 \\text{ cm} \\pm 0{,}1 \\text{ cm}\\), dùng \\(\\pi \\approx 3{,}14\\). Sai số tương đối của diện tích tính được không vượt quá khoảng",
   "opts": [
    "4\\%",
    "2\\%",
    "0{,}1\\%",
    "10\\%"
   ],
   "ans": 0,
   "sol": "\\(S\\) nằm giữa \\(3{,}14 \\cdot 4{,}9^2\\) và \\(3{,}14 \\cdot 5{,}1^2\\); so với \\(3{,}14 \\cdot 25\\), lệch lớn nhất \\(\\tfrac{5{,}1^2 - 25}{25} = 0{,}0404\\), khoảng \\(4\\%\\) (chưa kể sai số do lấy \\(\\pi \\approx 3{,}14\\), khoảng \\(0{,}05\\%\\))."
  },
  {
   "lv": "VDC",
   "q": "Chiều cao một ngọn đồi đo được là \\(h = 347{,}13 \\text{ m} \\pm 0{,}2 \\text{ m}\\). Số quy tròn của \\(h\\) và cách viết chuẩn là",
   "opts": [
    "347",
    "347{,}1",
    "347{,}13",
    "350"
   ],
   "ans": 0,
   "sol": "Độ chính xác \\(0{,}2\\) ở hàng phần mười, nên quy tròn đến hàng đơn vị: 347."
  }
 ],
 "p2": [
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Số \\(\\pi = 3{,}14159\\ldots\\) Bạn Hà lấy \\(a = 3{,}14\\), bạn Minh lấy \\(b = \\tfrac{22}{7}\\) làm giá trị gần đúng của \\(\\pi\\).",
   "it": [
    [
     "\\(b < \\pi < a\\).",
     false
    ],
    [
     "Sai số tuyệt đối của \\(a\\) nhỏ hơn \\(0{,}002\\).",
     true
    ],
    [
     "Sai số tuyệt đối của \\(b\\) nhỏ hơn của \\(a\\).",
     true
    ],
    [
     "Quy tròn \\(\\pi\\) đến hàng phần nghìn được \\(3{,}141\\).",
     false
    ]
   ],
   "sol": "\\(b = 3{,}142857\\ldots\\). a) Sai, đúng là: \\(a < \\pi < b\\). b) \\(\\pi - a \\approx 0{,}0016\\). c) \\(b - \\pi \\approx 0{,}00126 < 0{,}0016\\). d) Sai: Chữ số sau hàng phần nghìn là 5."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một thửa ruộng hình chữ nhật đo được chiều dài \\(x = 40 \\text{ m} \\pm 0{,}5 \\text{ m}\\), chiều rộng \\(y = 25 \\text{ m} \\pm 0{,}5 \\text{ m}\\).",
   "it": [
    [
     "Chu vi bằng \\(130 \\text{ m} \\pm 2 \\text{ m}\\).",
     true
    ],
    [
     "Diện tích nhỏ nhất có thể là \\(975 \\text{ m}^2\\).",
     false
    ],
    [
     "Diện tích lớn nhất có thể là \\(1025 \\text{ m}^2\\).",
     false
    ],
    [
     "Sai số tuyệt đối của diện tích \\(1000 \\text{ m}^2\\) không vượt quá \\(33 \\text{ m}^2\\).",
     true
    ]
   ],
   "sol": "b) Sai: \\(39{,}5 \\cdot 24{,}5 = 967{,}75\\). c) \\(40{,}5 \\cdot 25{,}5 = 1032{,}75\\). d) Lệch so với 1000 lớn nhất là \\(32{,}75 < 33\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho số gần đúng \\(a = 2\\,841\\,675\\) với độ chính xác \\(d = 300\\).",
   "it": [
    [
     "Chữ số hàng trăm của \\(a\\) là chữ số chắc.",
     false
    ],
    [
     "Số quy tròn của \\(a\\) là \\(2\\,842\\,000\\).",
     true
    ],
    [
     "Số quy tròn của \\(a\\) là \\(2\\,841\\,700\\).",
     false
    ],
    [
     "Sai số tương đối của \\(a\\) nhỏ hơn \\(0{,}02\\%\\).",
     true
    ]
   ],
   "sol": "Độ chính xác đến hàng trăm nên quy tròn đến hàng nghìn. a) Sai, đúng là: Chữ số hàng trăm của \\(a\\) không chắc chắn đúng. d) \\(\\tfrac{300}{2\\,841\\,675} \\approx 0{,}0106\\%\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một chiếc cân có ghi \"sai số \\(\\pm 50\\) g\". Bạn Lan cân một túi gạo được 5 kg, bạn Nam cân một quả táo được 200 g trên chiếc cân đó.",
   "it": [
    [
     "Khối lượng thật của túi gạo nằm trong đoạn \\([4{,}95;\\,5{,}05]\\) kg.",
     true
    ],
    [
     "Phép cân túi gạo có sai số tuyệt đối tối đa lớn hơn phép cân quả táo.",
     false
    ],
    [
     "Sai số tương đối của phép cân quả táo là \\(2{,}5\\%\\).",
     false
    ],
    [
     "Phép cân quả táo chính xác hơn phép cân túi gạo.",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Hai phép cân có cùng sai số tuyệt đối tối đa. c) \\(\\tfrac{50}{200} = 25\\%\\). d) Sai: Túi gạo: \\(\\tfrac{50}{5000} = 1\\%\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Quy tròn số \\(\\sqrt{15} = 3{,}87298\\ldots\\) đến hàng phần trăm.",
   "ans": 3.87,
   "sol": "Chữ số hàng phần nghìn là 2 nên giữ nguyên."
  },
  {
   "lv": "VD",
   "q": "Một mảnh đất hình vuông có cạnh \\(25 \\text{ m} \\pm 0{,}1 \\text{ m}\\). Sai số tuyệt đối tối đa của chu vi là bao nhiêu mét?",
   "ans": 0.4,
   "sol": "\\(4 \\cdot 0{,}1 = 0{,}4\\)."
  },
  {
   "lv": "VD",
   "q": "Biết \\(a = 12{,}5 \\pm 0{,}05\\). Sai số tương đối tối đa của \\(a\\) là bao nhiêu phần trăm?",
   "ans": 0.4,
   "sol": "\\(\\tfrac{0{,}05}{12{,}5} = 0{,}004 = 0{,}4\\%\\)."
  },
  {
   "lv": "VD",
   "q": "Một khối lập phương có cạnh \\(a = 2 \\text{ m} \\pm 0{,}01 \\text{ m}\\). Thể tích lớn nhất có thể của khối lập phương là bao nhiêu \\(\\text{m}^3\\) (làm tròn đến hàng phần trăm)?",
   "ans": 8.12,
   "sol": "\\(2{,}01^3 \\approx 8{,}12\\)."
  },
  {
   "lv": "VD",
   "q": "Một hình chữ nhật có các cạnh \\(3 \\text{ m} \\pm 0{,}02 \\text{ m}\\) và \\(5 \\text{ m} \\pm 0{,}02 \\text{ m}\\). Sai số tuyệt đối của diện tích \\(15 \\text{ m}^2\\) không vượt quá bao nhiêu \\(\\text{m}^2\\) (làm tròn đến hàng phần trăm)?",
   "ans": 0.16,
   "sol": "Diện tích lớn nhất \\(3{,}02 \\cdot 5{,}02 = 15{,}1604\\), nhỏ nhất \\(2{,}98 \\cdot 4{,}98 = 14{,}8404\\). Lệch lớn nhất \\(0{,}1604 \\approx 0{,}16\\)."
  },
  {
   "lv": "VDC",
   "q": "Người ta đo khoảng cách từ Trái Đất đến Mặt Trăng được \\(384\\,400 \\text{ km} \\pm 250 \\text{ km}\\) và đo một sợi dây được \\(1{,}2 \\text{ m} \\pm 0{,}001 \\text{ m}\\). Sai số tương đối của phép đo nào lớn hơn? Ghi số phần nghìn của sai số tương đối lớn hơn đó (làm tròn đến hàng phần trăm).",
   "ans": 0.83,
   "sol": "Mặt Trăng: \\(\\tfrac{250}{384\\,400} \\approx 0{,}00065\\). Sợi dây: \\(\\tfrac{0{,}001}{1{,}2} \\approx 0{,}00083\\), lớn hơn, bằng khoảng \\(0{,}83\\) phần nghìn."
  }
 ]
};
export default E;
