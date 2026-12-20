import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-18",
 "lid": "11-18",
 "g": 11,
 "t": "Đề luyện sau Bài 18: Lũy thừa với số mũ thực",
 "sub": "Lũy thừa với số mũ nguyên, hữu tỉ, thực và các tính chất",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Với \\(a \\ne 0\\), \\(a^0\\) bằng",
   "opts": [
    "1",
    "0",
    "a",
    "\\text{Không xác định}"
   ],
   "ans": 0,
   "sol": "Quy ước."
  },
  {
   "lv": "NB",
   "q": "Với \\(a > 0\\) và \\(m, n\\) là các số thực, \\(a^m \\cdot a^n\\) bằng",
   "opts": [
    "a^{m+n}",
    "a^{mn}",
    "a^{m-n}",
    "(2a)^{m+n}"
   ],
   "ans": 0,
   "sol": "Tính chất của lũy thừa."
  },
  {
   "lv": "TH",
   "q": "Giá trị của \\(8^{\\frac{2}{3}}\\) là",
   "opts": [
    "4",
    "2",
    "16",
    "\\dfrac{16}{3}"
   ],
   "ans": 0,
   "sol": "\\(\\left(\\sqrt[3]{8}\\right)^2 = 4\\)."
  },
  {
   "lv": "TH",
   "q": "Với \\(a > 0\\), \\(a^{\\frac{1}{3}} \\cdot a^{\\frac{2}{3}}\\) bằng",
   "opts": [
    "a",
    "a^{\\frac{2}{9}}",
    "a^2",
    "\\sqrt a"
   ],
   "ans": 0,
   "sol": "\\(a^{\\frac{1}{3} + \\frac{2}{3}}\\)."
  },
  {
   "lv": "TH",
   "q": "Giá trị của \\(27^{-\\frac{1}{3}}\\) là",
   "opts": [
    "\\dfrac{1}{3}",
    "-3",
    "-9",
    "3"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{1}{\\sqrt[3]{27}}\\)."
  },
  {
   "lv": "TH",
   "q": "Với \\(a > 0\\), \\(\\sqrt{a\\sqrt a}\\) bằng",
   "opts": [
    "a^{\\frac{3}{4}}",
    "a^{\\frac{3}{2}}",
    "a^{\\frac{1}{4}}",
    "a^{\\frac{2}{3}}"
   ],
   "ans": 0,
   "sol": "\\(\\left(a^{\\frac{3}{2}}\\right)^{\\frac{1}{2}}\\)."
  },
  {
   "lv": "TH",
   "q": "Khẳng định nào sau đây đúng?",
   "opts": [
    "2^{\\sqrt 3} > 2^{1{,}7}",
    "2^{\\sqrt 3} < 2^{1{,}7}",
    "2^{\\sqrt 3} = 2^{1{,}7}",
    "2^{\\sqrt 3} < 1"
   ],
   "ans": 0,
   "sol": "\\(\\sqrt 3 \\approx 1{,}732 > 1{,}7\\) và cơ số \\(2 > 1\\)."
  },
  {
   "lv": "VD",
   "q": "Với \\(a, b > 0\\), rút gọn \\(P = \\dfrac{a^{\\frac{4}{3}}b + ab^{\\frac{4}{3}}}{\\sqrt[3]{a} + \\sqrt[3]{b}}\\) ta được",
   "opts": [
    "ab",
    "\\sqrt[3]{ab}",
    "a + b",
    "a^2b^2"
   ],
   "ans": 0,
   "sol": "Tử bằng \\(ab\\left(a^{\\frac{1}{3}} + b^{\\frac{1}{3}}\\right)\\)."
  },
  {
   "lv": "VD",
   "q": "Giá trị của \\((0{,}25)^{-1{,}5}\\) là",
   "opts": [
    "8",
    "\\dfrac{1}{8}",
    "4",
    "16"
   ],
   "ans": 0,
   "sol": "\\(\\left(\\dfrac{1}{4}\\right)^{-\\frac{3}{2}} = 4^{\\frac{3}{2}} = 8\\)."
  },
  {
   "lv": "VD",
   "q": "Nếu \\((\\sqrt 2 - 1)^m < (\\sqrt 2 - 1)^n\\) thì",
   "opts": [
    "m > n",
    "m < n",
    "m = n",
    "m \\le n"
   ],
   "ans": 0,
   "sol": "Cơ số \\(0 < \\sqrt 2 - 1 < 1\\) nên hàm lũy thừa theo số mũ nghịch biến."
  },
  {
   "lv": "VDC",
   "q": "Một khoản đầu tư 100 triệu đồng tăng 8% mỗi năm (lãi nhập gốc). Sau ít nhất bao nhiêu năm thì khoản đầu tư vượt 200 triệu đồng?",
   "opts": [
    "10",
    "9",
    "12",
    "8"
   ],
   "ans": 0,
   "sol": "\\(1{,}08^9 \\approx 1{,}999 < 2\\), \\(1{,}08^{10} \\approx 2{,}159 > 2\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho \\(4^x + 4^{-x} = 7\\). Giá trị của \\(2^x + 2^{-x}\\) là",
   "opts": [
    "3",
    "\\sqrt 7",
    "9",
    "5"
   ],
   "ans": 0,
   "sol": "\\((2^x + 2^{-x})^2 = 4^x + 4^{-x} + 2 = 9\\) và \\(2^x + 2^{-x} > 0\\)."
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
     "\\(2^3 \\cdot 2^{-5} = 2^{-15}\\).",
     false
    ],
    [
     "\\(\\left(3^2\\right)^{\\frac{1}{2}} = 3\\).",
     true
    ],
    [
     "\\(16^{0{,}75} = 8\\).",
     true
    ],
    [
     "\\(5^{\\frac{1}{2}} \\cdot 5^{\\frac{1}{2}} = 25\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: \\(2^3 \\cdot 2^{-5} = \\dfrac{1}{4}\\). c) \\(\\left(2^4\\right)^{\\frac{3}{4}} = 2^3\\). d) Bằng \\(5^1 = 5\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(a > 0\\).",
   "it": [
    [
     "\\(a^{\\frac{1}{2}} = \\sqrt a\\).",
     true
    ],
    [
     "\\(a^{-2} = -a^2\\).",
     false
    ],
    [
     "\\(\\left(a^{\\sqrt 2}\\right)^{\\sqrt 2} = a^{2\\sqrt 2}\\).",
     false
    ],
    [
     "\\(a^{\\frac{1}{3}} \\cdot a^{\\frac{1}{2}} = a^{\\frac{5}{6}}\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: \\(a^{-2} = \\dfrac{1}{a^2}\\). c) Sai, đúng là: \\(\\left(a^{\\sqrt 2}\\right)^{\\sqrt 2} = a^2\\). d) \\(a^{\\frac{1}{3} + \\frac{1}{2}} = a^{\\frac{5}{6}}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "So sánh các lũy thừa sau.",
   "it": [
    [
     "\\(3^{0{,}5} < 3^{0{,}4}\\).",
     false
    ],
    [
     "\\((0{,}5)^2 < (0{,}5)^1\\).",
     true
    ],
    [
     "\\(2^{-1} < 2^{-2}\\).",
     false
    ],
    [
     "\\(4^{\\sqrt 2} > 4^{1{,}4}\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(3^{0{,}5} > 3^{0{,}4}\\). c) Sai, đúng là: \\(2^{-1} > 2^{-2}\\). d) \\(\\sqrt 2 \\approx 1{,}414 > 1{,}4\\) và cơ số lớn hơn 1."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Số vi khuẩn sau \\(t\\) giờ là \\(N(t) = 1000 \\cdot 2^{\\frac{t}{3}}\\).",
   "it": [
    [
     "\\(N(0) = 1000\\).",
     true
    ],
    [
     "\\(N(3) = 8000\\).",
     false
    ],
    [
     "\\(N(6) = 2000\\).",
     false
    ],
    [
     "Sau 10 giờ số vi khuẩn vượt 12 000.",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: \\(N(3) = 2000\\). c) Sai, đúng là: \\(N(6) = 4000\\). d) \\(N(10) = 1000 \\cdot 2^{\\frac{10}{3}} \\approx 10\\,079\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tính \\(32^{0{,}4}\\).",
   "ans": 4.0,
   "sol": "\\(\\left(2^5\\right)^{0{,}4} = 2^2\\)."
  },
  {
   "lv": "VD",
   "q": "Tính \\(\\left(\\dfrac{1}{9}\\right)^{-1{,}5}\\).",
   "ans": 27.0,
   "sol": "\\(9^{1{,}5} = 3^3\\)."
  },
  {
   "lv": "VD",
   "q": "Tính giá trị của \\(P = \\dfrac{a^{2\\sqrt 2} \\cdot a^{1 - \\sqrt 2}}{a^{\\sqrt 2 + 1}}\\) khi \\(a = 5\\).",
   "ans": 1.0,
   "sol": "Số mũ: \\(2\\sqrt 2 + 1 - \\sqrt 2 - \\sqrt 2 - 1 = 0\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(4^x + 4^{-x} = 14\\). Tính \\(2^x + 2^{-x}\\).",
   "ans": 4.0,
   "sol": "\\((2^x + 2^{-x})^2 = 14 + 2 = 16\\)."
  },
  {
   "lv": "VD",
   "q": "Một người gửi tiết kiệm với lãi suất 6% một năm, lãi nhập gốc. Sau ít nhất bao nhiêu năm số tiền vượt 1,5 lần số tiền gửi ban đầu?",
   "ans": 7.0,
   "sol": "\\(1{,}06^6 \\approx 1{,}419\\), \\(1{,}06^7 \\approx 1{,}504\\)."
  },
  {
   "lv": "VDC",
   "q": "Khối lượng (gam) của một chất phóng xạ sau \\(t\\) năm là \\(m(t) = 200 \\cdot \\left(\\dfrac{1}{2}\\right)^{\\frac{t}{30}}\\). Sau 75 năm còn lại bao nhiêu gam (làm tròn đến hàng phần mười)?",
   "ans": 35.4,
   "sol": "\\(200 \\cdot 2^{-2{,}5} \\approx 35{,}36\\)."
  }
 ]
};
export default E;
