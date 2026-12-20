import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-8",
 "lid": "12-8",
 "g": 12,
 "t": "Đề luyện sau Bài 8: Biểu thức tọa độ của các phép toán vectơ",
 "sub": "Tổng, hiệu, tích với số, tích vô hướng và tích có hướng theo tọa độ",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Cho \\(\\vec a = (1; 2; 3)\\), \\(\\vec b = (2; 0; -1)\\). Tọa độ \\(\\vec a + \\vec b\\) là",
   "opts": [
    "(3; 2; 2)",
    "(-1; 2; 4)",
    "(2; 0; -3)",
    "(3; 2; 4)"
   ],
   "ans": 0,
   "sol": "Cộng từng tọa độ."
  },
  {
   "lv": "NB",
   "q": "Cho \\(\\vec a = (1; 2; 3)\\), \\(\\vec b = (2; 0; -1)\\). Tích vô hướng \\(\\vec a \\cdot \\vec b\\) bằng",
   "opts": [
    "-1",
    "5",
    "1",
    "0"
   ],
   "ans": 0,
   "sol": "\\(2 + 0 - 3\\)."
  },
  {
   "lv": "TH",
   "q": "Độ dài của vectơ \\(\\vec a = (1; 2; 3)\\) là",
   "opts": [
    "\\sqrt{14}",
    "6",
    "14",
    "\\sqrt 6"
   ],
   "ans": 0,
   "sol": "\\(\\sqrt{1 + 4 + 9}\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(\\vec a = (1; 2; 3)\\), \\(\\vec b = (2; 0; -1)\\). Tọa độ \\(2\\vec a - \\vec b\\) là",
   "opts": [
    "(0; 4; 7)",
    "(0; 4; 5)",
    "(4; 4; 5)",
    "(-1; 2; 4)"
   ],
   "ans": 0,
   "sol": "\\((2; 4; 6) - (2; 0; -1)\\)."
  },
  {
   "lv": "TH",
   "q": "Vectơ nào sau đây vuông góc với \\(\\vec a = (1; 2; 3)\\)?",
   "opts": [
    "(2; -1; 0)",
    "(1; 1; 1)",
    "(3; 2; 1)",
    "(-1; -2; 3)"
   ],
   "ans": 0,
   "sol": "\\(2 - 2 + 0 = 0\\)."
  },
  {
   "lv": "TH",
   "q": "Côsin góc giữa hai vectơ \\(\\vec a = (1; 0; 1)\\) và \\(\\vec b = (0; 1; 1)\\) là",
   "opts": [
    "\\dfrac{1}{2}",
    "\\dfrac{\\sqrt 2}{2}",
    "0",
    "1"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{1}{\\sqrt 2 \\cdot \\sqrt 2}\\)."
  },
  {
   "lv": "TH",
   "q": "Tích có hướng của \\(\\vec i = (1; 0; 0)\\) và \\(\\vec j = (0; 1; 0)\\) là",
   "opts": [
    "(0; 0; 1)",
    "(0; 0; -1)",
    "(1; 1; 0)",
    "0"
   ],
   "ans": 0,
   "sol": "\\([\\vec i, \\vec j] = \\vec k\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(\\vec a = (1; 2; -1)\\), \\(\\vec b = (2; 1; 3)\\). Tích có hướng \\([\\vec a, \\vec b]\\) là",
   "opts": [
    "(7; -5; -3)",
    "(5; -5; -3)",
    "(7; 5; -3)",
    "(-7; 5; 3)"
   ],
   "ans": 0,
   "sol": "\\((2 \\cdot 3 - (-1) \\cdot 1;\\ (-1) \\cdot 2 - 1 \\cdot 3;\\ 1 \\cdot 1 - 2 \\cdot 2)\\)."
  },
  {
   "lv": "VD",
   "q": "Diện tích tam giác \\(ABC\\) với \\(A(0; 0; 0)\\), \\(B(1; 2; 0)\\), \\(C(0; 1; 2)\\) là",
   "opts": [
    "\\dfrac{\\sqrt{21}}{2}",
    "\\sqrt{21}",
    "\\dfrac{\\sqrt{17}}{2}",
    "2"
   ],
   "ans": 0,
   "sol": "\\([\\overrightarrow{AB}, \\overrightarrow{AC}] = (4; -2; 1)\\), \\(S = \\dfrac{1}{2}\\sqrt{21}\\)."
  },
  {
   "lv": "VD",
   "q": "Hai vectơ \\(\\vec a = (1; m; 2)\\) và \\(\\vec b = (m; 1; -3)\\) vuông góc khi",
   "opts": [
    "m = 3",
    "m = -3",
    "m = 6",
    "m = 2"
   ],
   "ans": 0,
   "sol": "\\(m + m - 6 = 0\\)."
  },
  {
   "lv": "VDC",
   "q": "Thể tích khối tứ diện \\(ABCD\\) với \\(A(0; 0; 0)\\), \\(B(1; 0; 0)\\), \\(C(0; 2; 0)\\), \\(D(0; 0; 3)\\) là",
   "opts": [
    "1",
    "6",
    "2",
    "3"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{1}{6}\\left|[\\overrightarrow{AB}, \\overrightarrow{AC}] \\cdot \\overrightarrow{AD}\\right| = \\dfrac{6}{6}\\)."
  },
  {
   "lv": "VDC",
   "q": "Ba điểm \\(A(1; 2; 3)\\), \\(B(2; 3; 4)\\), \\(C(4; 5; m)\\) thẳng hàng khi",
   "opts": [
    "m = 6",
    "m = 5",
    "m = 4",
    "m = 7"
   ],
   "ans": 0,
   "sol": "\\(\\overrightarrow{AB} = (1; 1; 1)\\), \\(\\overrightarrow{AC} = (3; 3; m - 3)\\) cùng phương khi \\(m - 3 = 3\\)."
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
   "q": "Cho \\(\\vec a = (2; 1; -2)\\), \\(\\vec b = (1; 0; 2)\\).",
   "it": [
    [
     "\\(\\vec a \\cdot \\vec b = -2\\).",
     true
    ],
    [
     "\\(|\\vec a| = \\sqrt 5\\).",
     false
    ],
    [
     "\\(|\\vec b| = \\sqrt 5\\).",
     true
    ],
    [
     "\\(\\vec a\\) và \\(\\vec b\\) không vuông góc.",
     true
    ]
   ],
   "sol": "a) \\(2 + 0 - 4\\). b) Sai, đúng là: \\(|\\vec a| = 3\\). d) Tích vô hướng khác 0."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(A(1; 0; 0)\\), \\(B(0; 1; 0)\\), \\(C(0; 0; 1)\\).",
   "it": [
    [
     "\\(\\overrightarrow{AB} = (-1; 1; 0)\\).",
     true
    ],
    [
     "Tam giác \\(ABC\\) đều.",
     true
    ],
    [
     "\\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 0\\).",
     false
    ],
    [
     "Diện tích tam giác \\(ABC\\) bằng \\(\\sqrt 3\\).",
     false
    ]
   ],
   "sol": "b) Ba cạnh đều bằng \\(\\sqrt 2\\). c) Sai, đúng là: \\(\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 1\\). d) \\(\\dfrac{\\sqrt 3}{4} \\cdot 2 = \\dfrac{\\sqrt 3}{2}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(\\vec a = (1; 2; -1)\\), \\(\\vec b = (2; 1; 3)\\).",
   "it": [
    [
     "\\([\\vec a, \\vec b] = (7; 5; -3)\\).",
     false
    ],
    [
     "\\([\\vec a, \\vec b]\\) cùng phương với \\(\\vec a\\).",
     false
    ],
    [
     "\\(|[\\vec a, \\vec b]| = \\sqrt{83}\\).",
     true
    ],
    [
     "\\(\\vec a\\) và \\(\\vec b\\) không cùng phương.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\([\\vec a, \\vec b] = (7; -5; -3)\\). b) Sai, đúng là: \\([\\vec a, \\vec b]\\) vuông góc với \\(\\vec a\\). d) Tích có hướng khác \\(\\vec 0\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một lực \\(\\vec F = (3; 4; 0)\\) (N) kéo một vật dịch chuyển theo vectơ \\(\\vec d = (5; 0; 0)\\) (m).",
   "it": [
    [
     "\\(|\\vec F| = 5\\) N.",
     true
    ],
    [
     "Công của lực là \\(A = \\vec F \\cdot \\vec d = 15\\) J.",
     true
    ],
    [
     "Góc giữa \\(\\vec F\\) và \\(\\vec d\\) xấp xỉ \\(53{,}1^\\circ\\).",
     true
    ],
    [
     "Nếu vật dịch chuyển theo \\(\\vec d = (0; 0; 5)\\) thì công vẫn bằng 15 J.",
     false
    ]
   ],
   "sol": "c) \\(\\cos = \\dfrac{15}{25}\\). d) Khi đó \\(\\vec F \\cdot \\vec d = 0\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho \\(\\vec a = (1; 2; 3)\\), \\(\\vec b = (4; -5; 6)\\). Tính \\(\\vec a \\cdot \\vec b\\).",
   "ans": 12.0,
   "sol": "\\(4 - 10 + 18\\)."
  },
  {
   "lv": "VD",
   "q": "Tính độ dài vectơ \\(\\vec a = (2; 3; 6)\\).",
   "ans": 7.0,
   "sol": "\\(\\sqrt{4 + 9 + 36}\\)."
  },
  {
   "lv": "VD",
   "q": "Tìm \\(m\\) để \\(\\vec a = (2; m; -1)\\) vuông góc với \\(\\vec b = (m; 3; 4)\\).",
   "ans": 0.8,
   "sol": "\\(2m + 3m - 4 = 0 \\Leftrightarrow m = 0{,}8\\)."
  },
  {
   "lv": "VD",
   "q": "Tính diện tích tam giác \\(ABC\\) với \\(A(0; 0; 0)\\), \\(B(1; 2; 0)\\), \\(C(0; 1; 2)\\) (làm tròn đến hàng phần trăm).",
   "ans": 2.29,
   "sol": "\\(\\dfrac{\\sqrt{21}}{2} \\approx 2{,}29\\)."
  },
  {
   "lv": "VD",
   "q": "Tính thể tích khối tứ diện \\(ABCD\\) với \\(A(0; 0; 0)\\), \\(B(2; 0; 0)\\), \\(C(0; 3; 0)\\), \\(D(0; 0; 4)\\).",
   "ans": 4.0,
   "sol": "\\(\\dfrac{2 \\cdot 3 \\cdot 4}{6}\\)."
  },
  {
   "lv": "VDC",
   "q": "Tìm \\(m\\) để ba điểm \\(A(1; 0; 2)\\), \\(B(2; 2; 1)\\), \\(C(4; 6; m)\\) thẳng hàng.",
   "ans": -1.0,
   "sol": "\\(\\overrightarrow{AB} = (1; 2; -1)\\), \\(\\overrightarrow{AC} = (3; 6; m - 2) = 3\\overrightarrow{AB}\\) nên \\(m = -1\\)."
  }
 ]
};
export default E;
