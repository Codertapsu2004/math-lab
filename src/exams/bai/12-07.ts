import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-7",
 "lid": "12-7",
 "g": 12,
 "t": "Đề luyện sau Bài 7: Hệ trục tọa độ trong không gian",
 "sub": "Tọa độ của điểm, của vectơ; hình chiếu và điểm đối xứng",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Trong không gian \\(Oxyz\\), tọa độ của vectơ \\(\\vec u = 2\\vec i - 3\\vec j + \\vec k\\) là",
   "opts": [
    "(2; -3; 1)",
    "(2; 3; 1)",
    "(-3; 2; 1)",
    "(2; -3; 0)"
   ],
   "ans": 0,
   "sol": "Định nghĩa tọa độ vectơ."
  },
  {
   "lv": "NB",
   "q": "Hình chiếu vuông góc của điểm \\(M(1; 2; 3)\\) trên mặt phẳng \\((Oxy)\\) là",
   "opts": [
    "(1; 2; 0)",
    "(0; 0; 3)",
    "(1; 0; 3)",
    "(0; 2; 3)"
   ],
   "ans": 0,
   "sol": "Giữ hoành độ, tung độ; cao độ bằng 0."
  },
  {
   "lv": "TH",
   "q": "Hình chiếu vuông góc của điểm \\(M(1; 2; 3)\\) trên trục \\(Oz\\) là",
   "opts": [
    "(0; 0; 3)",
    "(1; 2; 0)",
    "(1; 0; 0)",
    "(0; 2; 0)"
   ],
   "ans": 0,
   "sol": "Chỉ giữ cao độ."
  },
  {
   "lv": "TH",
   "q": "Cho \\(A(1; 0; 2)\\), \\(B(3; 2; 0)\\). Tọa độ vectơ \\(\\overrightarrow{AB}\\) là",
   "opts": [
    "(2; 2; -2)",
    "(4; 2; 2)",
    "(-2; -2; 2)",
    "(2; 1; 1)"
   ],
   "ans": 0,
   "sol": "Lấy tọa độ \\(B\\) trừ tọa độ \\(A\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(A(1; 0; 2)\\), \\(B(3; 2; 0)\\). Trung điểm của đoạn \\(AB\\) là",
   "opts": [
    "(2; 1; 1)",
    "(4; 2; 2)",
    "(1; 1; -1)",
    "(2; 2; -2)"
   ],
   "ans": 0,
   "sol": "Trung bình cộng tọa độ."
  },
  {
   "lv": "TH",
   "q": "Điểm đối xứng với \\(M(1; 2; 3)\\) qua mặt phẳng \\((Oxz)\\) là",
   "opts": [
    "(1; -2; 3)",
    "(-1; 2; -3)",
    "(1; 2; -3)",
    "(-1; -2; -3)"
   ],
   "ans": 0,
   "sol": "Đổi dấu tung độ."
  },
  {
   "lv": "TH",
   "q": "Điểm nào sau đây thuộc mặt phẳng \\((Oyz)\\)?",
   "opts": [
    "(0; 2; 5)",
    "(2; 0; 5)",
    "(2; 5; 0)",
    "(1; 1; 1)"
   ],
   "ans": 0,
   "sol": "Hoành độ bằng 0."
  },
  {
   "lv": "VD",
   "q": "Trọng tâm tam giác \\(ABC\\) với \\(A(1; 2; 3)\\), \\(B(3; 0; 1)\\), \\(C(2; 1; -1)\\) là",
   "opts": [
    "(2; 1; 1)",
    "(6; 3; 3)",
    "(3; 1; 1)",
    "(2; 1; 3)"
   ],
   "ans": 0,
   "sol": "Trung bình cộng tọa độ ba đỉnh."
  },
  {
   "lv": "VD",
   "q": "Cho hình hộp chữ nhật \\(ABCD.A'B'C'D'\\) có \\(A(0; 0; 0)\\), \\(B(2; 0; 0)\\), \\(D(0; 3; 0)\\), \\(A'(0; 0; 4)\\). Tọa độ của \\(C'\\) là",
   "opts": [
    "(2; 3; 4)",
    "(2; 3; 0)",
    "(0; 3; 4)",
    "(2; 0; 4)"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AC'} = \\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VD",
   "q": "Khoảng cách từ điểm \\(M(3; 4; 5)\\) đến trục \\(Oz\\) bằng",
   "opts": [
    "5",
    "5\\sqrt 2",
    "3",
    "4"
   ],
   "ans": 0,
   "sol": "\\(\\sqrt{3^2 + 4^2}\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho hình bình hành \\(ABCD\\) với \\(A(1; 0; 1)\\), \\(B(2; 1; 2)\\), \\(D(1; -1; 1)\\). Tọa độ của \\(C\\) là",
   "opts": [
    "(2; 0; 2)",
    "(0; -2; 0)",
    "(4; 0; 4)",
    "(2; 2; 2)"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{DC} = \\overrightarrow{AB}\\)."
  },
  {
   "lv": "VDC",
   "q": "Một drone đang bay tại vị trí có tọa độ \\((3; 4; 12)\\) (đơn vị: mét) so với trạm điều khiển đặt tại gốc \\(O\\). Khoảng cách từ drone đến trạm là",
   "opts": [
    "\\text{13 m}",
    "\\text{19 m}",
    "\\text{12 m}",
    "\\text{5 m}"
   ],
   "ans": 0,
   "sol": "\\(\\sqrt{9 + 16 + 144}\\)."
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
   "q": "Trong không gian \\(Oxyz\\), cho điểm \\(M(2; -1; 3)\\).",
   "it": [
    [
     "Hình chiếu của \\(M\\) trên \\((Oxy)\\) là \\((2; -1; 0)\\).",
     true
    ],
    [
     "Hình chiếu của \\(M\\) trên trục \\(Ox\\) là \\((0; -1; 3)\\).",
     false
    ],
    [
     "Điểm đối xứng với \\(M\\) qua gốc \\(O\\) là \\((-2; 1; -3)\\).",
     true
    ],
    [
     "\\(OM = \\sqrt{13}\\).",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Hình chiếu của \\(M\\) trên trục \\(Ox\\) là \\((2; 0; 0)\\). d) \\(OM = \\sqrt{4 + 1 + 9} = \\sqrt{14}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(A(1; 2; 0)\\), \\(B(3; 0; 4)\\).",
   "it": [
    [
     "\\(\\overrightarrow{AB} = (-2; 2; -4)\\).",
     false
    ],
    [
     "Trung điểm của \\(AB\\) là \\((2; 1; 2)\\).",
     true
    ],
    [
     "\\(AB = 2\\sqrt 6\\).",
     true
    ],
    [
     "Điểm đối xứng của \\(A\\) qua \\(B\\) là \\((5; -2; 8)\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(\\overrightarrow{AB} = (2; -2; 4)\\). d) Điểm đối xứng là \\(2B - A = (5; -2; 8)\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hình hộp chữ nhật \\(ABCD.A'B'C'D'\\) có \\(A(0; 0; 0)\\), \\(B(3; 0; 0)\\), \\(D(0; 4; 0)\\), \\(A'(0; 0; 5)\\).",
   "it": [
    [
     "\\(C(3; 4; 0)\\).",
     true
    ],
    [
     "\\(C'(3; 4; 5)\\).",
     true
    ],
    [
     "Tâm của hình hộp là \\((3; 4; 5)\\).",
     false
    ],
    [
     "\\(AC' = 5\\sqrt 2\\).",
     true
    ]
   ],
   "sol": "c) Sai, đúng là: Tâm của hình hộp là \\((1{,}5; 2; 2{,}5)\\). d) \\(AC' = \\sqrt{9 + 16 + 25} = 5\\sqrt 2\\).",
   "fig": "b11-hop"
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một drone bay tại điểm \\(A(30; 40; 50)\\) (mét) trong hệ tọa độ có gốc \\(O\\) là trạm điều khiển, mặt phẳng \\((Oxy)\\) là mặt đất.",
   "it": [
    [
     "Drone đang ở độ cao 30 m.",
     false
    ],
    [
     "Hình chiếu của drone xuống mặt đất là \\((30; 40; 0)\\).",
     true
    ],
    [
     "Khoảng cách từ \\(O\\) đến hình chiếu của drone trên mặt đất là 70 m.",
     false
    ],
    [
     "Khoảng cách từ drone đến trạm là 100 m.",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Drone đang ở độ cao 50 m. c) Sai, đúng là: Khoảng cách từ \\(O\\) đến hình chiếu của drone trên mặt đất là 50 m. d) \\(\\sqrt{900 + 1600 + 2500} = 50\\sqrt 2 \\approx 70{,}7\\) m."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tính khoảng cách từ điểm \\(M(3; 4; 5)\\) đến trục \\(Oy\\) (làm tròn đến hàng phần trăm).",
   "ans": 5.83,
   "sol": "\\(\\sqrt{3^2 + 5^2} = \\sqrt{34}\\)."
  },
  {
   "lv": "VD",
   "q": "Tính độ dài của vectơ \\(\\vec u = (2; -1; 2)\\).",
   "ans": 3.0,
   "sol": "\\(\\sqrt{4 + 1 + 4}\\)."
  },
  {
   "lv": "VD",
   "q": "Tam giác \\(ABC\\) có \\(A(1; 2; 3)\\), \\(B(3; 0; 1)\\), \\(C(2; 1; -1)\\) và trọng tâm \\(G(a; b; c)\\). Tính \\(a + b + c\\).",
   "ans": 4.0,
   "sol": "\\(G(2; 1; 1)\\)."
  },
  {
   "lv": "VD",
   "q": "Một drone bay tại điểm \\(A(30; 40; 50)\\) (mét) so với trạm \\(O\\). Tính khoảng cách từ drone đến trạm (làm tròn đến hàng phần mười).",
   "ans": 70.7,
   "sol": "\\(50\\sqrt 2 \\approx 70{,}7\\)."
  },
  {
   "lv": "VD",
   "q": "Hình hộp chữ nhật \\(ABCD.A'B'C'D'\\) có \\(A(0; 0; 0)\\), \\(B(2; 0; 0)\\), \\(D(0; 3; 0)\\), \\(A'(0; 0; 4)\\). Tính tổng các tọa độ của \\(C'\\).",
   "ans": 9.0,
   "sol": "\\(C'(2; 3; 4)\\).",
   "fig": "b11-hop"
  },
  {
   "lv": "VDC",
   "q": "Cho hình bình hành \\(ABCD\\) với \\(A(1; 0; 1)\\), \\(B(2; 1; 2)\\), \\(D(1; -1; 1)\\). Tính độ dài đường chéo \\(AC\\) (làm tròn đến hàng phần trăm).",
   "ans": 1.41,
   "sol": "\\(C(2; 0; 2)\\), \\(\\overrightarrow{AC} = (1; 0; 1)\\)."
  }
 ]
};
export default E;
