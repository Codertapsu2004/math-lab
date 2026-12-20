import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-3",
 "lid": "10-3",
 "g": 10,
 "t": "Đề luyện sau Bài 3: Bất phương trình bậc nhất hai ẩn",
 "sub": "Nghiệm và miền nghiệm của bất phương trình bậc nhất hai ẩn, bài toán thực tế",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?",
   "opts": [
    "2x - 3y > 1",
    "x^2 + y > 0",
    "xy \\le 2",
    "\\dfrac1x + y < 3"
   ],
   "ans": 0,
   "sol": "Bất phương trình bậc nhất hai ẩn có dạng \\(ax + by < c\\) (hoặc \\(\\le, >, \\ge\\)) với \\(a, b\\) không đồng thời bằng 0."
  },
  {
   "lv": "NB",
   "q": "Cặp số nào sau đây là một nghiệm của bất phương trình \\(2x + y < 3\\)?",
   "opts": [
    "(0;\\,0)",
    "(1;\\,1)",
    "(2;\\,0)",
    "(0;\\,3)"
   ],
   "ans": 0,
   "sol": "\\(2 \\cdot 0 + 0 = 0 < 3\\). Các cặp còn lại cho \\(3, 4, 3\\), không nhỏ hơn 3."
  },
  {
   "lv": "TH",
   "q": "Miền không bị gạch (kể cả bờ) trong hình bên là miền nghiệm của bất phương trình nào?",
   "opts": [
    "x + 2y \\le 4",
    "x + 2y \\ge 4",
    "2x + y \\le 4",
    "2x + y \\ge 4"
   ],
   "ans": 0,
   "sol": "Bờ đi qua \\((4;\\,0)\\) và \\((0;\\,2)\\) nên có phương trình \\(x + 2y = 4\\). Miền nghiệm chứa \\(O\\) và \\(0 \\le 4\\), nên là \\(x + 2y \\le 4\\).",
   "fig": "b10-3-mien"
  },
  {
   "lv": "TH",
   "q": "Điểm nào sau đây không thuộc miền nghiệm của bất phương trình \\(3x - 2y > -6\\)?",
   "opts": [
    "(-2;\\,1)",
    "(0;\\,0)",
    "(1;\\,2)",
    "(-1;\\,0)"
   ],
   "ans": 0,
   "sol": "Tại \\((-2;\\,1)\\): \\(-6 - 2 = -8\\), không lớn hơn \\(-6\\). Ba điểm còn lại cho \\(0, -1, -3\\), đều lớn hơn \\(-6\\)."
  },
  {
   "lv": "TH",
   "q": "Miền nghiệm của bất phương trình \\(x - y \\le 0\\) là nửa mặt phẳng (kể cả bờ) chứa điểm nào sau đây?",
   "opts": [
    "(0;\\,1)",
    "(1;\\,0)",
    "(2;\\,1)",
    "(3;\\,-1)"
   ],
   "ans": 0,
   "sol": "\\(0 - 1 = -1 \\le 0\\). Các điểm khác cho \\(1, 1, 4\\)."
  },
  {
   "lv": "TH",
   "q": "Một cửa hàng bán bút bi giá 5 nghìn đồng một chiếc và bút chì giá 3 nghìn đồng một chiếc. Bạn Lan mua \\(x\\) bút bi và \\(y\\) bút chì với số tiền không quá 50 nghìn đồng. Bất phương trình mô tả điều kiện này là",
   "opts": [
    "5x + 3y \\le 50",
    "5x + 3y \\ge 50",
    "3x + 5y \\le 50",
    "5x + 3y < 50"
   ],
   "ans": 0,
   "sol": "Tiền mua là \\(5x + 3y\\) (nghìn đồng), không quá 50 nghĩa là \\(\\le 50\\)."
  },
  {
   "lv": "TH",
   "q": "Điểm \\(M(m;\\,1)\\) thuộc miền nghiệm của bất phương trình \\(2x - 3y + 1 > 0\\) khi và chỉ khi",
   "opts": [
    "m > 1",
    "m < 1",
    "m > 2",
    "m \\ge 1"
   ],
   "ans": 0,
   "sol": "\\(2m - 3 + 1 > 0 \\Leftrightarrow m > 1\\)."
  },
  {
   "lv": "VD",
   "q": "Bạn An có 120 nghìn đồng để mua vở giá 8 nghìn đồng một quyển và bút giá 6 nghìn đồng một chiếc. Nếu An mua 9 quyển vở thì mua được nhiều nhất bao nhiêu chiếc bút?",
   "opts": [
    "8",
    "7",
    "9",
    "6"
   ],
   "ans": 0,
   "sol": "\\(8 \\cdot 9 + 6y \\le 120 \\Leftrightarrow y \\le 8\\)."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu cặp số tự nhiên \\((x;\\,y)\\) thỏa mãn \\(x + 2y \\le 4\\)?",
   "opts": [
    "9",
    "8",
    "6",
    "15"
   ],
   "ans": 0,
   "sol": "\\(y = 0\\): \\(x\\) từ 0 đến 4 (5 cặp); \\(y = 1\\): \\(x\\) từ 0 đến 2 (3 cặp); \\(y = 2\\): \\(x = 0\\) (1 cặp). Tổng 9."
  },
  {
   "lv": "VD",
   "q": "Nửa mặt phẳng (kể cả bờ) có bờ là đường thẳng đi qua \\(A(0;\\,3)\\), \\(B(2;\\,0)\\) và không chứa gốc tọa độ \\(O\\) là miền nghiệm của bất phương trình nào?",
   "opts": [
    "3x + 2y \\ge 6",
    "3x + 2y \\le 6",
    "2x + 3y \\ge 6",
    "3x + 2y > 6"
   ],
   "ans": 0,
   "sol": "Đường thẳng \\(AB\\): \\(\\tfrac x2 + \\tfrac y3 = 1 \\Leftrightarrow 3x + 2y = 6\\). Tại \\(O\\): \\(0 < 6\\), nên nửa mặt phẳng không chứa \\(O\\) ứng với \\(3x + 2y \\ge 6\\) (kể cả bờ)."
  },
  {
   "lv": "VDC",
   "q": "Cho bất phương trình \\((m - 1)x + y \\ge 2\\). Có bao nhiêu số nguyên \\(m \\in [-5;\\,5]\\) để miền nghiệm của bất phương trình chứa điểm \\(A(2;\\,-1)\\) nhưng không chứa điểm \\(B(-1;\\,1)\\)?",
   "opts": [
    "3",
    "4",
    "2",
    "5"
   ],
   "ans": 0,
   "sol": "\\(A\\) thuộc miền nghiệm: \\(2(m - 1) - 1 \\ge 2 \\Leftrightarrow m \\ge 2{,}5\\). \\(B\\) không thuộc: \\(-(m - 1) + 1 < 2 \\Leftrightarrow m > 0\\). Vậy \\(m \\in \\{3;\\,4;\\,5\\}\\)."
  },
  {
   "lv": "VDC",
   "q": "Một người có 300 nghìn đồng mua táo giá 40 nghìn đồng/kg và cam giá 30 nghìn đồng/kg, mỗi loại mua một số nguyên ki-lô-gam và ít nhất 1 kg. Số cách mua (tính theo cặp số ki-lô-gam táo và cam) là",
   "opts": [
    "30",
    "20",
    "24",
    "15"
   ],
   "ans": 0,
   "sol": "Gọi \\(x, y\\) là số ki-lô-gam táo, cam: \\(4x + 3y \\le 30\\), \\(x, y \\ge 1\\). \\(x = 1\\): \\(y \\le 8\\) (8 cách); \\(x = 2\\): \\(y \\le 7\\) (7); \\(x = 3\\): \\(y \\le 6\\) (6); \\(x = 4\\): \\(y \\le 4\\) (4); \\(x = 5\\): \\(y \\le 3\\) (3); \\(x = 6\\): \\(y \\le 2\\) (2). Tổng 30."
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
   "q": "Cho bất phương trình \\(2x - y + 3 > 0\\).",
   "it": [
    [
     "Cặp số \\((0;\\,0)\\) là một nghiệm của bất phương trình.",
     true
    ],
    [
     "Điểm \\((-2;\\,0)\\) thuộc miền nghiệm của bất phương trình.",
     false
    ],
    [
     "Bờ của miền nghiệm là đường thẳng \\(y = -2x + 3\\).",
     false
    ],
    [
     "Miền nghiệm chứa mọi điểm của trục \\(Oy\\).",
     false
    ]
   ],
   "sol": "b) \\(-4 + 3 = -1 < 0\\). c) Sai, đúng là: Bờ của miền nghiệm là đường thẳng \\(y = 2x + 3\\). d) Trên \\(Oy\\): \\(-y + 3 > 0 \\Leftrightarrow y < 3\\), nên điểm \\((0;\\,5)\\) không thuộc miền nghiệm."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một cửa hàng lãi 50 nghìn đồng mỗi áo và 80 nghìn đồng mỗi quần. Gọi \\(x, y\\) là số áo, số quần bán được trong ngày; cửa hàng muốn lãi ít nhất 2 triệu đồng.",
   "it": [
    [
     "Điều kiện là \\(50x + 80y \\ge 2000\\).",
     true
    ],
    [
     "Bán 20 áo và 12 quần thì đạt mục tiêu.",
     false
    ],
    [
     "Nếu bán 24 áo thì cần bán ít nhất 12 quần.",
     false
    ],
    [
     "Nếu tổng số áo và quần bán được là 30 thì có đúng 14 cặp \\((x;\\,y)\\) gồm các số tự nhiên đạt mục tiêu.",
     true
    ]
   ],
   "sol": "b) \\(1000 + 960 = 1960 < 2000\\). c) Sai: \\(1200 + 80y \\ge 2000 \\Leftrightarrow y \\ge 10\\). d) \\(50x + 80(30 - x) = 2400 - 30x \\ge 2000 \\Leftrightarrow x \\le 13{,}3\\), nên \\(x \\in \\{0; 1; \\ldots; 13\\}\\): 14 cặp."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Trong mặt phẳng tọa độ, xét đường thẳng \\(d\\colon x + y = 2\\).",
   "it": [
    [
     "Gốc \\(O\\) thuộc miền nghiệm của \\(x + y > 2\\).",
     false
    ],
    [
     "Điểm \\((1;\\,1)\\) thuộc đường thẳng \\(d\\).",
     true
    ],
    [
     "Miền nghiệm của \\(x + y \\ge 2\\) và miền nghiệm của \\(x + y < 2\\) có chung đường thẳng \\(d\\).",
     false
    ],
    [
     "Có đúng 3 điểm có tọa độ là số tự nhiên thuộc miền nghiệm của \\(x + y < 2\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Gốc \\(O\\) thuộc miền nghiệm của \\(x + y < 2\\). b) \\(1 + 1 = 2\\), không nhỏ hơn 2. c) Sai, đúng là: Miền nghiệm của \\(x + y \\ge 2\\) và miền nghiệm của \\(x + y < 2\\) không có điểm chung. d) Các điểm \\((0;\\,0)\\), \\((1;\\,0)\\), \\((0;\\,1)\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho bất phương trình \\(x + my \\ge 3\\), với \\(m\\) là tham số.",
   "it": [
    [
     "Khi \\(m = 0\\), miền nghiệm là nửa mặt phẳng nằm bên trái đường thẳng \\(x = 3\\), kể cả bờ.",
     false
    ],
    [
     "Với mọi \\(m\\), gốc \\(O\\) không thuộc miền nghiệm.",
     true
    ],
    [
     "Điểm \\(A(1;\\,1)\\) thuộc miền nghiệm khi và chỉ khi \\(m \\ge 2\\).",
     true
    ],
    [
     "Có đúng 2 số nguyên \\(m \\in [-3;\\,3]\\) để cả \\(A(1;\\,1)\\) và \\(B(2;\\,-1)\\) thuộc miền nghiệm.",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Khi \\(m = 0\\), miền nghiệm là nửa mặt phẳng nằm bên phải đường thẳng \\(x = 3\\), kể cả bờ. b) Tại \\(O\\): \\(0 \\ge 3\\) sai. c) \\(1 + m \\ge 3\\). d) \\(B\\): \\(2 - m \\ge 3 \\Leftrightarrow m \\le -1\\); không có \\(m\\) vừa \\(\\ge 2\\) vừa \\(\\le -1\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tìm giá trị lớn nhất của \\(y\\) để điểm \\((2;\\,y)\\) thuộc miền nghiệm của bất phương trình \\(3x + 2y \\le 12\\).",
   "ans": 3.0,
   "sol": "\\(6 + 2y \\le 12 \\Leftrightarrow y \\le 3\\)."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu cặp số tự nhiên \\((x;\\,y)\\) thỏa mãn \\(2x + 3y \\le 12\\)?",
   "ans": 19.0,
   "sol": "\\(y = 0\\): \\(x \\le 6\\) (7 cặp); \\(y = 1\\): \\(x \\le 4{,}5\\) (5); \\(y = 2\\): \\(x \\le 3\\) (4); \\(y = 3\\): \\(x \\le 1{,}5\\) (2); \\(y = 4\\): \\(x = 0\\) (1). Tổng 19."
  },
  {
   "lv": "VD",
   "q": "Một người có 1 triệu đồng mua vé xem phim: vé thường 60 nghìn đồng, vé VIP 90 nghìn đồng. Người đó mua 7 vé VIP. Hỏi mua thêm được nhiều nhất bao nhiêu vé thường?",
   "ans": 6.0,
   "sol": "\\(630 + 60x \\le 1000 \\Leftrightarrow x \\le 6{,}1\\dots\\), nên nhiều nhất 6 vé."
  },
  {
   "lv": "VD",
   "q": "Điểm \\(M(a;\\,a + 1)\\) thuộc miền nghiệm của bất phương trình \\(2x - y > 3\\) khi và chỉ khi \\(a > b\\). Tìm \\(b\\).",
   "ans": 4.0,
   "sol": "\\(2a - (a + 1) > 3 \\Leftrightarrow a > 4\\)."
  },
  {
   "lv": "VD",
   "q": "Tính diện tích phần chung của miền nghiệm bất phương trình \\(x + 2y \\le 8\\) với góc phần tư thứ nhất (\\(x \\ge 0\\), \\(y \\ge 0\\)).",
   "ans": 16.0,
   "sol": "Phần chung là tam giác có đỉnh \\(O\\), \\((8;\\,0)\\), \\((0;\\,4)\\), diện tích \\(\\tfrac12 \\cdot 8 \\cdot 4 = 16\\)."
  },
  {
   "lv": "VDC",
   "q": "Với số nguyên dương \\(n\\), xét các điểm có tọa độ là số tự nhiên thuộc miền nghiệm của \\(x + y \\le n\\). Tìm \\(n\\) nhỏ nhất để số điểm như vậy lớn hơn 100.",
   "ans": 13.0,
   "sol": "Với \\(x + y = k\\) có \\(k + 1\\) điểm, nên tổng số điểm là \\(1 + 2 + \\cdots + (n + 1) = \\tfrac{(n + 1)(n + 2)}{2}\\). \\(n = 12\\) cho 91, \\(n = 13\\) cho 105."
  }
 ]
};
export default E;
