import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-19",
 "lid": "11-19",
 "g": 11,
 "t": "Đề luyện sau Bài 19: Lôgarit",
 "sub": "Khái niệm và tính chất của lôgarit, đổi cơ số, lôgarit thập phân và tự nhiên",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Giá trị của \\(\\log_3 81\\) là",
   "opts": [
    "4",
    "3",
    "9",
    "27"
   ],
   "ans": 0,
   "sol": "\\(3^4 = 81\\)."
  },
  {
   "lv": "NB",
   "q": "Với \\(0 < a \\ne 1\\), \\(\\log_a 1\\) bằng",
   "opts": [
    "0",
    "1",
    "a",
    "\\text{Không xác định}"
   ],
   "ans": 0,
   "sol": "\\(a^0 = 1\\)."
  },
  {
   "lv": "TH",
   "q": "Giá trị của \\(\\log 1000\\) là",
   "opts": [
    "3",
    "100",
    "10",
    "4"
   ],
   "ans": 0,
   "sol": "\\(10^3 = 1000\\)."
  },
  {
   "lv": "TH",
   "q": "Với \\(0 < a \\ne 1\\) và \\(b, c > 0\\), \\(\\log_a(bc)\\) bằng",
   "opts": [
    "\\log_a b + \\log_a c",
    "\\log_a b \\cdot \\log_a c",
    "\\log_a b - \\log_a c",
    "\\dfrac{\\log_a b}{\\log_a c}"
   ],
   "ans": 0,
   "sol": "Tính chất lôgarit của một tích."
  },
  {
   "lv": "TH",
   "q": "Giá trị của \\(\\log_3\\dfrac{1}{27}\\) là",
   "opts": [
    "-3",
    "3",
    "\\dfrac{1}{3}",
    "-9"
   ],
   "ans": 0,
   "sol": "\\(3^{-3} = \\dfrac{1}{27}\\)."
  },
  {
   "lv": "TH",
   "q": "Giá trị của \\(\\ln e^5\\) là",
   "opts": [
    "5",
    "e^5",
    "5e",
    "1"
   ],
   "ans": 0,
   "sol": "\\(\\ln e^x = x\\)."
  },
  {
   "lv": "TH",
   "q": "Giá trị của \\(\\log_2 12 - \\log_2 3\\) là",
   "opts": [
    "2",
    "4",
    "9",
    "\\log_2 9"
   ],
   "ans": 0,
   "sol": "\\(\\log_2\\dfrac{12}{3}\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(\\log_2 3 = a\\). Khi đó \\(\\log_2 18\\) bằng",
   "opts": [
    "1 + 2a",
    "2 + a",
    "2a",
    "1 + a^2"
   ],
   "ans": 0,
   "sol": "\\(\\log_2(2 \\cdot 3^2) = 1 + 2\\log_2 3\\)."
  },
  {
   "lv": "VD",
   "q": "Giá trị của \\(\\log_4 8\\) là",
   "opts": [
    "\\dfrac{3}{2}",
    "2",
    "\\dfrac{2}{3}",
    "3"
   ],
   "ans": 0,
   "sol": "\\(\\log_{2^2}2^3 = \\dfrac{3}{2}\\)."
  },
  {
   "lv": "VD",
   "q": "Giá trị của \\(2^{\\log_2 5} + \\log_3 9\\) là",
   "opts": [
    "7",
    "5",
    "10",
    "3"
   ],
   "ans": 0,
   "sol": "\\(5 + 2\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho \\(\\log_2 3 = a\\) và \\(\\log_3 5 = b\\). Khi đó \\(\\log_2 15\\) bằng",
   "opts": [
    "a(1 + b)",
    "a + b",
    "ab",
    "a + b + 1"
   ],
   "ans": 0,
   "sol": "\\(\\log_2 5 = \\log_2 3 \\cdot \\log_3 5 = ab\\), \\(\\log_2 15 = a + ab\\)."
  },
  {
   "lv": "VDC",
   "q": "Độ pH của dung dịch được tính bởi \\(\\mathrm{pH} = -\\log[\\mathrm{H^+}]\\). Khi độ pH tăng thêm 1 đơn vị thì nồng độ \\([\\mathrm{H^+}]\\)",
   "opts": [
    "\\text{Giảm 10 lần}",
    "\\text{Tăng 10 lần}",
    "\\text{Giảm 1 đơn vị}",
    "\\text{Giảm 2 lần}"
   ],
   "ans": 0,
   "sol": "\\(-\\log(x/10) = -\\log x + 1\\)."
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
   "q": "Xét các đẳng thức sau.",
   "it": [
    [
     "\\(\\log_2 16 = 4\\).",
     true
    ],
    [
     "\\(\\log_5 0{,}04 = 2\\).",
     false
    ],
    [
     "\\(\\log_9 27 = \\dfrac{3}{2}\\).",
     true
    ],
    [
     "\\(\\log_{\\frac{1}{2}}8 = 3\\).",
     false
    ]
   ],
   "sol": "b) Sai: \\(0{,}04 = 5^{-2}\\). d) \\(\\left(\\dfrac{1}{2}\\right)^{-3} = 8\\) nên bằng \\(-3\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Đặt \\(a = \\log_2 5\\).",
   "it": [
    [
     "\\(\\log_2 25 = a^2\\).",
     false
    ],
    [
     "\\(\\log_2 10 = 1 + a\\).",
     true
    ],
    [
     "\\(\\log_2\\dfrac{5}{4} = a - 2\\).",
     true
    ],
    [
     "\\(\\log_5 2 = \\dfrac{1}{a}\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(\\log_2 25 = 2a\\). d) \\(\\log_5 2 = \\dfrac{1}{\\log_2 5} = \\dfrac{1}{a}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Mức cường độ âm (dB) được tính bởi \\(L = 10\\log\\dfrac{I}{I_0}\\), với \\(I_0\\) là cường độ âm chuẩn.",
   "it": [
    [
     "Khi \\(I = I_0\\) thì \\(L = 0\\).",
     true
    ],
    [
     "Khi \\(I = 100I_0\\) thì \\(L = 20\\) dB.",
     true
    ],
    [
     "Khi cường độ âm tăng gấp 10 lần thì \\(L\\) cũng tăng gấp 10 lần.",
     false
    ],
    [
     "Khi \\(I = 1000I_0\\) thì \\(L = 30\\) dB.",
     true
    ]
   ],
   "sol": "c) Sai, đúng là: Khi cường độ âm tăng gấp 10 lần thì \\(L\\) tăng thêm 10 dB. d) \\(10\\log 1000 = 30\\) dB."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(x, y > 0\\).",
   "it": [
    [
     "\\(\\log(xy) = \\log x \\cdot \\log y\\).",
     false
    ],
    [
     "\\(\\log\\dfrac{x}{y} = \\log x - \\log y\\).",
     true
    ],
    [
     "\\(\\log x^2 = (\\log x)^2\\).",
     false
    ],
    [
     "\\(\\log(x + y) = \\log x \\cdot \\log y\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: \\(\\log(xy) = \\log x + \\log y\\). c) Sai, đúng là: \\(\\log x^2 = 2\\log x\\). d) Không có công thức như vậy, ví dụ \\(x = y = 10\\): \\(\\log 20 \\ne 1\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tính \\(\\log_3 81\\).",
   "ans": 4.0,
   "sol": "\\(3^4 = 81\\)."
  },
  {
   "lv": "VD",
   "q": "Tính \\(\\log_2 40 - \\log_2 5\\).",
   "ans": 3.0,
   "sol": "\\(\\log_2 8\\)."
  },
  {
   "lv": "VD",
   "q": "Tính \\(\\log_2 5 \\cdot \\log_5 16\\).",
   "ans": 4.0,
   "sol": "\\(\\log_2 16\\)."
  },
  {
   "lv": "VD",
   "q": "Tính \\(25^{\\log_5 3}\\).",
   "ans": 9.0,
   "sol": "\\(\\left(5^{\\log_5 3}\\right)^2 = 9\\)."
  },
  {
   "lv": "VD",
   "q": "Một dung dịch có nồng độ \\([\\mathrm{H^+}] = 2 \\cdot 10^{-4}\\) mol/L. Tính độ pH của dung dịch (làm tròn đến hàng phần mười), biết \\(\\mathrm{pH} = -\\log[\\mathrm{H^+}]\\).",
   "ans": 3.7,
   "sol": "\\(4 - \\log 2 \\approx 3{,}7\\)."
  },
  {
   "lv": "VDC",
   "q": "Độ lớn của trận động đất theo thang Richter là \\(M = \\log\\dfrac{A}{A_0}\\). Biên độ \\(A\\) của trận động đất 8 độ gấp bao nhiêu lần biên độ của trận động đất 6 độ?",
   "ans": 100.0,
   "sol": "\\(\\log\\dfrac{A_1}{A_2} = 8 - 6 = 2\\)."
  }
 ]
};
export default E;
