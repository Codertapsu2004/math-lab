import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-21",
 "lid": "11-21",
 "g": 11,
 "t": "Đề luyện sau Bài 21: Phương trình, bất phương trình mũ và lôgarit",
 "sub": "Giải phương trình, bất phương trình mũ và lôgarit cơ bản, bài toán thực tế",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Nghiệm của phương trình \\(2^x = 8\\) là",
   "opts": [
    "x = 3",
    "x = 4",
    "x = 2",
    "x = 16"
   ],
   "ans": 0,
   "sol": "\\(8 = 2^3\\)."
  },
  {
   "lv": "NB",
   "q": "Nghiệm của phương trình \\(\\log_3 x = 2\\) là",
   "opts": [
    "x = 9",
    "x = 6",
    "x = 8",
    "x = \\dfrac{2}{3}"
   ],
   "ans": 0,
   "sol": "\\(x = 3^2\\)."
  },
  {
   "lv": "TH",
   "q": "Nghiệm của phương trình \\(3^{x - 1} = 27\\) là",
   "opts": [
    "x = 4",
    "x = 3",
    "x = 2",
    "x = 10"
   ],
   "ans": 0,
   "sol": "\\(x - 1 = 3\\)."
  },
  {
   "lv": "TH",
   "q": "Nghiệm của phương trình \\(\\log_2(x + 1) = 3\\) là",
   "opts": [
    "x = 7",
    "x = 8",
    "x = 5",
    "x = 9"
   ],
   "ans": 0,
   "sol": "\\(x + 1 = 8\\)."
  },
  {
   "lv": "TH",
   "q": "Tập nghiệm của bất phương trình \\(2^x > 4\\) là",
   "opts": [
    "(2; +\\infty)",
    "(-\\infty; 2)",
    "[2; +\\infty)",
    "(4; +\\infty)"
   ],
   "ans": 0,
   "sol": "Cơ số \\(2 > 1\\): \\(x > 2\\)."
  },
  {
   "lv": "TH",
   "q": "Tập nghiệm của bất phương trình \\(\\log_{\\frac{1}{2}}x > 1\\) là",
   "opts": [
    "\\left(0; \\dfrac{1}{2}\\right)",
    "\\left(\\dfrac{1}{2}; +\\infty\\right)",
    "(-\\infty; 2)",
    "(0; 2)"
   ],
   "ans": 0,
   "sol": "Cơ số nhỏ hơn 1 và \\(x > 0\\): \\(0 < x < \\dfrac{1}{2}\\)."
  },
  {
   "lv": "TH",
   "q": "Nghiệm của phương trình \\(4^x = 2^{x + 1}\\) là",
   "opts": [
    "x = 1",
    "x = 2",
    "x = 0",
    "x = -1"
   ],
   "ans": 0,
   "sol": "\\(2x = x + 1\\)."
  },
  {
   "lv": "VD",
   "q": "Tổng các nghiệm của phương trình \\(4^x - 3 \\cdot 2^x + 2 = 0\\) là",
   "opts": [
    "1",
    "3",
    "2",
    "0"
   ],
   "ans": 0,
   "sol": "Đặt \\(t = 2^x > 0\\): \\(t = 1\\) hoặc \\(t = 2\\), tức \\(x = 0\\) hoặc \\(x = 1\\)."
  },
  {
   "lv": "VD",
   "q": "Nghiệm của phương trình \\(\\log_2 x + \\log_2(x - 2) = 3\\) là",
   "opts": [
    "x = 4",
    "x = -2",
    "\\text{$x = 4$ và $x = -2$}",
    "x = 2"
   ],
   "ans": 0,
   "sol": "Điều kiện \\(x > 2\\). \\(x(x - 2) = 8\\) cho \\(x = 4\\) hoặc \\(x = -2\\) (loại)."
  },
  {
   "lv": "VD",
   "q": "Số nghiệm nguyên của bất phương trình \\(\\log_2(x - 1) < 3\\) là",
   "opts": [
    "7",
    "8",
    "9",
    "6"
   ],
   "ans": 0,
   "sol": "\\(0 < x - 1 < 8\\), tức \\(1 < x < 9\\)."
  },
  {
   "lv": "VDC",
   "q": "Gửi 100 triệu đồng với lãi suất 6% một năm, lãi nhập gốc. Sau ít nhất bao nhiêu năm số tiền vượt 150 triệu đồng?",
   "opts": [
    "7",
    "6",
    "8",
    "9"
   ],
   "ans": 0,
   "sol": "\\(1{,}06^n > 1{,}5 \\Leftrightarrow n > \\log_{1{,}06}1{,}5 \\approx 6{,}96\\)."
  },
  {
   "lv": "VDC",
   "q": "Tập nghiệm của bất phương trình \\(\\log_{0{,}5}(x - 1) \\ge -2\\) là",
   "opts": [
    "(1; 5]",
    "[5; +\\infty)",
    "(1; 5)",
    "(-\\infty; 5]"
   ],
   "ans": 0,
   "sol": "Cơ số nhỏ hơn 1: \\(0 < x - 1 \\le (0{,}5)^{-2} = 4\\)."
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
   "q": "Cho phương trình \\(2^{x^2 - x} = 4\\).",
   "it": [
    [
     "Phương trình tương đương \\(x^2 - x = 4\\).",
     false
    ],
    [
     "Phương trình có hai nghiệm phân biệt.",
     true
    ],
    [
     "Tổng các nghiệm bằng 1.",
     true
    ],
    [
     "Tích các nghiệm bằng 2.",
     false
    ]
   ],
   "sol": "Nghiệm \\(x = 2\\) và \\(x = -1\\). a) Sai, đúng là: Phương trình tương đương \\(x^2 - x = 2\\). d) Tích bằng \\(-2\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho phương trình \\(\\log_2(x - 1) + \\log_2(x + 1) = 3\\).",
   "it": [
    [
     "Điều kiện xác định là \\(x > 1\\).",
     true
    ],
    [
     "Với điều kiện xác định, phương trình tương đương \\(x^2 - 1 = 6\\).",
     false
    ],
    [
     "Phương trình có nghiệm \\(x = -3\\).",
     false
    ],
    [
     "Phương trình có đúng một nghiệm.",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: Với điều kiện xác định, phương trình tương đương \\(x^2 - 1 = 8\\). c) Sai, đúng là: Phương trình có nghiệm \\(x = 3\\). d) \\(x = -3\\) không thỏa điều kiện."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho bất phương trình \\(9^x - 4 \\cdot 3^x + 3 \\le 0\\).",
   "it": [
    [
     "Đặt \\(t = 3^x\\) thì \\(t \\ge 1\\).",
     false
    ],
    [
     "Bất phương trình trở thành \\(t^2 - 4t + 3 \\le 0\\).",
     true
    ],
    [
     "Tập nghiệm là \\([1; 3]\\).",
     false
    ],
    [
     "Bất phương trình có 2 nghiệm nguyên.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Đặt \\(t = 3^x\\) thì \\(t > 0\\). c) Sai: \\(1 \\le 3^x \\le 3\\). d) Chỉ có \\(x = 0\\) và \\(x = 1\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Lượng thuốc (mg) còn lại trong máu sau \\(t\\) giờ là \\(m(t) = 100 \\cdot \\left(\\dfrac{1}{2}\\right)^{\\frac{t}{8}}\\).",
   "it": [
    [
     "\\(m(8) = 50\\).",
     true
    ],
    [
     "\\(m(24) = 25\\).",
     false
    ],
    [
     "Lượng thuốc giảm còn đúng 10 mg tại thời điểm \\(t = 80\\) giờ.",
     false
    ],
    [
     "Sau 1 ngày, lượng thuốc còn lại hơn 20 mg.",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: \\(m(24) = 12{,}5\\). c) Sai: \\(\\left(\\dfrac{1}{2}\\right)^{\\frac{t}{8}} < \\dfrac{1}{10} \\Leftrightarrow \\dfrac{t}{8} > \\log_2 10\\). d) \\(m(24) = 12{,}5\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Giải phương trình \\(5^{2x - 1} = 125\\).",
   "ans": 2.0,
   "sol": "\\(2x - 1 = 3\\)."
  },
  {
   "lv": "VD",
   "q": "Giải phương trình \\(\\log_2(3x - 1) = 3\\).",
   "ans": 3.0,
   "sol": "\\(3x - 1 = 8\\)."
  },
  {
   "lv": "VD",
   "q": "Tính tổng các nghiệm của phương trình \\(4^x - 6 \\cdot 2^x + 8 = 0\\).",
   "ans": 3.0,
   "sol": "\\(2^x = 2\\) hoặc \\(2^x = 4\\), nên \\(x = 1\\) hoặc \\(x = 2\\)."
  },
  {
   "lv": "VD",
   "q": "Bất phương trình \\(\\log_{\\frac{1}{3}}(x - 2) > -2\\) có bao nhiêu nghiệm nguyên?",
   "ans": 8.0,
   "sol": "\\(0 < x - 2 < 9\\), tức \\(2 < x < 11\\)."
  },
  {
   "lv": "VD",
   "q": "Một người gửi tiết kiệm với lãi suất 7% một năm, lãi nhập gốc. Sau ít nhất bao nhiêu năm số tiền gấp đôi ban đầu?",
   "ans": 11.0,
   "sol": "\\(1{,}07^{10} \\approx 1{,}967\\), \\(1{,}07^{11} \\approx 2{,}105\\)."
  },
  {
   "lv": "VDC",
   "q": "Bất phương trình \\(\\log_2^2 x - 5\\log_2 x + 4 \\le 0\\) có bao nhiêu nghiệm nguyên?",
   "ans": 15.0,
   "sol": "Đặt \\(t = \\log_2 x\\): \\(1 \\le t \\le 4\\), tức \\(2 \\le x \\le 16\\)."
  }
 ]
};
export default E;
