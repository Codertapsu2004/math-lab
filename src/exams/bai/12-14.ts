import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-14",
 "lid": "12-14",
 "g": 12,
 "t": "Đề luyện sau Bài 14: Phương trình mặt phẳng",
 "sub": "Vectơ pháp tuyến, phương trình mặt phẳng, khoảng cách từ điểm đến mặt phẳng",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Mặt phẳng \\((P): 2x - y + 3z - 1 = 0\\) có một vectơ pháp tuyến là",
   "opts": [
    "(2; -1; 3)",
    "(2; 1; 3)",
    "(-1; 3; -1)",
    "(2; -1; -1)"
   ],
   "ans": 0,
   "sol": "Các hệ số của \\(x, y, z\\)."
  },
  {
   "lv": "NB",
   "q": "Phương trình mặt phẳng \\((Oxy)\\) là",
   "opts": [
    "z = 0",
    "x = 0",
    "y = 0",
    "x + y = 0"
   ],
   "ans": 0,
   "sol": "Mọi điểm có cao độ bằng 0."
  },
  {
   "lv": "TH",
   "q": "Mặt phẳng đi qua \\(M(1; 2; 3)\\) và có vectơ pháp tuyến \\(\\vec n = (1; -1; 2)\\) có phương trình",
   "opts": [
    "x - y + 2z - 5 = 0",
    "x - y + 2z + 5 = 0",
    "x + 2y + 3z - 6 = 0",
    "x - y + 2z - 7 = 0"
   ],
   "ans": 0,
   "sol": "\\(1(x - 1) - (y - 2) + 2(z - 3) = 0\\)."
  },
  {
   "lv": "TH",
   "q": "Điểm nào sau đây thuộc mặt phẳng \\((P): x + y + z - 3 = 0\\)?",
   "opts": [
    "(1; 1; 1)",
    "(1; 0; 0)",
    "(0; 0; 0)",
    "(1; 2; 3)"
   ],
   "ans": 0,
   "sol": "\\(1 + 1 + 1 - 3 = 0\\)."
  },
  {
   "lv": "TH",
   "q": "Mặt phẳng đi qua \\(A(1; 0; 0)\\), \\(B(0; 2; 0)\\), \\(C(0; 0; 3)\\) có phương trình",
   "opts": [
    "\\dfrac{x}{1} + \\dfrac{y}{2} + \\dfrac{z}{3} = 1",
    "x + 2y + 3z = 1",
    "\\dfrac{x}{1} + \\dfrac{y}{2} + \\dfrac{z}{3} = 0",
    "x + y + z = 6"
   ],
   "ans": 0,
   "sol": "Phương trình mặt phẳng theo đoạn chắn."
  },
  {
   "lv": "TH",
   "q": "Khoảng cách từ \\(M(1; 2; 3)\\) đến mặt phẳng \\((P): 2x - y + 2z + 1 = 0\\) là",
   "opts": [
    "\\dfrac{7}{3}",
    "\\dfrac{5}{3}",
    "7",
    "\\dfrac{7}{9}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{|2 - 2 + 6 + 1|}{\\sqrt{4 + 1 + 4}}\\)."
  },
  {
   "lv": "TH",
   "q": "Hai mặt phẳng \\((P): x + 2y - z + 1 = 0\\) và \\((Q): 2x + 4y - 2z + 5 = 0\\)",
   "opts": [
    "\\text{Song song với nhau}",
    "\\text{Trùng nhau}",
    "\\text{Cắt nhau nhưng không vuông góc}",
    "\\text{Vuông góc với nhau}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{1}{2} = \\dfrac{2}{4} = \\dfrac{-1}{-2} \\ne \\dfrac{1}{5}\\)."
  },
  {
   "lv": "VD",
   "q": "Mặt phẳng đi qua \\(A(1; 2; -1)\\) và song song với \\((Q): 2x - y + z + 3 = 0\\) có phương trình",
   "opts": [
    "2x - y + z + 1 = 0",
    "2x - y + z - 1 = 0",
    "2x - y + z + 3 = 0",
    "x + 2y - z - 6 = 0"
   ],
   "ans": 0,
   "sol": "Dạng \\(2x - y + z + d = 0\\), thay \\(A\\): \\(2 - 2 - 1 + d = 0\\)."
  },
  {
   "lv": "VD",
   "q": "Mặt phẳng trung trực của đoạn \\(AB\\) với \\(A(1; 0; 2)\\), \\(B(3; 2; 0)\\) có phương trình",
   "opts": [
    "x + y - z - 2 = 0",
    "x + y - z + 2 = 0",
    "x + y + z - 4 = 0",
    "2x + 2y - 2z - 1 = 0"
   ],
   "ans": 0,
   "sol": "Qua trung điểm \\((2; 1; 1)\\), vectơ pháp tuyến \\(\\dfrac{1}{2}\\overrightarrow{AB} = (1; 1; -1)\\)."
  },
  {
   "lv": "VD",
   "q": "Hai mặt phẳng \\((P): x + my + z = 0\\) và \\((Q): 2x + y - 4z = 0\\) vuông góc khi",
   "opts": [
    "m = 2",
    "m = -2",
    "m = 6",
    "m = 4"
   ],
   "ans": 0,
   "sol": "\\(2 + m - 4 = 0\\)."
  },
  {
   "lv": "VDC",
   "q": "Khoảng cách giữa hai mặt phẳng song song \\(x + 2y + 2z - 1 = 0\\) và \\(x + 2y + 2z + 5 = 0\\) là",
   "opts": [
    "2",
    "6",
    "4",
    "\\dfrac{4}{3}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{|5 - (-1)|}{3}\\)."
  },
  {
   "lv": "VDC",
   "q": "Mặt phẳng đi qua ba điểm \\(A(1; 1; 1)\\), \\(B(2; 0; 1)\\), \\(C(1; 2; 3)\\) có phương trình",
   "opts": [
    "2x + 2y - z - 3 = 0",
    "2x + 2y + z - 5 = 0",
    "x + y - z - 1 = 0",
    "2x - 2y + z - 1 = 0"
   ],
   "ans": 0,
   "sol": "\\([\\overrightarrow{AB}, \\overrightarrow{AC}] = (-2; -2; 1)\\)."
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
   "q": "Cho mặt phẳng \\((P): 2x - y + 2z - 3 = 0\\).",
   "it": [
    [
     "\\((P)\\) có vectơ pháp tuyến \\((2; -1; 2)\\).",
     true
    ],
    [
     "Điểm \\(A(1; 1; 0)\\) thuộc \\((P)\\).",
     false
    ],
    [
     "Khoảng cách từ \\(O\\) đến \\((P)\\) bằng 1.",
     true
    ],
    [
     "Điểm \\(M(0; 0; 1)\\) không thuộc \\((P)\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: Điểm \\(A(1; 1; 1)\\) thuộc \\((P)\\). c) \\(\\dfrac{3}{3}\\). d) \\(2 - 3 \\ne 0\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(A(1; 0; 0)\\), \\(B(0; 2; 0)\\), \\(C(0; 0; 3)\\).",
   "it": [
    [
     "Phương trình mặt phẳng \\((ABC)\\) là \\(6x + 3y + 2z - 6 = 0\\).",
     true
    ],
    [
     "Khoảng cách từ \\(O\\) đến \\((ABC)\\) bằng \\(\\dfrac{6}{7}\\).",
     true
    ],
    [
     "Thể tích khối tứ diện \\(OABC\\) bằng 6.",
     false
    ],
    [
     "Diện tích tam giác \\(ABC\\) bằng 7.",
     false
    ]
   ],
   "sol": "c) Sai, đúng là: Thể tích khối tứ diện \\(OABC\\) bằng 1. d) \\(S = \\dfrac{3V}{d(O, (ABC))} = \\dfrac{3}{6/7} = 3{,}5\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(A(1; 0; 2)\\), \\(B(3; 2; 0)\\) và \\((\\alpha)\\) là mặt phẳng trung trực của \\(AB\\).",
   "it": [
    [
     "\\((\\alpha)\\) đi qua điểm \\((1; 0; 2)\\).",
     false
    ],
    [
     "\\((\\alpha)\\) có vectơ pháp tuyến \\((1; 1; 1)\\).",
     false
    ],
    [
     "Phương trình \\((\\alpha)\\) là \\(x + y - z - 2 = 0\\).",
     true
    ],
    [
     "Gốc \\(O\\) không thuộc \\((\\alpha)\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\((\\alpha)\\) đi qua điểm \\((2; 1; 1)\\). b) Sai, đúng là: \\((\\alpha)\\) có vectơ pháp tuyến \\((1; 1; -1)\\). d) \\(0 + 0 - 0 - 2 \\ne 0\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một tấm kính phẳng trong một căn phòng đi qua ba điểm \\(A(4; 0; 0)\\), \\(B(0; 4; 0)\\), \\(C(0; 0; 3)\\) (đơn vị mét), góc phòng là gốc \\(O\\), sàn là mặt phẳng \\((Oxy)\\).",
   "it": [
    [
     "Mặt phẳng tấm kính có phương trình \\(3x + 3y + 4z - 12 = 0\\).",
     true
    ],
    [
     "Khoảng cách từ góc phòng đến mặt phẳng tấm kính xấp xỉ 2,06 m.",
     true
    ],
    [
     "Điểm \\((2; 2; 0)\\) thuộc mặt phẳng tấm kính.",
     true
    ],
    [
     "Mặt phẳng tấm kính song song với sàn.",
     false
    ]
   ],
   "sol": "b) \\(\\dfrac{12}{\\sqrt{34}} \\approx 2{,}06\\). d) Vectơ pháp tuyến không cùng phương với \\((0; 0; 1)\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tính khoảng cách từ \\(M(1; -2; 2)\\) đến \\((P): 2x - 2y + z + 3 = 0\\) (làm tròn đến hàng phần trăm).",
   "ans": 3.67,
   "sol": "\\(\\dfrac{|2 + 4 + 2 + 3|}{3} = \\dfrac{11}{3}\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm \\(m\\) để hai mặt phẳng \\(mx + 2y + z = 0\\) và \\(2x - 3y + 4z - 1 = 0\\) vuông góc.",
   "ans": 1.0,
   "sol": "\\(2m - 6 + 4 = 0 \\Leftrightarrow m = 1\\)."
  },
  {
   "lv": "VD",
   "q": "Tính khoảng cách giữa hai mặt phẳng \\(2x - y + 2z + 1 = 0\\) và \\(2x - y + 2z - 11 = 0\\).",
   "ans": 4.0,
   "sol": "\\(\\dfrac{|1 - (-11)|}{3} = \\dfrac{12}{3} = 4\\)."
  },
  {
   "lv": "VD",
   "q": "Mặt phẳng qua \\(A(1; 2; -1)\\) và song song với \\(2x - y + z + 3 = 0\\) có phương trình \\(2x - y + z + d = 0\\). Tìm \\(d\\).",
   "ans": 1.0,
   "sol": "\\(2 - 2 - 1 + d = 0\\)."
  },
  {
   "lv": "VD",
   "q": "Tính khoảng cách từ \\(O\\) đến mặt phẳng đi qua \\(A(1; 0; 0)\\), \\(B(0; 2; 0)\\), \\(C(0; 0; 3)\\) (làm tròn đến hàng phần trăm).",
   "ans": 0.86,
   "sol": "\\(\\dfrac{6}{\\sqrt{36 + 9 + 4}} = \\dfrac{6}{7}\\)."
  },
  {
   "lv": "VDC",
   "q": "Mặt phẳng qua \\(A(1; 1; 1)\\), \\(B(2; 0; 1)\\), \\(C(1; 2; 3)\\) có phương trình \\(ax + by - z + c = 0\\). Tính \\(a + b + c\\).",
   "ans": 1.0,
   "sol": "\\(2x + 2y - z - 3 = 0\\)."
  }
 ]
};
export default E;
