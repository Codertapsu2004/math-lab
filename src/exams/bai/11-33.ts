import type { ExamDef } from '../../ui/Exam';
/** Đề luyện thi sau bài, theo cấu trúc đề tốt nghiệp THPT. Đáp án đã tính lại bằng máy. */
const E: ExamDef = {
 "id": "bai-11-33",
 "lid": "11-33",
 "g": 11,
 "t": "Đề luyện sau Bài 33: Đạo hàm cấp hai",
 "sub": "Định nghĩa, cách tính và ý nghĩa cơ học của đạo hàm cấp hai",
 "min": 90,
 "p1": [
  {
   "lv": "NB",
   "q": "Đạo hàm cấp hai của hàm số \\(y = x^3\\) là",
   "opts": [
    "6x",
    "3x^2",
    "6",
    "x^3"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime} = 3x^2\\), \\(y^{\\prime\\prime} = 6x\\)."
  },
  {
   "lv": "NB",
   "q": "Nếu \\(s(t)\\) là quãng đường của một chuyển động thì \\(s^{\\prime\\prime}(t)\\) là",
   "opts": [
    "\\text{Gia tốc tức thời}",
    "\\text{Vận tốc tức thời}",
    "\\text{Quãng đường}",
    "\\text{Vận tốc trung bình}"
   ],
   "ans": 0,
   "sol": "Ý nghĩa cơ học."
  },
  {
   "lv": "TH",
   "q": "Đạo hàm cấp hai của hàm số \\(y = \\sin x\\) là",
   "opts": [
    "-\\sin x",
    "\\cos x",
    "-\\cos x",
    "\\sin x"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime} = \\cos x\\)."
  },
  {
   "lv": "TH",
   "q": "Cho \\(y = x^4 - x^2\\). Giá trị \\(y^{\\prime\\prime}(1)\\) là",
   "opts": [
    "10",
    "2",
    "12",
    "4"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime\\prime} = 12x^2 - 2\\)."
  },
  {
   "lv": "TH",
   "q": "Đạo hàm cấp hai của hàm số \\(y = e^{2x}\\) là",
   "opts": [
    "4e^{2x}",
    "2e^{2x}",
    "e^{2x}",
    "4xe^{2x}"
   ],
   "ans": 0,
   "sol": "Lấy đạo hàm hai lần."
  },
  {
   "lv": "TH",
   "q": "Một vật chuyển động theo phương trình \\(s(t) = t^3 - 3t^2\\) (m). Gia tốc tại \\(t = 2\\) là",
   "opts": [
    "\\text{6 m/s²}",
    "\\text{0 m/s²}",
    "\\text{12 m/s²}",
    "\\text{3 m/s²}"
   ],
   "ans": 0,
   "sol": "\\(s^{\\prime\\prime} = 6t - 6\\)."
  },
  {
   "lv": "TH",
   "q": "Đạo hàm cấp hai của hàm số \\(y = \\dfrac{1}{x}\\) là",
   "opts": [
    "\\dfrac{2}{x^3}",
    "-\\dfrac{2}{x^3}",
    "\\dfrac{1}{x^2}",
    "-\\dfrac{1}{x^2}"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime} = -x^{-2}\\), \\(y^{\\prime\\prime} = 2x^{-3}\\)."
  },
  {
   "lv": "VD",
   "q": "Đạo hàm cấp hai của hàm số \\(y = \\cos 2x\\) là",
   "opts": [
    "-4\\cos 2x",
    "4\\cos 2x",
    "-2\\sin 2x",
    "-4\\sin 2x"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime} = -2\\sin 2x\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(y = \\ln x\\). Giá trị \\(y^{\\prime\\prime}(1)\\) là",
   "opts": [
    "-1",
    "1",
    "0",
    "2"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime\\prime} = -\\dfrac{1}{x^2}\\)."
  },
  {
   "lv": "VD",
   "q": "Một vật chuyển động theo phương trình \\(s(t) = 2t^3 - 12t^2 + 5\\). Gia tốc bằng 0 tại thời điểm",
   "opts": [
    "t = 2",
    "t = 4",
    "t = 0",
    "t = 6"
   ],
   "ans": 0,
   "sol": "\\(s^{\\prime\\prime} = 12t - 24\\)."
  },
  {
   "lv": "VDC",
   "q": "Hàm số \\(y = \\sin 2x\\) thỏa mãn hệ thức nào sau đây?",
   "opts": [
    "y^{\\prime\\prime} + 4y = 0",
    "y^{\\prime\\prime} - 4y = 0",
    "y^{\\prime\\prime} + 2y = 0",
    "y^{\\prime\\prime} + y = 0"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime\\prime} = -4\\sin 2x\\)."
  },
  {
   "lv": "VDC",
   "q": "Đạo hàm cấp hai của hàm số \\(y = xe^x\\) là",
   "opts": [
    "(x + 2)e^x",
    "(x + 1)e^x",
    "xe^x",
    "2e^x"
   ],
   "ans": 0,
   "sol": "\\(y^{\\prime} = (x + 1)e^x\\), \\(y^{\\prime\\prime} = (x + 2)e^x\\)."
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
   "q": "Cho hàm số \\(y = x^3 - 3x^2 + 4\\).",
   "it": [
    [
     "\\(y^{\\prime} = 3x^2 - 6x + 4\\).",
     false
    ],
    [
     "\\(y^{\\prime\\prime} = 6x - 6\\).",
     true
    ],
    [
     "\\(y^{\\prime\\prime}(1) = 0\\).",
     true
    ],
    [
     "\\(y^{\\prime\\prime}(2) = 12\\).",
     false
    ]
   ],
   "sol": "a) Sai, đúng là: \\(y^{\\prime} = 3x^2 - 6x\\). d) \\(y^{\\prime\\prime}(2) = 6\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một vật chuyển động theo phương trình \\(s(t) = t^3 - 6t^2 + 10t\\) (m).",
   "it": [
    [
     "\\(v(t) = 3t^2 - 12t + 10\\).",
     true
    ],
    [
     "\\(a(t) = 3t - 12\\).",
     false
    ],
    [
     "\\(a(2) = 2\\).",
     false
    ],
    [
     "\\(v(2) = -2\\) m/s.",
     true
    ]
   ],
   "sol": "b) Sai, đúng là: \\(a(t) = 6t - 12\\). c) Sai, đúng là: \\(a(2) = 0\\). d) \\(v(2) = 12 - 24 + 10 = -2\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Cho hàm số \\(y = \\sin x + \\cos x\\).",
   "it": [
    [
     "\\(y^{\\prime} = \\sin x - \\cos x\\).",
     false
    ],
    [
     "\\(y^{\\prime\\prime} = -\\sin x - \\cos x\\).",
     true
    ],
    [
     "\\(y^{\\prime\\prime} + y = 2\\sin x\\).",
     false
    ],
    [
     "\\(y^{\\prime\\prime}(0) = -1\\).",
     true
    ]
   ],
   "sol": "a) Sai, đúng là: \\(y^{\\prime} = \\cos x - \\sin x\\). c) Sai, đúng là: \\(y^{\\prime\\prime} + y = 0\\). d) \\(y^{\\prime\\prime}(0) = -1\\)."
  },
  {
   "lv": [
    "NB",
    "TH",
    "VD",
    "VDC"
   ],
   "q": "Một quả bóng được ném lên có độ cao \\(h(t) = -4{,}9t^2 + 19{,}6t + 2\\) (m), \\(t\\) tính bằng giây.",
   "it": [
    [
     "\\(v(t) = -9{,}8t + 19{,}6\\).",
     true
    ],
    [
     "Gia tốc của bóng luôn bằng \\(-4{,}9\\) m/s².",
     false
    ],
    [
     "Bóng đạt độ cao lớn nhất tại \\(t = 4\\).",
     false
    ],
    [
     "Độ cao lớn nhất của bóng là 22,6 m.",
     false
    ]
   ],
   "sol": "b) Sai, đúng là: Gia tốc của bóng luôn bằng \\(-9{,}8\\) m/s². c) Sai: \\(v(2) = 0\\). d) \\(h(2) = -19{,}6 + 39{,}2 + 2 = 21{,}6\\)."
  }
 ],
 "p3": [
  {
   "lv": "TH",
   "q": "Cho \\(y = x^4\\). Tính \\(y^{\\prime\\prime}(1)\\).",
   "ans": 12.0,
   "sol": "\\(y^{\\prime\\prime} = 12x^2\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(y = x^3 - 2x^2 + x\\). Tính \\(y^{\\prime\\prime}(2)\\).",
   "ans": 8.0,
   "sol": "\\(y^{\\prime\\prime} = 6x - 4\\)."
  },
  {
   "lv": "VD",
   "q": "Một vật chuyển động theo phương trình \\(s(t) = t^3 - 3t^2 + 5t\\) (m). Tính gia tốc tại \\(t = 4\\) (m/s²).",
   "ans": 18.0,
   "sol": "\\(a = 6t - 6\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(y = \\sin 2x\\). Tính \\(y^{\\prime\\prime}\\left(\\dfrac{\\pi}{4}\\right)\\).",
   "ans": -4.0,
   "sol": "\\(y^{\\prime\\prime} = -4\\sin 2x\\)."
  },
  {
   "lv": "VD",
   "q": "Cho \\(y = \\ln(x^2 + 1)\\). Tính \\(y^{\\prime\\prime}(0)\\).",
   "ans": 2.0,
   "sol": "\\(y^{\\prime} = \\dfrac{2x}{x^2 + 1}\\), \\(y^{\\prime\\prime} = \\dfrac{2 - 2x^2}{(x^2 + 1)^2}\\), tại 0 bằng 2."
  },
  {
   "lv": "VDC",
   "q": "Một vật chuyển động theo phương trình \\(s(t) = t^3 - 9t^2 + 15t\\) (m), \\(t \\ge 0\\). Tính vận tốc nhỏ nhất của vật (m/s).",
   "ans": -12.0,
   "sol": "\\(v(t) = 3t^2 - 18t + 15\\), \\(a(t) = 6t - 18 = 0\\) tại \\(t = 3\\): \\(v(3) = -12\\)."
  }
 ]
};
export default E;
