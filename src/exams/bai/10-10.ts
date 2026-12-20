import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-10-10",
 "lid": "10-10",
 "g": 10,
 "t": "Đề luyện sau Bài 10: Vectơ trong mặt phẳng tọa độ",
 "sub": "Tọa độ vectơ, tọa độ điểm, phép toán theo tọa độ, trung điểm, trọng tâm",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Trong mặt phẳng \\(Oxy\\), cho \\(A(1;\\,2)\\) và \\(B(4;\\,-2)\\). Tọa độ của \\(\\overrightarrow{AB}\\) là",
   "opts": [
    "(3;\\,-4)",
    "(-3;\\,4)",
    "(5;\\,0)",
    "(3;\\,4)"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AB} = (4 - 1;\\,-2 - 2)\\)."
  },
  {
   "lv": "NB",
   "q": "Cho \\(\\vec a = (2;\\,-1)\\) và \\(\\vec b = (-3;\\,4)\\). Tọa độ của \\(\\vec a + \\vec b\\) là",
   "opts": [
    "(-1;\\,3)",
    "(5;\\,-5)",
    "(-1;\\,-5)",
    "(-6;\\,-4)"
   ],
   "ans": 0,
   "sol": "Cộng từng tọa độ."
  },
  {
   "lv": "TH",
   "q": "Cho \\(A(2;\\,5)\\), \\(B(4;\\,-1)\\). Tọa độ trung điểm \\(I\\) của \\(AB\\) là",
   "opts": [
    "(3;\\,2)",
    "(6;\\,4)",
    "(1;\\,-3)",
    "(2;\\,-6)"
   ],
   "ans": 0,
   "sol": "\\(I\\left(\\tfrac{2 + 4}{2};\\,\\tfrac{5 - 1}{2}\\right)\\)."
  },
  {
   "lv": "TH",
   "q": "Cho tam giác \\(ABC\\) với \\(A(1;\\,1)\\), \\(B(4;\\,2)\\), \\(C(1;\\,6)\\). Tọa độ trọng tâm \\(G\\) là",
   "opts": [
    "(2;\\,3)",
    "(3;\\,3)",
    "(2;\\,4)",
    "(6;\\,9)"
   ],
   "ans": 0,
   "sol": "\\(G\\left(\\tfrac{1 + 4 + 1}{3};\\,\\tfrac{1 + 2 + 6}{3}\\right)\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(\\vec u = (3;\\,-4)\\). Độ dài của \\(\\vec u\\) là",
   "opts": [
    "5",
    "7",
    "1",
    "25"
   ],
   "ans": 0,
   "sol": "\\(\\sqrt{9 + 16} = 5\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(\\vec a = (1;\\,2)\\), \\(\\vec b = (3;\\,-1)\\). Tọa độ của \\(2\\vec a - \\vec b\\) là",
   "opts": [
    "(-1;\\,5)",
    "(5;\\,3)",
    "(-1;\\,3)",
    "(1;\\,5)"
   ],
   "ans": 0,
   "sol": "\\((2 - 3;\\,4 + 1)\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(A(1;\\,2)\\), \\(B(3;\\,4)\\), \\(C(5;\\,m)\\). Giá trị của \\(m\\) để \\(A, B, C\\) thẳng hàng là",
   "opts": [
    "6",
    "5",
    "4",
    "8"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AB} = (2;\\,2)\\), \\(\\overrightarrow{AC} = (4;\\,m - 2)\\) cùng phương: \\(m - 2 = 4\\)."
  },
  {
   "lv": "VD",
   "q": "Cho hình bình hành \\(ABCD\\) có \\(A(1;\\,1)\\), \\(B(4;\\,2)\\), \\(C(5;\\,5)\\). Tọa độ đỉnh \\(D\\) là",
   "opts": [
    "(2;\\,4)",
    "(8;\\,6)",
    "(0;\\,-2)",
    "(4;\\,2)"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AD} = \\overrightarrow{BC} = (1;\\,3)\\), nên \\(D(2;\\,4)\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(\\vec a = (2;\\,1)\\), \\(\\vec b = (3;\\,4)\\), \\(\\vec c = (7;\\,2)\\). Biết \\(\\vec c = x\\vec a + y\\vec b\\). Giá trị \\(x + y\\) là",
   "opts": [
    "\\dfrac{19}{5}",
    "5",
    "3",
    "\\dfrac{22}{5}"
   ],
   "ans": 0,
   "sol": "\\(2x + 3y = 7\\) và \\(x + 4y = 2\\). Giải ra \\(x = \\tfrac{22}{5}\\), \\(y = -\\tfrac35\\), nên \\(x + y = \\tfrac{19}{5}\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(A(-1;\\,2)\\), \\(B(3;\\,-2)\\). Điểm \\(M\\) trên trục \\(Ox\\) sao cho \\(A, B, M\\) thẳng hàng có tọa độ là",
   "opts": [
    "(1;\\,0)",
    "(-1;\\,0)",
    "(2;\\,0)",
    "(3;\\,0)"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AB} = (4;\\,-4)\\), \\(\\overrightarrow{AM} = (x + 1;\\,-2)\\) cùng phương: \\(\\tfrac{x + 1}{4} = \\tfrac{-2}{-4}\\), \\(x = 1\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho \\(A(1;\\,3)\\), \\(B(-2;\\,0)\\), \\(C(4;\\,-1)\\). Điểm \\(M\\) trên trục \\(Oy\\) sao cho \\(|\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC}|\\) nhỏ nhất có tung độ là",
   "opts": [
    "\\dfrac23",
    "0",
    "2",
    "\\dfrac13"
   ],
   "ans": 0,
   "sol": "Với \\(G\\left(1;\\,\\tfrac23\\right)\\) là trọng tâm: tổng bằng \\(3\\overrightarrow{MG}\\), nhỏ nhất khi \\(M\\) là hình chiếu của \\(G\\) lên \\(Oy\\): \\(M\\left(0;\\,\\tfrac23\\right)\\)."
  },
  {
   "lv": "VDC",
   "q": "Một con tàu xuất phát từ cảng \\(O(0;\\,0)\\), sau mỗi giờ di chuyển theo vectơ \\(\\vec v = (12;\\,5)\\) (đơn vị km). Sau bao lâu tàu cách cảng 65 km?",
   "opts": [
    "\\text{5 giờ}",
    "\\text{4 giờ}",
    "\\text{6 giờ}",
    "\\text{3 giờ}"
   ],
   "ans": 0,
   "sol": "Sau \\(t\\) giờ tàu ở \\((12t;\\,5t)\\), cách \\(O\\) là \\(13t\\). \\(13t = 65\\) cho \\(t = 5\\)."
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
   "q": "Trong mặt phẳng \\(Oxy\\), cho \\(A(2;\\,1)\\), \\(B(5;\\,5)\\), \\(C(-2;\\,4)\\).",
   "it": [
    [
     "\\(\\overrightarrow{AB} = (-3;\\,-4)\\).",
     false
    ],
    [
     "\\(AB = 5\\).",
     true
    ],
    [
     "Trọng tâm tam giác \\(ABC\\) là \\(G\\left(\\tfrac53;\\,\\tfrac{10}{3}\\right)\\).",
     true
    ],
    [
     "Tam giác \\(ABC\\) vuông cân tại \\(A\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(\\overrightarrow{AB} = (3;\\,4)\\). c) \\(G\\left(\\tfrac{2 + 5 - 2}{3};\\,\\tfrac{1 + 5 + 4}{3}\\right) = \\left(\\tfrac53;\\,\\tfrac{10}{3}\\right)\\). d) \\(\\overrightarrow{AC} = (-4;\\,3)\\): \\(AC = 5 = AB\\) và \\(3 \\cdot (-4) + 4 \\cdot 3 = 0\\), nên vuông cân tại \\(A\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(\\vec a = (m;\\,2)\\) và \\(\\vec b = (3;\\,m + 1)\\).",
   "it": [
    [
     "Khi \\(m = 1\\) thì \\(\\vec a + \\vec b = (4;\\,4)\\).",
     true
    ],
    [
     "\\(\\vec a\\) và \\(\\vec b\\) cùng phương khi và chỉ khi \\(m(m + 1) = 6\\).",
     true
    ],
    [
     "Có đúng một giá trị \\(m\\) để \\(\\vec a\\), \\(\\vec b\\) cùng phương.",
     false
    ],
    [
     "Khi \\(m = -3\\) thì \\(\\vec a\\), \\(\\vec b\\) ngược hướng.",
     true
    ]
   ],
   "sol": "c) \\(m^2 + m - 6 = 0\\) cho \\(m = 2\\) hoặc \\(m = -3\\). d) \\(\\vec a = (-3;\\,2)\\), \\(\\vec b = (3;\\,-2) = -\\vec a\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một robot đi trên mặt phẳng tọa độ (đơn vị mét): từ \\(O\\) theo vectơ \\(\\vec u = (3;\\,4)\\), sau đó theo vectơ \\(\\vec v = (5;\\,-2)\\).",
   "it": [
    [
     "Sau bước thứ nhất robot ở điểm \\((4;\\,3)\\).",
     false
    ],
    [
     "Vị trí cuối của robot là \\((8;\\,2)\\).",
     true
    ],
    [
     "Tổng quãng đường robot đi được là \\(\\sqrt{68}\\) m.",
     false
    ],
    [
     "Để quay về \\(O\\) bằng một bước thẳng, robot đi theo vectơ \\((8;\\,2)\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Sau bước thứ nhất robot ở điểm \\((3;\\,4)\\). c) Quãng đường \\(|\\vec u| + |\\vec v| = 5 + \\sqrt{29}\\); \\(\\sqrt{68}\\) là khoảng cách từ \\(O\\) tới vị trí cuối. d) Sai, đúng là: Để quay về \\(O\\) bằng một bước thẳng, robot đi theo vectơ \\((-8;\\,-2)\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(A(0;\\,4)\\), \\(B(-3;\\,0)\\), \\(C(3;\\,0)\\).",
   "it": [
    [
     "Tam giác \\(ABC\\) cân tại \\(A\\).",
     true
    ],
    [
     "Trung điểm \\(BC\\) là điểm \\((0;\\,2)\\).",
     false
    ],
    [
     "Điểm \\(D\\) để \\(ABCD\\) là hình bình hành là \\(D(6;\\,4)\\).",
     true
    ],
    [
     "Chu vi tam giác \\(ABC\\) bằng 15.",
     false
    ]
   ],
   "sol": "a) \\(AB = AC = 5\\). b) Sai, đúng là: Trung điểm \\(BC\\) là gốc tọa độ \\(O\\). c) \\(\\overrightarrow{AD} = \\overrightarrow{BC} = (6;\\,0)\\). d) \\(5 + 5 + 6 = 16\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho \\(A(1;\\,-2)\\), \\(B(5;\\,1)\\). Tính độ dài đoạn \\(AB\\).",
   "ans": 5.0,
   "sol": "\\(\\sqrt{16 + 9} = 5\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(A(2;\\,3)\\), \\(B(-1;\\,1)\\), \\(C(4;\\,m)\\). Tìm \\(m\\) để trọng tâm tam giác \\(ABC\\) nằm trên trục hoành.",
   "ans": -4.0,
   "sol": "Tung độ trọng tâm \\(\\tfrac{3 + 1 + m}{3} = 0\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(A(1;\\,1)\\), \\(B(3;\\,5)\\). Điểm \\(M\\) trên tia đối của tia \\(BA\\) với \\(BM = \\tfrac12 AB\\). Tính hoành độ của \\(M\\).",
   "ans": 4.0,
   "sol": "\\(\\overrightarrow{BM} = \\tfrac12\\overrightarrow{AB} = (1;\\,2)\\), \\(M(4;\\,7)\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(A(1;\\,2)\\), \\(B(5;\\,4)\\). Tìm hoành độ điểm \\(M\\) trên trục \\(Ox\\) sao cho \\(MA + MB\\) nhỏ nhất.",
   "ans": 2.33,
   "sol": "\\(A, B\\) cùng phía \\(Ox\\). Lấy \\(A'(1;\\,-2)\\) đối xứng với \\(A\\) qua \\(Ox\\). \\(MA + MB = MA' + MB \\ge A'B\\), dấu bằng khi \\(M\\) là giao của \\(A'B\\) với \\(Ox\\): \\(\\overrightarrow{A'B} = (4;\\,6)\\), \\(M = A' + \\tfrac13(4;\\,6) = \\left(\\tfrac73;\\,0\\right)\\). Hoành độ \\(\\approx 2{,}33\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(A(-2;\\,1)\\), \\(B(4;\\,3)\\), \\(C(2;\\,-3)\\). Tính diện tích tam giác \\(ABC\\).",
   "ans": 16.0,
   "sol": "\\(\\overrightarrow{AB} = (6;\\,2)\\), \\(\\overrightarrow{AC} = (4;\\,-4)\\). \\(S = \\tfrac12|6 \\cdot (-4) - 2 \\cdot 4| = 16\\)."
  },
  {
   "lv": "VDC",
   "q": "Hai tàu \\(A\\) và \\(B\\) lúc 0 giờ ở các vị trí \\((0;\\,0)\\) và \\((30;\\,0)\\) (đơn vị km), chuyển động thẳng đều với vận tốc lần lượt \\(\\vec v_A = (10;\\,10)\\) và \\(\\vec v_B = (0;\\,20)\\) (km/h). Khoảng cách nhỏ nhất giữa hai tàu là bao nhiêu km (làm tròn đến hàng phần mười)?",
   "ans": 21.2,
   "sol": "Sau \\(t\\) giờ: \\(A(10t;\\,10t)\\), \\(B(30;\\,20t)\\), \\(\\overrightarrow{AB} = (30 - 10t;\\,10t)\\). \\(AB^2 = (30 - 10t)^2 + 100t^2 = 200t^2 - 600t + 900\\), nhỏ nhất khi \\(t = 1{,}5\\): \\(AB^2 = 450\\), \\(AB = 15\\sqrt2 \\approx 21{,}2\\) km."
  }
 ]
};
export default E;
