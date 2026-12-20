import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-4",
 "lid": "10-4",
 "g": 10,
 "t": "Đề luyện sau Bài 4: Hệ bất phương trình bậc nhất hai ẩn",
 "sub": "Miền nghiệm của hệ, giá trị lớn nhất, nhỏ nhất của biểu thức F = ax + by, bài toán tối ưu",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Hệ nào sau đây là hệ bất phương trình bậc nhất hai ẩn?",
   "opts": [
    "\\begin{cases} x + y > 1 \\\\ 2x - y \\le 3 \\end{cases}",
    "\\begin{cases} x^2 + y > 1 \\\\ x - y < 0 \\end{cases}",
    "\\begin{cases} xy > 1 \\\\ x + y < 2 \\end{cases}",
    "\\begin{cases} x + y^2 > 0 \\\\ x > 1 \\end{cases}"
   ],
   "ans": 0,
   "sol": "Mỗi bất phương trình của hệ phải là bậc nhất đối với \\(x\\) và \\(y\\)."
  },
  {
   "lv": "NB",
   "q": "Điểm nào sau đây thuộc miền nghiệm của hệ \\(\\begin{cases} x + y \\le 4 \\\\ x \\ge 0 \\\\ y \\ge 0 \\end{cases}\\)?",
   "opts": [
    "(1;\\,2)",
    "(3;\\,2)",
    "(-1;\\,1)",
    "(2;\\,-1)"
   ],
   "ans": 0,
   "sol": "\\((1;\\,2)\\) thỏa cả ba: \\(3 \\le 4\\), \\(1 \\ge 0\\), \\(2 \\ge 0\\)."
  },
  {
   "lv": "TH",
   "q": "Miền tứ giác \\(OABC\\) (kể cả biên) trong hình bên là miền nghiệm của hệ nào?",
   "opts": [
    "\\begin{cases} 0 \\le y \\le 3 \\\\ x \\ge 0 \\\\ 3x + 2y \\le 12 \\end{cases}",
    "\\begin{cases} 0 \\le y \\le 3 \\\\ x \\ge 0 \\\\ 2x + 3y \\le 12 \\end{cases}",
    "\\begin{cases} 0 \\le y \\le 3 \\\\ x \\ge 0 \\\\ 3x + 2y \\ge 12 \\end{cases}",
    "\\begin{cases} 0 \\le x \\le 3 \\\\ y \\ge 0 \\\\ 3x + 2y \\le 12 \\end{cases}"
   ],
   "ans": 0,
   "sol": "Cạnh \\(AB\\) qua \\((4;\\,0)\\) và \\((2;\\,3)\\) có phương trình \\(3x + 2y = 12\\); \\(O\\) cho \\(0 \\le 12\\). Cạnh \\(BC\\) là \\(y = 3\\), cạnh \\(OA\\) là \\(y = 0\\), cạnh \\(OC\\) là \\(x = 0\\).",
   "fig": "b10-4-tugiac"
  },
  {
   "lv": "TH",
   "q": "Giá trị lớn nhất của \\(F = x + y\\) trên miền tứ giác \\(OABC\\) trong hình của câu 3 là",
   "opts": [
    "5",
    "4",
    "3",
    "6"
   ],
   "ans": 0,
   "sol": "Tại các đỉnh: \\(F(O) = 0\\), \\(F(A) = 4\\), \\(F(B) = 5\\), \\(F(C) = 3\\). Lớn nhất bằng 5.",
   "fig": "b10-4-tugiac"
  },
  {
   "lv": "TH",
   "q": "Giá trị nhỏ nhất của \\(F = x - 2y\\) trên miền tứ giác \\(OABC\\) trong hình của câu 3 là",
   "opts": [
    "-6",
    "-4",
    "0",
    "4"
   ],
   "ans": 0,
   "sol": "Tại các đỉnh: \\(0;\\,4;\\,-4;\\,-6\\). Nhỏ nhất bằng \\(-6\\) tại \\(C\\).",
   "fig": "b10-4-tugiac"
  },
  {
   "lv": "TH",
   "q": "Miền nghiệm của hệ \\(\\begin{cases} x \\ge 1 \\\\ y \\ge 2 \\\\ x + y \\le 5 \\end{cases}\\) là một tam giác có diện tích bằng",
   "opts": [
    "2",
    "4",
    "1",
    "3"
   ],
   "ans": 0,
   "sol": "Ba đỉnh \\((1;\\,2)\\), \\((3;\\,2)\\), \\((1;\\,4)\\): tam giác vuông có hai cạnh góc vuông bằng 2, diện tích bằng 2."
  },
  {
   "lv": "TH",
   "q": "Số điểm có tọa độ nguyên thuộc miền nghiệm của hệ \\(\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\\\ x + y \\le 2 \\end{cases}\\) là",
   "opts": [
    "6",
    "3",
    "4",
    "9"
   ],
   "ans": 0,
   "sol": "\\((0;0), (1;0), (2;0), (0;1), (1;1), (0;2)\\)."
  },
  {
   "lv": "VD",
   "q": "Một xưởng làm bàn và ghế. Mỗi chiếc bàn cần 2 giờ cắt và 1 giờ sơn, mỗi chiếc ghế cần 1 giờ cắt và 2 giờ sơn. Mỗi ngày có tối đa 10 giờ cắt và 8 giờ sơn. Lãi 300 nghìn đồng một bàn, 200 nghìn đồng một ghế. Tiền lãi lớn nhất trong một ngày là",
   "opts": [
    "1{,}6 \\text{ triệu đồng}",
    "1{,}5 \\text{ triệu đồng}",
    "1{,}4 \\text{ triệu đồng}",
    "0{,}8 \\text{ triệu đồng}"
   ],
   "ans": 0,
   "sol": "Hệ: \\(2x + y \\le 10\\), \\(x + 2y \\le 8\\), \\(x, y \\ge 0\\). Các đỉnh \\((0;0), (5;0), (4;2), (0;4)\\); \\(F = 3x + 2y\\) (trăm nghìn) lần lượt \\(0;\\,15;\\,16;\\,8\\). Lớn nhất 16 trăm nghìn tại \\((4;\\,2)\\)."
  },
  {
   "lv": "VD",
   "q": "Điểm \\(M(m;\\,1)\\) thuộc miền nghiệm của hệ \\(\\begin{cases} x + y \\le 4 \\\\ x - y \\ge 0 \\end{cases}\\) khi và chỉ khi",
   "opts": [
    "m \\in [1;\\,3]",
    "m \\in (1;\\,3)",
    "m \\in [1;\\,4]",
    "m \\in [0;\\,3]"
   ],
   "ans": 0,
   "sol": "\\(m + 1 \\le 4\\) và \\(m - 1 \\ge 0\\)."
  },
  {
   "lv": "VD",
   "q": "Diện tích miền nghiệm của hệ \\(\\begin{cases} x - y \\ge -2 \\\\ x + y \\le 4 \\\\ y \\ge 0 \\end{cases}\\) bằng",
   "opts": [
    "9",
    "6",
    "12",
    "18"
   ],
   "ans": 0,
   "sol": "Tam giác có đỉnh \\((-2;\\,0)\\), \\((4;\\,0)\\), \\((1;\\,3)\\): đáy 6, chiều cao 3, diện tích 9."
  },
  {
   "lv": "VDC",
   "q": "Mỗi ngày một người cần ít nhất 8 đơn vị chất đạm và 6 đơn vị chất béo. Mỗi ki-lô-gam thực phẩm \\(A\\) có 2 đơn vị đạm, 1 đơn vị béo, giá 50 nghìn đồng; mỗi ki-lô-gam thực phẩm \\(B\\) có 1 đơn vị đạm, 2 đơn vị béo, giá 40 nghìn đồng. Chi phí thấp nhất mỗi ngày là",
   "opts": [
    "220 \\text{ nghìn đồng}",
    "300 \\text{ nghìn đồng}",
    "320 \\text{ nghìn đồng}",
    "250 \\text{ nghìn đồng}"
   ],
   "ans": 0,
   "sol": "Hệ: \\(2x + y \\ge 8\\), \\(x + 2y \\ge 6\\), \\(x, y \\ge 0\\). Miền nghiệm không bị chặn, có các đỉnh \\((0;\\,8)\\), \\(\\left(\\tfrac{10}{3};\\,\\tfrac43\\right)\\), \\((6;\\,0)\\). Chi phí \\(50x + 40y\\) lần lượt \\(320\\), \\(220\\), \\(300\\). Nhỏ nhất 220 nghìn đồng."
  },
  {
   "lv": "VDC",
   "q": "Trên miền tam giác có các đỉnh \\(O(0;\\,0)\\), \\(A(4;\\,0)\\), \\(B(0;\\,2)\\), giá trị lớn nhất của \\(F = x + my\\) bằng 6. Giá trị của \\(m\\) là",
   "opts": [
    "3",
    "2",
    "6",
    "1{,}5"
   ],
   "ans": 0,
   "sol": "\\(F\\) đạt lớn nhất tại một đỉnh: \\(F(O) = 0\\), \\(F(A) = 4\\), \\(F(B) = 2m\\). Lớn nhất bằng 6 khi \\(2m = 6\\), tức \\(m = 3\\)."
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
   "q": "Cho hệ bất phương trình \\(\\begin{cases} x + 2y \\le 6 \\\\ x \\ge 0 \\\\ y \\ge 0 \\end{cases}\\).",
   "it": [
    [
     "Gốc \\(O\\) thuộc miền nghiệm của hệ.",
     true
    ],
    [
     "Miền nghiệm là tam giác có các đỉnh \\((0;\\,0)\\), \\((6;\\,0)\\), \\((0;\\,3)\\).",
     true
    ],
    [
     "Diện tích miền nghiệm bằng 18.",
     false
    ],
    [
     "Giá trị lớn nhất của \\(F = 2x + y\\) trên miền nghiệm bằng 12.",
     true
    ]
   ],
   "sol": "c) Diện tích \\(\\tfrac12 \\cdot 6 \\cdot 3 = 9\\). d) \\(F\\) tại các đỉnh: \\(0;\\,12;\\,3\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một hộ gia đình trồng \\(x\\) sào lúa và \\(y\\) sào ngô trên diện tích không quá 10 sào. Mỗi sào lúa cần 3 công, mỗi sào ngô cần 2 công, tổng số công không quá 24. Mỗi sào lúa lãi 2 triệu đồng, mỗi sào ngô lãi 1,5 triệu đồng.",
   "it": [
    [
     "Cặp \\((5;\\,5)\\) thỏa mãn mọi điều kiện.",
     false
    ],
    [
     "Điểm \\((4;\\,6)\\) là một đỉnh của miền nghiệm.",
     true
    ],
    [
     "Tiền lãi lớn nhất là 17 triệu đồng.",
     true
    ],
    [
     "Nếu chỉ trồng lúa thì tiền lãi lớn nhất là 16 triệu đồng.",
     true
    ]
   ],
   "sol": "Hệ: \\(x + y \\le 10\\), \\(3x + 2y \\le 24\\), \\(x, y \\ge 0\\). a) \\(15 + 10 = 25 > 24\\). b) Giao của hai đường \\(x + y = 10\\), \\(3x + 2y = 24\\). c) Đỉnh \\((0;0), (8;0), (4;6), (0;10)\\) cho lãi \\(0;\\,16;\\,17;\\,15\\). d) \\(y = 0\\) thì \\(x \\le 8\\), lãi 16."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hệ bất phương trình \\(\\begin{cases} y \\ge x \\\\ y \\le 4 \\\\ x \\ge 0 \\end{cases}\\).",
   "it": [
    [
     "Điểm \\((1;\\,2)\\) thuộc miền nghiệm.",
     true
    ],
    [
     "Điểm \\((3;\\,2)\\) thuộc miền nghiệm.",
     false
    ],
    [
     "Miền nghiệm là tam giác có diện tích bằng 8.",
     true
    ],
    [
     "Giá trị lớn nhất của \\(F = x - y\\) trên miền nghiệm bằng 1.",
     false
    ]
   ],
   "sol": "c) Tam giác \\((0;\\,0)\\), \\((0;\\,4)\\), \\((4;\\,4)\\), diện tích 8. d) Trên miền nghiệm \\(y \\ge x\\) nên \\(F = x - y \\le 0\\); lớn nhất bằng 0."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hệ \\(\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\\\ x + y \\le m \\end{cases}\\), với \\(m > 0\\).",
   "it": [
    [
     "Khi \\(m = 1\\), điểm \\((1;\\,1)\\) thuộc miền nghiệm.",
     false
    ],
    [
     "Diện tích miền nghiệm bằng \\(\\tfrac{m^2}{2}\\).",
     true
    ],
    [
     "Khi \\(m = 3\\), miền nghiệm có đúng 16 điểm có tọa độ nguyên.",
     false
    ],
    [
     "Diện tích miền nghiệm bằng 8 khi \\(m = 2\\sqrt2\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Khi \\(m = 2\\), điểm \\((1;\\,1)\\) thuộc miền nghiệm. c) Sai: \\(1 + 2 + 3 + 4 = 10\\). d) \\(\\tfrac{m^2}{2} = 8 \\Leftrightarrow m = 4\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tìm giá trị lớn nhất của \\(F = 2x + 3y\\) trên miền nghiệm của hệ \\(x \\ge 0\\), \\(y \\ge 0\\), \\(x + y \\le 5\\).",
   "ans": 15.0,
   "sol": "Đỉnh \\((0;0), (5;0), (0;5)\\) cho \\(0;\\,10;\\,15\\)."
  },
  {
   "lv": "VD",
   "q": "Tính diện tích miền nghiệm của hệ \\(x \\ge 0\\), \\(y \\ge 0\\), \\(2x + y \\le 6\\), \\(x + y \\le 4\\).",
   "ans": 7.0,
   "sol": "Miền là tứ giác có đỉnh \\((0;0)\\), \\((3;0)\\), \\((2;2)\\), \\((0;4)\\). Chia thành hai tam giác \\(O(3;0)(2;2)\\) và \\(O(2;2)(0;4)\\): \\(3 + 4 = 7\\)."
  },
  {
   "lv": "VD",
   "q": "Một trang trại nuôi gà và vịt, chuồng chứa tối đa 200 con. Tiền giống 30 nghìn đồng một con gà, 20 nghìn đồng một con vịt, ngân sách tối đa 5 triệu đồng. Mỗi con gà lãi 15 nghìn đồng, mỗi con vịt lãi 10 nghìn đồng. Tiền lãi lớn nhất là bao nhiêu triệu đồng?",
   "ans": 2.5,
   "sol": "Hệ: \\(x + y \\le 200\\), \\(30x + 20y \\le 5000\\), \\(x, y \\ge 0\\). Lãi \\(15x + 10y = \\tfrac12(30x + 20y) \\le 2500\\) nghìn đồng, đạt được chẳng hạn tại \\(x = 100\\), \\(y = 100\\). Lớn nhất 2,5 triệu đồng."
  },
  {
   "lv": "VD",
   "q": "Có bao nhiêu điểm có tọa độ nguyên thuộc miền nghiệm của hệ \\(x \\ge 0\\), \\(y \\ge 0\\), \\(x + 2y \\le 6\\)?",
   "ans": 16.0,
   "sol": "\\(y = 0\\): 7 điểm; \\(y = 1\\): 5; \\(y = 2\\): 3; \\(y = 3\\): 1. Tổng 16."
  },
  {
   "lv": "VD",
   "q": "Tìm giá trị nhỏ nhất của \\(F = 3x + 2y\\) trên miền nghiệm của hệ \\(x + y \\ge 2\\), \\(0 \\le x \\le 3\\), \\(0 \\le y \\le 3\\).",
   "ans": 4.0,
   "sol": "Miền là ngũ giác \\((2;0), (3;0), (3;3), (0;3), (0;2)\\); \\(F\\) lần lượt \\(6;\\,9;\\,15;\\,6;\\,4\\). Nhỏ nhất bằng 4."
  },
  {
   "lv": "VDC",
   "q": "Một công ty cần chở ít nhất 140 khách. Có tối đa 6 xe lớn (mỗi xe chở 20 khách, giá thuê 4 triệu đồng) và 8 xe nhỏ (mỗi xe chở 12 khách, giá thuê 2,7 triệu đồng). Chi phí thuê xe thấp nhất là bao nhiêu triệu đồng?",
   "ans": 29.4,
   "sol": "Gọi \\(x, y\\) là số xe lớn, xe nhỏ: \\(20x + 12y \\ge 140\\), \\(0 \\le x \\le 6\\), \\(0 \\le y \\le 8\\), \\(x, y\\) nguyên. Chi phí \\(4x + 2{,}7y\\). Xét từng \\(x\\): \\(x = 6\\) cần \\(y \\ge 2\\): \\(29{,}4\\); \\(x = 5\\) cần \\(y \\ge 4\\): \\(30{,}8\\); \\(x = 4\\) cần \\(y \\ge 5\\): \\(29{,}5\\); \\(x = 3\\) cần \\(y \\ge 7\\): \\(30{,}9\\); \\(x = 2\\) cần \\(y \\ge 9\\), không được. Thấp nhất \\(29{,}4\\) triệu đồng."
  }
 ]
};
export default E;
