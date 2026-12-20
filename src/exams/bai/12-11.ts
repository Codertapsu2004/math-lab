import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-12-11",
 "lid": "12-11",
 "g": 12,
 "t": "Đề luyện sau Bài 11: Nguyên hàm",
 "sub": "Khái niệm, tính chất và bảng nguyên hàm cơ bản",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "\\(\\displaystyle\\int x^2\\,dx\\) bằng",
   "opts": [
    "\\dfrac{x^3}{3} + C",
    "2x + C",
    "x^3 + C",
    "\\dfrac{x^2}{2} + C"
   ],
   "ans": 0,
   "sol": "Công thức nguyên hàm của lũy thừa."
  },
  {
   "lv": "NB",
   "q": "\\(\\displaystyle\\int \\cos x\\,dx\\) bằng",
   "opts": [
    "\\sin x + C",
    "-\\sin x + C",
    "\\cos x + C",
    "-\\cos x + C"
   ],
   "ans": 0,
   "sol": "Bảng nguyên hàm."
  },
  {
   "lv": "TH",
   "q": "\\(\\displaystyle\\int (3x^2 - 2x + 1)\\,dx\\) bằng",
   "opts": [
    "x^3 - x^2 + x + C",
    "6x - 2 + C",
    "x^3 - 2x^2 + x + C",
    "3x^3 - x^2 + x + C"
   ],
   "ans": 0,
   "sol": "Nguyên hàm từng số hạng."
  },
  {
   "lv": "TH",
   "q": "\\(\\displaystyle\\int e^{2x}\\,dx\\) bằng",
   "opts": [
    "\\dfrac{1}{2}e^{2x} + C",
    "2e^{2x} + C",
    "e^{2x} + C",
    "\\dfrac{e^{2x + 1}}{2x + 1} + C"
   ],
   "ans": 0,
   "sol": "\\(\\left(\\dfrac{1}{2}e^{2x}\\right)^{\\prime} = e^{2x}\\)."
  },
  {
   "lv": "TH",
   "q": "Trên khoảng \\((0; +\\infty)\\), \\(\\displaystyle\\int \\dfrac{1}{x}\\,dx\\) bằng",
   "opts": [
    "\\ln x + C",
    "-\\dfrac{1}{x^2} + C",
    "\\dfrac{1}{x} + C",
    "e^x + C"
   ],
   "ans": 0,
   "sol": "Bảng nguyên hàm."
  },
  {
   "lv": "TH",
   "q": "\\(\\displaystyle\\int \\sin 3x\\,dx\\) bằng",
   "opts": [
    "-\\dfrac{1}{3}\\cos 3x + C",
    "\\dfrac{1}{3}\\cos 3x + C",
    "-3\\cos 3x + C",
    "3\\cos 3x + C"
   ],
   "ans": 0,
   "sol": "\\(\\left(-\\dfrac{1}{3}\\cos 3x\\right)^{\\prime} = \\sin 3x\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(F(x)\\) là một nguyên hàm của \\(f(x) = 2x + 1\\) với \\(F(0) = 3\\). Giá trị \\(F(1)\\) là",
   "opts": [
    "5",
    "3",
    "4",
    "6"
   ],
   "ans": 0,
   "sol": "\\(F(x) = x^2 + x + 3\\)."
  },
  {
   "lv": "VD",
   "q": "\\(\\displaystyle\\int (x + 1)^2\\,dx\\) bằng",
   "opts": [
    "\\dfrac{(x + 1)^3}{3} + C",
    "2(x + 1) + C",
    "(x + 1)^3 + C",
    "\\dfrac{x^3}{3} + 1 + C"
   ],
   "ans": 0,
   "sol": "Đạo hàm của \\(\\dfrac{(x + 1)^3}{3}\\) là \\((x + 1)^2\\)."
  },
  {
   "lv": "VD",
   "q": "Trên khoảng \\(\\left(-\\dfrac{1}{2}; +\\infty\\right)\\), \\(\\displaystyle\\int \\dfrac{1}{2x + 1}\\,dx\\) bằng",
   "opts": [
    "\\dfrac{1}{2}\\ln(2x + 1) + C",
    "\\ln(2x + 1) + C",
    "2\\ln(2x + 1) + C",
    "-\\dfrac{2}{(2x + 1)^2} + C"
   ],
   "ans": 0,
   "sol": "Hàm hợp."
  },
  {
   "lv": "VD",
   "q": "\\(\\displaystyle\\int 2^x\\,dx\\) bằng",
   "opts": [
    "\\dfrac{2^x}{\\ln 2} + C",
    "2^x\\ln 2 + C",
    "\\dfrac{2^{x+1}}{x + 1} + C",
    "2^x + C"
   ],
   "ans": 0,
   "sol": "\\((2^x)^{\\prime} = 2^x\\ln 2\\)."
  },
  {
   "lv": "VDC",
   "q": "Cho \\(F(x)\\) là một nguyên hàm của \\(f(x) = \\dfrac{1}{\\cos^2 x}\\) trên \\(\\left(-\\dfrac{\\pi}{2}; \\dfrac{\\pi}{2}\\right)\\) với \\(F\\left(\\dfrac{\\pi}{4}\\right) = 2\\). Giá trị \\(F(0)\\) là",
   "opts": [
    "1",
    "2",
    "0",
    "3"
   ],
   "ans": 0,
   "sol": "\\(F(x) = \\tan x + 1\\)."
  },
  {
   "lv": "VDC",
   "q": "Một vật chuyển động với vận tốc \\(v(t) = 3t^2 + 2\\) (m/s). Quãng đường vật đi được trong 2 giây đầu là",
   "opts": [
    "\\text{12 m}",
    "\\text{14 m}",
    "\\text{8 m}",
    "\\text{16 m}"
   ],
   "ans": 0,
   "sol": "\\(s(t) = t^3 + 2t\\), \\(s(2) = 12\\)."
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
   "q": "Cho \\(f(x) = 4x^3 - 6x\\) và \\(F(x)\\) là một nguyên hàm của \\(f(x)\\).",
   "it": [
    [
     "\\(F(x) = x^4 - 3x^2 + C\\).",
     true
    ],
    [
     "Nếu \\(F(0) = 1\\) thì \\(F(x) = x^4 - 3x^2\\).",
     false
    ],
    [
     "Với \\(F(0) = 1\\) thì \\(F(1) = -1\\).",
     true
    ],
    [
     "Với \\(F(0) = 1\\) thì \\(F(2) = 5\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: Nếu \\(F(0) = 1\\) thì \\(F(x) = x^4 - 3x^2 + 1\\). d) \\(F(2) = 16 - 12 + 1 = 5\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Xét các khẳng định về nguyên hàm (trên các khoảng xác định).",
   "it": [
    [
     "\\(\\displaystyle\\int e^x\\,dx = e^x + C\\).",
     true
    ],
    [
     "\\(\\displaystyle\\int \\sin x\\,dx = -\\cos x + C\\).",
     true
    ],
    [
     "\\(\\displaystyle\\int \\dfrac{1}{x^2}\\,dx = \\dfrac{1}{x} + C\\).",
     false
    ],
    [
     "\\(\\displaystyle\\int \\ln x\\,dx = \\dfrac{1}{x} + C\\).",
     false
    ]
   ],
   "sol": "c) Sai, đúng là: \\(\\displaystyle\\int \\dfrac{1}{x^2}\\,dx = -\\dfrac{1}{x} + C\\). d) \\(\\left(\\dfrac{1}{x}\\right)^{\\prime} = -\\dfrac{1}{x^2} \\ne \\ln x\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một vật chuyển động chậm dần với vận tốc \\(v(t) = 10 - 2t\\) (m/s), quãng đường tính từ lúc \\(t = 0\\).",
   "it": [
    [
     "\\(s(t) = 10t - 2t^2\\).",
     false
    ],
    [
     "Vật dừng lại tại \\(t = 10\\).",
     false
    ],
    [
     "Quãng đường vật đi được đến khi dừng là 25 m.",
     true
    ],
    [
     "\\(s(3) = 21\\) m.",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(s(t) = 10t - t^2\\). b) Sai, đúng là: Vật dừng lại tại \\(t = 5\\). d) \\(s(3) = 30 - 9 = 21\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho \\(F(x)\\) là một nguyên hàm của \\(f(x) = \\sin x + \\cos x\\) với \\(F(0) = 0\\).",
   "it": [
    [
     "\\(F(x) = -\\cos x + \\sin x + C\\) với hằng số \\(C\\) nào đó.",
     true
    ],
    [
     "\\(C = 1\\).",
     true
    ],
    [
     "\\(F(\\pi) = 2\\).",
     true
    ],
    [
     "\\(F\\left(\\dfrac{\\pi}{2}\\right) = 0\\).",
     false
    ]
   ],
   "sol": "d) \\(F\\left(\\dfrac{\\pi}{2}\\right) = 0 + 1 + 1 = 2\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho \\(F(x)\\) là một nguyên hàm của \\(f(x) = 2x + 1\\) với \\(F(0) = 3\\). Tính \\(F(2)\\).",
   "ans": 9.0,
   "sol": "\\(F(x) = x^2 + x + 3\\)."
  },
  {
   "lv": "VD",
   "q": "Một vật chuyển động với vận tốc \\(v(t) = 2t + 5\\) (m/s). Tính quãng đường vật đi được trong 3 giây đầu (m).",
   "ans": 24.0,
   "sol": "\\(s = \\displaystyle\\int_0^3 (2t + 5)\\,dt = 9 + 15 = 24\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(F(x)\\) là một nguyên hàm của \\(f(x) = e^x\\) với \\(F(0) = 2\\). Tính \\(F(\\ln 3)\\).",
   "ans": 4.0,
   "sol": "\\(F(x) = e^x + 1\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(F(x)\\) là một nguyên hàm của \\(f(x) = \\dfrac{1}{x}\\) trên \\((0; +\\infty)\\) với \\(F(1) = 0\\). Tính \\(F(e^2)\\).",
   "ans": 2.0,
   "sol": "\\(F(x) = \\ln x\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(F(x)\\) là một nguyên hàm của \\(f(x) = 6x^2 - 2\\) với \\(F(1) = 0\\). Tính \\(F(2)\\).",
   "ans": 12.0,
   "sol": "\\(F(x) = 2x^3 - 2x\\)."
  },
  {
   "lv": "VDC",
   "q": "Dân số một thị trấn tăng với tốc độ \\(N^{\\prime}(t) = 200 + 30t\\) (người/năm), hiện nay có 10 000 người. Sau 10 năm dân số là bao nhiêu nghìn người?",
   "ans": 13.5,
   "sol": "\\(N(t) = 10\\,000 + 200t + 15t^2\\), \\(N(10) = 13\\,500\\)."
  }
 ]
};
export default E;
