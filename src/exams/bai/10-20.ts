import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-20",
 "lid": "10-20",
 "g": 10,
 "t": "Đề luyện sau Bài 20: Vị trí tương đối giữa hai đường thẳng. Góc và khoảng cách",
 "sub": "Vị trí tương đối, góc giữa hai đường thẳng, khoảng cách từ một điểm đến đường thẳng",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Hai đường thẳng \\(d_1\\colon 2x - y + 1 = 0\\) và \\(d_2\\colon 4x - 2y + 3 = 0\\)",
   "opts": [
    "\\text{song song}",
    "\\text{cắt nhau}",
    "\\text{trùng nhau}",
    "\\text{vuông góc}"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac24 = \\tfrac{-1}{-2} \\ne \\tfrac13\\)."
  },
  {
   "lv": "NB",
   "q": "Khoảng cách từ \\(M(1;\\,2)\\) đến đường thẳng \\(3x + 4y - 1 = 0\\) là",
   "opts": [
    "2",
    "10",
    "\\dfrac{12}{5}",
    "1"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac{|3 + 8 - 1|}{5} = 2\\)."
  },
  {
   "lv": "TH",
   "q": "Góc giữa hai đường thẳng \\(x - y + 1 = 0\\) và \\(x = 3\\) bằng",
   "opts": [
    "45^\\circ",
    "90^\\circ",
    "60^\\circ",
    "30^\\circ"
   ],
   "ans": 0,
   "sol": "\\(\\cos = \\tfrac{|1 \\cdot 1 + (-1) \\cdot 0|}{\\sqrt2 \\cdot 1} = \\tfrac{\\sqrt2}{2}\\)."
  },
  {
   "lv": "TH",
   "q": "Hai đường thẳng \\(x + 2y - 3 = 0\\) và \\(2x - y + 1 = 0\\)",
   "opts": [
    "\\text{vuông góc}",
    "\\text{song song}",
    "\\text{trùng nhau}",
    "\\text{cắt nhau theo góc $60^\\circ$}"
   ],
   "ans": 0,
   "sol": "\\(1 \\cdot 2 + 2 \\cdot (-1) = 0\\)."
  },
  {
   "lv": "TH",
   "q": "Giao điểm của hai đường thẳng \\(x + y - 3 = 0\\) và \\(x - y + 1 = 0\\) là",
   "opts": [
    "(1;\\,2)",
    "(2;\\,1)",
    "(-1;\\,4)",
    "(3;\\,0)"
   ],
   "ans": 0,
   "sol": "Cộng hai phương trình: \\(2x - 2 = 0\\)."
  },
  {
   "lv": "TH",
   "q": "Khoảng cách giữa hai đường thẳng song song \\(3x - 4y + 2 = 0\\) và \\(3x - 4y - 8 = 0\\) là",
   "opts": [
    "2",
    "10",
    "6",
    "\\dfrac65"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac{|2 - (-8)|}{5} = 2\\)."
  },
  {
   "lv": "TH",
   "q": "Với giá trị nào của \\(m\\) thì hai đường thẳng \\(mx + 2y - 1 = 0\\) và \\(2x + my + 3 = 0\\) song song?",
   "opts": [
    "m = \\pm 2",
    "m = 2",
    "m = -2",
    "m = 0"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac m2 = \\tfrac2m \\ne \\tfrac{-1}{3}\\): \\(m^2 = 4\\); kiểm tra \\(m = 2\\): \\(\\tfrac{-1}{3} \\ne 1\\); \\(m = -2\\): \\(\\tfrac{-1}{3} \\ne -1\\), cả hai đều song song."
  },
  {
   "lv": "VD",
   "q": "Côsin góc giữa hai đường thẳng \\(2x + y - 1 = 0\\) và \\(x - 3y + 2 = 0\\) bằng",
   "opts": [
    "\\dfrac{\\sqrt2}{10}",
    "\\dfrac{\\sqrt2}{2}",
    "\\dfrac{1}{5}",
    "\\dfrac{\\sqrt{10}}{10}"
   ],
   "ans": 0,
   "sol": "\\(\\tfrac{|2 - 3|}{\\sqrt5\\sqrt{10}} = \\tfrac{1}{5\\sqrt2} = \\tfrac{\\sqrt2}{10}\\)."
  },
  {
   "lv": "VD",
   "q": "Diện tích tam giác \\(ABC\\) với \\(A(1;\\,1)\\), \\(B(4;\\,5)\\), \\(C(6;\\,1)\\) là",
   "opts": [
    "10",
    "20",
    "5",
    "12"
   ],
   "ans": 0,
   "sol": "Cạnh \\(AC = 5\\) nằm trên đường thẳng \\(y = 1\\); khoảng cách từ \\(B\\) đến đường này là 4. \\(S = \\tfrac12 \\cdot 5 \\cdot 4 = 10\\)."
  },
  {
   "lv": "VD",
   "q": "Hai con đường thẳng trên bản đồ có phương trình \\(x - 2y + 4 = 0\\) và \\(2x + y - 7 = 0\\). Ngôi nhà \\(M(5;\\,6)\\) cách giao lộ của hai con đường bao xa (đơn vị trên bản đồ)?",
   "opts": [
    "3\\sqrt2",
    "\\sqrt{13}",
    "5",
    "3"
   ],
   "ans": 0,
   "sol": "Giao lộ: \\(x = 2y - 4\\), \\(2(2y - 4) + y - 7 = 0\\), \\(y = 3\\), \\(x = 2\\). Khoảng cách \\(\\sqrt{3^2 + 3^2} = 3\\sqrt2\\)."
  },
  {
   "lv": "VDC",
   "q": "Có bao nhiêu đường thẳng đi qua \\(M(2;\\,1)\\) và cách \\(N(0;\\,3)\\) một khoảng bằng 2?",
   "opts": [
    "2",
    "1",
    "0",
    "3"
   ],
   "ans": 0,
   "sol": "\\(MN = 2\\sqrt2 > 2\\), nên có hai đường thẳng (hai tiếp tuyến từ \\(M\\) đến đường tròn tâm \\(N\\) bán kính 2)."
  },
  {
   "lv": "VDC",
   "q": "Cho \\(A(1;\\,1)\\), \\(B(3;\\,-2)\\). Tập hợp các điểm \\(M\\) trên đường thẳng \\(d\\colon x - 2y + 2 = 0\\) sao cho tam giác \\(MAB\\) có diện tích bằng 5 gồm",
   "opts": [
    "\\text{2 điểm}",
    "\\text{1 điểm}",
    "\\text{vô số điểm}",
    "\\text{0 điểm}"
   ],
   "ans": 0,
   "sol": "\\(AB = \\sqrt{13}\\); cần \\(d(M, AB) = \\tfrac{10}{\\sqrt{13}}\\). \\(d\\) không song song với \\(AB\\colon 3x + 2y - 5 = 0\\), nên có 2 điểm."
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
   "q": "Cho hai đường thẳng \\(d_1\\colon x - 2y + 3 = 0\\) và \\(d_2\\colon 2x + y - 4 = 0\\).",
   "it": [
    [
     "\\(d_1 \\perp d_2\\).",
     true
    ],
    [
     "Giao điểm của \\(d_1\\) và \\(d_2\\) là \\(I(2;\\,1)\\).",
     false
    ],
    [
     "Khoảng cách từ \\(O\\) đến \\(d_1\\) bằng \\(\\tfrac{3}{\\sqrt5}\\).",
     true
    ],
    [
     "Khoảng cách từ \\(O\\) đến \\(d_2\\) lớn hơn khoảng cách từ \\(O\\) đến \\(d_1\\).",
     true
    ]
   ],
   "sol": "b) Giao điểm là \\(I(1;\\,2)\\) vì \\(1 - 4 + 3 = 0\\) và \\(2 + 2 - 4 = 0\\). c) \\(\\tfrac{3}{\\sqrt5}\\). d) \\(d(O, d_2) = \\tfrac{4}{\\sqrt5}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tam giác \\(ABC\\) với \\(A(1;\\,2)\\), \\(B(-2;\\,-2)\\), \\(C(4;\\,-2)\\).",
   "it": [
    [
     "\\(BC = 6\\).",
     true
    ],
    [
     "Khoảng cách từ \\(A\\) đến đường thẳng \\(BC\\) bằng 4.",
     true
    ],
    [
     "Diện tích tam giác bằng 24.",
     false
    ],
    [
     "\\(AB = 4\\).",
     false
    ]
   ],
   "sol": "\\(BC\\) nằm trên \\(y = -2\\). c) \\(\\tfrac12 \\cdot 6 \\cdot 4 = 12\\). d) Sai: \\(\\sqrt{9 + 16} = 5\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một máy bay bay theo đường thẳng \\(\\Delta\\colon 3x + 4y - 24 = 0\\) (đơn vị km); một trạm ra-đa đặt tại \\(O(0;\\,0)\\) có tầm quét bán kính 5 km.",
   "it": [
    [
     "Khoảng cách từ trạm đến \\(\\Delta\\) là 5 km.",
     false
    ],
    [
     "Máy bay không đi vào vùng quét của ra-đa.",
     false
    ],
    [
     "Điểm trên \\(\\Delta\\) gần trạm nhất là \\(\\left(\\tfrac{72}{25};\\,\\tfrac{96}{25}\\right)\\).",
     true
    ],
    [
     "Đoạn đường bay nằm trong vùng quét dài 2,8 km.",
     true
    ]
   ],
   "sol": "a) Sai: \\(\\tfrac{24}{5}\\). b) Sai: \\(4{,}8 < 5\\). c) Hình chiếu của \\(O\\): \\(t(3;\\,4)\\) với \\(25t = 24\\). d) \\(2\\sqrt{25 - 23{,}04} = 2\\sqrt{1{,}96} = 2{,}8\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho đường thẳng \\(d\\colon mx + y - 2m - 1 = 0\\) (\\(m\\) là tham số).",
   "it": [
    [
     "\\(d\\) luôn đi qua điểm \\(A(2;\\,1)\\).",
     true
    ],
    [
     "Khi \\(m = 1\\), \\(d\\) vuông góc với đường thẳng \\(x - y = 0\\).",
     true
    ],
    [
     "Khoảng cách từ \\(O\\) đến \\(d\\) lớn nhất bằng \\(\\sqrt5\\).",
     true
    ],
    [
     "Khi \\(m = 0\\), khoảng cách từ \\(O\\) đến \\(d\\) bằng 2.",
     false
    ]
   ],
   "sol": "a) \\(2m + 1 - 2m - 1 = 0\\). c) \\(d(O, d) \\le OA = \\sqrt5\\), dấu bằng khi \\(d \\perp OA\\). d) \\(m = 0\\): \\(y = 1\\), khoảng cách 1."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tính khoảng cách từ \\(M(3;\\,-3)\\) đến đường thẳng \\(5x - 12y + 4 = 0\\) (làm tròn đến hàng phần trăm).",
   "ans": 4.23,
   "sol": "\\(\\tfrac{|15 + 36 + 4|}{13} = \\dfrac{55}{13}\\)."
  },
  {
   "lv": "VD",
   "q": "Tính góc (độ) giữa hai đường thẳng \\(x - \\sqrt3 y + 1 = 0\\) và \\(x - 1 = 0\\).",
   "ans": 60.0,
   "sol": "\\(\\cos = \\tfrac{1}{2 \\cdot 1} = \\tfrac12\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm \\(m > 0\\) để khoảng cách từ \\(A(1;\\,1)\\) đến đường thẳng \\(3x + 4y + m = 0\\) bằng 2.",
   "ans": 3.0,
   "sol": "\\(\\tfrac{|7 + m|}{5} = 2\\): \\(m = 3\\) hoặc \\(m = -17\\)."
  },
  {
   "lv": "VD",
   "q": "Tính diện tích tam giác tạo bởi các đường thẳng \\(x = 0\\), \\(y = 0\\) và \\(3x + 2y - 12 = 0\\).",
   "ans": 12.0,
   "sol": "Đỉnh \\((0;0), (4;0), (0;6)\\)."
  },
  {
   "lv": "VD",
   "q": "Một con đường thẳng có phương trình \\(x + 2y - 10 = 0\\). Nhà An ở \\(A(1;\\,2)\\), cần làm đường nhánh ngắn nhất từ nhà ra đường. Tính độ dài đường nhánh (làm tròn đến hàng phần trăm).",
   "ans": 2.24,
   "sol": "\\(\\tfrac{|1 + 4 - 10|}{\\sqrt5} = \\sqrt5 \\approx 2{,}24\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho \\(A(1;\\,3)\\), \\(B(4;\\,7)\\). Có bao nhiêu điểm \\(M\\) có tọa độ nguyên thuộc trục hoành sao cho diện tích tam giác \\(MAB\\) không vượt quá 10?",
   "ans": 10,
   "sol": "\\(AB\\colon 4x - 3y + 5 = 0\\), \\(AB = 5\\). \\(M(x;\\,0)\\): \\(S = \\tfrac12 \\cdot 5 \\cdot \\tfrac{|4x + 5|}{5} \\le 10 \\Leftrightarrow |4x + 5| \\le 20 \\Leftrightarrow -6{,}25 \\le x \\le 3{,}75\\). Có 10 số nguyên từ \\(-6\\) đến 3."
  }
 ]
};
export default E;
