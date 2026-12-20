import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-32",
 "lid": "11-32",
 "g": 11,
 "t": "Đề luyện sau Bài 32: Các quy tắc tính đạo hàm",
 "sub": "Đạo hàm của tổng, hiệu, tích, thương, hàm hợp và các hàm sơ cấp",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Với \\(n\\) nguyên dương, \\((x^n)^{\\prime}\\) bằng",
   "opts": [
    "nx^{n-1}",
    "nx^n",
    "x^{n-1}",
    "(n - 1)x^n"
   ],
   "ans": 0,
   "sol": "Công thức đạo hàm."
  },
  {
   "lv": "NB",
   "q": "\\((\\sin x)'\\) bằng",
   "opts": [
    "\\cos x",
    "-\\cos x",
    "\\sin x",
    "-\\sin x"
   ],
   "ans": 0,
   "sol": "Công thức đạo hàm."
  },
  {
   "lv": "TH",
   "q": "Đạo hàm của hàm số \\(y = x^3 - 2x^2 + 5\\) là",
   "opts": [
    "3x^2 - 4x",
    "3x^2 - 4x + 5",
    "3x^2 - 2x",
    "x^2 - 4x"
   ],
   "ans": 0,
   "sol": "Đạo hàm từng số hạng."
  },
  {
   "lv": "TH",
   "q": "Đạo hàm của hàm số \\(y = (2x + 1)^5\\) là",
   "opts": [
    "10(2x + 1)^4",
    "5(2x + 1)^4",
    "2(2x + 1)^4",
    "10(2x + 1)^5"
   ],
   "ans": 0,
   "sol": "Hàm hợp: \\(5(2x + 1)^4 \\cdot 2\\)."
  },
  {
   "lv": "TH",
   "q": "Đạo hàm của hàm số \\(y = \\sqrt x\\) là",
   "opts": [
    "\\dfrac{1}{2\\sqrt x}",
    "\\dfrac{1}{\\sqrt x}",
    "2\\sqrt x",
    "\\dfrac{\\sqrt x}{2}"
   ],
   "ans": 0,
   "sol": "Công thức đạo hàm."
  },
  {
   "lv": "TH",
   "q": "Đạo hàm của hàm số \\(y = \\dfrac{x + 1}{x - 1}\\) là",
   "opts": [
    "-\\dfrac{2}{(x - 1)^2}",
    "\\dfrac{2}{(x - 1)^2}",
    "\\dfrac{1}{(x - 1)^2}",
    "-\\dfrac{1}{(x - 1)^2}"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{(x - 1) - (x + 1)}{(x - 1)^2}\\)."
  },
  {
   "lv": "TH",
   "q": "Đạo hàm của hàm số \\(y = e^{2x}\\) là",
   "opts": [
    "2e^{2x}",
    "e^{2x}",
    "2xe^{2x - 1}",
    "e^{2x}\\ln 2"
   ],
   "ans": 0,
   "sol": "Hàm hợp."
  },
  {
   "lv": "VD",
   "q": "Đạo hàm của hàm số \\(y = \\ln(x^2 + 1)\\) là",
   "opts": [
    "\\dfrac{2x}{x^2 + 1}",
    "\\dfrac{1}{x^2 + 1}",
    "\\dfrac{2x}{\\ln(x^2 + 1)}",
    "2x\\ln(x^2 + 1)"
   ],
   "ans": 0,
   "sol": "\\(\\dfrac{(x^2 + 1)^{\\prime}}{x^2 + 1}\\)."
  },
  {
   "lv": "VD",
   "q": "Đạo hàm của hàm số \\(y = \\sin^2 x\\) là",
   "opts": [
    "\\sin 2x",
    "2\\cos x",
    "\\cos^2 x",
    "-\\sin 2x"
   ],
   "ans": 0,
   "sol": "\\(2\\sin x\\cos x\\)."
  },
  {
   "lv": "VD",
   "q": "Đạo hàm của hàm số \\(y = xe^x\\) là",
   "opts": [
    "(x + 1)e^x",
    "e^x",
    "xe^{x-1}",
    "(x - 1)e^x"
   ],
   "ans": 0,
   "sol": "Quy tắc tích."
  },
  {
   "lv": "VDC",
   "q": "Phương trình tiếp tuyến của đồ thị \\(y = x^3 - 3x + 1\\) tại điểm có hoành độ 2 là",
   "opts": [
    "y = 9x - 15",
    "y = 9x + 3",
    "y = 9x - 18",
    "y = 3x - 3"
   ],
   "ans": 0,
   "sol": "\\(y(2) = 3\\), \\(y^{\\prime}(2) = 9\\)."
  },
  {
   "lv": "VDC",
   "q": "Có bao nhiêu tiếp tuyến của đồ thị \\(y = x^3 - 3x\\) song song với đường thẳng \\(y = 9x\\)?",
   "opts": [
    "2",
    "1",
    "0",
    "3"
   ],
   "ans": 0,
   "sol": "\\(3x^2 - 3 = 9 \\Leftrightarrow x = \\pm 2\\). Hai tiếp tuyến \\(y = 9x - 16\\) và \\(y = 9x + 16\\), đều khác đường \\(y = 9x\\)."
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
   "q": "Cho hàm số \\(y = x^3 - 3x^2 + 2\\).",
   "it": [
    [
     "\\(y^{\\prime} = 3x^2 - 6x\\).",
     true
    ],
    [
     "\\(y^{\\prime}(1) = 3\\).",
     false
    ],
    [
     "\\(y^{\\prime} = 0 \\Leftrightarrow x = 0\\) hoặc \\(x = 2\\).",
     true
    ],
    [
     "\\(y^{\\prime}(-1) = 9\\).",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: \\(y^{\\prime}(1) = -3\\). d) \\(3 + 6 = 9\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hàm số \\(y = \\sin 2x + \\cos x\\).",
   "it": [
    [
     "\\(y^{\\prime} = 2\\cos 2x - \\sin x\\).",
     true
    ],
    [
     "\\(y^{\\prime}(0) = 2\\).",
     true
    ],
    [
     "\\(y^{\\prime}\\left(\\dfrac{\\pi}{2}\\right) = -1\\).",
     false
    ],
    [
     "\\(y^{\\prime}(\\pi) = 1\\).",
     false
    ]
   ],
   "sol": "c) Sai, đúng là: \\(y^{\\prime}\\left(\\dfrac{\\pi}{2}\\right) = -3\\). d) \\(2\\cos 2\\pi - \\sin\\pi = 2\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hàm số \\(y = \\ln(2x + 1)\\).",
   "it": [
    [
     "Tập xác định là \\(\\mathbb R\\).",
     false
    ],
    [
     "\\(y^{\\prime} = \\dfrac{1}{2x + 1}\\).",
     false
    ],
    [
     "\\(y^{\\prime}(0) = 2\\).",
     true
    ],
    [
     "\\(y^{\\prime}(1) = \\dfrac{2}{3}\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: Tập xác định là \\(\\left(-\\dfrac{1}{2}; +\\infty\\right)\\). b) Sai, đúng là: \\(y^{\\prime} = \\dfrac{2}{2x + 1}\\). d) \\(\\dfrac{2}{3}\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một vật chuyển động theo phương trình \\(s(t) = t^3 - 6t^2 + 9t\\) (m), \\(t\\) tính bằng giây.",
   "it": [
    [
     "\\(v(t) = 3t^2 - 12t + 9\\).",
     true
    ],
    [
     "Vận tốc bằng 0 tại \\(t = 1\\) và \\(t = 3\\).",
     true
    ],
    [
     "\\(v(2) = -3\\) m/s.",
     true
    ],
    [
     "Tại \\(t = 4\\) vật đang chuyển động ngược chiều dương.",
     false
    ]
   ],
   "sol": "d) \\(v(4) = 9 > 0\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho \\(y = x^4 - 2x^2\\). Tính \\(y^{\\prime}(2)\\).",
   "ans": 24.0,
   "sol": "\\(4x^3 - 4x\\) tại 2."
  },
  {
   "lv": "VD",
   "q": "Cho \\(y = (x^2 + 1)^2\\). Tính \\(y^{\\prime}(1)\\).",
   "ans": 8.0,
   "sol": "\\(2(x^2 + 1) \\cdot 2x\\) tại 1."
  },
  {
   "lv": "VD",
   "q": "Cho \\(y = \\dfrac{2x - 1}{x + 2}\\). Tính \\(y^{\\prime}(0)\\).",
   "ans": 1.25,
   "sol": "\\(y' = \\dfrac{5}{(x + 2)^2}\\), tại 0 bằng \\(\\dfrac{5}{4}\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(y = x\\ln x\\). Tính \\(y^{\\prime}(e)\\).",
   "ans": 2.0,
   "sol": "\\(\\ln x + 1\\) tại \\(e\\)."
  },
  {
   "lv": "VD",
   "q": "Tiếp tuyến của đồ thị \\(y = x^3 - 3x + 1\\) tại điểm có hoành độ 2 có phương trình \\(y = ax + b\\). Tìm \\(b\\).",
   "ans": -15.0,
   "sol": "\\(y = 9(x - 2) + 3\\)."
  },
  {
   "lv": "VDC",
   "q": "Một vật chuyển động theo phương trình \\(s(t) = -t^3 + 6t^2\\) (m). Tính vận tốc lớn nhất của vật trong khoảng thời gian \\([0; 5]\\) giây (m/s).",
   "ans": 12.0,
   "sol": "\\(v(t) = -3t^2 + 12t = 12 - 3(t - 2)^2 \\le 12\\)."
  }
 ]
};
export default E;
