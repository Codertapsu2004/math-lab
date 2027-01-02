import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-19",
 "lid": "10-19",
 "g": 10,
 "t": "Đề luyện sau Bài 19: Phương trình đường thẳng",
 "sub": "Vectơ chỉ phương, vectơ pháp tuyến, phương trình tham số, phương trình tổng quát",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Một vectơ pháp tuyến của đường thẳng \\(2x - 3y + 5 = 0\\) là",
   "opts": [
    "(2;\\,-3)",
    "(3;\\,2)",
    "(2;\\,3)",
    "(-3;\\,2)"
   ],
   "ans": 0,
   "sol": "Đường thẳng \\(ax + by + c = 0\\) có vectơ pháp tuyến \\((a;\\,b)\\)."
  },
  {
   "lv": "NB",
   "q": "Đường thẳng \\(\\begin{cases} x = 1 + 2t \\\\ y = -3 + t \\end{cases}\\) có một vectơ chỉ phương là",
   "opts": [
    "(2;\\,1)",
    "(1;\\,-3)",
    "(1;\\,2)",
    "(-3;\\,1)"
   ],
   "ans": 0,
   "sol": "Hệ số của \\(t\\)."
  },
  {
   "lv": "TH",
   "q": "Phương trình tổng quát của đường thẳng đi qua \\(A(1;\\,2)\\) và có vectơ pháp tuyến \\(\\vec n = (3;\\,-1)\\) là",
   "opts": [
    "3x - y - 1 = 0",
    "3x - y + 1 = 0",
    "x + 3y - 7 = 0",
    "3x + y - 5 = 0"
   ],
   "ans": 0,
   "sol": "\\(3(x - 1) - (y - 2) = 0\\)."
  },
  {
   "lv": "TH",
   "q": "Phương trình đường thẳng đi qua hai điểm \\(A(1;\\,1)\\), \\(B(3;\\,5)\\) là",
   "opts": [
    "2x - y - 1 = 0",
    "x - 2y + 1 = 0",
    "2x + y - 3 = 0",
    "x + y - 2 = 0"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AB} = (2;\\,4)\\), pháp tuyến \\((2;\\,-1)\\): \\(2(x - 1) - (y - 1) = 0\\)."
  },
  {
   "lv": "TH",
   "q": "Đường thẳng \\(d\\colon x - 2y + 4 = 0\\) cắt trục tung tại điểm",
   "opts": [
    "(0;\\,2)",
    "(-4;\\,0)",
    "(0;\\,-2)",
    "(2;\\,0)"
   ],
   "ans": 0,
   "sol": "\\(x = 0\\) thì \\(y = 2\\)."
  },
  {
   "lv": "TH",
   "q": "Hệ số góc của đường thẳng \\(3x + 2y - 1 = 0\\) là",
   "opts": [
    "-\\dfrac32",
    "\\dfrac32",
    "-\\dfrac23",
    "3"
   ],
   "ans": 0,
   "sol": "\\(y = -\\tfrac32x + \\tfrac12\\)."
  },
  {
   "lv": "TH",
   "q": "Đường thẳng đi qua \\(M(2;\\,-1)\\) và song song với \\(d\\colon x + 3y - 2 = 0\\) có phương trình",
   "opts": [
    "x + 3y + 1 = 0",
    "3x - y - 7 = 0",
    "x + 3y - 1 = 0",
    "x - 3y - 5 = 0"
   ],
   "ans": 0,
   "sol": "Cùng pháp tuyến \\((1;\\,3)\\): \\((x - 2) + 3(y + 1) = 0\\)."
  },
  {
   "lv": "VD",
   "q": "Cho tam giác \\(ABC\\) với \\(A(1;\\,4)\\), \\(B(3;\\,2)\\), \\(C(7;\\,3)\\). Phương trình đường trung tuyến kẻ từ \\(A\\) là",
   "opts": [
    "3x + 8y - 35 = 0",
    "x - 4y + 15 = 0",
    "3x - 8y + 29 = 0",
    "8x + 3y - 20 = 0"
   ],
   "ans": 0,
   "sol": "Trung điểm \\(BC\\) là \\(M\\left(5;\\,\\tfrac52\\right)\\), \\(\\overrightarrow{AM} = \\left(4;\\,-\\tfrac32\\right)\\) cùng phương \\((8;\\,-3)\\), pháp tuyến \\((3;\\,8)\\): \\(3(x - 1) + 8(y - 4) = 0\\)."
  },
  {
   "lv": "VD",
   "q": "Phương trình đường trung trực của đoạn \\(AB\\) với \\(A(1;\\,3)\\), \\(B(5;\\,1)\\) là",
   "opts": [
    "2x - y - 4 = 0",
    "x + 2y - 7 = 0",
    "2x + y - 8 = 0",
    "x - 2y + 1 = 0"
   ],
   "ans": 0,
   "sol": "Trung điểm \\(I(3;\\,2)\\), pháp tuyến \\(\\overrightarrow{AB} = (4;\\,-2)\\): \\(2(x - 3) - (y - 2) = 0\\)."
  },
  {
   "lv": "VD",
   "q": "Một chiếc taxi tính tiền theo công thức \\(y = ax + b\\) (nghìn đồng, \\(x\\) là số km). Đi 5 km trả 75 nghìn đồng, đi 12 km trả 159 nghìn đồng. Đi 20 km phải trả",
   "opts": [
    "\\text{255 nghìn đồng}",
    "\\text{265 nghìn đồng}",
    "\\text{240 nghìn đồng}",
    "\\text{300 nghìn đồng}"
   ],
   "ans": 0,
   "sol": "\\(a = \\tfrac{159 - 75}{7} = 12\\), \\(b = 15\\). \\(y(20) = 255\\)."
  },
  {
   "lv": "VDC",
   "q": "Đường thẳng \\(d\\) đi qua \\(M(2;\\,3)\\) cắt hai tia \\(Ox\\), \\(Oy\\) tại \\(A, B\\) (khác \\(O\\)) sao cho tam giác \\(OAB\\) có diện tích nhỏ nhất. Phương trình của \\(d\\) là",
   "opts": [
    "3x + 2y - 12 = 0",
    "2x + 3y - 13 = 0",
    "x + y - 5 = 0",
    "3x - 2y = 0"
   ],
   "ans": 0,
   "sol": "\\(d\\colon \\tfrac xa + \\tfrac yb = 1\\) với \\(\\tfrac2a + \\tfrac3b = 1\\). Theo bất đẳng thức Cô-si: \\(1 \\ge 2\\sqrt{\\tfrac{6}{ab}}\\), \\(ab \\ge 24\\), dấu bằng khi \\(\\tfrac2a = \\tfrac3b = \\tfrac12\\): \\(a = 4\\), \\(b = 6\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho \\(A(1;\\,2)\\), \\(B(4;\\,6)\\). Điểm \\(M\\) thuộc đường thẳng \\(d\\colon x - y = 0\\) sao cho \\(MA + MB\\) nhỏ nhất có hoành độ là",
   "opts": [
    "\\dfrac83",
    "\\dfrac73",
    "3",
    "\\dfrac52"
   ],
   "ans": 0,
   "sol": "\\(A, B\\) cùng phía với \\(d\\). Điểm đối xứng của \\(A\\) qua \\(d\\) là \\(A'(2;\\,1)\\). \\(M\\) là giao của \\(A'B\\) với \\(d\\): \\(A'B\\colon (2 + 2t;\\,1 + 5t)\\), \\(2 + 2t = 1 + 5t\\), \\(t = \\tfrac13\\), \\(x = \\tfrac83\\)."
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
   "q": "Cho đường thẳng \\(d\\colon \\begin{cases} x = 2 - t \\\\ y = 1 + 2t \\end{cases}\\).",
   "it": [
    [
     "\\(d\\) có vectơ chỉ phương \\(\\vec u = (-1;\\,2)\\).",
     true
    ],
    [
     "Điểm \\(M(0;\\,3)\\) thuộc \\(d\\).",
     false
    ],
    [
     "Phương trình tổng quát của \\(d\\) là \\(2x + y - 5 = 0\\).",
     true
    ],
    [
     "\\(d\\) song song với đường thẳng \\(x - 2y + 1 = 0\\).",
     false
    ]
   ],
   "sol": "b) Sai: \\(x = 0\\) khi \\(t = 2\\), lúc đó \\(y = 5\\). c) Pháp tuyến \\((2;\\,1)\\) qua \\((2;\\,1)\\). d) Pháp tuyến \\((1;\\,-2)\\) không cùng phương với \\((2;\\,1)\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho tam giác \\(ABC\\) với \\(A(0;\\,4)\\), \\(B(-3;\\,0)\\), \\(C(3;\\,0)\\).",
   "it": [
    [
     "Đường thẳng \\(BC\\) là trục tung.",
     false
    ],
    [
     "Đường cao kẻ từ \\(A\\) có phương trình \\(x = 0\\).",
     true
    ],
    [
     "Đường thẳng \\(AB\\) có phương trình \\(4x - 3y + 12 = 0\\).",
     true
    ],
    [
     "Đường thẳng \\(AC\\) có hệ số góc \\(-\\tfrac43\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Đường thẳng \\(BC\\) là trục hoành. c) Qua \\((-3;\\,0)\\) và \\((0;\\,4)\\). d) Hệ số góc của \\(AC\\) là \\(\\tfrac{0 - 4}{3 - 0} = -\\tfrac43\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một con tàu chuyển động thẳng đều, ở thời điểm \\(t\\) (giờ) có vị trí \\(M(t) = (2 + 10t;\\,3 + 5t)\\) (km).",
   "it": [
    [
     "Lúc \\(t = 0\\) tàu ở \\((2;\\,3)\\).",
     true
    ],
    [
     "Quỹ đạo của tàu nằm trên đường thẳng \\(x - 2y + 4 = 0\\).",
     true
    ],
    [
     "Vận tốc của tàu là 15 km/h.",
     false
    ],
    [
     "Tàu đi qua điểm \\((22;\\,13)\\).",
     true
    ]
   ],
   "sol": "b) \\(2 + 10t - 2(3 + 5t) + 4 = 0\\). c) Sai: \\(|(10;\\,5)| = 5\\sqrt5\\). d) \\(2 + 10t = 22\\) cho \\(t = 2\\), khi đó \\(y = 13\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hai điểm \\(A(1;\\,1)\\), \\(B(5;\\,3)\\).",
   "it": [
    [
     "Trung điểm của \\(AB\\) là \\(I(2;\\,1)\\).",
     false
    ],
    [
     "Đường trung trực của \\(AB\\) có phương trình \\(2x + y - 8 = 0\\).",
     true
    ],
    [
     "Điểm \\(C(1;\\,8)\\) cách đều \\(A\\) và \\(B\\).",
     false
    ],
    [
     "Đường thẳng \\(AB\\) đi qua gốc tọa độ.",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Trung điểm của \\(AB\\) là \\(I(3;\\,2)\\). b) Pháp tuyến \\(\\overrightarrow{AB} = (4;\\,2)\\) qua \\(I\\). c) Sai: \\(2 \\cdot 1 + 8 - 8 = 2 \\ne 0\\) nên \\(C\\) không thuộc trung trực. d) \\(AB\\colon x - 2y + 1 = 0\\), gốc tọa độ không thỏa."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Đường thẳng \\(2x + 5y - 10 = 0\\) cắt hai trục tọa độ tạo thành một tam giác. Tính diện tích tam giác đó.",
   "ans": 5.0,
   "sol": "Cắt \\(Ox\\) tại \\((5;\\,0)\\), \\(Oy\\) tại \\((0;\\,2)\\). Diện tích \\(\\tfrac12 \\cdot 5 \\cdot 2 = 5\\)."
  },
  {
   "lv": "VD",
   "q": "Đường thẳng đi qua \\(A(1;\\,-2)\\) và \\(B(3;\\,4)\\) có phương trình \\(ax + y + c = 0\\). Tính \\(a + c\\).",
   "ans": 2.0,
   "sol": "Pháp tuyến \\((3;\\,-1)\\) cùng phương \\((-3;\\,1)\\): \\(-3(x - 1) + (y + 2) = 0 \\Leftrightarrow -3x + y + 5 = 0\\). \\(a + c = 2\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm \\(m\\) để ba điểm \\(A(1;\\,2)\\), \\(B(3;\\,6)\\), \\(C(m;\\,10)\\) thẳng hàng.",
   "ans": 5.0,
   "sol": "\\(AB\\colon y = 2x\\). \\(10 = 2m\\)."
  },
  {
   "lv": "VD",
   "q": "Đường thẳng \\(d\\colon y = ax + b\\) đi qua \\(M(1;\\,3)\\) và vuông góc với đường thẳng \\(x + 2y - 1 = 0\\). Tính \\(a + b\\).",
   "ans": 3.0,
   "sol": "Pháp tuyến \\((1;\\,2)\\) là chỉ phương của \\(d\\), hệ số góc 2. \\(d\\colon y = 2x + 1\\)."
  },
  {
   "lv": "VD",
   "q": "Cho tam giác \\(ABC\\) với \\(A(1;\\,1)\\), \\(B(5;\\,2)\\), \\(C(2;\\,6)\\). Đường cao kẻ từ \\(A\\) cắt \\(BC\\) tại \\(H\\). Tính hoành độ của \\(H\\) (làm tròn đến hàng phần trăm).",
   "ans": 4.04,
   "sol": "\\(H = B + t\\overrightarrow{BC} = (5 - 3t;\\,2 + 4t)\\). \\(\\overrightarrow{AH}\\cdot\\overrightarrow{BC} = -3(4 - 3t) + 4(1 + 4t) = 25t - 8 = 0\\), \\(t = \\tfrac{8}{25}\\). Hoành độ \\(5 - \\tfrac{24}{25} = 4{,}04\\)."
  },
  {
   "lv": "VDC",
   "q": "Đường thẳng \\(d\\) đi qua \\(M(4;\\,1)\\) cắt tia \\(Ox\\), \\(Oy\\) tại \\(A(a;\\,0)\\), \\(B(0;\\,b)\\) với \\(a, b > 0\\). Tìm giá trị nhỏ nhất của \\(OA + OB\\).",
   "ans": 9,
   "sol": "\\(\\tfrac4a + \\tfrac1b = 1\\). \\(a + b = (a + b)\\left(\\tfrac4a + \\tfrac1b\\right) = 5 + \\tfrac{4b}{a} + \\tfrac ab \\ge 5 + 2\\sqrt4 = 9\\), dấu bằng khi \\(a = 2b\\): \\(a = 6\\), \\(b = 3\\)."
  }
 ]
};
export default E;
