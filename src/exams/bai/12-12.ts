import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-12",
 "lid": "12-12",
 "g": 12,
 "t": "Đề luyện sau Bài 12: Tích phân",
 "sub": "Định nghĩa, tính chất và cách tính tích phân",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Nếu \\(F(x)\\) là một nguyên hàm của \\(f(x)\\) trên \\([a; b]\\) thì \\(\\displaystyle\\int_a^b f(x)\\,dx\\) bằng",
   "opts": [
    "F(b) - F(a)",
    "F(a) - F(b)",
    "F(b) + F(a)",
    "f(b) - f(a)"
   ],
   "ans": 0,
   "sol": "Định nghĩa tích phân."
  },
  {
   "lv": "NB",
   "q": "\\(\\displaystyle\\int_0^2 2x\\,dx\\) bằng",
   "opts": [
    "4",
    "2",
    "8",
    "1"
   ],
   "ans": 0,
   "sol": "\\(x^2\\Big|_0^2\\)."
  },
  {
   "lv": "TH",
   "q": "\\(\\displaystyle\\int_1^2 3x^2\\,dx\\) bằng",
   "opts": [
    "7",
    "8",
    "9",
    "3"
   ],
   "ans": 0,
   "sol": "\\(x^3\\Big|_1^2 = 8 - 1\\)."
  },
  {
   "lv": "TH",
   "q": "\\(\\displaystyle\\int_0^{\\frac{\\pi}{2}}\\cos x\\,dx\\) bằng",
   "opts": [
    "1",
    "0",
    "-1",
    "\\dfrac{\\pi}{2}"
   ],
   "ans": 0,
   "sol": "\\(\\sin x\\Big|_0^{\\frac{\\pi}{2}}\\)."
  },
  {
   "lv": "TH",
   "q": "\\(\\displaystyle\\int_1^{e^2} \\dfrac{1}{x}\\,dx\\) bằng",
   "opts": [
    "2",
    "1",
    "e^2",
    "e^2 - 1"
   ],
   "ans": 0,
   "sol": "\\(\\ln x\\Big|_1^{e^2} = 2\\)."
  },
  {
   "lv": "TH",
   "q": "\\(\\displaystyle\\int_0^{\\ln 3} e^x\\,dx\\) bằng",
   "opts": [
    "2",
    "3",
    "e - 1",
    "\\ln 3"
   ],
   "ans": 0,
   "sol": "\\(e^x\\Big|_0^{\\ln 3} = 3 - 1\\)."
  },
  {
   "lv": "TH",
   "q": "Biết \\(\\displaystyle\\int_0^2 f(x)\\,dx = 3\\) và \\(\\displaystyle\\int_2^5 f(x)\\,dx = 4\\). Khi đó \\(\\displaystyle\\int_0^5 f(x)\\,dx\\) bằng",
   "opts": [
    "7",
    "1",
    "12",
    "-1"
   ],
   "ans": 0,
   "sol": "Tính chất cộng đoạn."
  },
  {
   "lv": "VD",
   "q": "\\(\\displaystyle\\int_0^2 |x - 1|\\,dx\\) bằng",
   "opts": [
    "1",
    "0",
    "2",
    "\\dfrac{1}{2}"
   ],
   "ans": 0,
   "sol": "Chia đoạn tại \\(x = 1\\): \\(\\dfrac{1}{2} + \\dfrac{1}{2}\\)."
  },
  {
   "lv": "VD",
   "q": "Biết \\(\\displaystyle\\int_0^1 f(x)\\,dx = 2\\). Khi đó \\(\\displaystyle\\int_0^1 [2f(x) + 3]\\,dx\\) bằng",
   "opts": [
    "7",
    "5",
    "4",
    "10"
   ],
   "ans": 0,
   "sol": "\\(2 \\cdot 2 + 3\\)."
  },
  {
   "lv": "VD",
   "q": "\\(\\displaystyle\\int_0^{2\\pi}\\sin x\\,dx\\) bằng",
   "opts": [
    "0",
    "2",
    "4",
    "-2"
   ],
   "ans": 0,
   "sol": "\\(-\\cos x\\Big|_0^{2\\pi} = -1 + 1 = 0\\)."
  },
  {
   "lv": "VDC",
   "q": "\\(\\displaystyle\\int_1^2 \\dfrac{x^2 + 1}{x}\\,dx\\) bằng",
   "opts": [
    "\\dfrac{3}{2} + \\ln 2",
    "\\dfrac{3}{2}",
    "3 + \\ln 2",
    "\\dfrac{1}{2} + \\ln 2"
   ],
   "ans": 0,
   "sol": "\\(\\left(\\dfrac{x^2}{2} + \\ln x\\right)\\Big|_1^2\\)."
  },
  {
   "lv": "VDC",
   "q": "Một vật chuyển động với vận tốc \\(v(t) = 2t + 1\\) (m/s). Quãng đường vật đi được từ giây thứ 1 đến giây thứ 3 là",
   "opts": [
    "\\text{10 m}",
    "\\text{12 m}",
    "\\text{8 m}",
    "\\text{14 m}"
   ],
   "ans": 0,
   "sol": "\\((t^2 + t)\\Big|_1^3 = 12 - 2\\)."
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
   "q": "Xét tích phân \\(\\displaystyle\\int_0^2 (3x^2 - 2x)\\,dx\\).",
   "it": [
    [
     "Một nguyên hàm của hàm dưới dấu tích phân là \\(6x - 2\\).",
     false
    ],
    [
     "Tích phân bằng 4.",
     true
    ],
    [
     "\\(\\displaystyle\\int_0^1 (3x^2 - 2x)\\,dx = 0\\).",
     true
    ],
    [
     "\\(\\displaystyle\\int_1^2 (3x^2 - 2x)\\,dx = 2\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: Một nguyên hàm của hàm dưới dấu tích phân là \\(x^3 - x^2\\). d) \\(4 - 0 = 4\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Biết \\(\\displaystyle\\int_0^1 f(x)\\,dx = 3\\) và \\(\\displaystyle\\int_0^1 g(x)\\,dx = -1\\).",
   "it": [
    [
     "\\(\\displaystyle\\int_0^1 [f(x) + g(x)]\\,dx = 2\\).",
     true
    ],
    [
     "\\(\\displaystyle\\int_0^1 2f(x)\\,dx = 5\\).",
     false
    ],
    [
     "\\(\\displaystyle\\int_0^1 [f(x) - 3g(x)]\\,dx = 0\\).",
     false
    ],
    [
     "\\(\\displaystyle\\int_1^0 f(x)\\,dx = -3\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: \\(\\displaystyle\\int_0^1 2f(x)\\,dx = 6\\). c) Sai, đúng là: \\(\\displaystyle\\int_0^1 [f(x) - 3g(x)]\\,dx = 6\\). d) Đổi cận thì đổi dấu: \\(-3\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một vật chuyển động với vận tốc \\(v(t) = 3t^2\\) (m/s).",
   "it": [
    [
     "Quãng đường trong 2 giây đầu là 12 m.",
     false
    ],
    [
     "Quãng đường từ giây thứ 1 đến giây thứ 3 là 26 m.",
     true
    ],
    [
     "Vận tốc trung bình trong 2 giây đầu là 6 m/s.",
     false
    ],
    [
     "Quãng đường trong 3 giây đầu là 27 m.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Quãng đường trong 2 giây đầu là 8 m. c) Sai, đúng là: Vận tốc trung bình trong 2 giây đầu là 4 m/s. d) \\(t^3\\Big|_0^3 = 27\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Nước chảy vào một bể với tốc độ \\(r(t) = 20 + 4t\\) (lít/phút), \\(t\\) tính bằng phút.",
   "it": [
    [
     "Sau 5 phút đầu có 150 lít nước chảy vào bể.",
     true
    ],
    [
     "Từ phút thứ 5 đến phút thứ 10 có 300 lít chảy vào bể.",
     false
    ],
    [
     "Tại \\(t = 10\\), tốc độ chảy là 50 lít/phút.",
     false
    ],
    [
     "Sau 10 phút đầu có 450 lít nước chảy vào bể.",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Từ phút thứ 5 đến phút thứ 10 có 250 lít chảy vào bể. c) Sai, đúng là: Tại \\(t = 10\\), tốc độ chảy là 60 lít/phút. d) \\((20t + 2t^2)\\Big|_0^{10} = 400\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Tính \\(\\displaystyle\\int_0^2 (2x + 1)\\,dx\\).",
   "ans": 6.0,
   "sol": "\\((x^2 + x)\\Big|_0^2\\)."
  },
  {
   "lv": "VD",
   "q": "Tính \\(\\displaystyle\\int_1^3 x^2\\,dx\\) (làm tròn đến hàng phần trăm).",
   "ans": 8.67,
   "sol": "\\(\\dfrac{27 - 1}{3} = \\dfrac{26}{3}\\)."
  },
  {
   "lv": "VD",
   "q": "Tính \\(\\displaystyle\\int_0^{\\frac{\\pi}{3}}\\cos x\\,dx\\) (làm tròn đến hàng phần trăm).",
   "ans": 0.87,
   "sol": "\\(\\sin x\\Big|_0^{\\frac{\\pi}{3}} = \\dfrac{\\sqrt 3}{2} \\approx 0{,}87\\)."
  },
  {
   "lv": "VD",
   "q": "Biết \\(\\displaystyle\\int_1^3 f(x)\\,dx = 5\\) và \\(\\displaystyle\\int_1^3 g(x)\\,dx = -2\\). Tính \\(\\displaystyle\\int_1^3 [3f(x) - 2g(x) + 1]\\,dx\\).",
   "ans": 21.0,
   "sol": "\\(15 + 4 + 2 = 21\\)."
  },
  {
   "lv": "VD",
   "q": "Tính \\(\\displaystyle\\int_0^3 |x - 1|\\,dx\\).",
   "ans": 2.5,
   "sol": "\\(\\displaystyle\\int_0^1 (1 - x)\\,dx + \\int_1^3 (x - 1)\\,dx = \\dfrac{1}{2} + 2\\)."
  },
  {
   "lv": "VDC",
   "q": "Tính \\(\\displaystyle\\int_1^2 \\dfrac{x^2 + 1}{x}\\,dx\\) (làm tròn đến hàng phần trăm).",
   "ans": 2.19,
   "sol": "\\(\\dfrac{3}{2} + \\ln 2 \\approx 2{,}19\\)."
  }
 ]
};
export default E;
