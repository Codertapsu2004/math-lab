import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-16",
 "lid": "10-16",
 "g": 10,
 "t": "Đề luyện sau Bài 16: Hàm số bậc hai",
 "sub": "Đồ thị parabol, đỉnh, trục đối xứng, chiều biến thiên, ứng dụng thực tế",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Tọa độ đỉnh của parabol \\(y = x^2 - 4x + 3\\) là",
   "opts": [
    "(2;\\,-1)",
    "(-2;\\,15)",
    "(2;\\,1)",
    "(4;\\,3)"
   ],
   "ans": 0,
   "sol": "\\(x_I = 2\\), \\(y_I = 4 - 8 + 3 = -1\\)."
  },
  {
   "lv": "NB",
   "q": "Trục đối xứng của parabol \\(y = -2x^2 + 8x - 1\\) là đường thẳng",
   "opts": [
    "x = 2",
    "x = -2",
    "x = 4",
    "y = 2"
   ],
   "ans": 0,
   "sol": "\\(x = -\\tfrac{b}{2a} = -\\tfrac{8}{-4} = 2\\)."
  },
  {
   "lv": "TH",
   "q": "Hàm số \\(y = x^2 - 6x + 5\\) nghịch biến trên khoảng",
   "opts": [
    "(-\\infty;\\,3)",
    "(3;\\,+\\infty)",
    "(-\\infty;\\,-3)",
    "(1;\\,5)"
   ],
   "ans": 0,
   "sol": "\\(a > 0\\), đỉnh \\(x = 3\\)."
  },
  {
   "lv": "TH",
   "q": "Parabol \\(y = ax^2 + bx + c\\) trong hình bên có",
   "opts": [
    "\\text{$a < 0$, $b > 0$, $c = 0$}",
    "\\text{$a < 0$, $b < 0$, $c = 0$}",
    "\\text{$a > 0$, $b > 0$, $c > 0$}",
    "\\text{$a < 0$, $b > 0$, $c > 0$}"
   ],
   "ans": 0,
   "sol": "Bề lõm quay xuống: \\(a < 0\\). Đi qua \\(O\\): \\(c = 0\\). Đỉnh có hoành độ dương: \\(-\\tfrac{b}{2a} > 0\\), mà \\(a < 0\\) nên \\(b > 0\\).",
   "fig": "b10-16-parabol"
  },
  {
   "lv": "TH",
   "q": "Giá trị nhỏ nhất của hàm số \\(y = 2x^2 - 4x + 5\\) là",
   "opts": [
    "3",
    "5",
    "1",
    "-3"
   ],
   "ans": 0,
   "sol": "Đỉnh \\(x = 1\\), \\(y = 2 - 4 + 5 = 3\\)."
  },
  {
   "lv": "TH",
   "q": "Parabol \\(y = ax^2 + bx + 2\\) đi qua \\(A(1;\\,5)\\) và \\(B(-1;\\,3)\\). Giá trị \\(a + 2b\\) là",
   "opts": [
    "3",
    "2",
    "1",
    "4"
   ],
   "ans": 0,
   "sol": "\\(a + b = 3\\), \\(a - b = 1\\): \\(a = 2\\), \\(b = 1\\)."
  },
  {
   "lv": "TH",
   "q": "Số giao điểm của parabol \\(y = x^2 - 2x + 3\\) với trục hoành là",
   "opts": [
    "0",
    "1",
    "2",
    "3"
   ],
   "ans": 0,
   "sol": "\\(\\Delta' = 1 - 3 < 0\\)."
  },
  {
   "lv": "VD",
   "q": "Một quả bóng được ném lên, độ cao (mét) sau \\(t\\) giây là \\(h(t) = -5t^2 + 20t + 1\\). Độ cao lớn nhất của quả bóng là",
   "opts": [
    "21 \\text{ m}",
    "20 \\text{ m}",
    "16 \\text{ m}",
    "25 \\text{ m}"
   ],
   "ans": 0,
   "sol": "Đỉnh \\(t = 2\\), \\(h = -20 + 40 + 1 = 21\\)."
  },
  {
   "lv": "VD",
   "q": "Parabol \\(y = x^2 - 2x + m\\) có đỉnh nằm trên đường thẳng \\(y = 3\\) khi",
   "opts": [
    "m = 4",
    "m = 3",
    "m = 2",
    "m = -2"
   ],
   "ans": 0,
   "sol": "Đỉnh \\((1;\\,m - 1)\\), \\(m - 1 = 3\\)."
  },
  {
   "lv": "VD",
   "q": "Một cổng hình parabol có chiều rộng chân cổng 8 m, chiều cao 6 m. Một xe tải rộng 4 m đi chính giữa cổng. Chiều cao tối đa của xe để qua cổng là",
   "opts": [
    "4{,}5 \\text{ m}",
    "3 \\text{ m}",
    "5 \\text{ m}",
    "4 \\text{ m}"
   ],
   "ans": 0,
   "sol": "Chọn hệ trục: \\(y = 6 - \\tfrac{6}{16}x^2\\). Tại \\(x = 2\\): \\(y = 6 - 1{,}5 = 4{,}5\\)."
  },
  {
   "lv": "VDC",
   "q": "Có bao nhiêu số nguyên \\(m \\in [-10;\\,10]\\) để hàm số \\(y = x^2 - 2(m - 1)x + 3\\) đồng biến trên \\((4;\\,+\\infty)\\)?",
   "opts": [
    "16",
    "15",
    "5",
    "21"
   ],
   "ans": 0,
   "sol": "Hàm đồng biến trên \\((m - 1;\\,+\\infty)\\). Cần \\(m - 1 \\le 4\\), tức \\(m \\le 5\\): từ \\(-10\\) đến 5 có 16 số."
  },
  {
   "lv": "VDC",
   "q": "Một cửa hàng bán áo giá 100 nghìn đồng thì mỗi tháng bán được 400 chiếc; cứ tăng giá 5 nghìn đồng thì bán ít đi 10 chiếc. Giá vốn mỗi chiếc là 60 nghìn đồng. Để lãi nhiều nhất, cửa hàng nên bán với giá",
   "opts": [
    "\\text{180 nghìn đồng}",
    "\\text{150 nghìn đồng}",
    "\\text{120 nghìn đồng}",
    "\\text{200 nghìn đồng}"
   ],
   "ans": 0,
   "sol": "Giá \\(x\\) nghìn đồng thì bán được \\(400 - 2(x - 100) = 600 - 2x\\) chiếc. Lãi \\(L = (x - 60)(600 - 2x)\\) bằng 0 tại \\(x = 60\\) và \\(x = 300\\), đỉnh parabol ở chính giữa: \\(x = 180\\)."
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
   "q": "Cho hàm số \\(y = -x^2 + 4x - 3\\).",
   "it": [
    [
     "Đồ thị có đỉnh \\(I(2;\\,1)\\).",
     true
    ],
    [
     "Hàm số đồng biến trên \\((-\\infty;\\,2)\\).",
     true
    ],
    [
     "Đồ thị cắt trục hoành tại hai điểm cách nhau 3 đơn vị.",
     false
    ],
    [
     "Giá trị lớn nhất của hàm số trên \\([3;\\,5]\\) bằng 0.",
     true
    ]
   ],
   "sol": "c) Nghiệm 1 và 3, cách nhau 2. d) Trên \\([3;\\,5]\\) hàm nghịch biến, lớn nhất \\(y(3) = 0\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một cái cổng hình parabol, chân cổng rộng 10 m. Tại điểm cách chân cổng 1 m theo phương ngang, cổng cao 3,6 m. Chọn hệ trục với gốc \\(O\\) là trung điểm chân cổng, trục \\(Oy\\) thẳng đứng.",
   "it": [
    [
     "Parabol có dạng \\(y = ax^2 + c\\) với \\(a < 0\\).",
     true
    ],
    [
     "Parabol đi qua các điểm \\((5;\\,0)\\) và \\((1;\\,3{,}6)\\).",
     false
    ],
    [
     "Cổng cao 10 m.",
     true
    ],
    [
     "Một xe tải rộng 6 m đi chính giữa cổng thì chiều cao tối đa của xe là 6,6 m.",
     false
    ]
   ],
   "sol": "Từ \\(25a + c = 0\\), \\(16a + c = 3{,}6\\): \\(a = -0{,}4\\), \\(c = 10\\). b) Sai, đúng là: Parabol đi qua các điểm \\((5;\\,0)\\) và \\((4;\\,3{,}6)\\). d) Tại \\(x = 3\\): \\(y = 10 - 0{,}4 \\cdot 9 = 6{,}4\\), không phải 6,6."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho parabol \\((P)\\colon y = x^2 - 2mx + m^2 - 1\\), \\(m\\) là tham số.",
   "it": [
    [
     "Đỉnh của \\((P)\\) là \\(I(-m;\\,-1)\\).",
     false
    ],
    [
     "\\((P)\\) luôn cắt trục hoành tại hai điểm phân biệt.",
     true
    ],
    [
     "Khoảng cách giữa hai giao điểm với trục hoành phụ thuộc vào \\(m\\).",
     false
    ],
    [
     "Có đúng một giá trị \\(m\\) để \\((P)\\) đi qua gốc tọa độ.",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Đỉnh của \\((P)\\) là \\(I(m;\\,-1)\\). b) \\(y = (x - m)^2 - 1 = 0\\) cho \\(x = m \\pm 1\\). c) Luôn cách nhau 2. d) \\(m^2 - 1 = 0\\) có hai giá trị \\(m = \\pm 1\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Tiền lãi (triệu đồng) khi một xưởng sản xuất \\(x\\) sản phẩm (\\(0 \\le x \\le 60\\)) là \\(L(x) = -0{,}05x^2 + 4x - 30\\).",
   "it": [
    [
     "Sản xuất 10 sản phẩm thì lãi 10 triệu đồng.",
     false
    ],
    [
     "Lãi lớn nhất khi sản xuất 40 sản phẩm.",
     true
    ],
    [
     "Lãi lớn nhất là 50 triệu đồng.",
     true
    ],
    [
     "Xưởng có lãi (\\(L > 0\\)) khi và chỉ khi \\(40 - 10\\sqrt{10} < x \\le 60\\).",
     true
    ]
   ],
   "sol": "a) Sai: \\(-5 + 40 - 30 = 5\\). b) \\(x = \\tfrac{4}{0{,}1} = 40\\). c) \\(L(40) = -80 + 160 - 30 = 50\\). d) \\(L > 0 \\Leftrightarrow x^2 - 80x + 600 < 0 \\Leftrightarrow 40 - 10\\sqrt{10} < x < 40 + 10\\sqrt{10}\\), tức khoảng \\(8{,}4 < x < 71{,}6\\); với \\(x\\) nguyên thì từ 9 trở lên, nhưng \\(x = 8{,}2\\) chẳng hạn không lãi."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Parabol \\(y = ax^2 + bx + c\\) có đỉnh \\(I(1;\\,4)\\) và đi qua \\(A(0;\\,3)\\). Tính \\(a + b + c\\).",
   "ans": 4.0,
   "sol": "\\(a + b + c = y(1) = 4\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm giá trị lớn nhất của hàm số \\(y = -x^2 + 6x - 4\\) trên đoạn \\([0;\\,2]\\).",
   "ans": 4.0,
   "sol": "Đỉnh \\(x = 3\\) nằm ngoài đoạn; trên \\([0;\\,2]\\) hàm đồng biến, lớn nhất \\(y(2) = -4 + 12 - 4 = 4\\)."
  },
  {
   "lv": "VD",
   "q": "Một quả bóng được đá lên theo quỹ đạo parabol, độ cao \\(h = -0{,}02x^2 + 0{,}8x\\) (mét), \\(x\\) là khoảng cách theo phương ngang (mét). Bóng chạm đất cách điểm đá bao nhiêu mét?",
   "ans": 40.0,
   "sol": "\\(h = 0\\) khi \\(x = 0\\) hoặc \\(x = 40\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm \\(m\\) để giá trị nhỏ nhất của hàm số \\(y = x^2 - 4x + m\\) trên \\(\\mathbb R\\) bằng 5.",
   "ans": 9.0,
   "sol": "Nhỏ nhất \\(y(2) = m - 4 = 5\\)."
  },
  {
   "lv": "VD",
   "q": "Người ta làm hàng rào hình chữ nhật dựa vào một bức tường (cạnh sát tường không rào) bằng 40 m lưới. Diện tích lớn nhất có thể rào được là bao nhiêu mét vuông?",
   "ans": 200.0,
   "sol": "Hai cạnh vuông góc với tường dài \\(x\\), cạnh song song dài \\(40 - 2x\\). \\(S = x(40 - 2x)\\) lớn nhất khi \\(x = 10\\): \\(S = 200\\)."
  },
  {
   "lv": "VDC",
   "q": "Tìm \\(m\\) để giá trị nhỏ nhất của hàm số \\(y = x^2 - 2mx + 3\\) trên đoạn \\([0;\\,2]\\) bằng \\(-1\\).",
   "ans": 2,
   "sol": "Nếu \\(m \\le 0\\): nhỏ nhất \\(y(0) = 3\\). Nếu \\(0 < m < 2\\): nhỏ nhất \\(y(m) = 3 - m^2 > -1\\). Nếu \\(m \\ge 2\\): nhỏ nhất \\(y(2) = 7 - 4m = -1\\), \\(m = 2\\)."
  }
 ]
};
export default E;
